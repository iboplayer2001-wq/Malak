# Runs inside GitHub Actions after "cap add android": puts the TM icon and a dark splash into the Android project.
import glob, os, shutil
from PIL import Image, ImageDraw
src = Image.open('icon-512.png').convert('RGBA')
res = 'android/app/src/main/res'
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    p = f'{res}/mipmap-{d}'
    os.makedirs(p, exist_ok=True)
    im = src.resize((s, s), Image.LANCZOS)
    im.save(f'{p}/ic_launcher.png')
    m = Image.new('L', (s * 4, s * 4), 0)
    ImageDraw.Draw(m).ellipse((0, 0, s * 4 - 1, s * 4 - 1), fill=255)
    r = im.copy()
    r.putalpha(m.resize((s, s), Image.LANCZOS))
    r.save(f'{p}/ic_launcher_round.png')
shutil.rmtree(f'{res}/mipmap-anydpi-v26', ignore_errors=True)  # use the PNG icons on every Android version
for f in glob.glob(f'{res}/**/splash.png', recursive=True):
    w, h = Image.open(f).size
    bg = Image.new('RGB', (w, h), (11, 13, 18))
    k = max(1, int(min(w, h) * 0.3))
    ic = src.resize((k, k), Image.LANCZOS)
    bg.paste(ic, ((w - k) // 2, (h - k) // 2), ic)
    bg.save(f)
print('assets ok')

# ---- Notewise-style text actions: send the selected text to the phone's translation / search apps ----
# Adds a tiny native plugin (TextActions) to the generated Android project and registers it in MainActivity.
mains = glob.glob('android/app/src/main/java/**/MainActivity.java', recursive=True)
if mains:
    import re
    main = mains[0]
    pkg = re.search(r'^package\s+([\w.]+);', open(main, encoding='utf-8').read(), re.M).group(1)
    d = os.path.dirname(main)
    open(f'{d}/TextActionsPlugin.java', 'w', encoding='utf-8').write('''package %s;

import android.app.SearchManager;
import android.content.Intent;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "TextActions")
public class TextActionsPlugin extends Plugin {

    private Intent processText(String text) {
        Intent i = new Intent(Intent.ACTION_PROCESS_TEXT);
        i.setType("text/plain");
        i.putExtra(Intent.EXTRA_PROCESS_TEXT, text);
        i.putExtra(Intent.EXTRA_PROCESS_TEXT_READONLY, true);
        return i;
    }

    @PluginMethod
    public void translate(PluginCall call) {
        String text = call.getString("text", "");
        try {
            Intent g = processText(text);
            g.setPackage("com.google.android.apps.translate");
            getActivity().startActivity(g);
            call.resolve();
            return;
        } catch (Exception ignored) {
        }
        try {
            getActivity().startActivity(processText(text));
            call.resolve();
        } catch (Exception e) {
            call.reject("no_app");
        }
    }

    @PluginMethod
    public void search(PluginCall call) {
        String text = call.getString("text", "");
        try {
            Intent i = new Intent(Intent.ACTION_WEB_SEARCH);
            i.putExtra(SearchManager.QUERY, text);
            getActivity().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            call.reject("no_app");
        }
    }
}
''' % pkg)
    open(main, 'w', encoding='utf-8').write('''package %s;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(TextActionsPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
''' % pkg)
    print('text actions plugin ok:', pkg)
else:
    print('WARNING: MainActivity.java not found, text actions plugin skipped')

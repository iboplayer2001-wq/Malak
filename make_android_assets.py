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

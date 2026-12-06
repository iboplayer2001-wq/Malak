// ===== قراءة النص المؤشَّر بصوت عالٍ وترجمته =====
const selText=()=>picked().map(w=>w.t).join(' ').replace(/\s+/g,' ').trim();
const isAr=t=>{const a=(t.match(/[؀-ۿ]/g)||[]).length;return a>t.replace(/\s/g,'').length*.3};
const tell2=m=>$('hint').textContent=m;
// يقسّم النص عند نهايات الجمل بحيث لا تزيد القطعة عن الحد (الأصوات والمترجمات تتعثر مع النصوص الطويلة)
function chunks(t,max){const out=[];let cur='';t.split(/(?<=[.!?؟۔…:;؛])\s+/).forEach(x=>{while(x.length>max){let k=x.lastIndexOf(' ',max);if(k<max*.4)k=max;if(cur){out.push(cur);cur=''}out.push(x.slice(0,k));x=x.slice(k).trim()}
  if(cur&&(cur+' '+x).length>max){out.push(cur);cur=x}else cur=cur?cur+' '+x:x});if(cur)out.push(cur);return out.filter(Boolean)}
let spkId=0;
const NP=()=>{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()?C.Plugins:null};
const readBtns=()=>[[$('read'),'🔊 قراءة'],[$('trread'),'🔊 قراءة الترجمة']];
function setReading(on,which){readBtns().forEach(([b,t])=>{b.textContent=on&&b===which?'⏹ إيقاف':t})}
function stopSpeak(){spkId++;try{const n=NP();if(n&&n.TextToSpeech)n.TextToSpeech.stop().catch(()=>{});window.speechSynthesis&&speechSynthesis.cancel()}catch(_){}setReading(false)}
async function speakNative(T,text,lang,btn){const id=++spkId,parts=chunks(text,300);setReading(true,btn);
 try{for(const q of parts){if(id!==spkId)return;await T.speak({text:q,lang,rate:.95,pitch:1,volume:1,category:'playback',queueStrategy:1})}}
 catch(e){if(id===spkId)tell2('تعذّرت القراءة. تأكد من تثبيت صوت هذه اللغة في إعدادات الجهاز (تحويل النص إلى كلام)')}
 if(id===spkId)setReading(false)}
function speak(text,lang,btn){const n=NP(),ss=window.speechSynthesis;
 if(btn.textContent.startsWith('⏹')){stopSpeak();return}
 if(n&&n.TextToSpeech){stopSpeak();if(text)speakNative(n.TextToSpeech,text,lang,btn);return}
 if(!ss||!window.SpeechSynthesisUtterance)return tell2('القراءة الصوتية غير مدعومة في هذا الجهاز');
 stopSpeak();if(!text)return;const id=++spkId,voices=ss.getVoices?ss.getVoices():[],short=lang.slice(0,2),
  v=voices.find(x=>x.lang.replace('_','-').toLowerCase()===lang.toLowerCase())||voices.find(x=>x.lang.toLowerCase().startsWith(short));
 if(voices.length&&!v)tell2('لا يوجد صوت لهذه اللغة. ثبّت صوتها من إعدادات الجهاز (تحويل النص إلى كلام)');
 const parts=chunks(text,220);setReading(true,btn);
 parts.forEach((q,n)=>{const u=new SpeechSynthesisUtterance(q);u.lang=v?v.lang:lang;if(v)u.voice=v;u.rate=.95;
  const fin=()=>{if(id===spkId&&n===parts.length-1)setReading(false)};u.onend=fin;u.onerror=e=>{if(id!==spkId)return;if(e.error!=='interrupted'&&e.error!=='canceled'){tell2('تعذّرت القراءة على هذا الجهاز');setReading(false)}};ss.speak(u)})}
const LANGTAG={ar:'ar-SA',en:'en-US',tr:'tr-TR',fa:'fa-IR',ku:'ckb-IQ',fr:'fr-FR',de:'de-DE',es:'es-ES',ru:'ru-RU'};
$('read').onclick=()=>{if(!sel)return;const t=selText();speak(t,isAr(t)?'ar-SA':'en-US',$('read'))};
// ---- الترجمة: Google أولاً ثم MyMemory احتياطياً ----
async function getJson(u){const n=NP();if(n&&n.CapacitorHttp){const r=await n.CapacitorHttp.get({url:u,responseType:'json'});if(r.status!==200)throw new Error('HTTP '+r.status);return typeof r.data==='string'?JSON.parse(r.data):r.data}
 const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
async function viaGoogle(q,tl){const j=await getJson('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+tl+'&dt=t&q='+encodeURIComponent(q));return j[0].map(x=>x[0]).join('')}
async function viaMyMemory(q,sl,tl){const j=await getJson('https://api.mymemory.translated.net/get?q='+encodeURIComponent(q)+'&langpair='+sl+'|'+tl);if(j.responseStatus&&+j.responseStatus!==200)throw new Error('MyMemory '+j.responseStatus);return j.responseData.translatedText}
async function translate(t,tl){const sl=isAr(t)?'ar':'en';
 try{return(await Promise.all(chunks(t,1200).map(q=>viaGoogle(q,tl)))).join(' ')}
 catch(e1){try{return(await Promise.all(chunks(t,450).map(q=>viaMyMemory(q,sl,tl)))).join(' ')}catch(e2){e2.first=e1;throw e2}}}
let trRun=0,trText='';
async function runTrans(){if(!sel)return;const t=selText();if(!t)return;const id=++trRun,tl=$('trl').value,o=$('trout');
 stopSpeak();$('tr').hidden=false;o.className='';o.textContent='جارٍ الترجمة…';trText='';
  if(!navigator.onLine){o.className='err';o.textContent='الترجمة تحتاج اتصالاً بالإنترنت';return}
 try{const r=await translate(t,tl);if(id!==trRun)return;trText=r;o.textContent=r}
 catch(e){if(id!==trRun)return;o.className='err';o.textContent='تعذّرت الترجمة داخل التطبيق ('+((e&&e.message)||'خطأ')+'). اضغط «📲 تطبيق ترجمة» لإرسال النص إلى تطبيق الترجمة في جهازك'}}
// داخل تطبيق الأندرويد: يُرسل النص إلى تطبيق الترجمة في الجهاز (نافذة منبثقة من Google Translate) كما يفعل Notewise
$('trans').onclick=async()=>{if(!sel)return;const t=selText(),n=NP();
 if(n&&n.TextActions){try{await n.TextActions.translate({text:t});return}catch(_){tell2('لم أجد تطبيق ترجمة في الجهاز، سأترجم داخل التطبيق')}}
 transInApp()};
$('srch').onclick=async()=>{if(!sel)return;const t=selText(),n=NP();
 if(n&&n.TextActions){try{await n.TextActions.search({text:t});return}catch(_){}}
 window.open('https://www.google.com/search?q='+encodeURIComponent(t.slice(0,300)),'_blank','noopener')};
function transInApp(){if(!sel)return;const t=selText();let pref='';try{pref=localStorage.getItem('trl')||''}catch(_){}
 $('trl').value=isAr(t)?(pref&&pref!=='ar'?pref:'en'):(pref||'ar');runTrans()};
$('trl').onchange=()=>{try{if($('trl').value!=='ar'||!isAr(selText()))localStorage.setItem('trl',$('trl').value)}catch(_){}runTrans()};
$('trread').onclick=()=>{if(trText)speak(trText,LANGTAG[$('trl').value]||'en-US',$('trread'))};
$('trcopy').onclick=()=>{if(!trText)return;if(navigator.clipboard)navigator.clipboard.writeText(trText).then(()=>tell2('تم نسخ الترجمة'),()=>tell2('تعذّر النسخ'));else tell2('تعذّر النسخ')};
$('trapp').onclick=async()=>{if(!sel)return;const t=selText(),n=NP(),tl=$('trl').value;
 try{if(n&&n.Share){await n.Share.share({text:t,dialogTitle:'اختر تطبيق الترجمة'})}
  else if(navigator.share){await navigator.share({text:t})}
  else window.open('https://translate.google.com/?sl=auto&tl='+tl+'&op=translate&text='+encodeURIComponent(t.slice(0,3000)),'_blank','noopener')}
 catch(_){}};
$('trx').onclick=()=>{trRun++;stopSpeak();$('tr').hidden=true};
$('done').onclick=()=>{tool=before;if(tool==='hi')color=hiColor;tools()};
['#facc15','#4ade80','#f472b6','#60a5fa'].forEach(v=>{const e=document.createElement('button');e.className='sw';e.style.background=v;e.setAttribute('aria-label','لون التأشير '+v);e.onclick=()=>{hiColor=color=v;$('mark').onclick();tools()};$('hl').append(e)});
['#111827','#2563eb','#dc2626','#16a34a','#f97316','#facc15','#9333ea'].forEach(v=>{const e=document.createElement('button');e.className='sw';e.style.background=e.dataset.c=v;e.setAttribute('aria-label','لون '+v);e.onclick=()=>pick(v);$('colors').append(e)});
$('straight').onclick=e=>e.target.setAttribute('aria-pressed',e.target.getAttribute('aria-pressed')!=='true');
$('num').onchange=e=>go((parseInt(e.target.value)||1)-1);
addEventListener('keydown',e=>{if(!b||/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowLeft')go(i+1);if(e.key==='ArrowRight')go(i-1)});
$('custom').oninput=e=>pick(e.target.value);
$('penOnly').onclick=e=>{seenPen=true;e.target.setAttribute('aria-pressed',!on('penOnly'))};
$('zoom').onclick=()=>{const L=[1,1.5,2,3],z=L.find(v=>v>zoom+.01)||1,r=$('view').getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;setZoom(z,anchorAt(cx,cy),cx,cy)};
$('undo').onclick=()=>{commitText();endStk();const P=page(),R=redoOf(P),q=P.s.pop();R.push(q);if(q&&q.sg)while(P.s.length&&P.s[P.s.length-1].sg===q.sg)R.push(P.s.pop());paint();buttons();store()};
$('redo').onclick=()=>{commitText();endStk();const P=page(),R=redoOf(P),q=R.pop();P.s.push(q);if(q&&q.sg)while(R.length&&R[R.length-1].sg===q.sg)P.s.push(R.pop());paint();buttons();store()};
$('prev').onclick=()=>go(i-1);$('next').onclick=()=>go(i+1);
$('addPage').onclick=()=>{b.pages.splice(i+1,0,newPage(page().bg));i++;store();render()};
$('delPage').onclick=()=>{if(!confirm('حذف هذه الصفحة؟'))return;b.pages.splice(i,1);if(!b.pages.length)b.pages=[newPage()];i=Math.min(i,b.pages.length-1);store();render()};
$('delBook').onclick=()=>{if(!confirm('نقل الدفتر إلى المحذوفات؟'))return;b.del=Date.now();store();close()};
$('bg').onchange=e=>{page().bg=e.target.value;const el=sheets()[i];unload(el);load(el);store()};
$('name').oninput=e=>{b.name=e.target.value;store()};
$('back').onclick=close;$('q').oninput=library;
function download(url,name){
 const C=window.Capacitor,P=C&&C.Plugins;
 if(C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.Filesystem&&P.Share){
  (async()=>{try{const b=await (await fetch(url)).blob();
   const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(b)});
   const w=await P.Filesystem.writeFile({path:name,data:d,directory:'CACHE'});
   await P.Share.share({title:name,url:w.uri,dialogTitle:'حفظ الملف'})}catch(e){if(!(e&&/cancel/i.test(String(e.message||e))))say('تعذّر حفظ الملف.')}})();return}
 const a=document.createElement('a');a.href=url;a.download=name;a.click()}
$('png').onclick=async()=>{commitText();const g=await flat(page());download(g.toDataURL(),'page-'+(i+1)+'.png')};
const menu=o=>{$('menu').hidden=!o;$('more2').setAttribute('aria-expanded',o)};$('more2').onclick=()=>menu($('menu').hidden);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#more2'))menu(false)});$('back').addEventListener('click',()=>menu(false));
addEventListener('resize',()=>{if(b){fit();near()}});

// ===== أزرار الواجهة الجديدة =====
document.querySelectorAll('#chips button').forEach(e=>e.onclick=()=>{filt=e.dataset.f;cur=null;library()});
$('fback').onclick=()=>{cur=null;library()};
$('home').onclick=()=>{cur=null;filt='all';$('q').value='';$('q').hidden=true;library();$('lib').scrollTo(0,0)};
$('fab').onclick=startSheet;
$('sbtn').onclick=()=>{$('q').hidden=false;$('q').focus()};
$('q').onblur=()=>{if(!$('q').value.trim())$('q').hidden=true};
$('libmenu').onclick=()=>menuSheet('خيارات',[['نسخ احتياطي',doBackup],['استعادة من نسخة',()=>$('file').click()]]);
async function fitImage(file,scan){let m=null;
 try{m=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(_){try{m=await createImageBitmap(file)}catch(__){m=null}}
 if(!m){const u=URL.createObjectURL(file);m=new Image();m.src=u;try{await m.decode()}finally{URL.revokeObjectURL(u)}}
 const g=document.createElement('canvas');g.width=W;g.height=H;const q=g.getContext('2d',{alpha:false});q.fillStyle='#fff';q.fillRect(0,0,W,H);
 const w=m.naturalWidth||m.width,h=m.naturalHeight||m.height,k=Math.min(W/w,H/h);if(scan)q.filter='grayscale(1) contrast(1.35) brightness(1.08)';
 q.drawImage(m,(W-w*k)/2,(H-h*k)/2,w*k,h*k);q.filter='none';if(m.close)m.close();
 const blob=await new Promise(ok=>g.toBlob(ok,'image/jpeg',.85))||g.toDataURL('image/jpeg',.85);g.width=g.height=0;return blob}
async function importImages(files,label,scan){if(!files.length)return;say('جارٍ إضافة الصور…');
 try{const stamp=Date.now(),res=new Array(files.length);let nx=0,done=0;
  await Promise.all(Array.from({length:Math.min(3,files.length)},async()=>{for(;;){const k=nx++;if(k>=files.length)return;res[k]=await fitImage(files[k],scan);if(files.length>1)say('جارٍ إضافة الصور '+ar(++done)+' من '+ar(files.length))}}));
  const pages=res.map((blob,k)=>{const id='img:'+stamp+':'+k;mem[id]=blob;mem['txt:'+id]=[];return{bg:'blank',s:[],img:id}});
  if(db)await io('readwrite',o=>{let q;pages.forEach(p=>{o.put(mem[p.img],p.img);q=o.put([],'txt:'+p.img)});return q});
  const nb={id:uid(),name:label+' '+new Date().toLocaleDateString('ar-EG',{day:'numeric',month:'short'}),pages,f:cur,t:Date.now()};books.unshift(nb);store();say('');open(nb)}
 catch(_){say('تعذّر فتح الصورة.')}}
[['cam','صورة',0],['scan','مسح',1],['gal','صور',0]].forEach(([id,label,scan])=>$(id).onchange=e=>{const f=[...e.target.files];e.target.value='';importImages(f,label,scan)});
async function doBackup(){const d=JSON.parse(JSON.stringify(books));for(const n of d)for(const p of n.pages||[])if(p.img){p.data=await asData(await raw(p.img));p.words=await raw('txt:'+p.img)}
 d.push({name:'stk-library',folder:true,__stk:await Promise.all(lib.map(async it=>({...it,data:await asData(await raw('stk:'+it.id))})))});d.push({name:'stk-groups',folder:true,__grp:grp});download(URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'})),'daftari-backup.json')}
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{let d=JSON.parse(await f.text());const packs=Array.isArray(d)?d.filter(n=>n&&n.__stk):[],gps=Array.isArray(d)?d.filter(n=>n&&n.__grp):[];d=Array.isArray(d)?d.filter(n=>!(n&&(n.__stk||n.__grp))):d;if(!Array.isArray(d)||!d.every(n=>typeof n.name==='string'&&(n.folder||(Array.isArray(n.pages)&&n.pages.length&&n.pages.every(p=>Array.isArray(p.s))))))throw 0;
  const ids={};d.forEach(n=>{const o=n.id;n.id=uid();if(n.folder&&o)ids[o]=n.id});d.forEach(n=>{if(n.f)n.f=ids[n.f]||null});
  for(const n of d)for(const p of n.pages||[]){if(p.data){mem[p.img]=p.data;await io('readwrite',o=>o.put(p.data,p.img));delete p.data}if(p.img&&p.words){mem['txt:'+p.img]=p.words;await io('readwrite',o=>o.put(p.words,'txt:'+p.img));delete p.words}}
  for(const pk of packs)for(const it of pk.__stk){if(!it.data||!it.id)continue;let v=it.data;if(typeof v==='string'){v=await (await fetch(v)).blob()}mem['stk:'+it.id]=v;await io('readwrite',o=>o.put(v,'stk:'+it.id));delete it.data;if(!lib.some(x=>x.id===it.id))lib.push(it)}
  if(packs.length)await saveLib();if(gps.length){for(const pk of gps)for(const g0 of pk.__grp||[]){if(!g0||!g0.id||!Array.isArray(g0.it))continue;const ex=grp.find(x=>x.id===g0.id);if(ex)g0.it.forEach(r=>{if(!ex.it.some(y=>rk(y)===rk(r)))ex.it.push(r)});else grp.push(g0)}await saveGrp()}if(packs.length||gps.length)stkUI();
  books=books.concat(d);store();library();say('تمت إضافة الدفاتر من النسخة.')}catch(_){say('هذا الملف ليس نسخة احتياطية صالحة.')}};

// ===== أدوات الكتابة الجديدة + الملصقات =====
const STK0={
'تنبيه':['⚠️','☣️','☢️','🚫','❗','❓','✅','❌','⭐','📌','💡','⏰','📅','🔴','🟢','🟡'],
'وسوم':[['مهم','#dc2626'],['تحذير','#ea580c'],['جرعة','#2563eb'],['أعراض','#7c3aed'],['تشخيص','#0f766e'],['علاج','#16a34a'],['وقاية','#0891b2'],['تطعيم','#65a30d'],['فترة سحب','#b45309'],['سمّية','#be123c'],['مضاد حيوي','#0d9488'],['مسكّن','#9333ea'],['IM','#1d4ed8'],['IV','#1d4ed8'],['SC','#1d4ed8'],['PO','#1d4ed8'],['mg/kg','#475569'],['mL','#475569'],['q12h','#475569'],['q24h','#475569']]};
let stk=null,mv=null,ske=null,pz=null,ro=false,beforeRo='pen',prevTool='pen',cat='طبي وأدوات';
const mctx=document.createElement('canvas').getContext('2d'),emojiFont='"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif',badgeFont='"Noto Kufi Arabic","Noto Sans Arabic",sans-serif';
function stkHalf(k){if(k.i){const r=k.ar||1,h=k.w/2;return r>=1?[h,h/r]:[h*r,h]}if(k.e)return[k.w*.55,k.w*.55];const h=k.w*.5;mctx.font='700 '+h*.62+'px '+badgeFont;return[(mctx.measureText(k.l).width+h*.9)/2,h/2]}
const hitStk=(k,x,y)=>{const[a,c]=stkHalf(k),r=k.r||0,dx=x-k.x,dy=y-k.y,u=dx*Math.cos(r)+dy*Math.sin(r),v=-dx*Math.sin(r)+dy*Math.cos(r);return Math.abs(u)<a+12&&Math.abs(v)<c+12};
function stkDraw(g,k){g.save();g.textAlign='center';g.textBaseline='middle';g.translate(k.x,k.y);if(k.r)g.rotate(k.r);
 if(k.i){const m=getSI(k.i);if(m){const[a,c]=stkHalf(k);g.drawImage(m,-a,-c,2*a,2*c)}}
 else if(k.e){g.font=k.w+'px '+emojiFont;g.fillText(k.e,0,0)}
 else{const[a,r]=stkHalf(k),x=-a,y=-r,f=r*1.24;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+2*a,y,x+2*a,y+2*r,r);g.arcTo(x+2*a,y+2*r,x,y+2*r,r);g.arcTo(x,y+2*r,x,y,r);g.arcTo(x,y,x+2*a,y,r);g.closePath();g.fillStyle=k.c;g.fill();g.fillStyle='#fff';g.font='700 '+f+'px '+badgeFont;g.fillText(k.l,0,f*.04)}
 g.restore()}
async function flat(p){const g=await sheet(p),l=document.createElement('canvas');l.width=W;l.height=H;const q=l.getContext('2d');p.s.forEach(k=>draw(q,k));g.getContext('2d').drawImage(l,0,0);return g}
async function dropAt(p,x,y){try{const g=await flat(p),d=g.getContext('2d').getImageData(Math.max(0,Math.min(W-1,x)),Math.max(0,Math.min(H-1,y)),1,1).data,v='#'+[d[0],d[1],d[2]].map(n=>n.toString(16).padStart(2,'0')).join('');tool=prevTool;pick(v);$('hint').textContent='تم اختيار اللون';setTimeout(()=>{if($('hint').textContent==='تم اختيار اللون')$('hint').textContent=''},1500)}catch(_){tool=prevTool;tools()}}

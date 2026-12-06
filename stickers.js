// ===== كتالوج الملصقات الكبير (رموز OpenMoji/Unicode). تظهر فوراً كإيموجي، ويمكن تنزيلها كصور إلى «مكتبتي» =====
const CATP={
'طبي وأدوات':'1F489 حقنة,1F48A حبة دواء,1FA7A سماعة طبية,1FA79 لاصق طبي,1FA78 قطرة دم,1FA7B أشعة سينية,1FA7C عكاز,1F637 كمامة,1F9EA أنبوب اختبار,1F9F4 زجاجة,1F9FC صابون,1F9FD إسفنجة,1F9F7 دبوس أمان,1F9F0 صندوق أدوات,1F3E5 مستشفى,1F691 سيارة إسعاف,1F6A8 إنذار,1F9BE ذراع صناعية,1F9BF ساق صناعية,1F9AF عصا,1F52A سكين,1F527 مفتاح ربط,1F529 صامولة,1F9F2 مغناطيس,1F4CB لوحة ملاحظات,1F4DD ملاحظة,1F4C5 تقويم,1F4C6 تقويم يومي,23F0 منبّه,231B ساعة رملية,23F3 ساعة رملية جارية',
'تشريح وأعضاء':'1F9E0 دماغ,1FAC0 قلب,1FAC1 رئتان,1F9B4 عظم,1F9B7 سن,1F9B6 قدم,1F9B5 ساق,1F4AA عضلة,1F440 عينان,1F442 أذن,1F443 أنف,1F445 لسان,1F444 فم,1F9BB أذن بسماعة,1F9EC حمض نووي,1F9A0 ميكروب,1F463 آثار أقدام,1F43E آثار مخالب,1F4A9 براز,1F4A7 قطرة,1FA78 دم',
'مختبر وتحاليل':'1F52C مجهر,1F52D تلسكوب,1F9EB طبق بتري,1F9EA أنبوب,1F9EC DNA,1F9A0 فيروس/بكتيريا,1F9EE عداد,1F9FE نتيجة,1F4CA أعمدة بيانية,1F4C8 منحنى صاعد,1F4C9 منحنى هابط,1F4CB قائمة,1F50D بحث,1F50E تكبير,1F4D1 صفحات,1F4C4 صفحة,1F4C1 مجلد,1F4C2 مجلد مفتوح,1F4BE قرص,1F4BB حاسوب,1F9F4 محلول,1F4A7 سائل,1F4A0 بلورة,1F4A1 فكرة',
'أعراض وحالات':'1F912 حمّى,1F915 إصابة رأس,1F922 غثيان,1F92E قيء,1F927 عطس,1F975 حرارة مرتفعة,1F976 برودة,1F974 دوار,1F635 إغماء,1F637 كمامة,1F4A4 خمول,1F4A2 غضب,1F4A5 صدمة,1F4A8 نفَس,1F4A6 رذاذ,1F525 التهاب,1F62B إرهاق,1F62D بكاء,1F616 انزعاج,1F623 ألم,1F628 خوف,1F631 هلع,1F480 نفوق,1F4A9 إسهال,1FA78 نزيف,1F4A7 سوائل,1F9A0 عدوى',
'مزرعة وماشية':'1F404 بقرة,1F42E رأس بقرة,1F402 ثور,1F403 جاموس,1F40E حصان,1F434 رأس حصان,1F993 حمار وحشي,1F416 خنزير,1F437 رأس خنزير,1F43D أنف خنزير,1F417 خنزير بري,1F411 نعجة,1F40F كبش,1F410 ماعز,1F42A جمل,1F42B جمل بسنامين,1F999 لاما,1F992 زرافة,1F418 فيل,1F98F وحيد القرن,1F99B فرس النهر,1F98C غزال,1F9AC بيسون,1F69C جرار,1F95B حليب,1F9C0 جبن,1F37C رضاعة,1F33E قمح,1FAA3 دلو,1F9FA سلة,1F6D6 كوخ,1F3E1 بيت وحديقة',
'دواجن وطيور':'1F413 ديك,1F414 دجاجة,1F423 كتكوت يفقس,1F424 كتكوت,1F425 كتكوت أمامي,1F95A بيضة,1F373 بيضة مقلية,1F357 فخذ دجاج,1F356 لحم,1F986 بطة,1F9A2 بجعة,1F983 ديك رومي,1F426 طائر,1F99C ببغاء,1F985 نسر,1F989 بومة,1F99A طاووس,1F9A9 فلامنغو,1F427 بطريق,1F9A4 دودو,1FAB6 ريشة,1F4A9 زرق',
'حيوانات أليفة':'1F415 كلب,1F436 رأس كلب,1F429 بودل,1F9AE كلب مرشد,1F408 قط,1F431 رأس قط,1F63A قط مبتسم,1F63B قط عاشق,1F640 قط خائف,1F63F قط حزين,1F407 أرنب,1F430 رأس أرنب,1F439 هامستر,1F42D فأر,1F401 فأر,1F400 جرذ,1F994 قنفذ,1F43E آثار مخالب,1F9B4 عظمة,1F41F سمكة,1F420 سمكة زينة,1F99C ببغاء,1F422 سلحفاة,1F40D ثعبان',
'حيوانات برية':'1F43A ذئب,1F98A ثعلب,1F43B دب,1F43C باندا,1F428 كوالا,1F42F نمر,1F981 أسد,1F406 فهد,1F405 نمر,1F412 قرد,1F435 رأس قرد,1F98D غوريلا,1F9A7 إنسان الغاب,1F998 كنغر,1F987 خفاش,1F99D راكون,1F9A6 قضاعة,1F9A5 كسلان,1F9A8 ظربان,1F9AB سمور,1F984 يونيكورن,1F409 تنين',
'زواحف وبحرية':'1F422 سلحفاة,1F40D ثعبان,1F98E سحلية,1F40A تمساح,1F438 ضفدع,1F995 ديناصور,1F996 ديناصور ضخم,1F41F سمكة,1F420 سمكة استوائية,1F421 سمكة منتفخة,1F988 قرش,1F42C دلفين,1F433 حوت,1F40B حوت أزرق,1F419 أخطبوط,1F991 حبّار,1F990 جمبري,1F980 سلطعون,1F99E كركند,1F41A صدفة,1F9AD فقمة',
'حشرات وطفيليات':'1F41D نحلة,1F41B يرقة,1F98B فراشة,1F40C حلزون,1F41E دعسوقة,1F41C نملة,1F997 جندب,1F982 عقرب,1F99F بعوضة,1FAB0 ذبابة,1FAB1 دودة,1FAB2 خنفساء,1FAB3 صرصور,1F9A0 ميكروب,1F9EB طبق مزرعة,1F52C مجهر',
'أعلاف وتغذية':'1F33E سنابل,1F33D ذرة,1F955 جزر,1F34E تفاح أحمر,1F34F تفاح أخضر,1F966 بروكلي,1F96C خس,1F952 خيار,1F345 طماطم,1F95C فول سوداني,1F330 كستناء,1F344 فطر,1F34C موز,1F34A برتقال,1F34B ليمون,1F347 عنب,1F349 بطيخ,1F353 فراولة,1F351 خوخ,1F95D كيوي,1F96D مانجو,1F34D أناناس,1F965 جوز هند,1F95B كوب حليب,1F37C رضاعة,1F9C2 ملح,1F6B0 ماء صالح,1F33F أعشاب,1F340 برسيم,1F331 شتلة,1F954 بطاطس,1F360 بطاطا حلوة,1F9C4 ثوم,1F9C5 بصل,1F35E خبز,1F969 شريحة لحم',
'نباتات وطقس':'1F331 شتلة,1F332 صنوبر,1F333 شجرة,1F334 نخلة,1F335 صبار,1F33B عباد الشمس,1F33C زهرة,1F337 توليب,1F339 وردة,1F33A هيبسكس,1F338 زهر الكرز,1F340 برسيم,1F341 ورقة قيقب,1F342 ورقة ساقطة,1F343 أوراق,1FAB4 نبتة أصيص,1FAB5 جذع,1F31E شمس,1F31D قمر مكتمل,1F319 هلال,1F31F نجمة لامعة,26C5 غائم جزئياً,2614 مطر,26A1 برق,1F525 نار,1F30A موجة,1F308 قوس قزح,26C4 رجل ثلج,1F30D الأرض',
'علامات وإشارات':'2757 تعجب,2753 استفهام,2705 صح,274C خطأ,274E زر خطأ,2B50 نجمة,1F6AB ممنوع,1F6D1 توقف,26D4 دخول ممنوع,1F198 استغاثة,1F6A8 إنذار,1F514 جرس,1F515 جرس صامت,1F4CC دبوس,1F4CD موقع,1F516 علامة,1F512 قفل,1F513 قفل مفتوح,1F511 مفتاح,1F4E2 مكبّر صوت,1F4E3 بوق,1F4AC فقاعة كلام,1F4AD فقاعة تفكير,1F4AF مئة,1F3AF هدف,1F389 احتفال,1F3C6 كأس,1F947 ميدالية,1F4A5 صدمة,1F4A2 غضب',
'أيدي وإيماءات':'1F44D إعجاب,1F44E عدم إعجاب,1F44F تصفيق,1F64F دعاء,1F44C موافق,1F449 يمين,1F448 يسار,1F446 أعلى,1F447 أسفل,1F44B تلويح,1F44A قبضة,1F91D مصافحة,1F4AA عضلة,1F450 يدان مفتوحتان,1F64C رفع اليدين,1F918 قرون,1F919 اتصل بي,1F91E أصابع متقاطعة',
'ألوان وأشكال':'1F534 دائرة حمراء,1F7E0 دائرة برتقالية,1F7E1 دائرة صفراء,1F7E2 دائرة خضراء,1F535 دائرة زرقاء,1F7E3 دائرة بنفسجية,1F7E4 دائرة بنية,26AB دائرة سوداء,26AA دائرة بيضاء,1F7E5 مربع أحمر,1F7E7 مربع برتقالي,1F7E8 مربع أصفر,1F7E9 مربع أخضر,1F7E6 مربع أزرق,1F7EA مربع بنفسجي,1F7EB مربع بني,2B1B مربع أسود,2B1C مربع أبيض,1F53A مثلث أحمر,1F53B مثلث لأسفل,1F53C مثلث لأعلى,1F53D مثلث صغير,1F538 معين برتقالي,1F539 معين أزرق,1F536 معين كبير,1F537 معين أزرق كبير,1F4A0 معين,1F518 زر دائري,2795 زائد,2796 ناقص,2797 قسمة,27B0 حلقة,27BF حلقتان,1F501 تكرار,1F503 دوران,1F504 تحديث,1F51D أعلى,1F519 رجوع,1F51A نهاية,1F51B تشغيل,1F51C قريباً,1F500 خلط',
'قلوب ولطيف':'1F9E1 قلب برتقالي,1F49B قلب أصفر,1F49A قلب أخضر,1F499 قلب أزرق,1F49C قلب بنفسجي,1F90E قلب بني,1F5A4 قلب أسود,1F90D قلب أبيض,1F498 قلب بسهم,1F496 قلب لامع,1F497 قلب نابض,1F493 قلب يخفق,1F495 قلبان,1F49E قلبان يدوران,1F49D قلب بشريط,1F49F زخرفة قلب,1F48B قبلة,1F380 فيونكة,1F381 هدية,1F388 بالون,1F38A قصاصات,1F984 يونيكورن,1F4AB نجوم دائرية,2728 لمعان,1F9F8 دبدوب,1F370 كيك,1F382 كعكة عيد,1F36D مصاصة,1F36C حلوى,1F9C1 كب كيك',
'وجوه':'1F600 مبتسم,1F603 فرح,1F604 ضاحك,1F601 مبتهج,1F606 ضحك,1F605 ضحك بعرق,1F602 دموع فرح,1F923 يتدحرج ضاحكاً,1F60A ابتسامة خجولة,1F607 ملاك,1F642 ابتسامة خفيفة,1F643 مقلوب,1F609 غمزة,1F60D عيون قلوب,1F970 حب,1F618 قبلة,1F60B لذيذ,1F61B لسان,1F61C لسان وغمزة,1F92A مجنون,1F917 عناق,1F914 تفكير,1F928 شك,1F610 محايد,1F611 بلا تعبير,1F644 تدوير عيون,1F60F ابتسامة ماكرة,1F62C تكشيرة,1F634 نائم,1F60C ارتياح,1F924 سيلان لعاب,1F60E نظارة شمس,1F913 مذاكرة,1F615 حيرة,1F61F قلق,1F641 حزين,1F62E دهشة,1F632 صدمة,1F633 خجل,1F97A توسّل,1F622 دمعة,1F62D بكاء,1F631 صراخ,1F629 إنهاك,1F971 تثاؤب,1F624 عزم,1F621 غضب,1F620 غاضب,1F92C شتائم,1F608 شيطان,1F480 جمجمة,1F921 مهرج,1F47B شبح,1F47D فضائي,1F916 روبوت',
'مدرسة ومكتب':'1F4DA كتب,1F4D6 كتاب مفتوح,1F4D5 كتاب مغلق,1F4D7 كتاب أخضر,1F4D8 كتاب أزرق,1F4D9 كتاب برتقالي,1F4D3 دفتر,1F4D2 سجل,1F4C4 صفحة,1F4C3 ورقة ملفوفة,1F4D1 فواصل,1F4CE مشبك,1F4D0 مثلث مسطرة,1F4CF مسطرة,1F4BB حاسوب,1F4F1 جوال,1F4F7 كاميرا,1F50B بطارية,1F4BE قرص,1F4C1 مجلد,1F4C2 مجلد مفتوح,1F393 قبعة تخرج,1F3EB مدرسة,1F4E7 بريد,1F4E6 طرد,1F4B0 مال,1F4B5 دولار,1F4B3 بطاقة,1F9FE إيصال'
};
const CAT={};Object.keys(CATP).forEach(k=>CAT[k]=CATP[k].split(',').map(s=>{const i=s.indexOf(' ');return[s.slice(0,i),s.slice(i+1)]}));
const hexE=h=>String.fromCodePoint(...h.split('-').map(x=>parseInt(x,16)));
// يخفي الإيموجي الأحدث الذي لا يدعمه خط الجهاز (كي لا يظهر مربع فارغ)
const emojiOK=(()=>{let g=null,miss=null;try{const c=document.createElement('canvas');c.width=c.height=28;g=c.getContext('2d',{willReadFrequently:true})}catch(_){}
 const sig=s=>{g.clearRect(0,0,28,28);g.font='20px '+emojiFont;g.textBaseline='middle';g.fillText(s,2,14);const d=g.getImageData(0,0,28,28).data;let h=7;for(let i=0;i<d.length;i++)h=(h*31+d[i])|0;return h};
 try{if(g)miss=[sig('\u{10FFFE}'),sig('\u{FFFF}')]}catch(_){g=null}
 return s=>{if(!g||!miss)return true;try{const v=sig(s);return v!==miss[0]&&v!==miss[1]}catch(_){return true}}})();
const STK={};Object.keys(CAT).forEach(k=>{const a=CAT[k].map(([h])=>hexE(h)).filter((e,i,r)=>r.indexOf(e)===i&&emojiOK(e));if(a.length)STK[k]=a});Object.assign(STK,STK0);

// ===== مجموعاتي: مجموعات يصنعها المستخدم ويضيف إليها ما يشاء (إيموجي أو وسوم أو صور منزّلة) =====
let grp=[],selMode=false,pick2=new Map(),gCat='',dlG='',mineG='',omCat='',lm=null;
const loadGrp=()=>io('readonly',o=>o.get('stkGrp')).then(v=>{grp=v||[];stkUI()}).catch(()=>{});
const saveGrp=()=>io('readwrite',o=>o.put(grp,'stkGrp')).catch(()=>tell2('تعذّر حفظ المجموعات'));
const rk=o=>o.i?'i:'+o.i:o.e?'e:'+o.e:'l:'+o.l;
const refOf=o=>o.i?{i:o.i,ar:o.ar}:o.e?{e:o.e}:{l:o.l,c:o.c};
const gName=c=>c.startsWith('g:')?((grp.find(g=>g.id===c.slice(2))||{}).n||''):c;
function listFor(c){if(c.startsWith('g:')){const g=grp.find(x=>x.id===c.slice(2));return g?g.it:[]}
 if(c==='مكتبتي')return lib.map(it=>({i:it.id,ar:it.ar}));
 return(STK[c]||[]).map(v=>typeof v==='string'?{e:v}:{l:v[0],c:v[1]})}
async function newGroup(){const n=(prompt('اسم المجموعة (مثال: كتاكيت)')||'').trim().slice(0,30);if(!n)return null;const g={id:uid(),n,it:[]};grp.push(g);await saveGrp();stkUI();return g}
async function addToGroup(id,refs){const g=grp.find(x=>x.id===id);if(!g)return 0;let n=0;refs.forEach(r=>{if(!g.it.some(y=>rk(y)===rk(r))){g.it.push(refOf(r));n++}});await saveGrp();stkUI();return n}
// زر ملصق واحد (يُستعمل في الشريط وفي المعرض)
function stkBtn(o,big,gal){const x=el('button','si'+(o.e||o.i?'':' lb')+(big?' big':''));
 if(o.i){const im=el('img');im.alt='';image('stk:'+o.i).then(u=>im.src=u).catch(()=>{});x.append(im)}else x.textContent=o.e||o.l;
 if(o.c)x.style.background=o.c;x.setAttribute('aria-label',o.e||o.l||'ملصق');
 if(gal&&selMode){x.classList.toggle('sel',pick2.has(rk(o)));x.setAttribute('aria-pressed',pick2.has(rk(o)))}
 else x.setAttribute('aria-pressed',!!stk&&rk(stk)===rk(o));
 x.onclick=()=>{if(gal&&selMode){const k=rk(o);if(pick2.has(k))pick2.delete(k);else pick2.set(k,refOf(o));x.classList.toggle('sel',pick2.has(k));x.setAttribute('aria-pressed',pick2.has(k));gal.bar();return}
  stk=o.i?{i:o.i,ar:o.ar}:o;if(gal){closeSheet();if(tool!=='stk'){toolBefore=tool==='dp'?prevTool:tool;tool='stk';tools()}$('hint').textContent='اضغط على الصفحة لوضع الملصق'}else $('hint').textContent='';stkUI()};
 return x}
function stkUI(){const C=$('cats'),I=$('items');C.textContent=I.textContent='';
 const mk=(label,key,cls)=>{const x=el('button',cls);x.textContent=label;x.setAttribute('aria-pressed',key===cat);x.onclick=()=>{cat=key;stkUI()};C.append(x)};
 {const b=el('button','gal');b.textContent='⛶ معرض';b.onclick=()=>openGal(cat);C.append(b)}
 grp.forEach(g=>mk('⭐ '+g.n,'g:'+g.id,'gc'));
 Object.keys(STK).forEach(n=>mk(n,n));mk('مكتبتي','مكتبتي');
 {const m=el('button','lk');m.textContent='＋ مكتبات';m.onclick=()=>openLib(lib.length?'mine':'sets');C.append(m)}
 if(cat.startsWith('g:')&&!grp.some(g=>'g:'+g.id===cat))cat='مكتبتي';
 const a=listFor(cat);
 if(!a.length){const t=el('span','lnote');t.style.padding='8px';t.textContent=cat==='مكتبتي'?'مكتبتك فارغة. اضغط «＋ مكتبات» لتنزيل ملصقات':cat.startsWith('g:')?'المجموعة فارغة. افتح «⛶ معرض» ثم «☑ تحديد» وأضف ملصقات':'';I.append(t)}
 a.forEach(o=>I.append(stkBtn(o,false,null)))}
// المعرض: شبكة كبيرة لتصفح كل الملصقات والمجموعات، مع تحديد متعدد وإضافة إلى مجموعة
function openGal(c){gCat=c||cat;if(gCat.startsWith('g:')&&!grp.some(g=>'g:'+g.id===gCat))gCat='مكتبتي';selMode=false;pick2.clear();let showP=false,msg='';
 const top=el('div','ltabs gtop'),bar=el('div','gbar'),panel=el('div','gpanel'),note=el('p','lnote'),grid=el('div','lg lg2');
 openSheet([head('معرض الملصقات'),top,bar,panel,note,grid]);
 const api={bar:()=>{rBar();rNote()}};
 function rTop(){top.textContent='';const add=(l,k,cls)=>{const x=el('button',cls);x.textContent=l;x.setAttribute('aria-pressed',k===gCat);x.onclick=()=>{gCat=k;showP=false;msg='';all()};top.append(x)};
  grp.forEach(g=>add('⭐ '+g.n,'g:'+g.id,'gc'));Object.keys(STK).forEach(n=>add(n,n));add('مكتبتي ('+lib.length+')','مكتبتي');
  const nb=el('button','gc');nb.textContent='＋ مجموعة جديدة';nb.onclick=async()=>{const g=await newGroup();if(g){gCat='g:'+g.id;msg='تم إنشاء «'+g.n+'». حدّد ملصقات وأضفها إليها.';all()}};top.append(nb)}
 function rBar(){bar.textContent='';const b=(t,f,cls)=>{const x=el('button',cls||'');x.textContent=t;x.onclick=f;bar.append(x);return x};
  const isG=gCat.startsWith('g:');
  if(!selMode)b('☑ تحديد ملصقات',()=>{selMode=true;showP=false;msg='';all()},'main');
  else{b('إلغاء التحديد',()=>{selMode=false;pick2.clear();showP=false;all()});
   if(pick2.size){b('إضافة المحدد ('+pick2.size+') إلى مجموعة…',()=>{showP=!showP;rPanel()},'main');
    if(isG)b('إزالة المحدد من المجموعة',async()=>{const g=grp.find(x=>'g:'+x.id===gCat);g.it=g.it.filter(y=>!pick2.has(rk(y)));await saveGrp();msg='تمت الإزالة من «'+g.n+'»';pick2.clear();showP=false;stkUI();all()})}}
  if(isG){b('✎ تسمية',async()=>{const g=grp.find(x=>'g:'+x.id===gCat),n=(prompt('اسم المجموعة',g.n)||'').trim().slice(0,30);if(n){g.n=n;await saveGrp();stkUI();all()}});
   b('🗑 حذف المجموعة',async()=>{const g=grp.find(x=>'g:'+x.id===gCat);if(!confirm('حذف المجموعة «'+g.n+'»؟ (الملصقات نفسها تبقى في مكتبتي)'))return;grp=grp.filter(x=>x!==g);await saveGrp();gCat='مكتبتي';if(cat==='g:'+g.id)cat='مكتبتي';stkUI();all()})}
  b('＋ مكتبات وتنزيل',()=>openLib(lib.length?'mine':'sets'))}
 function rPanel(){panel.textContent='';if(!showP||!pick2.size)return;const t=el('p','lnote');t.textContent='اختر المجموعة التي تضيف إليها '+pick2.size+' ملصق:';const w=el('div','lchips');
  const done=async(g,n)=>{msg='أُضيف '+n+' ملصق إلى «'+g.n+'»';pick2.clear();selMode=false;showP=false;all()};
  grp.forEach(g=>{const x=el('button','gc');x.textContent='⭐ '+g.n+' ('+g.it.length+')';x.onclick=async()=>done(g,await addToGroup(g.id,[...pick2.values()]));w.append(x)});
  const nb=el('button','main');nb.textContent='＋ مجموعة جديدة';nb.onclick=async()=>{const g=await newGroup();if(g)done(g,await addToGroup(g.id,[...pick2.values()]))};w.append(nb);panel.append(t,w)}
 function rNote(){note.textContent=msg||(selMode?'اضغط الملصقات لتحديدها (يمكنك التنقل بين الأقسام والتحديد منها كلها). المحدد: '+pick2.size:'اضغط ملصقاً لاستخدامه، أو «☑ تحديد ملصقات» لتجميع ما تريد في مجموعة.')}
 function rGrid(){grid.textContent='';const a=listFor(gCat);if(!a.length){const t=el('p','lnote');t.textContent=gCat==='مكتبتي'?'مكتبتك فارغة. اضغط «＋ مكتبات وتنزيل».':'لا ملصقات هنا بعد. اضغط «☑ تحديد ملصقات» ثم تنقّل بين الأقسام وحدّد ما تريد.';grid.append(t)}a.forEach(o=>grid.append(stkBtn(o,true,api)))}
 function all(){rTop();rBar();rPanel();rNote();rGrid()}all()}


// ===== مكتبات الملصقات: تنزيل ملصقات طبية وبيطرية إلى مكتبتي لاستخدامها بدون إنترنت =====
// ===== مكتبات الملصقات: تنزيل ملصقات طبية وبيطرية إلى مكتبتي لاستخدامها بدون إنترنت =====
let lib=[];
const loadLib=()=>io('readonly',o=>o.get('stkLib')).then(v=>{lib=v||[];stkUI()}).catch(()=>{});
const saveLib=()=>io('readwrite',o=>o.put(lib,'stkLib')).catch(()=>tell2('تعذّر حفظ المكتبة'));
// الصور المنزّلة تُرسم من ذاكرة مؤقتة؛ عند أول استخدام تُحمَّل ثم تُعاد الرسم تلقائياً
const SI=new Map();
function getSI(id){let r=SI.get(id);if(r)return r.img;r={img:null};SI.set(id,r);
 image('stk:'+id).then(u=>{const m=new Image();m.onload=()=>{r.img=m;live.forEach(e=>{if(e.isConnected&&b)paint(e)})};m.src=u}).catch(()=>SI.delete(id));return null}
const CDN_OM='https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@15.0.0/color/svg/';
const omItem=(hex,t)=>({src:'openmoji:'+hex,th:CDN_OM+hex+'.svg',dl:CDN_OM+hex+'.svg',t,lbl:t,cr:'OpenMoji',lic:'CC BY-SA 4.0'});
const CHIPS=[['طب بيطري','veterinary'],['كلب وقط','dog cat veterinary'],['أبقار','cow cattle'],['أغنام وماعز','sheep goat'],['دواجن','poultry chicken'],['خيل','horse anatomy'],['خنازير','pig'],['أرانب','rabbit'],['طيور','bird'],['أسماك','fish aquarium'],['تشريح','anatomy'],['هيكل عظمي','skeleton bones'],['أسنان','dental teeth'],['قلب','heart anatomy'],['كلية وكبد','kidney liver'],['أدوات جراحية','surgical instruments'],['سماعة طبية','stethoscope'],['حقنة وتطعيم','syringe vaccine'],['أدوية وكبسولات','pills capsule'],['مختبر','laboratory microscope'],['فيروس وبكتيريا','virus bacteria'],['طفيليات','parasite tick flea'],['أشعة','x-ray'],['مستشفى','hospital'],['طبيب وممرض','doctor nurse'],['طبي لطيف','cute medical'],['بيطري لطيف','cute veterinary cartoon']];
const MIME={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml'};
async function getBlob(url){const n=NP();
 if(n&&n.CapacitorHttp){const r=await n.CapacitorHttp.get({url,responseType:'blob'});if(r.status!==200)throw new Error('HTTP '+r.status);if(String(r.data).length>12e6)throw new Error('الصورة كبيرة جداً');
  const bin=atob(r.data),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);
  const ext=((url.split('?')[0].match(/\.(\w+)$/)||[])[1]||'').toLowerCase(),h=r.headers||{};return new Blob([u],{type:MIME[ext]||h['Content-Type']||h['content-type']||'image/png'})}
 const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);return r.blob()}
// يحوّل أي صورة (SVG أو PNG أو JPG...) إلى PNG بحد أقصى 512 بكسل مع الحفاظ على الشفافية
async function toPng(blob){const S=512;let svg=/svg/.test(blob.type);
 if(!svg){const head=await blob.slice(0,300).text();svg=/<svg[\s>]/.test(head)}
 if(svg){let t=await blob.text();t=t.replace(/<svg\b([^>]*)>/,(m,a)=>{const vb=(a.match(/viewBox="([^"]+)"/)||[])[1];let w=(a.match(/\swidth="([\d.]+)/)||[])[1],h=(a.match(/\sheight="([\d.]+)/)||[])[1];
   if(!w||!h){const v=vb?vb.split(/[\s,]+/).map(Number):[0,0,S,S];w=v[2]||S;h=v[3]||S}return'<svg'+a.replace(/\s(width|height)="[^"]*"/g,'')+' width="'+w+'" height="'+h+'">'});blob=new Blob([t],{type:'image/svg+xml'})}
 const u=URL.createObjectURL(blob);try{const m=new Image();m.src=u;await m.decode();const w=m.naturalWidth||S,h=m.naturalHeight||S,k=S/Math.max(w,h),c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(m,0,0,c.width,c.height);
  const out=await new Promise(ok=>c.toBlob(ok,'image/png'));if(!out)throw new Error('تعذّر تحويل الصورة');return{blob:out,ar:c.width/c.height}}finally{URL.revokeObjectURL(u)}}
async function addToLib(m){const old=lib.find(x=>x.src===m.src);if(old)return old;
 const{blob,ar}=await toPng(await getBlob(m.dl)),id=uid();mem['stk:'+id]=blob;await io('readwrite',o=>o.put(blob,'stk:'+id));
 const it={id,t:(m.t||'').slice(0,80),cr:(m.cr||'').slice(0,120),lic:m.lic||'',src:m.src,ar:Math.round(ar*1000)/1000,time:Date.now()};lib.unshift(it);await saveLib();stkUI();return it}
async function searchWiki(q,pg=0){const j=await getJson('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=24&gsroffset='+pg*24+'&gsrsearch='+encodeURIComponent(q+' filetype:drawing')+'&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=512');
 return Object.values((j.query&&j.query.pages)||{}).filter(p=>p.imageinfo&&p.imageinfo[0]).sort((a,c)=>a.index-c.index).map(p=>{const i=p.imageinfo[0],e=i.extmetadata||{};
  return{src:i.descriptionurl||i.url,th:i.thumburl||i.url,dl:i.thumburl||i.url,t:p.title.replace(/^File:/,'').replace(/\.\w+$/,''),cr:((e.Artist||{}).value||'').replace(/<[^>]*>/g,'').trim(),lic:(e.LicenseShortName||{}).value||''}})}
async function searchOV(q,pg=0){const j=await getJson('https://api.openverse.org/v1/images/?q='+encodeURIComponent(q)+'&category=illustration&license=cc0,pdm,by,by-sa&page_size=24&page='+(pg+1));
 return(j.results||[]).map(r=>{const ok=/^(png|svg)$/i.test(r.filetype||'');return{src:r.foreign_landing_url||r.url,th:r.thumbnail||r.url,dl:ok?r.url:(r.thumbnail||r.url),t:r.title||q,cr:r.creator||'',lic:(r.license||'').toUpperCase()+(r.license_version?' '+r.license_version:'')}})}
const lsay=t=>{tell2(t);if(lm)lm.textContent=t};
// يضيف الملصق إلى مكتبتي، وإلى المجموعة المختارة للتنزيل إن وُجدت
function libCard(m){const inLib=()=>lib.some(x=>x.src===m.src),c=el('button','lc'),im=el('img');im.loading='lazy';im.alt=m.t||'';im.src=m.th;im.onerror=()=>{c.style.opacity='.35'};c.append(im);
 const ck=el('i','ck');c.append(ck);const mark=()=>{ck.textContent=inLib()?'✓':'+';c.classList.toggle('in',inLib())};mark();
 if(m.lbl||m.lic){const l=el('span','lic');l.textContent=m.lbl||m.lic;c.append(l)}
 c.onclick=async()=>{let it=lib.find(x=>x.src===m.src);
  if(it){if(dlG){const n=await addToGroup(dlG,[{i:it.id,ar:it.ar}]);lsay(n?'أُضيف إلى المجموعة «'+gName('g:'+dlG)+'»':'موجود في المجموعة')}else lsay('هذا الملصق في مكتبتك');return}
  ck.textContent='…';try{it=await addToLib(m);if(dlG)await addToGroup(dlG,[{i:it.id,ar:it.ar}]);mark();lsay(dlG?'تمت الإضافة إلى «'+gName('g:'+dlG)+'»':'تمت الإضافة إلى مكتبتي')}catch(e){mark();lsay('تعذّر التنزيل ('+((e&&e.message)||'خطأ')+'). جرّب ملصقاً آخر')}};return c}
// اختيار المجموعة التي تذهب إليها التنزيلات
function grpPick(tab){const w=el('div','gpick'),s=el('label');s.textContent='أضف ما أنزّله إلى: ';const sel=el('select');sel.setAttribute('aria-label','مجموعة التنزيل');
 [['','مكتبتي فقط']].concat(grp.map(g=>[g.id,'⭐ '+g.n]),[['__new','＋ مجموعة جديدة…']]).forEach(([v,n])=>{const o=el('option');o.value=v;o.textContent=n;sel.append(o)});
 if(!grp.some(g=>g.id===dlG))dlG='';sel.value=dlG;
 sel.onchange=async()=>{if(sel.value==='__new'){const g=await newGroup();dlG=g?g.id:'';openLib(tab)}else dlG=sel.value};s.append(sel);w.append(s);return w}
async function dlAll(name,btn){const items=CAT[name].map(([h,t])=>omItem(h,t));let g=grp.find(x=>x.id===dlG);
 if(!g){g=grp.find(x=>x.n===name);if(!g){g={id:uid(),n:name,it:[]};grp.push(g);await saveGrp()}dlG=g.id}
 const q=items.slice();let done=0,fail=0;btn.disabled=true;
 const worker=async()=>{while(q.length){const m=q.shift();try{const it=await addToLib(m);await addToGroup(g.id,[{i:it.id,ar:it.ar}])}catch(_){fail++}done++;btn.textContent='جارٍ التنزيل '+done+'/'+items.length}};
 await Promise.all([worker(),worker(),worker(),worker()]);
 tell2('تم تنزيل '+(items.length-fail)+' ملصق إلى «'+g.n+'»'+(fail?' (تعذّر '+fail+')':''));openLib('sets')}
function openLib(tab='sets'){const body=el('div','lbody'),tabs=el('div','ltabs');lm=el('p','lmsg');
 [['sets','مجموعات جاهزة'],['find','بحث في الإنترنت'],['mine','مكتبتي ('+lib.length+')']].forEach(([k,n])=>{const x=el('button');x.textContent=n;x.setAttribute('aria-pressed',k===tab);x.onclick=()=>openLib(k);tabs.append(x)});
 const gb=el('button','gc');gb.textContent='⛶ المعرض والمجموعات';gb.onclick=()=>openGal(cat);tabs.append(gb);
 openSheet([head('مكتبات الملصقات'),tabs,lm,body]);
 if(tab==='sets'){const names=Object.keys(CAT);if(!CAT[omCat])omCat=names[0];
  const n=el('p','lnote');n.textContent='ملصقات OpenMoji (رخصة CC BY-SA 4.0). اضغط الملصق لتنزيله إلى مكتبتك، أو «تنزيل القسم كاملاً» لإضافته كمجموعة دفعة واحدة.';
  const chips=el('div','ltabs');names.forEach(k=>{const x=el('button');x.textContent=k;x.setAttribute('aria-pressed',k===omCat);x.onclick=()=>{omCat=k;openLib('sets')};chips.append(x)});
  const all=el('button','main');all.textContent='⬇ تنزيل قسم «'+omCat+'» كاملاً ('+CAT[omCat].length+')';all.onclick=()=>dlAll(omCat,all);
  const g=el('div','lg');CAT[omCat].forEach(([hex,t])=>g.append(libCard(omItem(hex,t))));body.append(n,grpPick('sets'),chips,all,g)}
 else if(tab==='find'){const row=el('div','lsr'),inp=el('input');inp.type='search';inp.placeholder='ابحث: كلب، أبقار، تشريح، syringe...';inp.setAttribute('aria-label','بحث عن ملصقات');
  const go=el('button','main');go.textContent='بحث';row.append(inp,go);const chips=el('div','lchips'),out=el('div','lres');let curQ='',pg=0,gridEl=null,moreBtn=null;
  CHIPS.forEach(([n,q])=>{const x=el('button');x.textContent=n;x.onclick=()=>{inp.value=n;run(q)};chips.append(x)});
  const nt=el('p','lnote');nt.textContent='النتائج من Wikimedia Commons وOpenverse بتراخيص مفتوحة. يظهر الترخيص على كل ملصق، وتُحفظ بيانات صاحب العمل مع الملصق.';
  async function run(q0,more){let q=more?curQ:(q0||inp.value).trim();if(!q)return;if(!more){out.textContent='جارٍ البحث…';pg=0;gridEl=null}else if(moreBtn){moreBtn.disabled=true;moreBtn.textContent='جارٍ التحميل…'}
   if(!more){try{if(isAr(q)){try{q=await translate(q,'en')}catch(_){}}}catch(_){}curQ=q}
   const[a,c]=await Promise.allSettled([searchWiki(q,pg),searchOV(q,pg)]),res=[],A=a.value||[],C=c.value||[];for(let k=0;k<Math.max(A.length,C.length);k++){if(A[k])res.push(A[k]);if(C[k])res.push(C[k])}
   if(!more)out.textContent='';
   if(!res.length){if(moreBtn){moreBtn.remove();moreBtn=null}if(!more)out.textContent=(a.status==='rejected'&&c.status==='rejected')?'تعذّر الاتصال بمواقع الملصقات. تأكد من الإنترنت (وتعمل أفضل داخل تطبيق الأندرويد).':'لا نتائج لـ «'+q+'». جرّب كلمة أخرى.';else lsay('لا مزيد من النتائج');return}
   if(!gridEl){gridEl=el('div','lg');out.append(gridEl)}res.forEach(m=>gridEl.append(libCard(m)));pg++;
   if(moreBtn)moreBtn.remove();moreBtn=el('button','main');moreBtn.textContent='عرض المزيد';moreBtn.onclick=()=>run(null,true);out.append(moreBtn)}
  go.onclick=()=>run();inp.onkeydown=e=>{if(e.key==='Enter')run()};body.append(row,grpPick('find'),chips,nt,out)}
 else{if(!lib.length){const n=el('p','lnote');n.textContent='مكتبتك فارغة. نزّل ملصقات من «مجموعات جاهزة» أو «بحث في الإنترنت».';body.append(n);return}
  const n=el('p','lnote');n.textContent='ملصقاتك محفوظة في الجهاز وتعمل بدون إنترنت. اضغط الملصق لاستخدامه. لتجميعها: «⛶ المعرض والمجموعات» ← «☑ تحديد ملصقات».';
  const fl=el('div','ltabs');[['','الكل']].concat(grp.map(g=>[g.id,'⭐ '+g.n])).forEach(([k,nm])=>{const x=el('button');x.textContent=nm;x.setAttribute('aria-pressed',k===mineG);x.onclick=()=>{mineG=k;openLib('mine')};fl.append(x)});
  if(!grp.some(g=>g.id===mineG))mineG='';const gg=grp.find(g=>g.id===mineG),shown=gg?lib.filter(it=>gg.it.some(r=>r.i===it.id)):lib;
  const g=el('div','lg'),info=el('p','lnote');body.append(n,fl,g,info);
  if(!shown.length)info.textContent='لا ملصقات في هذه المجموعة بعد.';
  shown.forEach(it=>{const c=el('div','lc own'),im=el('img');image('stk:'+it.id).then(u=>im.src=u);im.alt=it.t;
   const use=el('button','lu');use.setAttribute('aria-label','استخدام '+it.t);use.append(im);use.onclick=()=>{stk={i:it.id,ar:it.ar};cat='مكتبتي';stkUI();closeSheet();$('hint').textContent='اضغط على الصفحة لوضع الملصق'};
   const del=el('button','ld');del.textContent='✕';del.setAttribute('aria-label','حذف من مكتبتي');del.onclick=async()=>{if(!confirm('حذف «'+it.t+'» من مكتبتي؟ (الملصقات الموضوعة في الدفاتر تبقى كما هي)'))return;lib=lib.filter(x=>x.id!==it.id);grp.forEach(g=>{g.it=g.it.filter(r=>r.i!==it.id)});if(stk&&stk.i===it.id)stk=null;await saveLib();await saveGrp();stkUI();openLib('mine')};
   const inf=el('button','li2');inf.textContent='ⓘ';inf.setAttribute('aria-label','المصدر والترخيص');inf.onclick=()=>{info.textContent=(it.t||'')+(it.cr?' — '+it.cr:'')+(it.lic?' — '+it.lic:'')};c.append(use,del,inf);g.append(c)})}}

function pick(v){if(te&&tool==='txt'){te.k.c=v;layoutText();refreshBar()}if(tool==='sel'){hiColor=v;return tools()}if(tool==='er'||tool==='hand'||tool==='stk')tool='pen';color=v;if(tool==='hi')hiColor=v;else penColor=v;tools()}
function tools(){const base=tool==='dp'?prevTool:tool,dr=base==='pen'||base==='brush'||base==='hi'||base==='shp'||base==='txt';
 document.querySelectorAll('[data-t]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.t===base));
 [...$('colors').children].forEach(e=>e.setAttribute('aria-pressed',e.dataset.c===color));
 document.querySelectorAll('.szb').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v===$('size').value));
 $('dp').setAttribute('aria-pressed',tool==='dp');$('straight').hidden=base!=='hi';$('smarthi').hidden=base!=='hi';$('glowhi').hidden=base!=='hi';$('glowhi').setAttribute('aria-pressed',glowHighlighter);
 $('opts').hidden=!((dr&&base!=='pen'&&base!=='brush')||base==='er'||base==='stk');$('r3').style.display=$('opts').hidden?'none':'';$('cgrp').hidden=$('dp').hidden=!dr;$('stkbar').hidden=base!=='stk';$('shpbar').hidden=base!=='shp';if(base!=='txt'&&te)commitText();if(base!=='stk'&&ske)endStk();$('sizes').hidden=$('adj').hidden=base==='txt';if(base==='txt')$('size').hidden=true;document.querySelectorAll('.shb').forEach(e=>e.setAttribute('aria-pressed',e.dataset.sh===shp));mode()}
let toolBefore='hand';
let glowHighlighter=false;
document.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{if((e.dataset.t==='txt'||e.dataset.t==='stk')&&tool!==e.dataset.t)toolBefore=tool==='dp'?prevTool:tool;if(e.dataset.t==='sel'&&tool!=='sel')before=tool;tool=e.dataset.t;if(tool==='pen'||tool==='brush'||tool==='shp'||tool==='txt')color=penColor;if(tool==='hi'||tool==='sel')color=hiColor;tools();if(tool==='stk'&&!stk)$('hint').textContent='اختر ملصقًا ثم اضغط على الصفحة';else if(tool==='txt')$('hint').textContent='اضغط على الصفحة لإضافة نص. اسحبه من المقبض العلوي حتى إلى صفحة أخرى، واضغط في أي مكان لتثبيته';else if(tool==='shp')$('hint').textContent='اسحب على الصفحة لرسم الشكل'});
document.querySelectorAll('.szb').forEach(e=>e.onclick=()=>{$('size').value=e.dataset.v;tools()});
$('size').oninput=tools;$('adj').onclick=()=>{$('size').hidden=!$('size').hidden};$('glowhi').onclick=()=>{glowHighlighter=!glowHighlighter;tools()};
$('dp').onclick=()=>{if(tool==='dp')tool=prevTool;else{prevTool=tool;tool='dp'}tools();if(tool==='dp')$('hint').textContent='اضغط على الصفحة لأخذ لون منها'};
$('addPhotoTool').onclick=()=>$('gal').click();
$('grab').onclick=()=>$('col').click();$('col').onclick=()=>{const m=$('ed').classList.toggle('min');$('col').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(m?'M6 9l6 6 6-6':'M6 15l6-6 6 6')+'"/></svg>'};
$('eye').onclick=()=>{ro=!ro;$('eye').setAttribute('aria-pressed',ro);$('ed').classList.toggle('read',ro);if(ro){beforeRo=tool==='dp'?prevTool:tool;tool='hand'}else tool=beforeRo==='hand'?'pen':beforeRo;color=tool==='hi'?hiColor:penColor;tools()};
$('pgs').onclick=()=>{const g=el('div','pgrid');b.pages.forEach((_,n)=>{const x=el('button','pgb'+(n===i?' cur':''));x.textContent=n+1;x.onclick=()=>{closeSheet();go(n)};g.append(x)});
 const a=el('button','li');a.textContent='+ إضافة صفحة بعد الحالية';a.onclick=()=>{closeSheet();$('addPage').click()};openSheet([head('الصفحات'),g,a])};
$('menu').addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#penOnly'))menu(false)});
stkUI();
tools();
const r=indexedDB.open('daftari',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');
r.onsuccess=()=>{db=r.result;loadLib();loadGrp();const g=db.transaction('d').objectStore('d').get('books');g.onsuccess=()=>{books=g.result||[];library()}};
r.onerror=()=>{say('الحفظ غير متاح في هذا المتصفح.');library()};


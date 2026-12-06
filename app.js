const $=id=>document.getElementById(id),W=1200,H=1600;
let shp='rect',pend=null,te=null,tap=null;let db,books=[],b,i=0,tool='hand',color='#111827',penColor=color,hiColor='#facc15',s=null,glide=0,pan=null,zoom=1;
const page=()=>b.pages[i],newPage=(bg='lined')=>({bg,s:[]}),say=t=>$('msg').textContent=t;
let saving=0;function store(){if(b)b.t=Date.now();clearTimeout(saving);saving=setTimeout(flush,400)}
addEventListener('pagehide',()=>{commitText();saving&&flush()});document.addEventListener('visibilitychange',()=>{if(document.hidden){commitText();saving&&flush()}});
function flush(){clearTimeout(saving);saving=0;if(!db)return say('الحفظ غير متاح في هذا المتصفح.');const t=db.transaction('d','readwrite');t.objectStore('d').put(books,'books');t.onerror=t.onabort=()=>alert('تعذّر الحفظ. خذ نسخة احتياطية.')}

// ===== المكتبة: مجلدات + دفاتر + مفضلة + محذوفات =====
let cur=null,filt='all';
// جمل الترحيب: تتغير في كل مرة يُفتح فيها التطبيق. الرقم بجانب كل جملة هو وزنها (احتمال ظهورها)؛ الجمل القديمة وزنها أعلى من الجديدة.
const PHRASES=[['انت احلى بطوط',4],['دنفوشي',4],['أنتِ غيمةٌ ماطرةٌ، وشتاءٌ جميلٌ',1],['بيضاءُ كالقمر',1],['أميرةُ الثلج',1],['جميلةُ العينين',1],['الملكةُ الحسناءُ',1],['الجَنَّةُ والنَّارُ',1]];
let phrase=PHRASES[0][0];
try{let last=-1;try{last=parseInt(localStorage.getItem('daftari-phrase'))}catch(_){}
 const c=PHRASES.map((x,i)=>i).filter(i=>i!==last),tot=c.reduce((t,i)=>t+PHRASES[i][1],0);let r=Math.random()*tot,k=c[c.length-1];
 for(const i of c){r-=PHRASES[i][1];if(r<0){k=i;break}}
 phrase=PHRASES[k][0];try{localStorage.setItem('daftari-phrase',k)}catch(_){}}catch(_){}
// الترحيب حسب الوقت: صباحًا من 5:00 إلى 11:59، وما عدا ذلك مساءً
const greeting=()=>{const h=new Date().getHours();return h>=5&&h<12?'صباحو عيونك الحلوات':'مساؤو'};
const uid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36);
const fo=id=>books.find(y=>y.folder&&y.id===id),nIn=id=>books.filter(y=>!y.folder&&!y.del&&y.f===id).length;
const ar=n=>n.toLocaleString('ar-EG'),fmt=t=>t?new Date(t).toLocaleString('ar-EG',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'';
const sv=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
const ic={dots:sv('<path d="M5 12h.01M12 12h.01M19 12h.01"/>'),x:sv('<path d="M6 6l12 12M18 6L6 18"/>'),
 file:sv('<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/>'),draw:sv('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7.5 15c2.5-6 4-7 5-5s2 2.5 4-1"/>'),
 cam:sv('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),scan:sv('<path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M9 8h6v8H9z"/>'),
 gal:sv('<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4.5 4.5"/>'),folder:sv('<path d="M3.5 7a2 2 0 012-2h4l2 2.5h7a2 2 0 012 2V17a2 2 0 01-2 2h-13a2 2 0 01-2-2z"/>')};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const sw=$('sheetwrap'),sh=$('sheet');
function closeSheet(){sw.hidden=true;sh.textContent=''}
function openSheet(n){sh.textContent='';sh.append(...n);sw.hidden=false}
$('scrim').onclick=closeSheet;addEventListener('keydown',e=>{if(e.key==='Escape'&&!sw.hidden)closeSheet()});
function head(title){const h=el('div','sh-h'),x=el('button','round',ic.x),t=el('b');x.setAttribute('aria-label','إغلاق');x.onclick=closeSheet;t.textContent=title;h.append(x,t,el('span','sp'));return h}
function menuSheet(title,rows){const l=el('div','list');rows.forEach(([n,fn,bad])=>{const r=el('button','li'+(bad?' bad':'')),t=el('b');t.textContent=n;r.append(t);r.onclick=()=>{closeSheet();fn()};l.append(r)});openSheet([head(title),l])}
function startSheet(){
 const tile=(i,n,sub,fn)=>{const t=el('button','tile',i),s=el('span');s.textContent=n;t.append(s);if(sub){const m=el('small');m.textContent=sub;t.append(m)}t.onclick=()=>{closeSheet();fn()};return t};
 const tiles=el('div','tiles');tiles.append(tile(ic.file,'ملف ومستند','PDF',()=>$('pdf').click()),tile(ic.draw,'لوحة رسم','',newNote));
 const l=el('div','list'),row=(i,n,sub,fn)=>{const r=el('button','li',i),t=el('b'),m=el('small');t.textContent=n;m.textContent=sub;r.prepend(t,m);r.onclick=()=>{closeSheet();fn()};l.append(r)};
 row(ic.cam,'التقاط صورة','التقط صورة فورًا',()=>$('cam').click());row(ic.scan,'مسح','امسح الأوراق والمستندات ضوئيًا',()=>$('scan').click());row(ic.gal,'المعرض','أضف صورة من معرضك',()=>$('gal').click());
 if(!cur){l.append(el('div','hr'));row(ic.folder,'مجلد جديد','نظّم دفاترك بلون أو تصميم تختاره',newFolder)}
 openSheet([head('لنبدأ'),tiles,l])}
function newNote(){const n={id:uid(),name:'دفتر '+(books.filter(x=>!x.folder).length+1),pages:[newPage('blank')],f:cur,t:Date.now()};books.unshift(n);store();open(n)}
const FC=[['#5694f7','#639eff','أزرق'],['#ff7ac6','#ff93d1','وردي'],['#a06bff','#b388ff','بنفسجي'],['#34d399','#4ade80','أخضر'],['#fb923c','#fdba74','برتقالي'],['#f87171','#fca5a5','أحمر'],['#2dd4bf','#5eead4','تركوازي'],['#facc15','#fde047','أصفر']];
const FI=window.FI_DATA,FIN=['قطة سوداء','كتكوت','بطة','باندا','كلب شيبا','أرنب','قط برتقالي','خروف','بطريق','هاسكي','بقرة','ضفدع','خفاش','تنين','ثعلب','قطة رمادية','قطة سوداء بفيونكة','بطة بفيونكة','كتكوت بفيونكة','باندا بفيونكة','شيبا بفيونكة','أرنب بفيونكة','قط برتقالي بفيونكة','خروف بفيونكة','بطريق بفيونكة','خفاش بفيونكة','تنين بفيونكة','ثعلب بفيونكة'];
// حركة كل حيوان: [مركز س%, مركز ص%, نصف عرض%, نصف ارتفاع%, نوع الحركة, المدة بالثواني]
const FM=[[52,30,33,30,'fnod',3.6],[50,32,30,30,'fpeeks',3.6],[52,32,28,32,'fnod',3.2],[57,32,30,33,'fbreath',3.8],[48,36,32,28,'fpeek',2.2],[52,30,28,34,'fbreath',3],[52,34,32,28,'fnod',3.4],[55,34,32,30,'fbreath',4],[50,33,28,34,'fnod',2.8],[55,32,28,32,'fbreath',3.3],[55,32,30,30,'fnod',4],[56,34,30,32,'fpeek',2.6],[50,40,32,26,'fbreath',3.1],[55,35,32,28,'fnod',3.7],[52,36,30,30,'fpeek',2.5],[60,34,30,30,'fbreath',3.5],[54, 22, 27, 24, 'fbreath', 3.6],[58, 28, 26, 27, 'fnod', 3],[54, 22, 24, 24, 'fpeeks', 3.6],[48, 24, 27, 26, 'fbreath', 3.9],[54, 28, 25, 24, 'fnod', 2.9],[55, 26, 22, 28, 'fpeek', 3.4],[52, 28, 24, 25, 'fbreath', 3.3],[53, 28, 27, 25, 'fbreath', 4],[55, 26, 25, 26, 'fpeek', 3.2],[53,28,25,26,'fbreath',3.5],[53, 28, 25, 25, 'fnod', 3.1],[54, 28, 25, 26, 'fpeek', 3.7]];
function fcol(x,e){const c=FC[x.fc]||FC[0];e.style.setProperty('--f1',c[0]);e.style.setProperty('--f2',c[1])}
function folderDlg(title,name,fc,cb,ic){const inp=el('input');inp.value=name;inp.dir='auto';inp.setAttribute('aria-label','اسم المجلد');inp.style.cssText='width:100%;margin-bottom:16px';
 const row=el('div','row');row.style.cssText='justify-content:center;gap:8px;margin-bottom:18px';let pick=fc,pi=ic||0;
 const sws=FC.map((c,n)=>{const bt=el('button','sw');bt.style.cssText='background:'+c[0]+';width:34px;height:34px;min-height:34px';bt.setAttribute('aria-label',c[2]);bt.setAttribute('aria-pressed',!pi&&n===pick);bt.onclick=()=>{pick=n;pi=0;mark()};row.append(bt);return bt});
 const grid=el('div','fgrid'),pics=FI.map((u,n)=>{if(n===16){const lb=el('div','flab');lb.style.gridColumn='1/-1';lb.textContent='تصاميم بفيونكة';lb.style.margin='6px 4px 0';grid.append(lb)}const bt=el('button','fp'),im=document.createElement('img');im.src=u;im.alt='';im.loading='lazy';bt.append(im);bt.setAttribute('aria-label',FIN[n]);bt.setAttribute('aria-pressed',pi===n+1);bt.onclick=()=>{pi=n+1;mark()};grid.append(bt);return bt});
 function mark(){sws.forEach((z,m)=>z.setAttribute('aria-pressed',!pi&&m===pick));pics.forEach((z,m)=>z.setAttribute('aria-pressed',pi===m+1))}
 const l1=el('div','flab'),l2=el('div','flab');l1.textContent='الألوان';l2.textContent='التصاميم';
 const ok=el('button','main');ok.textContent='حفظ';ok.style.cssText='width:100%;min-height:52px;border-radius:26px';
 const done=()=>{closeSheet();cb(inp.value.trim()||name,pick,pi)};ok.onclick=done;inp.onkeydown=e=>{if(e.key==='Enter')done()};
 openSheet([head(title),inp,l1,row,l2,grid,ok]);inp.focus();inp.select()}
function newFolder(){folderDlg('مجلد جديد','مجلد '+(books.filter(x=>x.folder).length+1),0,(n,c,i)=>{const f={id:uid(),folder:true,name:n,fc:c,t:Date.now()};if(i)f.ic=i;books.unshift(f);store();library()})}
function moveSheet(x){const r=[];if(x.f)r.push(['الرئيسية',()=>{delete x.f;store();library()}]);books.filter(y=>y.folder&&!y.del&&y.id!==x.f).forEach(y=>r.push([y.name,()=>{x.f=y.id;store();library()}]));menuSheet('نقل إلى',r)}
function itemMenu(x){const r=[];
 if(x.del){r.push(['استعادة',()=>{delete x.del;store();library()}],['حذف نهائي',()=>{if(!confirm('حذف نهائي؟ لا يمكن التراجع.'))return;books=books.filter(y=>y!==x&&!(x.folder&&y.f===x.id));store();library()},1])}
 else{r.push(['إعادة تسمية',()=>{const n=prompt('الاسم',x.name);if(n&&n.trim()){x.name=n.trim();store();library()}}],[x.fav?'إزالة من المفضلة':'إضافة إلى المفضلة',()=>{x.fav=!x.fav;store();library()}]);
  if(x.folder)r.push(['الشكل والاسم',()=>folderDlg('تعديل المجلد',x.name,x.fc||0,(n,c,i)=>{x.name=n;x.fc=c;if(i)x.ic=i;else delete x.ic;store();library()},x.ic)]);
   if(!x.folder&&(x.f||books.some(y=>y.folder&&!y.del)))r.push(['نقل إلى…',()=>moveSheet(x)]);
  r.push(['حذف',()=>{if(!confirm(x.folder?'نقل المجلد وما بداخله إلى المحذوفات؟':'نقل الدفتر إلى المحذوفات؟'))return;x.del=Date.now();store();library()},1])}
 menuSheet(x.name,r)}
const thumbs=new Map();let lt=0;
async function thumb(x){const key=x.id+':'+(x.t||0)+':'+x.pages.length;if(thumbs.has(key))return thumbs.get(key);
 try{const r=await io('readonly',o=>o.get('th:'+x.id));if(r&&r.k===key){thumbs.set(key,r.u);return r.u}}catch(_){}
 const p=x.pages[0],o=document.createElement('canvas');o.width=300;o.height=400;const q=o.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,300,400);
 q.save();q.scale(.25,.25);if(p.img){const m=new Image();m.src=await image(p.img);await m.decode();q.drawImage(m,0,0,W,H)}else ruled(q,p.bg);q.restore();
 const l=document.createElement('canvas');l.width=300;l.height=400;const t=l.getContext('2d');t.scale(.25,.25);p.s.forEach(k=>draw(t,k));q.drawImage(l,0,0);
 const u=o.toDataURL('image/jpeg',.8);thumbs.set(key,u);io('readwrite',z=>z.put({k:key,u},'th:'+x.id)).catch(()=>{});return u}
function library(){
 books.forEach(x=>{if(!x.id)x.id=uid()});
 if(cur&&(!fo(cur)||fo(cur).del))cur=null;
 const q=$('q').value.trim(),L=$('books'),fol=cur&&fo(cur);L.textContent='';
 const list=books.filter(x=>{if(q&&!x.name.includes(q))return false;if(filt==='trash')return!!x.del;if(x.del)return false;const p=x.f&&fo(x.f);if(p&&p.del)return false;if(filt==='fav')return!!x.fav;if(q)return true;return cur?x.f===cur:!p}).sort((a,z)=>!!z.folder-!!a.folder);
 $('gt').textContent=fol?fol.name:filt==='fav'?'المفضلة':filt==='trash'?'المحذوفات':greeting();
 $('gs').textContent=fol?'مجلد':filt==='all'?phrase:'';
 $('fback').hidden=!fol;
 document.querySelectorAll('#chips button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.f===filt));
 if(!list.length){const p=el('p','empty');p.textContent=q?'لا توجد نتائج.':filt==='trash'?'سلة المحذوفات فارغة.':filt==='fav'?'لم تضف شيئًا إلى المفضلة.':'لا توجد عناصر بعد. اضغط + للبدء.';L.append(p);return}
 const pend=[];
 list.forEach(x=>{const e=el('div',x.folder?'fold':'note'),d=el('button','dots',ic.dots);e.tabIndex=0;e.setAttribute('role','button');d.setAttribute('aria-label','خيارات');
  d.onclick=ev=>{ev.stopPropagation();itemMenu(x)};
  if(x.folder){e.dataset.fid=x.id;fcol(x,e);const h=el('div','fh'),c=el('span'),n=el('b','fn'),k=nIn(x.id);c.textContent=ar(k)+' '+(k===1?'عنصر':'عناصر');n.textContent=(x.fav?'★ ':'')+x.name;h.append(d,c);
   if(x.ic>=1&&x.ic<=FI.length){e.classList.add('pic');const m=FM[x.ic-1],z=el('div','fz'),w=el('div','fw'),a=document.createElement('img'),b=document.createElement('img');a.alt=b.alt='';a.src=b.src=FI[x.ic-1];a.draggable=b.draggable=false;b.className='fa';
    b.style.cssText='--cx:'+m[0]+'%;--cy:'+m[1]+'%;--rx:'+m[2]+'%;--ry:'+m[3]+'%;--py:'+(m[1]+m[3]*.6)+'%;--an:'+m[4]+';--du:'+m[5]+'s;--dl:-'+(Math.random()*m[5]).toFixed(2)+'s';w.append(a,b);z.append(w);e.append(z)}
   e.append(h,n)}
  else{const h=el('div','nh'),t=el('div','nt'),m=el('small'),n=el('b'),im=el('div','np'),pic=document.createElement('img');m.dir=n.dir='auto';m.textContent=(x.fav?'★ ':'')+fmt(x.t);n.textContent=x.name;pic.alt='';t.append(m,n);h.append(d,t);im.append(pic);e.append(h,im);pend.push([x,pic])}
  const go=()=>{if(x.del)return itemMenu(x);if(x.folder){cur=x.id;filt='all';$('q').value='';library();$('lib').scrollTo(0,0)}else open(x)};
  e.onclick=()=>{if(Date.now()-dragEnd<500)return;go()};e.onkeydown=ev=>{if(ev.key==='Enter')go()};if(!x.folder&&!x.del)holdDrag(e,x);L.append(e)});
 const tok=++lt,qu=[...pend];[0,1,2].forEach(async()=>{for(let a;a=qu.shift();){try{const u=await thumb(a[0]);if(tok!==lt)return;a[1].src=u}catch(_){}}})}
function open(x){try{window.TMStats&&TMStats.seen(x)}catch(_){}commitText();endStk();b=x;i=0;sel=null;tool='hand';tools();$('lib').hidden=true;$('ed').hidden=false;$('name').value=b.name;zoom=1;b.pages.slice(0,4).forEach(p=>{if(p.img)image(p.img).catch(()=>{})});render();$('view').scrollTo(0,0)}
function close(){commitText();endStk();b=null;$('ed').hidden=true;$('lib').hidden=false;library()}
function ruled(g,bg){g.strokeStyle=g.fillStyle='#c3cede';g.lineWidth=1.5;
 for(let y=80;y<H;y+=60){if(bg==='lined'||bg==='grid'){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}if(bg==='dots')for(let a=60;a<W;a+=60)g.fillRect(a-2,y-2,4,4)}
 if(bg==='grid')for(let a=60;a<W;a+=60){g.beginPath();g.moveTo(a,0);g.lineTo(a,H);g.stroke()}}

// draw one stroke; highlighter is a single path so its transparency stays even
function shpDraw(g,k){const a=k.p[0],q=k.p[1]||a,x=a[0],y=a[1],u=q[0],v=q[1];g.save();g.lineCap=g.lineJoin='round';g.strokeStyle=k.c;g.lineWidth=k.w;g.beginPath();
 if(k.sh==='rect')g.rect(x,y,u-x,v-y);else if(k.sh==='ell')g.ellipse((x+u)/2,(y+v)/2,Math.abs(u-x)/2,Math.abs(v-y)/2,0,0,7);
 else{g.moveTo(x,y);g.lineTo(u,v);if(k.sh==='arr'){const t=Math.atan2(v-y,u-x),h=Math.max(22,k.w*5);[-.45,.45].forEach(d=>{g.moveTo(u,v);g.lineTo(u+h*Math.cos(t+Math.PI+d),v+h*Math.sin(t+Math.PI+d))})}}g.stroke();g.restore()}
// ===== النص: رسم وقياس (الإصدار 2: مربع من الزاوية العلوية اليسرى، خط ولون وغامق ومائل وتسطير) =====
const FONTS=[['def','الخط الافتراضي','"Noto Sans Arabic"'],['cairo','القاهرة','Cairo'],['tajawal','تجوال','Tajawal'],['almarai','المرائي','Almarai'],['naskh','نسخ','"Noto Naskh Arabic"'],['amiri','أميري','Amiri'],['kufi','كوفي','"Noto Kufi Arabic"'],['reem','ريم كوفي','"Reem Kufi"'],['ruqaa','رقعة','"Aref Ruqaa"'],['messiri','المسيري','"El Messiri"'],['lemonada','ليمونادا','Lemonada'],['changa','تشانغا','Changa'],['serif','Serif (إنجليزي)','"Times New Roman",Georgia,serif'],['mono','Mono (إنجليزي)','"Courier New",monospace'],['hand','Handwriting (إنجليزي)','Caveat']];
const fam=k=>((FONTS.find(f=>f[0]===k.f)||FONTS[0])[2])+',"Noto Sans Arabic",system-ui,sans-serif',LH=1.35,RTL_RE=/[֐-ࣿיִ-﷿ﹰ-﻿]/,tctx=document.createElement('canvas').getContext('2d'),asked=new Set();
const isRtl=t=>{const m=t.match(/[A-Za-zÀ-ʸͰ-ϿЀ-ԯ֐-ࣿיִ-﷿ﹰ-﻿]/);return!!m&&RTL_RE.test(m[0])};
const tfont=k=>(k.i?'italic ':'')+(k.b?700:400)+' '+k.z+'px '+fam(k);
function tlay(k,g){g=g||tctx;g.font=tfont(k);const rtl=isRtl(k.s);g.direction=rtl?'rtl':'ltr';const lines=k.s.split('\n').map(t=>({s:t,w:g.measureText(t).width})),m=g.measureText('Mg');
 return{rtl,lines,w:Math.max(1,...lines.map(l=>l.w)),h:lines.length*k.z*LH,asc:m.fontBoundingBoxAscent??k.z*.92,desc:m.fontBoundingBoxDescent??k.z*.25}}
function repaintAll(){sheets().forEach(e=>live.has(e)&&paint(e))}
function ensureFont(k){if(!document.fonts)return;const f=tfont({...k,z:20}),key=f+'|'+k.s;if(document.fonts.check(f,k.s)||asked.has(key))return;asked.add(key);document.fonts.load(f,k.s).then(repaintAll,()=>{})}
function tbox(k){if(k.v===2){const L=tlay(k);return{x:k.x,y:k.y,w:L.w,h:L.h}}
 tctx.font='600 '+k.z+'px "Noto Sans Arabic",system-ui,sans-serif';const r=RTL_RE.test(k.s);tctx.direction=r?'rtl':'ltr';const ls=k.s.split('\n'),w=Math.max(1,...ls.map(l=>tctx.measureText(l).width));return{x:r?k.x-w:k.x,y:k.y,w,h:ls.length*k.z*LH}}
const inBox=(k,x,y)=>{const q=tbox(k);return x>=q.x-14&&x<=q.x+q.w+14&&y>=q.y-14&&y<=q.y+q.h+14};
function txtDraw(g,k){
 if(k.v!==2){g.save();g.fillStyle=k.c;g.font='600 '+k.z+'px "Noto Sans Arabic",system-ui,sans-serif';g.direction=/[֐-ࣿ]/.test(k.s)?'rtl':'ltr';g.textAlign='start';g.textBaseline='top';k.s.split('\n').forEach((l,n)=>g.fillText(l,k.x,k.y+n*k.z*1.35));g.restore();return}
 if(!k.s)return;ensureFont(k);const L=tlay(k,g),lh=k.z*LH,base=(lh-(L.asc+L.desc))/2+L.asc;
 g.save();g.font=tfont(k);g.direction=L.rtl?'rtl':'ltr';g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=g.strokeStyle=k.c;g.lineWidth=Math.max(1.5,k.z/16);g.lineCap='butt';
 L.lines.forEach((l,n)=>{const x=k.x+(L.rtl?L.w-l.w:0),y=k.y+n*lh+base;g.fillText(l.s,x,y);if(k.u&&l.w){g.beginPath();g.moveTo(x,y+k.z*.1);g.lineTo(x+l.w,y+k.z*.1);g.stroke()}});g.restore()}
function draw(g,k){if(k.t==='cov'){g.save();g.fillStyle=k.c;g.fillRect(k.x,k.y,k.w,k.h);g.restore();return}if(k.t==='shp')return shpDraw(g,k);if(k.t==='txt')return txtDraw(g,k);if(k.t==='stk')return stkDraw(g,k);g.save();g.lineCap=g.lineJoin='round';g.strokeStyle=k.c;if(k.t==='hi'&&k.glow){g.shadowColor=k.c;g.shadowBlur=Math.max(5,k.w*.85);g.lineWidth=k.w*1.22;g.globalAlpha=k.a==null?.48:k.a;}if(k.t==='er')g.globalCompositeOperation='destination-out';if(k.t==='hi')g.globalAlpha=k.a==null?.35:k.a;
 const p=k.p;if(k.t==='pen'&&k.a!=null&&k.a<1)return g.restore(),drawA(g,k);if(k.t==='pen'){const L=p.length,f=k.from||0,wd=q=>k.b?k.w*(.3+1.8*q[2]):k.w*(.4+1.2*q[2]),md=(a,z)=>[(a[0]+z[0])/2,(a[1]+z[1])/2];
  if(L===1){g.lineWidth=wd(p[0]);g.beginPath();g.moveTo(p[0][0],p[0][1]);g.lineTo(p[0][0],p[0][1]);g.stroke()}
  for(let n=f?f+1:1;n<L;n++){const a=p[n-2],c=p[n-1],s0=a?md(a,c):c,e0=md(c,p[n]);g.lineWidth=wd(c);g.beginPath();g.moveTo(s0[0],s0[1]);g.quadraticCurveTo(c[0],c[1],e0[0],e0[1]);g.stroke()}
  if(k.from===undefined&&L>1){const a=md(p[L-2],p[L-1]);g.lineWidth=wd(p[L-1]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(p[L-1][0],p[L-1][1]);g.stroke()}}
 else{g.lineWidth=k.w;g.beginPath();g.moveTo(p[0][0],p[0][1]);p.forEach(q=>g.lineTo(q[0],q[1]));g.stroke()}g.restore()}
// translucent pen: the whole stroke is drawn opaque on a scratch canvas, then laid on the page once with the chosen depth (no dark beads where segments overlap)
let ghost=null;
function drawA(g,k){const pad=k.w*2.2+4;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of k.p){if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}
 x0=Math.max(0,Math.floor(x0-pad));y0=Math.max(0,Math.floor(y0-pad));x1=Math.min(W,Math.ceil(x1+pad));y1=Math.min(H,Math.ceil(y1+pad));const w=x1-x0,h=y1-y0;if(w<=0||h<=0)return;
 if(!ghost){ghost=document.createElement('canvas');ghost.width=W;ghost.height=H}
 const q=ghost.getContext('2d');q.clearRect(x0,y0,w,h);draw(q,{...k,a:1,from:undefined});
 g.save();g.globalAlpha=k.a;g.drawImage(ghost,x0,y0,w,h,x0,y0,w,h);g.restore();q.clearRect(x0,y0,w,h)}
const depth={pen:1,brush:1,hi:.35};
const redos=new WeakMap(),redoOf=p=>redos.get(p)||(redos.set(p,[]),redos.get(p));
const sheets=()=>[...$('pages').children],live=new Set();
function paint(el=sheets()[i]){const cv=el&&el.querySelector('canvas');if(!cv)return;const g=cv.getContext('2d',{desynchronized:true}),p=b.pages[sheets().indexOf(el)];g.clearRect(0,0,W,H);p.s.forEach(k=>{if(!te||te.k!==k)draw(g,k)});if(s&&s.page===p&&s.t!=='hi'&&s.t!=='shp'&&!(s.t==='pen'&&s.a<1))draw(g,s)}
const mem={},io=(m,f)=>new Promise((ok,no)=>{if(!db)return no();const t=db.transaction('d',m),q=f(t.objectStore('d'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=no});
// الصور تُخزَّن الآن كـ Blob (أسرع وأخف من base64)، والنسخ القديمة (نص data:) تبقى تعمل كما هي
const urls=new Map();
async function raw(id){if(!mem[id])mem[id]=await io('readonly',o=>o.get(id));return mem[id]}
async function image(id){const v=await raw(id);if(v instanceof Blob){let u=urls.get(v);if(!u){u=URL.createObjectURL(v);urls.set(v,u)}return u}return v}
const asData=v=>v instanceof Blob?new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(v)}):v;
async function sheet(p){const g=document.createElement('canvas');g.width=W;g.height=H;const q=g.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,W,H);
 if(p.img){const m=new Image();m.src=await image(p.img);await m.decode();q.drawImage(m,0,0,W,H)}else ruled(q,p.bg);return g}

// only pages near the screen keep a canvas, so long files stay light on memory
const papers={};
function paperUrl(p){if(!papers[p.bg]){const g=document.createElement('canvas');g.width=W;g.height=H;const q=g.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,W,H);ruled(q,p.bg);papers[p.bg]=g.toDataURL()}return papers[p.bg]}
async function load(el){if(live.has(el))return;live.add(el);const p=b.pages[sheets().indexOf(el)],pic=document.createElement('img'),cv=document.createElement('canvas');pic.alt='';pic.decoding='async';cv.width=W;cv.height=H;bind(cv,el);el.append(pic,cv);paint(el);if(sel)boxes(el);
 try{pic.src=p.img?await image(p.img):paperUrl(p)}catch(_){}}
// selection works on single words, in reading order, on one page at a time
let sel=null,before='hand';const cache={},ruler=document.createElement('canvas').getContext('2d');ruler.font='100px sans-serif';
function toWords(list){const out=[];let n0=0;columns(list).forEach(g=>{n0=lineWords(g,n0,out)});return out}
function lineWords(list,n0,out){const lines=[];[...list].sort((a,z)=>a[2]-z[2]).forEach(t=>{const l=lines.find(l=>Math.abs(l.y-t[2])<t[4]*.5);l?l.items.push(t):lines.push({y:t[2],items:[t]})});
 lines.forEach((l,n)=>{const rtl=l.items.filter(t=>t[5]).length*2>l.items.length;l.items.sort((a,z)=>rtl?z[1]-a[1]:a[1]-z[1]);let last=null,edge=null,open=false;
  l.items.forEach(([t,x,y,w,h,r])=>{const full=ruler.measureText(t).width||1,gap=edge===null?1e9:rtl?edge-(x+w):x-edge;
   for(const m of t.matchAll(/\S+/g)){const a=ruler.measureText(t.slice(0,m.index)).width/full*w,k=ruler.measureText(m[0]).width/full*w,wx=r?x+w-a-k:x+a;
    // pieces that touch belong to the same word
    if(last&&open&&m.index===0&&gap<h*.12){const end=Math.max(last.x+last.w,wx+k);last.x=Math.min(last.x,wx);last.w=end-last.x;last.t+=m[0]}else out.push(last={t:m[0],x:wx,y,w:k,h,line:n0+n,rtl})}
   open=!/\s$/.test(t);edge=rtl?x:x+w})});return n0+lines.length}
// ---- ترتيب القراءة: يكشف العمودين (نص أكاديمي بعمودين) فلا يقفز التحديد بين العمودين ----
function columns(list){
 const n=list.length;if(n<14)return[list];
 const hs=list.map(t=>t[4]).sort((a,z)=>a-z),mh=hs[n>>1]||10;let x0=1e9,x1=-1e9;list.forEach(t=>{x0=Math.min(x0,t[1]);x1=Math.max(x1,t[1]+t[3])});
 const span=x1-x0;if(span<mh*12)return[list];
 const B=Math.ceil(span/2)+2,cov=new Uint16Array(B);
 list.forEach(t=>{const a=Math.max(0,Math.floor((t[1]-x0)/2)),z=Math.min(B-1,Math.ceil((t[1]+t[3]-x0)/2));for(let k=a;k<=z;k++)cov[k]++});
 // الفاصل بين العمودين: شريط فارغ طويل حول منتصف الصفحة لا يعبره إلا القليل من الأسطر (عناوين)
 const lo=Math.floor(B*.3),hi=Math.ceil(B*.7),tol=Math.max(1,Math.round(n*.06)),need=Math.ceil(mh*1.3/2);let best=null,s=-1;
 for(let k=lo;k<=hi+1;k++){const ok=k<=hi&&cov[k]<=tol;if(ok&&s<0)s=k;else if(!ok&&s>=0){if(k-s>=need&&(!best||k-s>best[1]-best[0]))best=[s,k-1];s=-1}}
 if(!best)return[list];
 const gs=x0+best[0]*2,ge=x0+(best[1]+1)*2,cut=(gs+ge)/2,wide=[],A=[],Z=[];
 list.forEach(t=>{if(t[1]<gs-2&&t[1]+t[3]>ge+2)wide.push(t);else((t[1]+t[3]/2)<cut?A:Z).push(t)});
 if(A.length<n*.2||Z.length<n*.2)return[list];
 const rtl=list.filter(t=>t[5]).length*2>n,bands=[];
 wide.sort((a,z)=>a[2]-z[2]).forEach(t=>{const b=bands[bands.length-1];if(b&&Math.abs(b.y-t[2])<t[4]*.6)b.items.push(t);else bands.push({y:t[2],items:[t]})});
 const zone=t=>{let k=0;while(k<bands.length&&bands[k].y<t[2])k++;return k},out=[];
 for(let z=0;z<=bands.length;z++){const l=A.filter(t=>zone(t)===z),r=Z.filter(t=>zone(t)===z);(rtl?[r,l]:[l,r]).forEach(c=>{if(c.length)out.push(c)});if(z<bands.length)out.push(bands[z].items)}
 return out}
// ---- دقة حدود الكلمات: تقدير الخط يقيس بخط عام فيخطئ بحرف أو حرفين، فنصحّحه من حبر صورة الصفحة ----
function fixLine(L,lum){
 const vis=[...L].sort((a,z)=>a.x-z.x),h=Math.max(...L.map(w=>w.h)),
  y0=Math.max(0,Math.round(Math.min(...L.map(w=>w.y)))),y1=Math.min(H-1,Math.round(Math.max(...L.map(w=>w.y+w.h)))),
  xa=Math.max(0,Math.floor(vis[0].x-h*1.2)),xb=Math.min(W-1,Math.ceil(Math.max(...vis.map(w=>w.x+w.w))+h*1.2));
 if(y1-y0<3||xb-xa<3)return;
 const hist=new Array(32).fill(0);for(let y=y0;y<=y1;y+=2)for(let x=xa;x<=xb;x+=3)hist[lum(x,y)>>3]++;
 let bi=0;hist.forEach((v,i)=>{if(v>hist[bi])bi=i});const bg=bi*8+4,ink=(x,y)=>Math.abs(lum(x,y)-bg)>64;
 const col=new Uint16Array(xb-xa+1);for(let x=xa;x<=xb;x++){let n=0;for(let y=y0;y<=y1;y++)if(ink(x,y))n++;col[x-xa]=n}
 const gmin=Math.max(2,Math.round(h*.14)),gaps=[];let s=-1;
 for(let x=0;x<=col.length;x++){const blank=x<col.length&&col[x]===0;if(blank&&s<0)s=x;else if(!blank&&s>=0){if(x-s>=gmin)gaps.push([s+xa,x-1+xa]);s=-1}}
 const inner=gaps.filter(g=>g[0]>xa&&g[1]<xb),tol=Math.max(3,h*.9);
 // أقرب فراغ حقيقي بين كلمتين (الأعرض يفوز على فراغات ما بين الحروف)
 const near=at=>{let best=null,bs=-1e9;for(const g of inner){const gw=g[1]-g[0]+1,d=Math.abs((g[0]+g[1])/2-at);if(d>tol+gw/2)continue;const sc=gw-d*.6;if(sc>bs){bs=sc;best=g}}return best};
 const L0=vis.map(w=>w.x),R0=vis.map(w=>w.x+w.w),Lx=L0.slice(),Rx=R0.slice();
 for(let i=0;i<vis.length-1;i++){const g=near((R0[i]+L0[i+1])/2);if(g){Rx[i]=g[0];Lx[i+1]=g[1]+1}}
 // طرفا السطر: أول حبر حقيقي
 const first=gaps.find(g=>g[0]===xa),last=gaps.find(g=>g[1]===xb);
 if(first&&Math.abs(first[1]+1-L0[0])<=tol*1.5)Lx[0]=first[1]+1;
 if(last&&Math.abs(last[0]-R0[vis.length-1])<=tol*1.5)Rx[vis.length-1]=last[0];
 vis.forEach((w,i)=>{const a=Lx[i],z=Rx[i];if(z-a<Math.max(2,w.w*.4)||z-a>w.w*1.6+h)return;w.x=a;w.w=z-a;
  // حدود الحبر العمودية لهذه الكلمة (تشمل الصاعد والنازل)
  const ya=Math.max(0,Math.round(w.y-h*.12)),yb=Math.min(H-1,Math.round(w.y+w.h+h*.3)),need=Math.max(1,Math.round((z-a)*.015));let t=-1,u=-1;
  for(let y=ya;y<=yb;y++){let n=0;for(let x=Math.max(0,Math.round(a));x<=Math.min(W-1,Math.round(z));x++)if(ink(x,y))n++;if(n>=need){if(t<0)t=y;u=y}}
  if(t>=0&&u-t+1>=h*.4){w.bt=t;w.bb=u+1}})}
async function refine(p,words){
 try{const m=new Image();m.src=await image(p.img);await m.decode();const c=document.createElement('canvas');c.width=W;c.height=H;
  const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(m,0,0,W,H);const px=q.getImageData(0,0,W,H).data;c.width=c.height=0;
  const lum=(x,y)=>{const i=(y*W+x)*4;return(px[i]*77+px[i+1]*151+px[i+2]*28)>>8},lines=new Map();
  words.forEach(w=>lines.has(w.line)?lines.get(w.line).push(w):lines.set(w.line,[w]));lines.forEach(L=>{try{fixLine(L,lum)}catch(_){}})}catch(_){}
 return words}
// حدود شريط التأشير لسطر: من حبر الكلمات الفعلي مع هامش صغير (لا يتجاوز 140٪ من ارتفاع الخط فلا يلمس السطر المجاور)
const bandOf=l=>{const h=Math.max(...l.map(w=>w.h));let a=Math.min(...l.map(w=>w.bt??w.y)),z=Math.max(...l.map(w=>w.bb??w.y+w.h));const p=Math.max(1,(z-a)*.06);a-=p;z+=p;if(z-a>h*1.4){const m=(a+z)/2;a=m-h*.7;z=m+h*.7}return[a,z-a]};
async function wordsOf(p){if(!cache[p.img]){const l=await image('txt:'+p.img).catch(()=>null);if(!l)return null;cache[p.img]=await refine(p,toWords(l))}return cache[p.img]}
function nearest(words,x,y,limit){let best=-1,d=limit;words.forEach((w,n)=>{const q=Math.max(w.y-y,0,y-w.y-w.h)*4+Math.max(w.x-x,0,x-w.x-w.w);if(q<d){d=q;best=n}});return best}
const spot=(el,cx,cy)=>{const r=el.getBoundingClientRect();return[(cx-r.left)*W/r.width,(cy-r.top)*H/r.height]};
const picked=()=>sel.words.slice(sel.a,sel.z+1);
function byLine(){const m=new Map();picked().forEach(w=>m.has(w.line)?m.get(w.line).push(w):m.set(w.line,[w]));return[...m.values()]}
// عدسة مكبّرة فوق الإصبع أثناء سحب الدائرتين: الإصبع يغطي الكلام فلا يُرى أين ينتهي التحديد
const loupe=(()=>{let d=null;
 return{show(el,w,side,cx,cy){const img=el.querySelector('img');if(!img||!img.src)return;if(!d){d=document.createElement('div');d.id='loupe';document.body.append(d)}
  const r=el.getBoundingClientRect(),k=r.width/W,mag=Math.max(2,Math.min(5,30/(w.h*k))),ex=w.x+(!!side!==w.rtl?w.w:0),ey=w.y+w.h/2,S=112;
  d.style.backgroundImage='url("'+img.src+'")';d.style.backgroundSize=W*k*mag+'px '+H*k*mag+'px';d.style.backgroundPosition=(S/2-ex*k*mag)+'px '+(S/2-ey*k*mag)+'px';
  const top=cy-S-70;d.style.left=Math.max(6,Math.min(innerWidth-S-6,cx-S/2))+'px';d.style.top=(top<6?cy+60:top)+'px';d.hidden=false},
  hide(){if(d)d.hidden=true}}})();
const grips=[0,1].map(side=>{const g=document.createElement('div');g.className='grip';g.setAttribute('aria-label',side?'نهاية التحديد':'بداية التحديد');
 let id=null,which=side,off=[0,0],cur=-1;
 // ثبات الإصبع: نحفظ المسافة بين الإصبع ومركز الكلمة عند اللمس فلا يقفز التحديد
 g.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(!sel)return;id=e.pointerId;which=side;g.setPointerCapture(id);g.classList.add('drag');
  const el=sheets()[b.pages.indexOf(sel.page)],r=el.getBoundingClientRect(),w=sel.words[side?sel.z:sel.a],k=r.width/W;
  off=[e.clientX-(r.left+(w.x+(!!side!==w.rtl?w.w:0))*k),e.clientY-(r.top+(w.y+w.h/2)*k)];cur=w.line;loupe.show(el,w,which,e.clientX,e.clientY)};
 let at=null,raf=0;
 // يختار السطر أولاً (مع ثبات حتى يبتعد الإصبع بوضوح) ثم الكلمة داخل السطر
 const pick=(x,y)=>{const ws=sel.words;let L=cur,best=1e9;
  const mid=l=>{let a=1e9,z=-1e9;ws.forEach(w=>{if(w.line===l){a=Math.min(a,w.y);z=Math.max(z,w.y+w.h)}});return[a,z]};
  if(L>=0){const[a,z]=mid(L),h=z-a;if(y>=a-h*.35&&y<=z+h*.35)best=-1}
  if(best!==-1){L=-1;ws.forEach(w=>{const d=Math.abs(w.y+w.h/2-y);if(d<best){best=d;L=w.line}})}
  cur=L;let n=-1,bd=1e9;ws.forEach((w,k)=>{if(w.line!==L)return;const d=x<w.x?w.x-x:x>w.x+w.w?x-w.x-w.w:0;if(d<bd){bd=d;n=k}});return n};
 const step=()=>{raf=0;if(id===null||!sel||!at)return;const v=$('view'),r=v.getBoundingClientRect(),edge=at[1]>r.bottom-60?10:at[1]<r.top+110?-10:0;if(edge)v.scrollBy(0,edge);
  const el=sheets()[b.pages.indexOf(sel.page)],[x,y]=spot(el,at[0]-off[0],at[1]-off[1]),n=pick(x,y),was=sel.a+':'+sel.z;if(n<0)return;
  if(which){if(n>=sel.a)sel.z=n;else{sel.z=sel.a;sel.a=n;which=0}}else{if(n<=sel.z)sel.a=n;else{sel.a=sel.z;sel.z=n;which=1}}if(was!==sel.a+':'+sel.z)boxes(el);{const w=sel.words[which?sel.z:sel.a];loupe.show(el,w,which,at[0],at[1])}if(edge)raf=requestAnimationFrame(step)};
 g.onpointermove=e=>{if(e.pointerId!==id)return;const c=e.getCoalescedEvents?e.getCoalescedEvents():[],l=c.length?c[c.length-1]:e;at=[l.clientX,l.clientY];if(!raf)raf=requestAnimationFrame(step)};
 g.onpointerup=g.onpointercancel=()=>{id=null;g.classList.remove('drag');loupe.hide()};g.onclick=e=>e.stopPropagation();return g});
function boxes(el){const have=[...el.querySelectorAll('.pickbox')];if(!sel||b.pages[sheets().indexOf(el)]!==sel.page){have.forEach(e=>e.remove());return}
 const L=byLine();L.forEach((l,n)=>{const x=Math.min(...l.map(w=>w.x));let e=have[n];if(!e){e=document.createElement('div');e.className='pickbox';el.append(e)}
  Object.assign(e.style,{left:x/12+'%',top:bandOf(l)[0]/16+'%',width:(Math.max(...l.map(w=>w.x+w.w))-x)/12+'%',height:bandOf(l)[1]/16+'%'})});
 have.slice(L.length).forEach(e=>e.remove());
 [sel.words[sel.a],sel.words[sel.z]].forEach((w,side)=>{const g=grips[side];g.style.left=(w.x+(!!side!==w.rtl?w.w:0))/12+'%';const bd=bandOf([w]);g.style.top=(bd[0]+bd[1])/16+'%';if(g.parentNode!==el)el.append(g)})}
function refresh(){grips.forEach(g=>{if(!sel)g.remove()});live.forEach(boxes);$('selbar').hidden=!sel;if(!sel){$('tr').hidden=true;stopSpeak()}if(b)requestAnimationFrame(near)}
function clearPick(){sel=null;$('out').hidden=true;refresh()}
async function selectAt(el,cx,cy){const p=b.pages[sheets().indexOf(el)],tell=m=>$('hint').textContent=m;
 if(!p.img)return tell('التحديد يعمل في صفحات PDF');const words=await wordsOf(p);
 if(!words)return tell('احذف الدفتر واستورد PDF من جديد');if(!words.length)return tell('هذه الصفحة صورة ولا تحتوي نصاً');
 const[x,y]=spot(el,cx,cy),n=nearest(words,x,y,80);if(n<0){clearPick();return tell('اضغط على الكلام نفسه')}
 sel={page:p,words,a:n,z:n};$('out').hidden=true;refresh();tell('اسحب الدائرتين')}
function textItems(content,v,ox,oy){return content.items.filter(t=>t.str&&t.str.trim()).map(t=>{const m=pdfjsLib.Util.transform(v.transform,t.transform),h=Math.hypot(m[2],m[3]);return[t.str,Math.round(m[4]+ox),Math.round(m[5]-h*.85+oy),Math.round(t.width*v.scale),Math.round(h),t.dir==='rtl'?1:0]})}
function unload(el){if((te&&te.el===el)||(ske&&ske.el===el)||(s&&s.el===el)||el.contains(grips[0])||el.contains(grips[1]))return;live.delete(el);el.textContent=''}
function width(){const v=$('view');return Math.max(200,Math.min(v.clientWidth-24,900))*zoom}
function fit(){const w=width();sheets().forEach(e=>e.style.width=w+'px');$('zoom').textContent=Math.round(zoom*100)+'%';if(te)layoutText();if(ske)layoutStk()}
// التكبير حول نقطة: نحفظ الصفحة التي تحت الإصبع ثم نعيد تثبيت نفس النقطة بعد تغيير المقاس
const ZMIN=.5,ZMAX=4;
function anchorAt(cx,cy){const L=sheets();let best=0,bd=1e9;L.forEach((e,n)=>{const r=e.getBoundingClientRect(),d=cy<r.top?r.top-cy:cy>r.bottom?cy-r.bottom:0;if(d<bd){bd=d;best=n}});
 const r=L[best].getBoundingClientRect();return{n:best,fx:(cx-r.left)/r.width,fy:(cy-r.top)/r.height}}
function setZoom(z,a,cx,cy){if(!b)return;z=Math.max(ZMIN,Math.min(ZMAX,z));if(Math.abs(z-zoom)<.001)return;zoom=z;fit();
 const e=sheets()[a.n],v=$('view');if(e){const r=e.getBoundingClientRect();v.scrollLeft+=r.left+a.fx*r.width-cx;v.scrollTop+=r.top+a.fy*r.height-cy}near()}
function current(){const v=$('view').getBoundingClientRect(),m=v.top+v.height/2;let best=0,d=1e9;sheets().forEach((e,n)=>{const r=e.getBoundingClientRect(),k=m<r.top?r.top-m:m>r.bottom?m-r.bottom:0;if(k<d){d=k;best=n}});return best}
let later=0;function near(){if(!b)return;const v=$('view').getBoundingClientRect(),extra=[];sheets().forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>v.top&&r.top<v.bottom)load(e);else if(r.bottom>v.top-v.height*1.5&&r.top<v.bottom+v.height*1.5){if(!live.has(e))extra.push(e)}else if(live.has(e))unload(e)});
 cancelAnimationFrame(later);if(extra.length)later=requestAnimationFrame(()=>{if(extra[0].isConnected)load(extra[0]);if(extra.length>1)near()})}
let wait=0;$('view').addEventListener('scroll',()=>{if(wait)return;wait=requestAnimationFrame(()=>{wait=0;if(!b)return;const was=i;if(!s)i=current();near();if(i!==was)buttons()})});
function buttons(){const p=page();$('undo').disabled=!p.s.length;$('redo').disabled=!redoOf(p).length;$('prev').disabled=!i;$('next').disabled=i===b.pages.length-1;if(document.activeElement!==$('num'))$('num').value=i+1;$('num').max=b.pages.length;$('total').textContent=b.pages.length;$('bg').value=p.bg;$('bg').disabled=!!p.img}
function show(smooth){const e=sheets()[i],v=$('view'),d=e.getBoundingClientRect().top-v.getBoundingClientRect().top-(parseFloat(getComputedStyle(v).paddingTop)||12),from=v.scrollTop;cancelAnimationFrame(glide);buttons();
 if(!smooth||Math.abs(d)>v.clientHeight*3||matchMedia('(prefers-reduced-motion:reduce)').matches){v.scrollTop=from+d;near();return}
 let t0;const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/300);v.scrollTop=from+d*(1-Math.pow(1-k,3));if(k<1)glide=requestAnimationFrame(step)};glide=requestAnimationFrame(step)}
function render(){commitText();endStk();s=null;cancelAnimationFrame(glide);live.clear();$('pages').textContent='';b.pages.forEach(()=>{const e=document.createElement('div');e.className='sheet';$('pages').append(e)});fit();show()}
function go(n){if(s||!b)return;cancelAnimationFrame(glide);i=Math.max(0,Math.min(b.pages.length-1,n));show(true)}
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';let pdfReady=null;

// يجهّز pdf.js ويشغّله في Web Worker حقيقي (قبل ذلك كان يعمل على الخيط الرئيسي فيجمّد الواجهة)
function ensurePdf(){const set=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js'};if(window.pdfjsLib){set();return Promise.resolve()}
 return pdfReady||(pdfReady=new Promise((ok,no)=>{const t=document.createElement('script');t.src=PDFJS+'pdf.min.js';t.crossOrigin='anonymous';t.onload=ok;t.onerror=()=>{pdfReady=null;no(new Error('pdfjs'))};document.head.append(t)}).then(set))}
function prog(t){say(t);if(!$('ed').hidden){const h=$('hint');if(t)h.textContent=t;else if(/^استيراد/.test(h.textContent))h.textContent=''}}
// يضيف أوراقًا لصفحات وصلت بعد فتح الدفتر بدون إعادة بناء الشاشة
function grow(){if(!b)return;const box=$('pages');while(box.children.length<b.pages.length){const e=document.createElement('div');e.className='sheet';box.append(e)}fit();near();buttons()}
async function importPdf(file){say('جارٍ فتح الملف…');let doc=null;
 try{await ensurePdf();doc=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;
  const n=Math.min(doc.numPages,100),stamp=Date.now(),pages=[],res=new Array(n+2);let nb=null,nextPage=1,nextJob=1,wr=Promise.resolve(),bad=0,wfail=0;
  const one=async k=>{let g=null;try{const pg=await doc.getPage(k),base=pg.getViewport({scale:1}),v=pg.getViewport({scale:Math.min(W/base.width,H/base.height)}),ox=Math.round((W-v.width)/2),oy=Math.round((H-v.height)/2);
    g=document.createElement('canvas');g.width=W;g.height=H;const q=g.getContext('2d',{alpha:false});q.fillStyle='#fff';q.fillRect(0,0,W,H);
    const[,c]=await Promise.all([pg.render({canvasContext:q,viewport:v,transform:[1,0,0,1,ox,oy]}).promise,pg.getTextContent()]);
    const words=textItems(c,v,ox,oy),blob=await new Promise(ok=>g.toBlob(ok,'image/jpeg',.85))||g.toDataURL('image/jpeg',.85);pg.cleanup();return{id:'img:'+stamp+':'+k,blob,words}}
   catch(_){bad++;if(!g){g=document.createElement('canvas');g.width=W;g.height=H}if(!g.width){g.width=W;g.height=H}const q=g.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,W,H);return{id:'img:'+stamp+':'+k,blob:g.toDataURL('image/jpeg',.8),words:[]}}
   finally{if(g){g.width=g.height=0}}};
  // الصفحات الجاهزة تُضاف بالترتيب فور اكتمالها، وتُحفظ على دفعات في الخلفية
  const flush=()=>{const got=[];while(nextPage<=n&&res[nextPage]){got.push(res[nextPage]);res[nextPage]=null;nextPage++}if(!got.length)return;
   got.forEach(r=>{mem[r.id]=r.blob;mem['txt:'+r.id]=r.words;pages.push({bg:'blank',s:[],img:r.id})});
   if(db)wr=wr.then(()=>io('readwrite',o=>{let q;got.forEach(r=>{o.put(r.blob,r.id);q=o.put(r.words,'txt:'+r.id)});return q})).catch(()=>{wfail=1});
   if(!nb){nb={id:uid(),name:file.name.replace(/\.pdf$/i,''),pages,f:cur,t:Date.now()};books.unshift(nb);open(nb)}else if(b===nb)grow();
   store();prog('استيراد الصفحات '+(nextPage-1)+' من '+n)};
  const lane=async()=>{for(;;){const k=nextJob++;if(k>n)return;res[k]=await one(k);flush()}};
  await Promise.all(Array.from({length:Math.min(3,n)},lane));await wr;
  prog('');say(wfail?'تعذّر حفظ بعض الصفحات. خذ نسخة احتياطية.':bad?'تعذّر عرض '+bad+' من الصفحات.':doc.numPages>n?'استوردت أول 100 صفحة فقط.':'')}
 catch(_){say(window.pdfjsLib?'تعذّر استيراد الملف. تأكد أنه PDF سليم وغير محمي بكلمة سر.':'تعذّر تحميل قارئ PDF. اتصل بالإنترنت وأعد فتح الصفحة.')}
 finally{try{doc&&doc.destroy()}catch(_){}}}
$('pdf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)importPdf(f)};
let rcCache=null;['scroll','resize'].forEach(n=>addEventListener(n,()=>{if(rcCache)rcCache.r=rcCache.cv.getBoundingClientRect()},{passive:true,capture:true}));
function pt(e,cv){const r=rcCache&&rcCache.cv===cv?rcCache.r:cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)*W/r.width),Math.round((e.clientY-r.top)*H/r.height),e.pointerType==='pen'?Math.round(e.pressure*100)/100:.5]}
const on=id=>$(id).getAttribute('aria-pressed')==='true';
function fling(vx,vy){const v=$('view');let last=performance.now();const step=t=>{const d=Math.min(40,t-last);last=t;v.scrollBy(vx*d,vy*d);const f=Math.pow(.995,d);vx*=f;vy*=f;if(Math.abs(vx)+Math.abs(vy)>.05)glide=requestAnimationFrame(step)};glide=requestAnimationFrame(step)}
let seenPen=false,queued=0;
const schedule=()=>{if(!queued)queued=requestAnimationFrame(frame)};
function frame(){cancelAnimationFrame(queued);queued=0;if(pan&&(pan.dx||pan.dy)){$('view').scrollBy(pan.dx,pan.dy);pan.dx=pan.dy=0}if(!s)return;
 if(s.t==='hi'||s.t==='shp'){const o=s.el.querySelector('canvas.live'),g=o.getContext('2d');g.clearRect(0,0,W,H);draw(g,s.t==='shp'?s:{...s,t:'live'})}else if(s.t==='pen'&&s.a<1){draw(s.el.querySelector('canvas.live').getContext('2d'),{...s,a:1,from:s.done});s.done=s.p.length-1}else{draw(s.el.querySelector('canvas').getContext('2d'),s.t==='pen'?{...s,from:s.done}:{...s,p:s.p.slice(s.done)});s.done=s.p.length-1}}
// ---- التأشير الذكي: يحوّل ضربة القلم الحرة إلى أشرطة مثبّتة على حبر الكلمات فعلاً (سطراً سطراً) ----
const warming=new Set(),sgid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function warm(p){if(p&&p.img&&!cache[p.img]&&!warming.has(p.img)){warming.add(p.img);wordsOf(p).catch(()=>{}).then(()=>warming.delete(p.img))}}
function snapHi(words,k){
 const P=k.p;if(!P||P.length<2||!words||!words.length)return null;
 // نكثّف المسار فلا تفوتنا كلمة عند السحب السريع
 const S=[];for(let n=0;n<P.length;n++){const a=P[n],z=P[n+1]||a,d=Math.hypot(z[0]-a[0],z[1]-a[1]),m=Math.max(1,Math.ceil(d/3));for(let j=0;j<m;j++)S.push([a[0]+(z[0]-a[0])*j/m,a[1]+(z[1]-a[1])*j/m]);if(!P[n+1])S.push([a[0],a[1]])}
 let len=0;for(let n=1;n<P.length;n++)len+=Math.hypot(P[n][0]-P[n-1][0],P[n][1]-P[n-1][1]);if(len<8)return null;
 const lines=new Map();words.forEach(w=>{const l=lines.get(w.line)||lines.set(w.line,{id:w.line,ws:[],y0:1e9,y1:-1e9}).get(w.line);l.ws.push(w);l.y0=Math.min(l.y0,w.y);l.y1=Math.max(l.y1,w.y+w.h)});
 const L=[...lines.values()];L.forEach(l=>{l.c=(l.y0+l.y1)/2;l.h=l.y1-l.y0;l.ws.sort((a,z)=>a.x-z.x)});
 // كل نقطة من المسار تُنسب لأقرب سطر (مركز السطر) بشرط أن تكون قريبة منه عمودياً
 const hit=new Map();
 S.forEach(([x,y],n)=>{let best=null,bd=1e9;L.forEach(l=>{const d=Math.abs(l.c-y);if(d<bd){bd=d;best=l}});if(!best||bd>best.h*.75)return;
  const h=hit.get(best)||hit.set(best,{x0:1e9,x1:-1e9}).get(best);h.x0=Math.min(h.x0,x);h.x1=Math.max(h.x1,x)});
 const a=S[0],z=S[S.length-1],inW=(w,q)=>q[0]>=w.x&&q[0]<=w.x+w.w&&q[1]>=w.y-w.h*.3&&q[1]<=w.y+w.h*1.3;
 const out=[],gid=sgid();
 [...hit.entries()].sort((u,v)=>u[0].c-v[0].c).forEach(([l,h])=>{
  const idx=[];l.ws.forEach((w,n)=>{const ov=Math.min(w.x+w.w,h.x1)-Math.max(w.x,h.x0);
   // الكلمة تُؤخذ إن غطّى التأشير 35٪ منها على الأقل، أو بدأ/انتهى التأشير داخلها
   if((ov>0&&ov>=w.w*.35)||inW(w,a)||inW(w,z))idx.push(n)});
  if(!idx.length)return;
  const grp=l.ws.slice(Math.min(...idx),Math.max(...idx)+1),x=Math.min(...grp.map(w=>w.x)),e=Math.max(...grp.map(w=>w.x+w.w)),[t0,hh]=bandOf(grp),m=Math.round(t0+hh/2);
  out.push({...k,w:Math.round(hh),p:[[Math.round(x+hh/2),m,.5],[Math.round(Math.max(x+hh/2+1,e-hh/2)),m,.5]],sg:gid})});
 return out.length?out:null}
function bind(cv,el){
 cv.onpointerdown=e=>{if(pz)return;cancelAnimationFrame(glide);
  // the first time a stylus touches, fingers switch to scrolling
  if(e.pointerType==='pen'&&!seenPen){seenPen=true;$('penOnly').setAttribute('aria-pressed',true);mode()}
  const finger=e.pointerType==='touch';tap=null;if(!ro&&!te&&(tool==='hand'||tool==='edt'||(finger&&on('penOnly')&&tool!=='txt'&&tool!=='stk'&&tool!=='dp')))tap={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,sc:$('view').scrollTop,el,cv};
  if(tool==='txt'){if(s||mv)return;const[x,y]=pt(e,cv),pi=sheets().indexOf(el),p=b.pages[pi],was=!!te,pb=te?te.back:null;commitText(false,true);i=pi;const hit=[...p.s].reverse().find(k=>k.t==='txt'&&inBox(k,x,y));
   if(hit){backTool=pb;startText(el,p,hit,false)}else if(was)leaveTool('txt',pb);else startText(el,p,{t:'txt',v:2,c:color,x,y,z:tstyle.z,s:'',f:tstyle.f,b:tstyle.b,u:tstyle.u,i:tstyle.i},true);return}
   if((tool==='hand'||tool==='edt')&&e.pointerType!=='mouse')return;
  if(tool==='hand'||tool==='edt'||(finger&&on('penOnly'))){if(pan||s)return;cv.setPointerCapture(e.pointerId);pan={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,vx:0,vy:0};return}
  if(tool==='stk'||tool==='dp'){if(s)return;cv.setPointerCapture(e.pointerId);i=sheets().indexOf(el);const p=page(),[x,y]=pt(e,cv);if(tool==='dp'){dropAt(p,x,y);return}
   const hit=[...p.s].reverse().find(q=>q.t==='stk'&&hitStk(q,x,y));
   if(hit){startStk(el,p,hit);return}
   if(ske){const bk=ske.back;endStk();if(!bk)leaveTool('stk');return}
   if(!stk){$('hint').textContent='اختر ملصقًا من القائمة أولًا';return}
   const k={t:'stk',...stk,x,y,w:+$('size').value*40*(stk.i?1.3:1)};p.s.push(k);redos.set(p,[]);buttons();startStk(el,p,k);return}
  if(s)return;if(tool==='hi'&&on('smarthi'))warm(b.pages[sheets().indexOf(el)]);cv.setPointerCapture(e.pointerId);rcCache={cv,r:cv.getBoundingClientRect()};i=sheets().indexOf(el);const z=+$('size').value;s={id:e.pointerId,el,page:page(),t:tool==='brush'?'pen':tool,...(tool==='brush'?{b:1}:{}),...(tool==='shp'?{sh:shp}:{}),...(tool==='hi'&&glowHighlighter?{glow:true}:{}),...((tool==='pen'||tool==='brush'||tool==='hi')&&depth[tool]!==(tool==='hi'?.35:1)?{a:depth[tool]}:{}),c:color,w:tool==='shp'?z*1.2:tool==='pen'?z:tool==='brush'?z*1.5:tool==='hi'?z*8:z*10,p:[pt(e,cv)],done:0};
  if(tool==='hi'||tool==='shp'||s.a<1){const o=document.createElement('canvas');o.className='live'+(tool==='shp'?' shp':'');if(s.a!=null)o.style.opacity=s.a;o.width=W;o.height=H;el.append(o)}schedule();buttons()};
 cv.onpointermove=e=>{if(mv&&e.pointerId===mv.id){const[x,y]=pt(e,cv);mv.k.x=x+mv.dx;mv.k.y=y+mv.dy;paint(mv.el);return}if(pan&&e.pointerId===pan.id){const dx=pan.x-e.clientX,dy=pan.y-e.clientY,d=Math.max(8,e.timeStamp-pan.t);pan.dx=(pan.dx||0)+dx;pan.dy=(pan.dy||0)+dy;Object.assign(pan,{x:e.clientX,y:e.clientY,t:e.timeStamp,vx:pan.vx*.4+dx/d*.6,vy:pan.vy*.4+dy/d*.6});schedule();return}
  if(!s||e.pointerId!==s.id)return;const all=e.getCoalescedEvents?e.getCoalescedEvents():[];if((s.t==='hi'&&on('straight'))||s.t==='shp')s.p=[s.p[0],pt(e,cv)];else(all.length?all:[e]).forEach(q=>{const n=pt(q,cv),l=s.p[s.p.length-1];if(s.t!=='pen'||!l||Math.hypot(n[0]-l[0],n[1]-l[1])>=.5){if(l&&q.pointerType==='pen')n[2]=Math.round((l[2]*.45+n[2]*.55)*100)/100;s.p.push(n)}});if(s.t==='pen')frame();else schedule()};
 cv.onpointerup=cv.onpointercancel=e=>{if(tap&&tap.id===e.pointerId){const q=tap;tap=null;if(e.type==='pointerup'&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<10&&e.timeStamp-q.t<450&&Math.abs($('view').scrollTop-q.sc)<4){const pi=sheets().indexOf(q.el),p=b.pages[pi],[x,y]=pt(e,q.cv),hit=[...p.s].reverse().find(k=>(k.t==='txt'&&inBox(k,x,y))||(k.t==='stk'&&hitStk(k,x,y)));if(hit){pan=null;i=pi;backTool=tool;if(hit.t==='stk'){tool='stk';tools();startStk(q.el,p,hit);return}tool='txt';color=penColor;tools();startText(q.el,p,hit,false);return}if(tool==='edt'){pan=null;i=pi;editAt(q.el,x,y);return}}}
  if(mv&&e.pointerId===mv.id){mv=null;store();buttons();return}if(pan&&e.pointerId===pan.id){frame();if(e.type==='pointerup'&&e.timeStamp-pan.t<80)fling(pan.vx,pan.vy);pan=null}
  if(!s||e.pointerId!==s.id)return;rcCache=null;const{id,el:_,page:p,done,...k}=s;if(k.t==='shp'&&(k.p.length<2||Math.hypot(k.p[1][0]-k.p[0][0],k.p[1][1]-k.p[0][1])<6)){s=null;el.querySelector('canvas.live')?.remove();return}let ks=[k];if(k.t==='hi'&&p.img&&on('smarthi')){const ws=cache[p.img];if(ws){try{const r=snapHi(ws,k);if(r)ks=r}catch(_){}}else{const k0=k;wordsOf(p).then(ws=>{const i0=p.s.indexOf(k0);if(i0<0||!ws)return;const r=snapHi(ws,k0);if(!r)return;p.s.splice(i0,1,...r);paint(el);store()}).catch(()=>{})}}p.s.push(...ks);s=null;el.querySelector('canvas.live')?.remove();redos.set(p,[]);if(k.t==='hi'&&ks.length===1&&!ks[0].sg)draw(cv.getContext('2d'),ks[0]);else paint(el);buttons();store()};
}
function mode(){$('view').classList.toggle('scroll',tool==='hand'||tool==='edt');$('view').classList.toggle('select',tool==='sel');
 if(tool!=='sel'){sel=null;$('out').hidden=true;$('selbar').hidden=true;grips.forEach(g=>g.remove());document.querySelectorAll('.pickbox').forEach(e=>e.remove());$('hint').textContent=''}else if(!sel)$('hint').textContent='اضغط على الكلام لتحديده';if(tool==='edt')$('hint').textContent='اضغط على سطر من الملف لتعديله';edtOutline()}
// a long press on a word starts selecting, from scrolling or with a finger in pen-only mode
let hold=null,held=false;const drop=()=>{if(hold){clearTimeout(hold.timer);hold=null}};
$('view').addEventListener('pointerdown',e=>{drop();held=false;const el=e.target.closest('.sheet');if(!el||e.target.closest('.grip')||!e.isPrimary)return;
 if(!(tool==='hand'||tool==='sel'||(e.pointerType==='touch'&&on('penOnly'))))return;
 hold={x:e.clientX,y:e.clientY,timer:setTimeout(async()=>{const h=hold;hold=null;if(!b||s||!b.pages[sheets().indexOf(el)].img)return;held=true;pan=null;if(tool!=='sel'){before=tool;tool='sel';tools()}await selectAt(el,h.x,h.y);if(navigator.vibrate)navigator.vibrate(30)},450)}},true);
$('view').addEventListener('pointermove',e=>{if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>10)drop()},true);
['pointerup','pointercancel','scroll'].forEach(n=>$('view').addEventListener(n,drop,true));
$('view').addEventListener('contextmenu',e=>e.preventDefault());
$('view').addEventListener('click',e=>{if(held){held=false;return}const el=e.target.closest('.sheet');if(tool==='sel'&&el&&!e.target.closest('.grip'))selectAt(el,e.clientX,e.clientY)});
function shift(d){if(!sel)return;sel.z=Math.max(sel.a,Math.min(sel.words.length-1,sel.z+d));refresh()}
$('more').onclick=()=>shift(1);$('less').onclick=()=>shift(-1);
function changed(msg){const p=sel.page;redos.set(p,[]);i=b.pages.indexOf(p);paint(sheets()[i]);buttons();store();$('hint').textContent=msg}
$('mark').onclick=()=>{if(!sel)return;byLine().forEach(l=>{const x=Math.min(...l.map(w=>w.x)),z=Math.max(...l.map(w=>w.x+w.w)),[t0,h]=bandOf(l),m=Math.round(t0+h/2);
  sel.page.s.push({t:'hi',c:hiColor,w:Math.round(h),p:[[Math.round(x+h/2),m,.5],[Math.round(Math.max(x+h/2+1,z-h/2)),m,.5]]})});changed('تم التأشير')};
// removes any highlight stroke that touches the selected words
// تعديل نص الملف المستورد: الكلمات المحددة تُغطّى بلون الورقة ويظهر مكانها نص عادي قابل للتعديل والتحريك
async function sampleInk(p,x,y,w,h){const G=await sheet(p),q=G.getContext('2d',{willReadFrequently:true}),X=Math.max(0,Math.floor(x)),Y=Math.max(0,Math.floor(y)),Wd=Math.min(W-X,Math.ceil(w)),Hd=Math.min(H-Y,Math.ceil(h));
 if(Wd<1||Hd<1)return{bg:'#ffffff',ink:'#111827'};const d=q.getImageData(X,Y,Wd,Hd).data,bins=new Map();
 for(let n=0;n<d.length;n+=4){const key=(d[n]>>4)<<8|(d[n+1]>>4)<<4|(d[n+2]>>4),e=bins.get(key)||[0,0,0,0];e[0]++;e[1]+=d[n];e[2]+=d[n+1];e[3]+=d[n+2];bins.set(key,e)}
 let top=null;bins.forEach(e=>{if(!top||e[0]>top[0])top=e});const br=top[1]/top[0],bgc=top[2]/top[0],bb=top[3]/top[0];
 let far=0,fr=17,fg=24,fb=39,ar=0,ag=0,ab=0,an=0;
 for(let n=0;n<d.length;n+=4){const df=Math.abs(d[n]-br)+Math.abs(d[n+1]-bgc)+Math.abs(d[n+2]-bb);if(df>far){far=df;fr=d[n];fg=d[n+1];fb=d[n+2]}if(df>260){ar+=d[n];ag+=d[n+1];ab+=d[n+2];an++}}
 if(an>5){fr=ar/an;fg=ag/an;fb=ab/an}if(far<120){fr=17;fg=24;fb=39}
 const hx=v=>Math.round(v).toString(16).padStart(2,'0');return{bg:'#'+hx(br)+hx(bgc)+hx(bb),ink:'#'+hx(fr)+hx(fg)+hx(fb)}}
// يحوّل أسطر الملف إلى نص قابل للتعديل (الأصل يُغطّى بلون الورقة) ويفتح محرّر النص على أولها
async function toEditable(p,ls){const pi=b.pages.indexOf(p),sh0=sheets()[pi];if(!ls.length||!sh0)return;
 $('hint').textContent='جارٍ التحضير…';const covs=[],txts=[];
 for(const l of ls){const x0=Math.min(...l.map(w=>w.x)),x1=Math.max(...l.map(w=>w.x+w.w)),[t0,hh]=bandOf(l),pad=Math.max(2,hh*.08),cx=Math.round(x0-pad),cy=Math.round(t0-pad),cw=Math.round(x1-x0+pad*2),ch=Math.round(hh+pad*2);
  const col=await sampleInk(p,cx,cy,cw,ch),text=l.map(w=>w.t).join(' '),z0=Math.max(14,Math.round(hh*.78)),k={t:'txt',v:2,c:col.ink,x:Math.round(x0),y:0,z:z0,s:text,f:'def',b:0,u:0,i:0};
  if(!RTL_RE.test(text)&&/[A-Za-z]/.test(text)){let best=1e9;[['serif',0],['serif',1],['def',0],['def',1]].forEach(([f,bd])=>{const w=tlay({...k,f,b:bd}).w,e=Math.abs(w-(x1-x0))/(x1-x0);if(e<best){best=e;k.f=f;k.b=bd}});
   const w=tlay(k).w;if(w>0)k.z=Math.max(10,Math.round(z0*(x1-x0)/w))}
  const z=k.z,L=tlay(k);k.y=Math.round(t0+(hh-z*LH)/2);k.x=L.rtl?Math.round(x1-L.w):Math.round(x0);
  covs.push({t:'cov',c:col.bg,x:cx,y:cy,w:cw,h:ch});txts.push(k)}
 p.s.push(...covs,...txts);redos.set(p,[]);i=pi;paint(sh0);buttons();store();$('hint').textContent='';
 const back=tool==='edt'?'edt':'hand';tool='txt';color=penColor;backTool=back;tools();startText(sh0,p,txts[0],false)}
$('editsel').onclick=()=>{if(!sel)return;const p=sel.page,ls=byLine();sel=null;refresh();toEditable(p,ls)};
// خطوط متقطعة حول كل سطر نصّي في الصفحات القريبة أثناء أداة التعديل
let edTimer=0;
function edtOutline(){document.querySelectorAll('.edov').forEach(n=>{if(tool!=='edt')n.remove()});if(tool!=='edt'||!b)return;const vr=$('view').getBoundingClientRect();
 sheets().forEach(async(el,pi)=>{const r=el.getBoundingClientRect(),p=b.pages[pi];if(r.bottom<vr.top-400||r.top>vr.bottom+400||!p||!p.img||el.querySelector('.edov'))return;
  const ws=await wordsOf(p);if(!ws||tool!=='edt'||el.querySelector('.edov'))return;const ov=document.createElement('div'),ls=new Map();ov.className='edov';
  ws.forEach(w=>ls.has(w.line)?ls.get(w.line).push(w):ls.set(w.line,[w]));
  ls.forEach(l=>{const x0=Math.min(...l.map(w=>w.x)),x1=Math.max(...l.map(w=>w.x+w.w)),[t0,hh]=bandOf(l),d=document.createElement('div');d.style.cssText='left:'+x0/W*100+'%;top:'+t0/H*100+'%;width:'+(x1-x0)/W*100+'%;height:'+hh/H*100+'%';ov.append(d)});el.append(ov)})}
$('view').addEventListener('scroll',()=>{if(tool==='edt'){clearTimeout(edTimer);edTimer=setTimeout(edtOutline,120)}},{passive:true});
// أداة «تعديل نص الملف»: اضغط على أي سطر من الملف فيصير نصًّا يُعدَّل ويُحرَّك مباشرة
async function editAt(el,x,y){const p=b.pages[sheets().indexOf(el)],say2=m=>$('hint').textContent=m;if(!p||!p.img)return say2('هذه الصفحة بلا نص مستورد');
 const ws=await wordsOf(p);if(!ws)return say2('تعذّر قراءة نص هذه الصفحة');
 const hit=ws.find(w=>x>=w.x-8&&x<=w.x+w.w+8&&y>=(w.bt??w.y)-8&&y<=(w.bb??w.y+w.h)+8);if(!hit)return say2('اضغط على سطر من النص لتعديله');
 toEditable(p,[ws.filter(w=>w.line===hit.line)])}
$('unmark').onclick=()=>{if(!sel)return;const words=picked(),n=sel.page.s.length;
 sel.page.s=sel.page.s.filter(k=>{if(k.t!=='hi')return true;const xs=k.p.map(q=>q[0]),ys=k.p.map(q=>q[1]),r=k.w/2;return!words.some(w=>Math.min(...xs)-r<w.x+w.w-3&&Math.max(...xs)+r>w.x+3&&Math.min(...ys)-r<w.y+w.h*.7&&Math.max(...ys)+r>w.y+w.h*.3)});
 changed(n===sel.page.s.length?'لا يوجد تأشير هنا':'أزيل التأشير')};
$('copy').onclick=()=>{if(!sel)return;const text=byLine().map(l=>l.map(w=>w.t).join(' ')).join('\n');
 const manual=()=>{const o=$('out');o.hidden=false;o.value=text;o.focus();o.select();$('hint').textContent='انسخ من المربع'};
 if(!navigator.clipboard)return manual();navigator.clipboard.writeText(text).then(()=>$('hint').textContent='تم النسخ',manual)};

(function(){const box=document.getElementById('stars');if(!box)return;
const cols=['#ffffff','#efe6ff','#d4c2ff','#b99cff'];
const spark='<svg viewBox="0 0 24 24"><path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0z"/></svg>';
const N=34,g=.618034;let f=document.createDocumentFragment();
for(let i=0;i<N;i++){
 const x=((i*g)%1)*100, y=Math.pow(((i*g*1.7+.13)%1),1.6)*88+2;
 const big=i%5===0, mid=i%3===0&&!big;
 const el=document.createElement('span');
 const sz=big?16+(i%3)*4:mid?9+(i%2)*3:2+(i%3);
 el.className='st'+(big||mid?'':' dot');
 el.style.cssText='left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;width:'+sz+'px;height:'+sz+'px;color:'+cols[i%cols.length]+';--d:'+(2.2+(i*7%10)/3).toFixed(1)+'s;--l:-'+((i*13%30)/10).toFixed(1)+'s';
 if(big||mid)el.innerHTML=spark;
 f.appendChild(el)}
const sh=document.createElement('i');sh.className='shoot';f.appendChild(sh);
box.appendChild(f)})();
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}

let dragEnd=0;
let holdOn=false;
// يمنع المتصفح من تحويل السحب إلى تمرير بعد بدء الضغط المطوّل (مسجَّل مرة واحدة وغير سلبي)
document.addEventListener('touchmove',ev=>{if(holdOn&&ev.cancelable)ev.preventDefault()},{passive:false,capture:true});
function holdDrag(e,x){let t=0,sx=0,sy=0,act=false;const stop=()=>clearTimeout(t);
 e.addEventListener('contextmenu',ev=>ev.preventDefault());
 e.addEventListener('dragstart',ev=>ev.preventDefault());
 e.addEventListener('pointerdown',ev=>{if(ev.button||ev.target.closest('.dots'))return;sx=ev.clientX;sy=ev.clientY;stop();t=setTimeout(start,380)});
 e.addEventListener('pointermove',ev=>{if(!act&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>10)stop()});
 e.addEventListener('pointerup',()=>{if(!act)stop()});e.addEventListener('pointercancel',()=>{if(!act)stop()});
 function start(){if(act)return;act=true;holdOn=true;
  const r=e.getBoundingClientRect(),g=e.cloneNode(true);g.className='note dg';g.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';document.body.append(g);e.classList.add('dragging');navigator.vibrate&&navigator.vibrate(18);say('اسحب إلى مجلد ثم أفلت');
  const ox=sx-r.left,oy=sy-r.top;let px=sx,py=sy,tg=null,raf=0,done=false;
  const hit=()=>{g.style.display='none';const z=document.elementFromPoint(px,py);g.style.display='';const h=z&&(z.closest('.fold')||z.closest('#fback')||z.closest('#home'));return h&&!h.hidden&&h.dataset.fid!==x.f?h:null};
  const upd=(cx,cy)=>{px=cx;py=cy;g.style.left=px-ox+'px';g.style.top=py-oy+'px';const h=hit();if(h!==tg){tg&&tg.classList.remove('drop');tg=h;tg&&tg.classList.add('drop')}};
  const pm=ev=>upd(ev.clientX,ev.clientY);
  const tm=ev=>{const c=ev.touches[0];if(c)upd(c.clientX,c.clientY)};
  const tick=()=>{const L=$('lib');if(py<90)L.scrollBy(0,-14);else if(py>innerHeight-90)L.scrollBy(0,14);raf=requestAnimationFrame(tick)};tick();
  const finish=ok=>{if(done)return;done=true;act=false;holdOn=false;cancelAnimationFrame(raf);
   document.removeEventListener('pointermove',pm);document.removeEventListener('pointerup',pu);document.removeEventListener('touchmove',tm);document.removeEventListener('touchend',te);document.removeEventListener('touchcancel',tc);window.removeEventListener('blur',tc);
   g.remove();e.classList.remove('dragging');tg&&tg.classList.remove('drop');dragEnd=Date.now();say('');
   if(ok&&tg){if(tg.dataset.fid){const f=fo(tg.dataset.fid);x.f=tg.dataset.fid;store();library();say('نُقل إلى «'+f.name+'»');setTimeout(()=>say(''),2500)}else if(x.f){delete x.f;store();library();say('نُقل إلى الرئيسية');setTimeout(()=>say(''),2500)}}};
  const pu=()=>finish(true),te=()=>finish(true),tc=()=>finish(false);
  // pointercancel يُتجاهل أثناء السحب (المتصفح يطلقه عند بدء التمرير)؛ الإنهاء عبر pointerup/touchend
  document.addEventListener('pointermove',pm);document.addEventListener('pointerup',pu);document.addEventListener('touchmove',tm,{passive:false});document.addEventListener('touchend',te);document.addEventListener('touchcancel',tc);window.addEventListener('blur',tc)}}
document.querySelectorAll('.shb').forEach(e=>e.onclick=()=>{shp=e.dataset.sh;tools()});
// ===== محرّر النص: اضغط لإضافة نص، اسحب المقبض العلوي للتحريك، الزوايا للتحجيم، والشريط للتنسيق =====
let backTool=null;function reveal(){if(!te)return;const v=$('view'),vr=v.getBoundingClientRect(),br=te.frame.getBoundingClientRect();v.scrollTop+=br.top-(vr.top+270)}
let tstyle={f:'def',z:42,b:0,u:0,i:0};const TP=10,TCOLS=['#111827','#2563eb','#dc2626','#16a34a','#f97316','#facc15','#9333ea'],pt2=z=>Math.round(z/3);
TCOLS.forEach(v=>{const e=document.createElement('button');e.className='sw';e.style.background=e.dataset.c=v;e.setAttribute('aria-label','لون '+v);e.onclick=()=>setT({c:v});$('tcols').append(e)});
FONTS.forEach(([id,n,f])=>{const x=el('button','tfi');x.textContent=n;x.dataset.f=id;x.style.fontFamily=f+',"Noto Sans Arabic",system-ui,sans-serif';x.setAttribute('role','option');x.onclick=()=>{$('tfonts').hidden=true;$('tfont').setAttribute('aria-expanded',false);setT({f:id});te&&te.ta.focus()};$('tfonts').append(x)});
function layoutText(){if(!te)return;const{k,el:sh0,frame,ta,mi}=te,r=sh0.clientWidth/W,st=frame.style;st.left=(k.x*r-TP)+'px';st.top=(k.y*r-TP)+'px';st.fontSize=(k.z*r)+'px';
 [ta,mi].forEach(n=>{const q=n.style;q.fontFamily=fam(k);q.fontWeight=k.b?700:400;q.fontStyle=k.i?'italic':'normal';q.textDecoration=k.u?'underline':'none'});ta.style.color=k.c;mi.textContent=ta.value+'​'}
function refreshBar(){if(!te)return;const k=te.k;$('tbold').setAttribute('aria-pressed',!!k.b);$('titl').setAttribute('aria-pressed',!!k.i);$('tund').setAttribute('aria-pressed',!!k.u);
 if(document.activeElement!==$('tsize'))$('tsize').value=pt2(k.z);[...$('tcols').children].forEach(e=>e.setAttribute('aria-pressed',e.dataset.c===k.c));
 $('tfontn').textContent=(FONTS.find(f=>f[0]===k.f)||FONTS[0])[1];[...$('tfonts').children].forEach(e=>e.setAttribute('aria-pressed',e.dataset.f===k.f))}
// يغيّر خصائص النص المفتوح ويتذكرها للنصوص الجديدة
function setT(o){if(!te)return;Object.assign(te.k,o);['f','z','b','u','i'].forEach(n=>{if(n in o)tstyle[n]=o[n]});layoutText();refreshBar();if('f' in o||'b' in o||'i' in o)document.fonts&&document.fonts.load(tfont({...te.k,z:20}),te.k.s||'أ').then(layoutText,()=>{})}
const placeBar=()=>{};
function startText(sh0,p,k,isNew){commitText();
 if(k.v!==2){const q=tbox(k);k.x=Math.round(q.x);k.v=2;k.f='def';k.b=1;k.u=k.u||0;k.i=k.i||0}
 const frame=el('div','tbox',''),grab=el('div','tgrab','<i></i><i></i><i></i>'),grow=el('div','tgrow'),mi=el('div','tmir'),ta=el('textarea','tta');
 grab.setAttribute('aria-label','تحريك النص');ta.setAttribute('dir','auto');ta.setAttribute('wrap','off');ta.setAttribute('rows','1');ta.setAttribute('spellcheck','false');ta.setAttribute('autocomplete','off');ta.setAttribute('autocapitalize','off');ta.setAttribute('aria-label','النص');ta.value=k.s;
 grow.append(mi,ta);frame.append(grab,grow);['nw','ne','sw','se'].forEach(c=>{const d=el('span','tdot c'+c);d.dataset.c=c;frame.append(d)});
 $('hint').textContent='';te={k,p,el:sh0,isNew,frame,ta,mi,grow,back:backTool};backTool=null;$('view').style.paddingBottom='70vh';sh0.append(frame);layoutText();$('txtbar').hidden=false;refreshBar();placeBar();paint(sh0);
 setTimeout(reveal,80);setTimeout(reveal,500);
 ta.oninput=()=>{k.s=ta.value;mi.textContent=ta.value+'​'};
 // التحريك (حتى إلى صفحة أخرى) والتحجيم
 let d=null,stopAuto=null;const V=$('view'),r=()=>te.el.clientWidth/W;
 const adopt=tgt=>{const ni=sheets().indexOf(tgt),np=b.pages[ni];if(ni<0||!np)return;
  if(!te.isNew){const n=te.p.s.indexOf(k);if(n>=0)te.p.s.splice(n,1);redos.set(te.p,[]);te.isNew=true}
  te.p=np;te.el=tgt;i=ni;tgt.append(frame);buttons()};
 const moveT=()=>{const tg=sheetAt(d.px,d.py,te.el);if(tg!==te.el)adopt(tg);const R=te.el.getBoundingClientRect(),q=R.width/W;
  k.x=Math.max(0,Math.min(W-40,Math.round((d.px+d.ox-R.left)/q)));k.y=Math.max(0,Math.min(H-40,Math.round((d.py+d.oy-R.top)/q)));layoutText()};
 const stop=()=>{d=null;if(stopAuto)stopAuto();stopAuto=null;V.removeEventListener('pointermove',mv);V.removeEventListener('pointerup',up);V.removeEventListener('pointercancel',up)};
 te.stop=stop;
 frame.onpointerdown=e=>{const t=e.target,c=t.dataset&&t.dataset.c;if(t===ta)return;e.preventDefault();if(d)stop();const g=grow.getBoundingClientRect(),R=te.el.getBoundingClientRect(),q=R.width/W;
  d={id:e.pointerId,c,sx:e.clientX,sy:e.clientY,px:e.clientX,py:e.clientY,x:k.x,y:k.y,z:k.z,w:g.width,h:g.height,ox:R.left+k.x*q-e.clientX,oy:R.top+k.y*q-e.clientY,moved:false};
  try{V.setPointerCapture(e.pointerId)}catch(_){try{frame.setPointerCapture(e.pointerId)}catch(_){}}
  V.addEventListener('pointermove',mv);V.addEventListener('pointerup',up);V.addEventListener('pointercancel',up)};
 function mv(e){if(!d||pz||e.pointerId!==d.id)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy,q=r();d.px=e.clientX;d.py=e.clientY;
  if(!d.c){if(!d.moved&&Math.hypot(dx,dy)<4)return;d.moved=true;
   if(!stopAuto)stopAuto=autoScroll(()=>d&&d.moved&&!d.c?[d.px,d.py]:null,()=>{if(d&&!d.c)moveT()});
   moveT();return}
  const hx=d.c.includes('e')?1:-1,hy=d.c.includes('s')?1:-1,f=Math.max(.15,1+((hx*dx)/d.w+(hy*dy)/d.h)/2),z=Math.max(9,Math.min(360,Math.round(d.z*f))),g=z/d.z;
  k.z=z;if(hx<0)k.x=Math.round(d.x+d.w/q*(1-g));if(hy<0)k.y=Math.round(d.y+d.h/q*(1-g));tstyle.z=z;refreshBar();layoutText()}
 function up(e){if(!d||e.pointerId!==d.id)return;const id=d.id;stop();try{V.releasePointerCapture(id)}catch(_){}ta.focus()}
 // الكتابة تبدأ بعد انتهاء اللمس حتى لا يسحب المتصفح التركيز
 document.addEventListener('click',()=>{te&&te.ta.focus()},{once:true,capture:true});setTimeout(()=>te&&te.ta===ta&&document.activeElement!==ta&&ta.focus(),60)}
function commitText(leave,keep){if(!te)return;const te0=te,{k,p,el:sh0,isNew,frame}=te;te0.stop&&te0.stop();te=null;frame.remove();$('view').style.paddingBottom='';$('txtbar').hidden=true;$('tfonts').hidden=true;$('tfont').setAttribute('aria-expanded',false);
 k.s=k.s.replace(/\s+$/,'');const has=k.s.trim().length>0;
 if(isNew){if(has){p.s.push(k);redos.set(p,[])}}else if(!has){const n=p.s.indexOf(k);if(n>=0)p.s.splice(n,1);redos.set(p,[])}
 paint(sh0);if(b)buttons();store();if(!keep&&tool==='txt'){if(te0.back){tool=te0.back;color=tool==='hi'?hiColor:penColor;tools()}else if(leave)leaveTool('txt')}}
$('txtbar').addEventListener('mousedown',e=>{if(!/INPUT|SELECT/.test(e.target.tagName))e.preventDefault()});
$('tbold').onclick=()=>te&&setT({b:te.k.b?0:1});$('titl').onclick=()=>te&&setT({i:te.k.i?0:1});$('tund').onclick=()=>te&&setT({u:te.k.u?0:1});
const bump=d=>{if(te)setT({z:Math.max(9,Math.min(360,(pt2(te.k.z)+d)*3))})};$('tdec').onclick=()=>bump(-1);$('tinc').onclick=()=>bump(1);
$('tsize').onchange=e=>{const v=parseFloat(e.target.value);if(te&&v>0)setT({z:Math.max(9,Math.min(360,Math.round(v*3)))});else refreshBar();te&&te.ta.focus()};
$('tcustom').oninput=e=>setT({c:e.target.value});
$('tfont').onclick=()=>{const o=$('tfonts').hidden;$('tfonts').hidden=!o;$('tfont').setAttribute('aria-expanded',o);placeBar()};
$('tdel').onclick=()=>{if(!te)return;te.k.s='';commitText(true)};$('tok').onclick=()=>commitText(true);

// ===== مساعدات نقل النص والملصق بين الصفحات =====
// الصفحة التي تحت الإصبع (وإن كان بين صفحتين تبقى الحالية)
function sheetAt(cx,cy,cur){const L=sheets();for(const e of L){const r=e.getBoundingClientRect();if(cy>=r.top&&cy<=r.bottom)return e}return cur}
// تمرير تلقائي عند سحب العنصر قرب أعلى أو أسفل الشاشة؛ get() تعيد [x,y] أو null
function autoScroll(get,after){let raf=0,on=true;const v=$('view');
 const tick=()=>{if(!on)return;const p=get();if(p){const vr=v.getBoundingClientRect(),vb=Math.min(vr.bottom,window.visualViewport?visualViewport.offsetTop+visualViewport.height:innerHeight),top=vr.top+200,bot=vb-120,y=p[1];let dy=0;
  if(y<top)dy=-Math.min(14,(top-y)/8+2);else if(y>bot)dy=Math.min(14,(y-bot)/8+2);
  if(dy){const b0=v.scrollTop;v.scrollTop+=dy;if(v.scrollTop!==b0)after()}}
  raf=requestAnimationFrame(tick)};
 raf=requestAnimationFrame(tick);return()=>{on=false;cancelAnimationFrame(raf)}}
// الخروج من وضع النص/الملصق إلى الأداة السابقة
function leaveTool(from,back){if(tool!==from)return;let t=back||toolBefore;if(!t||t==='txt'||t==='stk'||t==='dp'||t==='sel')t='hand';tool=t;color=t==='hi'?hiColor:penColor;tools()}
// الضغط على الخلفية (خارج الصفحات) يثبّت النص أو الملصق ويخرج من وضعه
$('view').addEventListener('pointerdown',e=>{if(e.target.closest('.sheet'))return;
 if(te){const bk=te.back;commitText(false,true);leaveTool('txt',bk)}else if(ske){const bk=ske.back;endStk();if(!bk)leaveTool('stk')}});
// ===== تحريك الملصقات وتغيير حجمها: اسحب الملصق للتحريك، الدوائر في الزوايا أو الشريط للحجم =====
const clampN=(v,a,z)=>Math.max(a,Math.min(z,v)),SKMIN=24,SKMAX=900;let skRaf=0;
function layoutStk(){if(!ske)return;const{k,el:sh0,frame}=ske,r=sh0.clientWidth/W,[a,c]=stkHalf(k),st=frame.style;
 st.left=(k.x-a)*r+'px';st.top=(k.y-c)*r+'px';st.width=2*a*r+'px';st.height=2*c*r+'px';st.transform=k.r?'rotate('+k.r+'rad)':'';$('skrange').value=Math.round(k.w)}
function skDirty(){layoutStk();if(!skRaf)skRaf=requestAnimationFrame(()=>{skRaf=0;if(ske&&b)paint(ske.el)})}
// يمرّر الصفحة بحيث لا يختبئ الملصق تحت الأشرطة
function skReveal(){if(!ske)return;const v=$('view'),vr=v.getBoundingClientRect(),br=ske.frame.getBoundingClientRect(),top=vr.top+215,bot=vr.bottom-110;
 if(br.top<top)v.scrollTop-=top-br.top;else if(br.bottom>bot)v.scrollTop+=Math.min(br.bottom-bot,br.top-top)}
function startStk(sh0,p,k){const keep=ske?ske.back:null;endStk(false);
 const frame=el('div','skf');['nw','ne','sw','se','rot'].forEach(c=>{const d=el('span','skd c'+c);d.dataset.c=c;frame.append(d)});
 sh0.append(frame);ske={k,p,el:sh0,frame,back:backTool||keep};backTool=null;$('hint').textContent='اسحب الملصق لتحريكه (حتى إلى صفحة أخرى)، الدوائر للحجم، والدائرة العلوية للتدوير';$('skbar').hidden=false;$('ed').classList.add('stksel');layoutStk();skReveal();
 let d=null,stopAuto=null;const V=$('view');
 const adoptS=tgt=>{const ni=sheets().indexOf(tgt),np=b.pages[ni];if(ni<0||!np)return;const old=ske.el,op=ske.p,n=op.s.indexOf(k);
  if(n>=0)op.s.splice(n,1);np.s.push(k);redos.set(op,[]);redos.set(np,[]);ske.p=np;ske.el=tgt;i=ni;tgt.append(frame);paint(old);paint(tgt);buttons()};
 const moveS=()=>{const tg=sheetAt(d.px,d.py,ske.el);if(tg!==ske.el)adoptS(tg);const R=ske.el.getBoundingClientRect(),q=R.width/W;
  k.x=clampN(Math.round((d.px+d.ox-R.left)/q),0,W);k.y=clampN(Math.round((d.py+d.oy-R.top)/q),0,H);skDirty()};
 const stop=()=>{d=null;if(stopAuto)stopAuto();stopAuto=null;V.removeEventListener('pointermove',mv);V.removeEventListener('pointerup',up);V.removeEventListener('pointercancel',up)};
 ske.stop=stop;
 frame.onpointerdown=e=>{if(pz)return;e.preventDefault();e.stopPropagation();if(d)stop();const q=ske.el.getBoundingClientRect(),r=q.width/W,cx=q.left+k.x*r,cy=q.top+k.y*r;
  d={id:e.pointerId,a0:Math.atan2(e.clientY-cy,e.clientX-cx),r0:k.r||0,c:e.target.dataset&&e.target.dataset.c,sx:e.clientX,sy:e.clientY,px:e.clientX,py:e.clientY,x:k.x,y:k.y,w:k.w,r,cx,cy,ox:cx-e.clientX,oy:cy-e.clientY,moved:false,d0:Math.max(10,Math.hypot(e.clientX-cx,e.clientY-cy))};
  try{V.setPointerCapture(e.pointerId)}catch(_){try{frame.setPointerCapture(e.pointerId)}catch(_){}}
  V.addEventListener('pointermove',mv);V.addEventListener('pointerup',up);V.addEventListener('pointercancel',up)};
 function mv(e){if(!d||pz||e.pointerId!==d.id)return;d.px=e.clientX;d.py=e.clientY;
  if(d.c==='rot'){let r=d.r0+Math.atan2(e.clientY-d.cy,e.clientX-d.cx)-d.a0;r=Math.atan2(Math.sin(r),Math.cos(r));const q=Math.PI/4,n=Math.round(r/q);if(Math.abs(r-n*q)<.05)r=n*q;k.r=Math.round(r*1000)/1000||0;if(!k.r)delete k.r;skDirty()}
  else if(!d.c){if(!d.moved&&Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<4)return;d.moved=true;
   if(!stopAuto)stopAuto=autoScroll(()=>d&&d.moved&&!d.c?[d.px,d.py]:null,()=>{if(d&&!d.c)moveS()});
   moveS()}
  else{k.w=clampN(Math.round(d.w*Math.hypot(e.clientX-d.cx,e.clientY-d.cy)/d.d0),SKMIN,SKMAX);skDirty()}}
 function up(e){if(!d||e.pointerId!==d.id)return;const id=d.id;stop();try{V.releasePointerCapture(id)}catch(_){}store()}
 paint(sh0)}
function endStk(restore=true){if(!ske)return;const{el:sh0,frame,back,stop}=ske;if(stop)stop();ske=null;frame.remove();$('skbar').hidden=true;$('ed').classList.remove('stksel');if($('hint').textContent.startsWith('اسحب الملصق'))$('hint').textContent='';
 if(b){paint(sh0);store()}if(restore&&back&&tool==='stk'){tool=back;color=tool==='hi'?hiColor:penColor;tools()}}
const skSize=f=>{if(!ske)return;ske.k.w=clampN(Math.round(ske.k.w*f),SKMIN,SKMAX);skDirty();store()};
$('skinc').onclick=()=>skSize(1.15);$('skdec').onclick=()=>skSize(1/1.15);
$('skrange').oninput=e=>{if(!ske)return;ske.k.w=clampN(+e.target.value,SKMIN,SKMAX);skDirty()};$('skrange').onchange=()=>store();
$('skdel').onclick=()=>{if(!ske)return;const{k,p}=ske,n=p.s.indexOf(k);if(n>=0)p.s.splice(n,1);redos.set(p,[]);endStk();buttons()};
$('skok').onclick=()=>endStk();
$('skbar').addEventListener('mousedown',e=>{if(!/INPUT|SELECT/.test(e.target.tagName))e.preventDefault()});
// ===== تكبير وتصغير بسحب الإصبعين (وCtrl+عجلة الفأرة على الحاسوب) =====
(()=>{const V=$('view'),P=$('pages');
 const two=e=>[...e.touches].filter(t=>V.contains(t.target)&&t.touchType!=='stylus');
 const mid=t=>[(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2],gap=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 V.addEventListener('touchstart',e=>{if(!b||pz)return;const t=two(e);if(t.length<2)return;
  // الإصبع الثاني يلغي أي رسمة أو سحب بدأ بالإصبع الأول
  if(s){const x=s.el;s=null;x.querySelector('canvas.live')?.remove();paint(x)}
  mv=null;pan=null;tap=null;drop();cancelAnimationFrame(glide);
  const[cx,cy]=mid(t),pr=P.getBoundingClientRect();
  pz={d0:Math.max(24,gap(t)),k:1,cx,cy,x0:cx,y0:cy,sl:V.scrollLeft,st:V.scrollTop,a:anchorAt(cx,cy)};
  P.style.transformOrigin=(cx-pr.left)+'px '+(cy-pr.top)+'px';P.style.willChange='transform'},{passive:true});
 V.addEventListener('touchmove',e=>{if(!pz)return;const t=two(e);if(t.length<2)return;const[cx,cy]=mid(t);
  pz.k=clampN(gap(t)/pz.d0,ZMIN/zoom,ZMAX/zoom);pz.cx=cx;pz.cy=cy;
  // إن كان المتصفح يمرّر الصفحة بنفسه نخصم تمريره حتى لا تتحرك مرتين
  P.style.transform='translate('+(cx-pz.x0+V.scrollLeft-pz.sl)+'px,'+(cy-pz.y0+V.scrollTop-pz.st)+'px) scale('+pz.k+')';
  if(e.cancelable)e.preventDefault()},{passive:false});
 const end=e=>{if(!pz||two(e).length>=2)return;const q=pz;pz=null;P.style.transform=P.style.transformOrigin=P.style.willChange='';
  let z=clampN(zoom*q.k,ZMIN,ZMAX);if(Math.abs(z-1)<.07)z=1;setZoom(z,q.a,q.cx,q.cy)};
 V.addEventListener('touchend',end);V.addEventListener('touchcancel',end);
 V.addEventListener('wheel',e=>{if(!e.ctrlKey||!b)return;e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.004),anchorAt(e.clientX,e.clientY),e.clientX,e.clientY)},{passive:false})})();
// ===== شاشة الترحيب: تظهر عند كل فتح للتطبيق =====
(()=>{const sp=$('splash');let seen=false;try{seen=sessionStorage.getItem('daftari-welcome')==='1'}catch(_){}
 if(seen)return;sp.hidden=false;let done=false;
 const go=()=>{if(done)return;done=true;try{sessionStorage.setItem('daftari-welcome','1')}catch(_){}sp.classList.add('out');setTimeout(()=>sp.remove(),800)};
 $('splashGo').onclick=go;setTimeout(go,9000)})();
tools();

/* ===== أدوات الدراسة v40: بطاقات، بحث، جرعات، قوالب، مسرد، مؤقت، امتحانات ===== */
(()=>{const DAY=864e5,IV=[0,1,2,4,8,16,32];let S={cards:[],gloss:[],exam:[],time:{},drugs:[],tpl:null},ready=false,tm=null,body=null,msg=null;
const TPL=[['حالة سريرية','النوع/السلالة:\nالعمر والوزن:\nالشكوى:\nالأعراض:\nالفحص السريري:\nالتشخيص التفريقي:\nالتشخيص:\nالعلاج:\nالمتابعة:'],['جدول تطعيمات','المرض | اللقاح | العمر | الجرعة المنشطة\n---------------------------------------\n'],['فترات السحب','الدواء | اللحم (أيام) | الحليب (أيام) | البيض (أيام)\n---------------------------------------------\n'],['دواء','الاسم:\nالمجموعة:\nالجرعة (mg/kg):\nالطريق:\nالتكرار:\nالتحذيرات:\nفترة السحب:']];
const load=async()=>{if(ready)return;try{const v=await io('readonly',o=>o.get('study'));if(v)Object.assign(S,v)}catch(_){}if(!S.tpl)S.tpl=TPL.map(x=>[...x]);ready=true};
const save=()=>io('readwrite',o=>o.put(S,'study')).catch(()=>{});
const E=(t,c,x)=>{const e=el(t,c);if(x!=null)e.textContent=x;return e};
const btn=(t,f,c)=>{const b=E('button',c||'',t);b.onclick=f;return b};
const inp=(ph,type,v)=>{const i=E('input','sin');i.placeholder=ph;if(type)i.type=type;if(v!=null)i.value=v;i.setAttribute('aria-label',ph);return i};
const say=t=>{if(msg)msg.textContent=t};
window.TMS={async card(front,back){await load();front=(front||'').trim();if(!front)return;back=back!=null?back:(prompt('الجواب / المعنى (الوجه الخلفي للبطاقة)')||'').trim();if(!back)return;S.cards.push({id:uid(),f:front,b:back,s:'',box:0,due:Date.now(),t:Date.now()});await save();tell2('أُضيفت بطاقة مراجعة')},
 async term(t){await load();t=(t||'').trim();if(!t)return;const m=(prompt('معنى «'+t.slice(0,40)+'»')||'').trim();if(!m)return;S.gloss.push({id:uid(),t,m});await save();tell2('أُضيف إلى المسرد')}};
async function openStudy(tab='cards'){await load();body=E('div','lbody');msg=E('p','lmsg');const tabs=E('div','ltabs');
 [['cards','🃏 بطاقات'],['search','🔍 بحث'],['dose','💉 جرعات'],['tpl','📋 قوالب'],['gloss','📖 مسرد'],['timer','⏱ مؤقت'],['exam','📅 امتحانات']].forEach(([k,n])=>{const x=E('button','',n);x.setAttribute('aria-pressed',k===tab);x.onclick=()=>openStudy(k);tabs.append(x)});
 openSheet([head('أدوات الدراسة'),tabs,msg,body]);({cards,search,dose,tpl,gloss,timer,exam})[tab]()}
// ---- بطاقات بتكرار متباعد (صندوق 0..6، الفاصل بالأيام) ----
function cards(){const due=S.cards.filter(c=>c.due<=Date.now());
 body.append(E('p','lnote','عدد البطاقات: '+S.cards.length+' — المستحقة الآن: '+due.length+'. يمكنك إضافة بطاقة من أي نص مؤشَّر داخل الدفتر بزر «🃏 بطاقة».'));
 if(due.length)body.append(btn('ابدأ المراجعة ('+due.length+')',()=>review(due.slice().sort(()=>Math.random()-.5)),'main'));
 const f=inp('السؤال / المصطلح'),b=inp('الجواب'),s=inp('المادة (اختياري)');body.append(f,b,s,btn('＋ إضافة بطاقة',async()=>{if(!f.value.trim()||!b.value.trim())return;S.cards.push({id:uid(),f:f.value.trim(),b:b.value.trim(),s:s.value.trim(),box:0,due:Date.now(),t:Date.now()});await save();openStudy('cards')}));
 S.cards.slice().reverse().slice(0,60).forEach(c=>{const r=E('div','srow2');r.append(E('span','','■ '+c.f+' ← '+c.b+(c.s?' ('+c.s+')':'')),btn('✕',async()=>{if(!confirm('حذف البطاقة؟'))return;S.cards=S.cards.filter(x=>x!==c);await save();openStudy('cards')},'sx'));body.append(r)})}
function review(q){body.textContent='';if(!q.length){body.append(E('p','lnote','انتهت المراجعة 🎉'),btn('رجوع',()=>openStudy('cards'),'main'));return}
 const c=q[0],card=E('div','scard');card.append(E('b','',c.f));const ans=E('div','sans',c.b);ans.hidden=true;card.append(ans);body.append(E('p','lnote','المتبقي: '+q.length),card);
 const row=E('div','gbar');const rate=(n,g)=>btn(n,async()=>{c.box=g===0?0:Math.min(6,c.box+g);c.due=Date.now()+(g===0?6e4*10:IV[c.box]*DAY);await save();review(q.slice(1))});
 const show=btn('إظهار الجواب',()=>{ans.hidden=false;row.textContent='';row.append(rate('نسيت',0),rate('صعب',1),rate('جيد',2),rate('سهل',3))},'main');row.append(show);body.append(row,btn('إنهاء',()=>openStudy('cards')))}
// ---- بحث في كل الدفاتر ----
function search(){const i=inp('ابحث في أسماء الدفاتر والنصوص وملفات PDF','search'),out=E('div'),go=btn('بحث',run,'main');i.onkeydown=e=>{if(e.key==='Enter')run()};body.append(i,go,out);
 async function run(){const q=i.value.trim().toLowerCase();if(!q)return;out.textContent='جارٍ البحث…';const res=[];
  for(const bk of books){if(bk.folder||bk.del)continue;if((bk.name||'').toLowerCase().includes(q))res.push([bk,0,'اسم الدفتر: '+bk.name]);
   for(let n=0;n<(bk.pages||[]).length&&res.length<80;n++){const p=bk.pages[n];let txt=(p.s||[]).filter(k=>typeof k.s==='string').map(k=>k.s).join(' ');
    if(p.img){try{const w=await raw('txt:'+p.img);if(Array.isArray(w))txt+=' '+w.map(x=>x.t).join(' ')}catch(_){}}
    const at=txt.toLowerCase().indexOf(q);if(at>=0)res.push([bk,n,'…'+txt.slice(Math.max(0,at-30),at+60).replace(/\s+/g,' ')+'…'])}}
  out.textContent='';if(!res.length){out.append(E('p','lnote','لا نتائج'));return}
  res.slice(0,80).forEach(([bk,n,sn])=>{const r=btn(bk.name+' — صفحة '+(n+1)+'\n'+sn,()=>{closeSheet();open(bk);i0(n)},'sres');out.append(r)})}}
const i0=n=>{if(n>0){i=n;render()}};
// ---- حاسبة الجرعات ----
function dose(){body.append(E('p','lnote','⚠️ للمساعدة في الحساب فقط. راجع دائماً مرجع الدواء والجرعة المعتمدة قبل التطبيق.'));
 const w=inp('وزن الحيوان (kg)','number'),d=inp('الجرعة (mg/kg)','number'),c=inp('تركيز الدواء (mg/mL)','number'),n=inp('اسم الدواء (للحفظ)'),o=E('div','scard');
 const calc=()=>{const W=+w.value,D=+d.value,C=+c.value;o.textContent='';if(!W||!D)return;const mg=W*D;o.append(E('b','','الجرعة الكلية: '+mg.toFixed(2)+' mg'));if(C)o.append(E('div','sans','الحجم: '+(mg/C).toFixed(2)+' mL'))};
 [w,d,c].forEach(x=>x.oninput=calc);body.append(w,d,c,o,n,btn('💾 حفظ الدواء',async()=>{if(!n.value.trim())return;S.drugs.push({n:n.value.trim(),d:+d.value||0,c:+c.value||0});await save();openStudy('dose')}));
 S.drugs.forEach(x=>{const r=E('div','srow2');r.append(btn(x.n+' — '+x.d+' mg/kg'+(x.c?' — '+x.c+' mg/mL':''),()=>{d.value=x.d||'';c.value=x.c||'';calc()},'sres'),btn('✕',async()=>{S.drugs=S.drugs.filter(y=>y!==x);await save();openStudy('dose')},'sx'));body.append(r)})}
// ---- قوالب قابلة للتعديل ----
function tpl(){body.append(E('p','lnote','عدّل القالب واحفظه، ثم انسخه والصقه في الدفتر بأداة النص.'));
 S.tpl.forEach((t,k)=>{const n=inp('اسم القالب','',t[0]),a=E('textarea','sin');a.rows=6;a.value=t[1];a.setAttribute('aria-label','نص القالب');const r=E('div','gbar');
  r.append(btn('نسخ',()=>{try{navigator.clipboard.writeText(a.value);say('تم النسخ')}catch(_){a.select();say('حدّد النص وانسخه')}},'main'),btn('حفظ',async()=>{S.tpl[k]=[n.value||'قالب',a.value];await save();say('تم الحفظ')}),btn('حذف',async()=>{S.tpl.splice(k,1);await save();openStudy('tpl')}));body.append(n,a,r)});
 body.append(btn('＋ قالب جديد',async()=>{S.tpl.push(['قالب جديد','']);await save();openStudy('tpl')},'main'))}
// ---- مسرد المصطلحات ----
function gloss(){const q=inp('ابحث في المسرد','search'),L=E('div'),t=inp('المصطلح (لاتيني/إنجليزي)'),m=inp('المعنى بالعربي');
 const draw=()=>{L.textContent='';S.gloss.filter(x=>(x.t+x.m).toLowerCase().includes(q.value.toLowerCase())).sort((a,b)=>a.t.localeCompare(b.t)).forEach(x=>{const r=E('div','srow2');r.append(E('span','',x.t+' — '+x.m),btn('🃏',async()=>{await TMS.card(x.t,x.m)}),btn('✕',async()=>{S.gloss=S.gloss.filter(y=>y!==x);await save();draw()},'sx'));L.append(r)})};
 q.oninput=draw;body.append(E('p','lnote','أضف مصطلحاً هنا أو من نص مؤشَّر داخل الدفتر بزر «📖 مسرد». زر 🃏 يحوّل المصطلح إلى بطاقة.'),t,m,btn('＋ إضافة',async()=>{if(!t.value.trim()||!m.value.trim())return;S.gloss.push({id:uid(),t:t.value.trim(),m:m.value.trim()});await save();openStudy('gloss')},'main'),q,L);draw()}
// ---- مؤقت مذاكرة وإحصاء الساعات ----
function timer(){const s=inp('المادة (مثال: تشريح)'),min=E('select','sin');[15,25,45,60].forEach(v=>{const o=E('option','',v+' دقيقة');o.value=v;min.append(o)});min.value=25;const o=E('div','scard');
 const upd=()=>{o.textContent='';if(tm){const r=Math.max(0,Math.ceil((tm.end-Date.now())/1e3));o.append(E('b','',String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0')),E('div','sans',tm.s))}else o.append(E('b','','جاهز'))};
 body.append(s,min,o,btn('▶ ابدأ',()=>{if(tm)return;const sub=s.value.trim()||'عام',mn=+min.value;tm={s:sub,end:Date.now()+mn*6e4,id:setInterval(async()=>{if(Date.now()<tm.end){if(body&&body.isConnected)upd();return}clearInterval(tm.id);S.time[tm.s]=(S.time[tm.s]||0)+mn;tm=null;await save();try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(_){}tell2('انتهى وقت المذاكرة 👏');if(body&&body.isConnected)openStudy('timer')},1e3)};upd()},'main'),btn('⏹ إيقاف',()=>{if(tm){clearInterval(tm.id);tm=null}upd()}));upd();
 const tot=Object.entries(S.time);body.append(E('h4','','إجمالي المذاكرة'));if(!tot.length)body.append(E('p','lnote','لا جلسات بعد'));tot.forEach(([k,v])=>body.append(E('div','srow2',k+': '+Math.floor(v/60)+' س '+v%60+' د')))}
// ---- امتحانات ----
function exam(){const n=inp('اسم الامتحان'),d=inp('التاريخ','date');body.append(n,d,btn('＋ إضافة',async()=>{if(!n.value.trim()||!d.value)return;S.exam.push({id:uid(),n:n.value.trim(),d:d.value});await save();openStudy('exam')},'main'));
 S.exam.slice().sort((a,b)=>a.d<b.d?-1:1).forEach(x=>{const left=Math.ceil((new Date(x.d+'T00:00')-Date.now())/DAY),r=E('div','srow2');r.append(E('span','',x.n+' — '+x.d+' — '+(left<0?'انتهى':left===0?'اليوم':'باقي '+left+' يوم')),btn('✕',async()=>{S.exam=S.exam.filter(y=>y!==x);await save();openStudy('exam')},'sx'));body.append(r)})}
// ---- ربط الواجهة ----
const lb=btn('📚 الدراسة',()=>openStudy('cards'),'round study');lb.setAttribute('aria-label','أدوات الدراسة');$('libmenu').before(lb);
const sb=$('selbar');sb.append(btn('🃏 بطاقة',()=>{if(sel)TMS.card(selText())}),btn('📖 مسرد',()=>{if(sel)TMS.term(selText())}))})();


// ===== لوحة القلم: ضغطة مطوّلة على القلم / قلم الحبر / التأشير تفتح الحجم واللون وعمق اللون =====
(()=>{
const NAMES={pen:'القلم',brush:'قلم الحبر',hi:'التأشير'},PEN_COLORS=['#111827','#2563eb','#dc2626','#16a34a','#f97316','#facc15','#9333ea'],HI_COLORS=['#facc15','#4ade80','#f472b6','#60a5fa'];
let panel=null,owner=null;
const hexOf=()=>tool==='hi'?hiColor:penColor;
function build(){
 panel=el('div','ppanel');panel.id='penpanel';panel.hidden=true;panel.setAttribute('role','dialog');
 panel.innerHTML='<div class="pp-h"><span id="ppt"></span><span class="pp-b"><button class="pp-dp" id="ppdp" aria-label="قطّارة اللون">'+'<svg viewBox="0 0 24 24" aria-hidden="true"><path style="stroke:none" fill="currentColor" fill-opacity=".16" d="M5 19l1-3.5 8-8 2.5 2.5-8 8z"/><path d="M14 5l5 5M5 19l1-3.5 8-8 2.5 2.5-8 8zM16 4l1.5-1.5a2 2 0 013 3L19 7"/></svg></button><button class="pp-x" aria-label="إغلاق">✕</button></span></div>'
  +'<div class="pp-prev"><svg viewBox="0 0 280 64" preserveAspectRatio="none" aria-hidden="true"><path id="ppv" d="M14 44C46 6 72 6 100 34S168 58 204 24S250 14 268 30"/></svg></div>'
  +'<label class="pp-row"><span>الحجم</span><input type="range" id="psize" min="1" max="20" step="1" aria-label="الحجم"><output id="psizev"></output></label>'
  +'<div class="pp-row col"><span>اللون</span><div class="pp-cols" id="pcols"></div></div>'
  +'<label class="pp-row"><span>عمق اللون</span><input type="range" id="pdepth" min="10" max="100" step="1" aria-label="عمق اللون"><output id="pdepthv"></output></label>';
 document.body.append(panel);
 panel.querySelector('.pp-x').onclick=close;panel.querySelector('#ppdp').onclick=()=>{close();$('dp').click()};
 const sz=panel.querySelector('#psize'),dp=panel.querySelector('#pdepth');
 sz.oninput=()=>{$('size').value=sz.value;tools();sync()};
 dp.oninput=()=>{depth[tool]=dp.value/100;sync()};
 const cu=document.createElement('input');cu.type='color';cu.id='pcustom';cu.setAttribute('aria-label','لون آخر');cu.oninput=()=>{pick(cu.value);sync()};panel.querySelector('#pcols').append(cu);
 // clicks inside never reach the page
 panel.addEventListener('pointerdown',e=>e.stopPropagation());
}
function fillColors(){const box=panel.querySelector('#pcols'),cu=panel.querySelector('#pcustom');[...box.querySelectorAll('.sw')].forEach(x=>x.remove());
 (tool==='hi'?HI_COLORS:PEN_COLORS).forEach(v=>{const b=el('button','sw');b.style.background=b.dataset.c=v;b.setAttribute('aria-label','لون '+v);b.onclick=()=>{pick(v);sync()};box.insertBefore(b,cu)})}
function sync(){if(!panel)return;const c=hexOf(),d=depth[tool],z=+$('size').value;
 panel.style.setProperty('--pc',c);
 const sz=panel.querySelector('#psize'),dp=panel.querySelector('#pdepth');sz.value=z;dp.value=Math.round(d*100);
 panel.querySelector('#psizev').textContent=z;panel.querySelector('#pdepthv').textContent=Math.round(d*100)+'%';
 const v=panel.querySelector('#ppv');v.style.strokeWidth=Math.max(1.2,z*(tool==='hi'?3.2:tool==='brush'?.95:.7));v.style.strokeOpacity=d;
 panel.querySelector('#pcustom').value=/^#[0-9a-f]{6}$/i.test(c)?c:'#111827';
 panel.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c.toLowerCase()===String(c).toLowerCase()));
 document.querySelectorAll('.ib[data-t]').forEach(b=>{const k=b.dataset.t;if(depth[k]!==undefined){if(depth[k]!==(k==='hi'?.35:1))b.dataset.d=1;else delete b.dataset.d}})}
function open(btn,r){if(!panel)build();owner=btn;
 panel.querySelector('#ppt').textContent=NAMES[btn.dataset.t];fillColors();sync();panel.hidden=false;
 // place under the pressed button, keep inside the screen, caret points at the button
 const pw=panel.offsetWidth,vw=document.documentElement.clientWidth,cx=r.left+r.width/2;
 const left=Math.max(10,Math.min(vw-pw-10,cx-pw/2));
 panel.style.left=left+'px';panel.style.top=(r.bottom+12)+'px';const ax=Math.max(22,Math.min(pw-22,cx-left));panel.style.setProperty('--ax',ax+'px');panel.style.setProperty('--ox',ax+'px');
 panel.style.animation='none';void panel.offsetWidth;panel.style.animation='';}
function close(){if(panel)panel.hidden=true;owner=null}
document.addEventListener('pointerdown',e=>{if(!panel||panel.hidden)return;if(!e.target.closest('#penpanel'))close()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('resize',close);
// switching tool or leaving the editor closes it
const tsel='.ib[data-t]';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest(tsel);if(lpFired&&b&&!lpBusy){lpFired=false;e.stopImmediatePropagation();e.preventDefault();return}if(panel&&!panel.hidden&&b&&b!==owner)close()},true);
// long press
let lpT=0,lpFired=false,lpBusy=false,lpX=0,lpY=0,lpR=null;
document.querySelectorAll('.ib[data-t="pen"],.ib[data-t="brush"],.ib[data-t="hi"]').forEach(b=>{
 b.addEventListener('pointerdown',e=>{if(e.button)return;lpFired=false;lpX=e.clientX;lpY=e.clientY;lpR=b.getBoundingClientRect();clearTimeout(lpT);
  lpT=setTimeout(()=>{lpBusy=true;b.click();lpBusy=false;lpFired=true;try{navigator.vibrate&&navigator.vibrate(14)}catch(_){}open(b,lpR);setTimeout(()=>{lpFired=false},1200)},430)});
 b.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-lpX,e.clientY-lpY)>10)clearTimeout(lpT)});
 ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>clearTimeout(lpT)));
 b.addEventListener('contextmenu',e=>e.preventDefault())});
// the first tap on a tool shows how to reach the panel (once)
let told=false;try{told=localStorage.getItem('tm-pp-hint')==='1'}catch(_){}
document.querySelectorAll('.ib[data-t="pen"]').forEach(b=>b.addEventListener('click',()=>{if(told||lpFired||lpBusy)return;told=true;try{localStorage.setItem('tm-pp-hint','1')}catch(_){}setTimeout(()=>{const t='نصيحة: اضغط مطوّلاً على القلم لتغيير الحجم واللون وعمق اللون';$('hint').textContent=t;setTimeout(()=>{if($('hint').textContent===t)$('hint').textContent=''},4500)},50)}));
window.TMpen={close};
})();

// ===== التحقق من التحديث: دوامة الكريستال السكري =====
(()=>{
const APP_VER=58;                 // يجب أن يطابق رقم الإصدار المثبّت والمنشور
const UPDATE_REPO='';             // يُملأ تلقائياً أثناء بناء الـ APK على GitHub Actions (اسم-الحساب/اسم-المستودع). لا تكتبه يدوياً
const box=$('upd'),vs=box.querySelector('.vs'),ob=box.querySelector('.ob'),of=box.querySelector('.of'),lab=$('updl'),labT=lab.querySelector('span'),dot=lab.querySelector('i');
let busy=false,raf=0,t0=0,snap=false,snapP=0,lt=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const stage=n=>{vs.classList.remove('state-idle','state-charge','state-vortex','state-pop','state-err');void vs.offsetWidth;vs.classList.add(n)};
const label=(t,c,ms)=>{clearTimeout(lt);labT.textContent=t;dot.style.background=dot.style.color=c||'#f472b6';lab.classList.add('show');if(ms)lt=setTimeout(()=>lab.classList.remove('show'),ms)};
// ---- البلورات المدارية (تدور أمام المصاصة وخلفها) ----
const CR=[[0,66,22,-22,10,'#38BDF8','d'],[.4,70,24,-22,8,'#F472B6','c'],[.8,64,20,-22,11,'#FEF08A','s'],[1.2,68,23,-22,9,'#C084FC','d'],[1.6,65,21,-22,8,'#FFFFFF','s'],[.2,58,19,24,8,'#F472B6','d'],[1.1,60,20,24,9,'#38BDF8','s']];
const STAR='polygon(50% 0%,64% 36%,100% 50%,64% 64%,50% 100%,36% 64%,0% 50%,36% 36%)',DIA='polygon(50% 0%,100% 50%,50% 100%,0% 50%)';
const orb=CR.map(([o,rx,ry,tl,sz,c,sh])=>{const e=document.createElement('span');e.className='cr';e.style.setProperty('--sz',sz+'px');e.style.setProperty('--clr',c);
 if(sh==='d')e.style.clipPath=DIA;else if(sh==='s')e.style.clipPath=STAR;else e.style.borderRadius='9999px';of.append(e);return{e,o:o*Math.PI,rx,ry,tl:tl*Math.PI/180}});
function startOrbit(){t0=performance.now();snap=false;snapP=0;cancelAnimationFrame(raf);
 const tick=now=>{const el=(now-t0)/1000,k=snap?Math.max(0,1-snapP*1.4):Math.min(1,el*3.5);
  orb.forEach(({e,o,rx,ry,tl})=>{const th=o+el*4.6,rX=Math.cos(th)*rx*k,rY=Math.sin(th)*ry*k,x=rX*Math.cos(tl)-rY*Math.sin(tl),y=rX*Math.sin(tl)+rY*Math.cos(tl),d=Math.sin(th);
   const par=d>=0?of:ob;if(e.parentNode!==par)par.append(e);
   e.style.opacity=snap?Math.max(0,1-snapP):Math.min(1,el*4);e.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+(.72+(d+1)*.28).toFixed(2)+') rotate('+(th*57.3).toFixed(0)+'deg)'});
  if(snap){snapP+=.085;if(snapP>=1){orb.forEach(({e})=>e.style.opacity='0');return}}
  raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
function confetti(){const pal=['#F472B6','#38BDF8','#FEF08A','#C084FC','#FFFFFF'];
 for(let i=0;i<20;i++){const p=document.createElement('span'),a=Math.PI*2*i/20+Math.random()*.3,d=48+Math.random()*48,z=5+Math.random()*6,c=pal[i%5];p.className='sp';
  p.style.cssText='width:'+z+'px;height:'+z+'px;background:'+c+';box-shadow:0 0 8px '+c+';--dx:'+Math.cos(a)*d+'px;--dy:'+(Math.sin(a)*d-10)+'px;--dur:'+(.55+Math.random()*.35)+'s;clip-path:'+(i%2?DIA:STAR);
  vs.append(p);setTimeout(()=>p.remove(),950)}}
// ---- مصدر الإصدار الأحدث ----
// الأندرويد: آخر Release على GitHub (رقمه في الوسم v42 وفيه ملف الـ APK). الموقع المثبّت: version.json من نفس الموقع
async function remote(repo){
 if(repo){
  let j;try{j=await getJson('https://api.github.com/repos/'+repo+'/releases/latest?t='+Date.now())}
  catch(e){const x=new Error('norelease');x.userMsg=/404/.test(String(e&&e.message))?'لا يوجد إصدار منشور بعد في المستودع.':null;throw x}
  const v=parseInt(String(j.tag_name||'').replace(/\D/g,''),10)||0,a=(j.assets||[]).find(x=>/\.apk$/i.test(x.name||''));
  if(!a){const x=new Error('noapk');x.userMsg='الإصدار المنشور لا يحتوي ملف APK.';throw x}
  return{v,apk:a.browser_download_url,repo}}
 const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('fetch');return r.json()}
// تطبيق مثبّت كموقع: يحمّل الملفات الجديدة إلى الذاكرة ثم يُعاد الفتح عليها
async function webDownload(){const clear=async()=>{if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}};
 const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
 if(reg){await reg.update();const w=reg.installing||reg.waiting;
  if(w&&w.state!=='activated')await new Promise(ok=>{const t=setTimeout(ok,90000);w.addEventListener('statechange',()=>{if(w.state==='activated'||w.state==='redundant'){clearTimeout(t);ok()}})});
  else if(!w)await clear()}else await clear()}
// تطبيق الأندرويد: إصدار جديد = APK جديد، يُفتح رابط تحميله ويُثبَّت فوق القديم مع بقاء الدفاتر
function openLink(url){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.hidden=true;document.body.append(a);a.click();a.remove()} // ليس window.open: التطبيق يعرّف دالة open خاصة به
// الأندرويد: يحمّل الـ APK داخل التطبيق ثم يفتح نافذة التثبيت (أندرويد يطلب منك الضغط على «تثبيت» أخيراً)
async function androidUpdate(j,v,o){
 const U=NP().AppUpdate;
 if(!U){o.after=()=>openLink(j.apk);o.msg='سيُفتح تحميل الإصدار '+v+'. افتح الملف المحمّل واختر «تثبيت».';return}
 const c=await U.canInstall();
 if(!c.allowed){await U.openSettings();o.msg='فعّل خيار «السماح من هذا المصدر» لتطبيق TM ثم ارجع واضغط المصاصة مرة أخرى (مرة واحدة فقط).';o.ms=10000;return}
 let h=null;try{h=await U.addListener('progress',e=>label('جارٍ تحميل الإصدار '+v+'… '+e.percent+'%','#c084fc'))}catch(_){}
 try{await U.download({url:j.apk})}
 catch(e){const x=new Error('dl');x.userMsg='تعذّر تحميل التحديث. تأكد من الإنترنت وحاول مرة أخرى.';throw x}
 finally{try{h&&h.remove&&await h.remove()}catch(_){}}
 o.after=()=>U.install().catch(()=>label('تعذّر فتح التثبيت. حاول مرة أخرى.','#fb7185',6000));
 o.msg='اكتمل تحميل الإصدار '+v+'. اضغط «تثبيت» في النافذة التالية. دفاترك تبقى كما هي.';o.ms=10000}
async function run(){if(busy)return;busy=true;let repo=null;
 if(NP()){repo=UPDATE_REPO;if(!repo){label('هذه النسخة لا تعرف مستودع التحديث. ثبّت أحدث APK مبنياً من GitHub مرة واحدة.','#fb7185',7000);busy=false;return}}
 stage('state-charge');label('تجميع الطاقة الكريستالية…','#fcd34d');await sleep(240);
 stage('state-vortex');startOrbit();label('جارٍ البحث عن تحديث…','#38bdf8');
 const t1=Date.now();let ok=true,msg='',after=null,ms=4200;
 try{const j=await remote(repo),v=+j.v||0;
  if(v<=APP_VER)msg='أنت على آخر إصدار (الإصدار '+APP_VER+') ✨';
  else{label('يوجد إصدار جديد '+v+'. جارٍ التحميل…','#c084fc');
   if(repo){const o={after:null,msg:'',ms:12000};await androidUpdate(j,v,o);after=o.after;msg=o.msg;ms=o.ms}
   else{await webDownload();after=()=>{try{saving&&flush()}catch(_){}location.reload()};msg='تم تحميل التحديث. جارٍ إعادة الفتح…'}}}
 catch(e){console.warn('update check failed',e);ok=false;msg=(e&&e.userMsg)||'تعذّر التحقق من التحديث. تأكد من اتصال الإنترنت وحاول مرة أخرى.';ms=6000}
 await sleep(Math.max(0,1700-(Date.now()-t1)));
 snap=true;snapP=0;await sleep(300);
 if(ok){stage('state-pop');confetti();label(msg,'#34d399',ms)}else{stage('state-err');label(msg,'#fb7185',ms)}
 await sleep(ok?1000:600);
 if(after)after();
 if(ok&&after&&!repo)return; // الصفحة تُعاد
 stage('state-idle');busy=false}

// ---- تحريك المصاصة في أي مكان وارتدادها عند الرمي ----
let dragT=0;
(()=>{const SZ=94,KEY='tm-upd-pos';let x=0,y=0,vx=0,vy=0,pid=null,sx=0,sy=0,ox=0,oy=0,moved=false,fly=0,pts=[],custom=false;
 const maxX=()=>Math.max(0,innerWidth-SZ),maxY=()=>Math.max(0,innerHeight-SZ),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const place=()=>{box.style.left=x.toFixed(1)+'px';box.style.top=y.toFixed(1)+'px';box.style.insetInlineEnd='auto';box.style.bottom='auto';custom=true;tag()};
 const tilt=d=>{box.style.transform=d?'rotate('+clamp(d,-16,16).toFixed(1)+'deg)':''};
 // مكان الرسالة بجوار المصاصة
 function tag(){if(!custom||!lab.classList.contains('show'))return;const w=lab.offsetWidth,h=lab.offsetHeight;let ly=y-h-8;if(ly<8)ly=y+SZ+4;
  lab.style.insetInlineEnd='auto';lab.style.bottom='auto';lab.style.left=clamp(x+SZ/2-w/2,8,innerWidth-w-8)+'px';lab.style.top=clamp(ly,8,innerHeight-h-8)+'px'}
 new MutationObserver(tag).observe(lab,{attributes:true,attributeFilter:['class']});
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({x:x/Math.max(1,maxX()),y:y/Math.max(1,maxY())}))}catch(_){}};
 try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&isFinite(s.x)&&isFinite(s.y)){x=clamp(s.x,0,1)*maxX();y=clamp(s.y,0,1)*maxY();place()}}catch(_){}
 addEventListener('resize',()=>{if(!custom)return;x=clamp(x,0,maxX());y=clamp(y,0,maxY());place()});
 function glide(){let last=performance.now();cancelAnimationFrame(fly);
  const step=now=>{const dt=Math.min(.033,(now-last)/1000);last=now;x+=vx*dt;y+=vy*dt;let hit=false;
   if(x<0){x=0;vx=Math.abs(vx)*.72;hit=true}else if(x>maxX()){x=maxX();vx=-Math.abs(vx)*.72;hit=true}
   if(y<0){y=0;vy=Math.abs(vy)*.72;hit=true}else if(y>maxY()){y=maxY();vy=-Math.abs(vy)*.72;hit=true}
   if(hit&&Math.hypot(vx,vy)>260&&navigator.vibrate)navigator.vibrate(8);
   const f=Math.pow(.992,dt*60);vx*=f;vy*=f;place();tilt(vx*.012);
   if(Math.hypot(vx,vy)<18){vx=vy=0;tilt(0);box.classList.remove('fly');save();return}
   fly=requestAnimationFrame(step)};fly=requestAnimationFrame(step)}
 box.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(fly);const r=box.getBoundingClientRect();x=r.left;y=r.top;pid=e.pointerId;sx=e.clientX;sy=e.clientY;ox=sx-x;oy=sy-y;moved=false;vx=vy=0;pts=[[performance.now(),sx,sy]];try{box.setPointerCapture(pid)}catch(_){}});
 box.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;
  if(!moved){if(Math.hypot(e.clientX-sx,e.clientY-sy)<7)return;moved=true;box.classList.add('fly')}
  e.preventDefault();x=clamp(e.clientX-ox,0,maxX());y=clamp(e.clientY-oy,0,maxY());const n=performance.now();pts.push([n,e.clientX,e.clientY]);while(pts.length>2&&n-pts[0][0]>110)pts.shift();place();
  const p=pts[0],q=pts[pts.length-1],dt=Math.max(16,q[0]-p[0])/1000;tilt((q[1]-p[1])/dt*.012)});
 const up=e=>{if(e.pointerId!==pid)return;pid=null;try{box.releasePointerCapture(e.pointerId)}catch(_){}
  if(!moved)return;
  dragT=Date.now();const n=performance.now(),p=pts[0],q=pts[pts.length-1];
  if(e.type==='pointerup'&&n-q[0]<90&&pts.length>1){const dt=Math.max(16,q[0]-p[0])/1000;vx=clamp((q[1]-p[1])/dt,-3200,3200);vy=clamp((q[2]-p[2])/dt,-3200,3200)}else vx=vy=0;
  if(Math.hypot(vx,vy)>60)glide();else{tilt(0);box.classList.remove('fly');save()}};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 box.addEventListener('contextmenu',e=>e.preventDefault());
})();
box.addEventListener('click',()=>{if(Date.now()-dragT<400)return;run()});
box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run()}});
window.TMupd={run,ver:APP_VER};
})();

/* ===== مركز الإشعارات v46: صندوق وارد + ربط بتطبيق خارجي عبر واجهة بسيطة (راجع NOTIFICATIONS.md) ===== */
(()=>{
const DEF_URL='https://tm-notify.iboplayer2001.workers.dev/notifications',MAXN=300,KEY='notif',TYPES={info:'#5b9bff',success:'#4ade80',warn:'#facc15',urgent:'#ff4d6d'};
let N={cfg:{url:'',unl:false,token:'',iv:300,on:true,sys:true,dev:'',cursor:'',shr:false,pa:0,docs:{},m49:0},items:[],st:null},ready=false,timer=0,busy=false,body=null,msg=null,tab='inbox',lastPull=0;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(t,f,c)=>{const b=E('button',c||'',t);b.onclick=f;return b};
const fmt=n=>(+n).toLocaleString('ar-EG');
const openUrl=u=>{if(!/^https:\/\//i.test(u))return;const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.hidden=true;document.body.append(a);a.click();a.remove()};
const clip=(v,n)=>String(v==null?'':v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').slice(0,n);
const save=()=>io('readwrite',o=>o.put(N,KEY)).catch(()=>{});
// قاعدة البيانات تُفتح بشكل غير متزامن عند بدء التطبيق، فننتظر جاهزيتها قبل القراءة (وإلا نمسح ما حُفظ سابقاً)
const dbWait=()=>new Promise(ok=>{let n=0;const t=setInterval(()=>{if(db||++n>100){clearInterval(t);ok()}},40)});
let loading=null;
const load=()=>loading||(loading=(async()=>{await dbWait();let got=false;try{const v=await io('readonly',o=>o.get(KEY));got=true;if(v&&v.cfg){N.cfg={...N.cfg,...v.cfg};N.items=Array.isArray(v.items)?v.items:[];N.st=v.st||null}}catch(_){}
 if(!N.cfg.dev){N.cfg.dev='d-'+uid();if(got||!db)save()}
 if(!N.cfg.url&&!N.cfg.unl){N.cfg.url=DEF_URL;if(got||!db)save()} // الخادم الافتراضي مدمج؛ لا يُعاد وصله بعد «فصل الربط» (unl)
 if(!N.cfg.m49){if(+N.cfg.iv===60)N.cfg.iv=300;N.cfg.m49=1;if(got||!db)save()} // الفحص الافتراضي صار كل 5 دقائق
 ready=true})());
const unread=()=>N.items.filter(x=>!x.r).length;
// ---- تحويل أي عنصر قادم من الخادم إلى شكل موحَّد وآمن (النص فقط، بدون HTML) ----
function norm(x){if(!x||typeof x!=='object')return null;
 const title=clip(x.title??x.subject??'',160),text=clip(x.body??x.message??x.text??'',4000);if(!title&&!text)return null;
 let ts=x.time??x.ts??x.created_at??x.date??Date.now();if(typeof ts==='string'&&/^\d+$/.test(ts))ts=+ts;if(typeof ts==='number'&&ts<1e11)ts*=1000;ts=typeof ts==='number'?ts:Date.parse(ts);if(!isFinite(ts))ts=Date.now();
 let id=x.id??x.uuid;id=id==null||id===''?'h'+[...(title+'|'+text+'|'+ts)].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,7):clip(id,80);
 const type=TYPES[x.type]?x.type:'info';let link=clip(x.link??x.url??'',600);if(!/^https:\/\//i.test(link))link='';
 return{id:String(id),title,body:text,ts,type,from:clip(x.from??x.sender??'',60),link,r:0}}
function merge(list,quiet){const have=new Set(N.items.map(x=>x.id)),fresh=[];
 (Array.isArray(list)?list:[list]).forEach(raw=>{const n=norm(raw);if(n&&!have.has(n.id)){have.add(n.id);fresh.push(n)}});
 if(!fresh.length)return[];fresh.sort((a,z)=>z.ts-a.ts);N.items=fresh.concat(N.items).sort((a,z)=>z.ts-a.ts).slice(0,MAXN);save();badge();
 if(!quiet){toast(fresh);sysNotify(fresh)}if(body&&body.isConnected&&tab==='inbox')drawInbox();return fresh}
// ---- الشارة على زر الجرس ----
function badge(){const b=document.getElementById('bellN');if(!b)return;const n=unread();b.hidden=!n;b.textContent=n>99?'99+':fmt(n)}
// ---- تنبيه صغير داخل التطبيق ----
let tt=0;function toast(list){const t=document.getElementById('ntoast');if(!t)return;clearTimeout(tt);t.textContent='';
 const h=E('b','',list.length>1?'🔔 '+fmt(list.length)+' إشعارات جديدة':'🔔 '+(list[0].title||'إشعار جديد'));t.append(h);if(list.length===1&&list[0].body)t.append(E('span','',list[0].body.slice(0,90)));
 t.hidden=false;t.className='in';tt=setTimeout(()=>{t.className='out';setTimeout(()=>{t.hidden=true},250)},5500)}
// ---- إشعارات النظام (أندرويد: Capacitor LocalNotifications، المتصفح: Notification عبر service worker) ----
let chan=false;
async function sysNotify(list){if(!N.cfg.sys||!list.length)return;const n=NP(),LN=n&&n.LocalNotifications;
 const items=list.length>3?[{title:'🔔 '+fmt(list.length)+' إشعارات جديدة',body:list.slice(0,3).map(x=>x.title||x.body).join(' • '),id:''}]:list;
 if(LN){try{const p=await LN.checkPermissions();if(p.display!=='granted')return;
   if(!chan){try{await LN.createChannel({id:'tm-messages',name:'رسائل وتبليغات',description:'الرسائل القادمة من التطبيق المرتبط',importance:4,visibility:1,vibration:true,lights:true});chan=true}catch(_){}}
   const base=Date.now()%2e9;await LN.schedule({notifications:items.map((x,k)=>({id:base+k,title:x.title||'TM',body:clip(x.body,300),channelId:'tm-messages',smallIcon:'ic_stat_tm',extra:{nid:x.id},schedule:{at:new Date(Date.now()+400)}}))})}catch(_){}return}
 if(!document.hidden||!('Notification' in window)||Notification.permission!=='granted')return;
 try{const reg=await navigator.serviceWorker.ready;items.forEach(x=>reg.showNotification(x.title||'TM',{body:clip(x.body,300),icon:'icon-192.png',badge:'icon-192.png',tag:'tm-'+(x.id||'many'),dir:'rtl',lang:'ar'}))}catch(_){}}
async function askPerm(){const n=NP(),LN=n&&n.LocalNotifications;
 if(LN){try{const p=await LN.requestPermissions();return p.display==='granted'}catch(_){return false}}
 if(!('Notification' in window))return false;if(Notification.permission==='granted')return true;try{return(await Notification.requestPermission())==='granted'}catch(_){return false}}
// ---- الطلب إلى خادم التطبيق الآخر ----
function okUrl(v){try{const u=new URL(v);return u.protocol==='https:'||(u.protocol==='http:'&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(u.hostname))}catch(_){return false}}
async function http(u,headers){const n=NP();
 if(n&&n.CapacitorHttp){const r=await n.CapacitorHttp.get({url:u,headers,responseType:'json',connectTimeout:15000,readTimeout:20000});return{status:r.status,data:typeof r.data==='string'?JSON.parse(r.data):r.data}}
 const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
 try{const r=await fetch(u,{headers,cache:'no-store',signal:c.signal});let d=null;try{d=await r.json()}catch(_){}return{status:r.status,data:d}}finally{clearTimeout(t)}}
function setStatus(ok,text){N.st={ok,text,t:Date.now()};save();if(body&&body.isConnected&&tab==='link')drawLink()}
async function pull(manual){await load();const c=N.cfg;if(busy||!c.url)return false;if(!okUrl(c.url)){if(manual)setStatus(false,'العنوان يجب أن يبدأ بـ https://');return false}
 if(!navigator.onLine){if(manual)setStatus(false,'لا يوجد اتصال بالإنترنت');return false}
 busy=true;lastPull=Date.now();
 try{const u=new URL(c.url);u.searchParams.set('_tmn','1');u.searchParams.set('device',c.dev);if(c.cursor)u.searchParams.set('after',c.cursor);
  const h={Accept:'application/json'};if(c.token)h.Authorization='Bearer '+c.token;
  const r=await http(u.toString(),h);
  if(r.status===401||r.status===403){setStatus(false,'رُفض الدخول: تحقّق من مفتاح الوصول (Token)');return false}
  if(r.status<200||r.status>=300){setStatus(false,'الخادم أجاب برمز '+r.status);return false}
  const d=r.data,list=Array.isArray(d)?d:(d&&(d.items||d.notifications||d.messages||d.data))||[];
  if(!Array.isArray(list)){setStatus(false,'شكل الاستجابة غير مفهوم (راجع NOTIFICATIONS.md)');return false}
  const first=!N.cfg.cursor&&!N.items.length,fresh=merge(list,first);
  if(d&&!Array.isArray(d)&&(d.cursor!=null||d.next!=null||d.last!=null)){N.cfg.cursor=clip(d.cursor??d.next??d.last,200)}
  if(first&&fresh.length)toast([{title:'تم استلام '+fmt(fresh.length)+' إشعار',body:''}]);
  setStatus(true,fresh.length?'وصل '+fmt(fresh.length)+' إشعار جديد':'متصل — لا جديد');save();ping();return true}
 catch(e){setStatus(false,'تعذّر الاتصال بالخادم'+(e&&e.name==='AbortError'?' (انتهت المهلة)':'')+(location.protocol==='https:'&&!NP()?' — إن كان الخادم لا يسمح بـ CORS فلن يعمل من المتصفح':''));return false}
 finally{busy=false}}
// ---- إحصاءات مجهولة لخادم المالك فقط: نبضة يومية (معرّف عشوائي + الإصدار)، وأسماء الملازم المفتوحة فقط إن فعّل المستخدم الخيار ----
const sameHost=()=>{try{return new URL(N.cfg.url).origin===new URL(DEF_URL).origin}catch(_){return false}};
async function httpPost(u,body){const n=NP();
 if(n&&n.CapacitorHttp)return await n.CapacitorHttp.post({url:u,headers:{'Content-Type':'application/json'},data:JSON.parse(body),connectTimeout:15000,readTimeout:20000});
 const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);
 try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body,signal:c.signal});return{status:r.status}}finally{clearTimeout(t)}}
let useSec=0;
const flushUse=()=>{try{if(useSec>0&&N.cfg.shr){N.cfg.use=Math.min(172800,(N.cfg.use||0)+useSec);save()}useSec=0}catch(_){}};
setInterval(()=>{if(!document.hidden&&N.cfg.shr)useSec+=30},30000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushUse()});
async function ping(){try{const c=N.cfg;if(!c.on||!c.url||!sameHost()||!navigator.onLine||Date.now()-(c.pa||0)<20*36e5)return;
 flushUse();
 const docs=c.shr?Object.entries(c.docs||{}).sort((a,z)=>z[1]-a[1]).slice(0,8).map(([n,k])=>({n,c:k})):[];
 const m=c.shr?Math.round((c.use||0)/60):0;
 const r=await httpPost(new URL(DEF_URL).origin+'/ping',JSON.stringify({device:c.dev,v:APP_VER,share:!!c.shr,docs,m}));
 if(r&&r.status>=200&&r.status<300){c.pa=Date.now();c.docs={};c.use=0;save()}}catch(_){}}
const seen=b=>{try{if(!N.cfg.shr||!b||b.folder)return;const n=clip(b.name,40).trim();if(!n)return;const d=N.cfg.docs=N.cfg.docs||{};if(!d[n]&&Object.keys(d).length>=20)return;d[n]=Math.min(999,(d[n]||0)+1);save()}catch(_){}};
function schedule(){clearInterval(timer);timer=0;const c=N.cfg;if(!c.on||!c.url||!c.iv)return;timer=setInterval(()=>{if(!document.hidden)pull()},Math.max(15,c.iv)*1000)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ready&&N.cfg.on&&N.cfg.url&&Date.now()-lastPull>10000)pull()});
addEventListener('online',()=>{if(ready&&N.cfg.on&&N.cfg.url)pull()});
// ---- الواجهة ----
const rel=ts=>{const s=(Date.now()-ts)/1000;if(s<45)return'الآن';if(s<3600)return'قبل '+fmt(Math.round(s/60))+' د';if(s<86400)return'قبل '+fmt(Math.round(s/3600))+' س';return new Date(ts).toLocaleDateString('ar-EG',{day:'numeric',month:'short'})};
async function openCenter(t='inbox'){await load();tab=t;body=E('div','lbody nbody');msg=E('p','lmsg');const tabs=E('div','ltabs');
 [['inbox','📥 الوارد'+(unread()?' ('+fmt(unread())+')':'')],['link','🔗 الربط']].forEach(([k,n])=>{const x=E('button','',n);x.setAttribute('aria-pressed',k===t);x.onclick=()=>openCenter(k);tabs.append(x)});
 openSheet([head('الإشعارات'),tabs,msg,body]);t==='inbox'?drawInbox():drawLink()}
function drawInbox(){body.textContent='';const c=N.cfg;
 const bar=E('div','gbar');if(c.url)bar.append(btn(busy?'…':'🔄 تحديث',async()=>{msg.textContent='جارٍ التحديث…';await pull(true);msg.textContent=N.st?N.st.text:'';drawInbox()}));
 if(unread())bar.append(btn('✓ تعليم الكل كمقروء',()=>{N.items.forEach(x=>x.r=1);save();badge();drawInbox()}));
 if(N.items.length)bar.append(btn('🗑 مسح الكل',()=>{if(!confirm('حذف كل الإشعارات؟'))return;N.items=[];save();badge();drawInbox()}));
 if(bar.children.length)body.append(bar);
 if(!N.items.length){body.append(E('p','lnote',c.url?'لا توجد إشعارات بعد. عند وصول رسالة من التطبيق المرتبط ستظهر هنا.':'لا توجد إشعارات. اربط التطبيق بتطبيقكم من تبويب «الربط» لتصلك الرسائل والتبليغات هنا.'));if(!c.url)body.append(btn('🔗 ربط التطبيق',()=>openCenter('link'),'main'));return}
 N.items.forEach(x=>{const card=E('div','ncard'+(x.r?'':' new'));card.style.setProperty('--nc',TYPES[x.type]);
  const top=E('div','nt');top.append(E('b','',x.title||'(بدون عنوان)'),E('time','',rel(x.ts)));card.append(top);
  if(x.body)card.append(E('p','nb',x.body));
  const meta=E('div','nm');if(x.from)meta.append(E('span','',x.from));
  if(x.link)meta.append(btn('فتح الرابط ↗',e=>{e.stopPropagation();x.r=1;save();badge();openUrl(x.link)}));
  const del=btn('✕',e=>{e.stopPropagation();N.items=N.items.filter(y=>y!==x);save();badge();drawInbox()},'sx');del.setAttribute('aria-label','حذف الإشعار');meta.append(del);card.append(meta);
  card.onclick=()=>{x.r=x.r?0:1;save();badge();card.classList.toggle('new',!x.r)};body.append(card)})}
function drawLink(){body.textContent='';const c=N.cfg,F=(l,v,ph,type)=>{const w=E('label','nf'),s=E('span','',l),i=E('input','sin');i.type=type||'text';i.value=v||'';i.placeholder=ph||'';i.autocomplete='off';i.spellcheck=false;if(type!=='password')i.dir='ltr';w.append(s,i);return[w,i]};
 body.append(E('p','lnote','اكتب عنوان واجهة التطبيق الآخر. يفحص التطبيق العنوان بصمت ويُظهر ما يصل في «الوارد»، وينبّهك عبر إشعارات الجهاز عند وصول جديد. صيغة الاستجابة المطلوبة موضّحة في ملف NOTIFICATIONS.md.'));
 const[w1,url]=F('عنوان الخادم (https)',c.url,'https://example.com/api/notifications'),[w2,tok]=F('مفتاح الوصول (Token) — اختياري',c.token,'يُرسل كـ Authorization: Bearer','password');
 const iv=E('select','sin');[[0,'يدوياً فقط (زر تحديث)'],[30,'كل 30 ثانية'],[60,'كل دقيقة'],[300,'كل 5 دقائق'],[900,'كل 15 دقيقة']].forEach(([v,t])=>{const o=E('option','',t);o.value=v;if(+c.iv===v)o.selected=true;iv.append(o)});iv.setAttribute('aria-label','فترة الفحص');
 const sw1=E('label','nsw'),on=document.createElement('input');on.type='checkbox';on.checked=!!c.on;sw1.append(on,E('span','','تفعيل الربط'));
 const sw2=E('label','nsw'),sy=document.createElement('input');sy.type='checkbox';sy.checked=!!c.sys;sw2.append(sy,E('span','','إظهار الإشعارات في شريط الجهاز'));
 const sw3=E('label','nsw'),shc=document.createElement('input');shc.type='checkbox';shc.checked=!!c.shr;sw3.append(shc,E('span','','📊 مشاركة أسماء الملازم التي أفتحها ومدة استخدامي للتطبيق (دون اسمك) لتحسين المحتوى'));
 body.append(w1,w2,E('p','lnote','فترة الفحص (تعمل أثناء فتح التطبيق):'),iv,sw1,sw2,sw3,E('p','lnote','عند الربط بخادم المالك يرسل التطبيق مرة يومياً معرّفاً عشوائياً للجهاز ورقم الإصدار لمعرفة عدد المستخدمين فقط. أسماء الملازم لا تُرسل إلا إذا فعّلت الخيار أعلاه، ويمكنك إيقافه متى شئت.'));
 const st=E('p','nst'+(N.st?N.st.ok?' ok':' bad':''),N.st?N.st.text+' — '+rel(N.st.t):'لم يُجرَ أي فحص بعد');body.append(st);
 body.append(btn('💾 حفظ وفحص الاتصال',async()=>{const u=url.value.trim();if(u&&!okUrl(u)){st.className='nst bad';st.textContent='العنوان يجب أن يبدأ بـ https:// (أو http://localhost للتجربة)';return}
  if(u!==c.url)c.cursor='';Object.assign(c,{url:u,unl:!u,token:tok.value.trim(),iv:+iv.value,on:on.checked,sys:sy.checked,shr:shc.checked});if(!c.shr){c.docs={};c.use=0}
  if(c.sys&&!(await askPerm())){c.sys=false;sy.checked=false;msg.textContent='لم يُمنح إذن الإشعارات، فبقيت الإشعارات داخل التطبيق فقط'}
  await save();schedule();if(!c.url){setStatus(true,'تم الحفظ');return}st.className='nst';st.textContent='جارٍ الفحص…';const ok=await pull(true);if(ok)badge()},'main'),
  btn('🧪 إشعار تجريبي',async()=>{if(!(await askPerm())){msg.textContent='لم يُمنح إذن الإشعارات'}const n={id:'test-'+Date.now(),title:'إشعار تجريبي',body:'إذا ظهر لك هذا فالإشعارات تعمل ✅',type:'success',from:'TM'};merge([n]);msg.textContent='أُرسل إشعار تجريبي'}),
  btn('🗑 فصل الربط',async()=>{if(!confirm('فصل الربط ومسح الإعدادات؟ (تبقى الإشعارات المحفوظة)'))return;Object.assign(c,{url:'',unl:true,token:'',cursor:''});N.st=null;await save();schedule();drawLink()}));
 const dev=E('p','lnote');dev.append('معرّف هذا الجهاز (يُرسل للخادم كمعامل device لاستهدافه): ');const code=E('code','',c.dev);code.dir='ltr';dev.append(code);body.append(dev)}
// ---- واجهة برمجية للتطبيقات الأخرى داخل نفس الصفحة ----
window.TMStats={seen};window.TMNotify={push:async(x)=>{await load();return merge(x).length},open:()=>openCenter('inbox'),unread:()=>unread(),pull:()=>pull(true)};
// ---- ربط الواجهة ----
const bell=document.getElementById('bell');if(bell)bell.onclick=()=>openCenter('inbox');
const tz=document.getElementById('ntoast');if(tz)tz.onclick=()=>{tz.hidden=true;openCenter('inbox')};
(async()=>{await load();badge();schedule();if(N.cfg.on&&N.cfg.url)setTimeout(()=>pull(),1800);
 const n=NP();if(n&&n.LocalNotifications){try{n.LocalNotifications.addListener('localNotificationActionPerformed',()=>openCenter('inbox'))}catch(_){}}
 if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.tm==='open-notifs')openCenter('inbox')})})();
})();

/* v53: بداية الصفحة تتبع ارتفاع الأشرطة الفعلي (الكبسولات + لوحة الملصقات/الأشكال/الخيارات) فلا تغطي النص */
(()=>{const tb=document.getElementById('tb'),ed=document.getElementById('ed');if(!tb||!ed||!window.ResizeObserver)return;
 let raf=0;const set=()=>{raf=0;const h=Math.ceil(tb.getBoundingClientRect().height);if(h>0)ed.style.setProperty('--tbh',h+'px')};
 new ResizeObserver(()=>{if(!raf)raf=requestAnimationFrame(set)}).observe(tb);set()})();
/* v54: الأشرطة تختفي تلقائياً أثناء الكتابة بالقلم وعند تمرير المستند للأسفل، وتعود بعد توقف الكتابة أو بالتمرير للأعلى أو بلمس المقبض الصغير */
(()=>{const ed=$('ed'),v=$('view'),KEY='tm_autohide',DRAW=['pen','brush','hi','er','shp'],down=new Set();let on=true,timer=0,by='',ly=0,touched=0;
 try{on=localStorage.getItem(KEY)!=='0'}catch(_){}
 const hid=()=>ed.classList.contains('focus'),hide=w=>{if(!on||ed.hidden||hid()&&by===w)return;by=w;ed.classList.add('focus')},show=()=>{clearTimeout(timer);by='';ed.classList.remove('focus')};
 v.addEventListener('pointerdown',e=>{touched=Date.now();down.add(e.pointerId);if(on&&DRAW.includes(tool)&&e.target.closest('#pages')){clearTimeout(timer);hide('draw')}},true);
 const up=e=>{touched=Date.now();down.delete(e.pointerId);if(by==='draw'&&hid()&&!down.size){clearTimeout(timer);timer=setTimeout(()=>{if(!down.size)show()},2500)}};
 v.addEventListener('pointerup',up,true);v.addEventListener('pointercancel',up,true);v.addEventListener('wheel',()=>{touched=Date.now()},{passive:true});
 // التمرير: يُخفي فقط إن كان بيد المستخدم (لا عند أزرار التنقل بين الصفحات)
 v.addEventListener('scroll',()=>{const y=v.scrollTop,d=y-ly;ly=y;if(!on||Math.abs(d)<8||by==='draw'&&hid())return;if(Date.now()-touched>1500)return;if(d>0&&y>60)hide('scroll');else if(d<0&&by==='scroll')show()},{passive:true});
 $('peek').onclick=show;
 new MutationObserver(show).observe(ed,{attributes:true,attributeFilter:['hidden']});
 const sw=$('autoHide');if(sw){sw.setAttribute('aria-pressed',on);sw.onclick=()=>{on=!on;sw.setAttribute('aria-pressed',on);try{localStorage.setItem(KEY,on?'1':'0')}catch(_){}if(!on)show()}}})();

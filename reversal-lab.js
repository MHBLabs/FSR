'use strict';
const trsiSite='https://mhblabs.github.io/TRSI/';
const trsiRepo='https://github.com/MHBLabs/TRSI/blob/main/';
const reversalLineage=[
 ['H1','تکرار مقدار برای اثبات بازگشت کامل کافی است.|Repeating a value suffices to prove complete recurrence.',['H01'],'مثال قله آن را رد می‌کند.|Refuted at the crest.'],
 ['H2','بازپیمایی دقیق می‌تواند مکان‌های پیشین را بازسازی کند.|Exact retracing can reproduce earlier positions.',['H02'],'مشروط به دینامیک و کنترل مناسب.|Conditional on the dynamics and intervention.'],
 ['H3','پس از بازیابی جسم، باقی ماندن خاطرهٔ مسیر حالت کل را تغییر می‌دهد.|After restoring the object, a surviving memory of the walk changes the joint state.',['H06','H08'],'حافظه و محیط جدا شدند. تشخیص به دسترسی نیاز دارد.|Memory and environment split. Detection requires access.'],
 ['H4','با بازیابی کل جهان، بازگشت از تکرار کامل برای ناظر درونی تشخیص‌پذیر نیست.|After a complete reset an internal observer cannot distinguish return from exact repetition.',['H07'],'با قوانین یکسان و بدون کانال بیرونی.|Identical laws and no outside channel.']
];
function trsiPage(id,title){
 return ext(trsiSite+'?lang='+lang()+'#'+id,title||'<bdi dir="ltr">TRSI '+id+'</bdi>','inline-link');
}
function lineageTable(){
 return `<div class="lineage"><h2>${tr('از چهار فرض نخست تا دفتر TRSI|From the first four claims to the TRSI register')}</h2>
 <p>${tr('ستون اول برچسب‌های تاریخی گفت‌وگو را نگه می‌دارد. پیوند هر سطر به مدخل رسمی همان ادعا در TRSI می‌رسد. برای نمونه، H1 در FSR دربارهٔ انبساط است.|The first column preserves historical labels. Each link points to a registered TRSI entry. FSR H1 concerns cosmic expansion.')}</p>
 <div class="table"><table><thead><tr><th>${tr('اولیه|Early')}</th><th>${tr('صورت آغازین|Original claim')}</th><th>${tr('امروز و دلیل تغییر|Today and why it changed')}</th></tr></thead><tbody>
 ${reversalLineage.map(([key,original,ids,note])=>`<tr><td><bdi dir="ltr">${key}</bdi></td><td>${tr(original)}</td><td>${ids.map(id=>trsiPage(id)).join(' · ')}<br>${tr(note)}</td></tr>`).join('')}
 </tbody></table></div>
 <p>${tr('سه ادعای نخست را می‌توان با مقایسهٔ مؤلفه‌ها بررسی کرد. چهارمی به تعریف ناظر وابسته است. فرضیهٔ مادر در FSR یک شناسه دارد و در TRSI به پنج مسئله شکسته می‌شود.|The first three permit component comparisons. The fourth depends on the observer definition. The parent has one FSR entry and five parts in TRSI.')} ${link('H9','FSR H9','inline-link')}</p>
 <div class="related">${[['H02','مسیر|Path'],['H03','تکانه|Momentum'],['H04','بازیابی|Restoration'],['H05','پیامد تعریف|Implication'],['H15','تعریف رخداد|Event definition']].map(([id,t])=>trsiPage(id,id+' · '+tr(t))).join('')}</div>
 <p>${tr('توسعه‌های بعدی شامل حساسیت به اختلال و محدودیت اطلاعات (H09 و H10)، ساعت و مدل‌های زمان (H11 تا H14) و جهت زمان (H16) هستند. این بخش‌ها شواهد مستقل برای هویت رخداد به شمار نمی‌آیند.|Later extensions address sensitivity and limited information (H09 and H10), clock and time models (H11–H14), and direction (H16). They provide no independent test of event identity.')}</p>
 <div class="related">${trsiPage('hyp',tr('دفتر ۱۶ فرضیه|16 registered claims'))}${ext(trsiRepo+'research/LINEAGE.md',tr('تاریخچهٔ تطبیق|Lineage record'))}${link('source-of-truth/5',tr('سند مرجع FSR|FSR record'))}</div></div>`;
}
function trsiLinks(which){
 if(which==='trsi-origin')return `<div class="related">${trsiPage('origin',tr('پروژهٔ TRSI|Visit TRSI')+' '+icon('external'))}${trsiPage('questions',tr('۲۴ پرسش پژوهش|24 study questions'))}${link('trsi-audit',tr('ارزیابی شواهد|Review the evidence'))}</div>`;
 return '<div class="related">'+trsiPage('results',tr('یافته‌های TRSI|TRSI findings'))+[
  ['research/QUESTION_AUDIT.csv','ارزیابی ۲۴ پرسش|24-question audit'],
  ['research/EVIDENCE_MATRIX.csv','ماتریس اولیه|Original matrix'],
  ['research/EXPERIMENT_REGISTRY.csv','آزمایش‌ها|Experiments'],
  ['src/fsr_trsi/followup.py','کد بازاجرا|Replication code'],
  ['research/SOURCE_REGISTRY.csv','فهرست منابع|Source register']
 ].map(([path,label])=>ext(trsiRepo+path,tr(label))).join('')+'</div>';
}
function reversalHome(){
 const cards=reversalCore.map(([id,text,label])=>link(id,`<div><small>${tr(label)}</small><p>${tr(text)}</p></div><b>${tr('مطالعه|Read')} ${icon('arrow')}</b>`,'fundamental')).join('');
 return cards+`<div class="sectionbar inquiry-bar"><h2>${tr('پرسش‌های پژوهشی وارونگی|Reversal research questions')}</h2><i></i>${trsiPage('origin','TRSI '+icon('external'))}</div>
 <div class="reversal-list">${reversalResearch.map(([id,q],i)=>link(id,`<b>${pad(i+1)}</b><span>${tr(q)}</span>${icon('next')}`,'question-row')).join('')}</div>`;
}
const reversalFlows={
 'reversal-flow':['حالت اولیه و موتور شبیه‌سازی|Initial state and simulation engine','حرکت رفت و ذخیرهٔ تصویرها|Forward evolution and snapshot storage','کنترل وارونگی و حرکت برگشت|Reversal controller and return leg','مقایسه با تصویر، حافظهٔ ناظر و محیط|Compare with snapshot, observer memory and environment','اختلاف فیزیکی، اختلاف اطلاعات و هویت|Physical differences, information differences and identity'],
 'observer-flow':['سامانهٔ فیزیکی و محیط|Physical system and environment','ادراک ناظر و ثبت تجربه|Perception and episodic record','پیش‌بینی و تصمیم|Prediction and decision','اثر تصمیم بر سامانه و مشاهدهٔ بعدی|Action on the system and next observation'],
 'order-flow':['ترتیب اجرای بیرونی|External execution order','جهان مدل، حالت فیزیکی و ساعت درونی|Model world, physical state and internal clock','ادراک ناظر درونی|Internal perception','توالی تجربه‌شده|Experienced sequence']
};
function reversalFlow(key){
 const note=key==='observer-flow'?'<small>'+tr('پژوهشگر فقط بازیابی را کنترل و پاسخ را ارزیابی می‌کند. برچسب مداخله به ناظر نمی‌رسد.|The researcher controls restoration and scores decisions. The intervention label never reaches the observer.')+'</small>':'';
 return '<figure class="geo-path reversal-flow">'+reversalFlows[key].map(item=>'<span>'+tr(item)+'</span>').join(icon('arrow'))+note+'</figure>';
}

// The external log counts interventions and saves as well as steps.
// x is a quarter-turn index. The displayed energy is horizontal kinetic energy.
function initialWalk(){
 const start={x:0,v:1,m:[],w:0};
 return {history:[start],saved:0,compare:0,inspect:-1,selection:'D'};
}
let walk=initialWalk(), traversalTimer;
function stopTraversal(){
 clearInterval(traversalTimer);
 traversalTimer=undefined;
}
function advanceWalk(action){
 const u=walk.history.at(-1), snap=walk.history[walk.saved];
 walk.inspect=-1;
 switch(action){
  case 'reset': walk=initialWalk(); return;
  case 'save': walk.compare=walk.saved=walk.history.length-1; return;
  case 'load':
   walk.history.push({...snap,m:'BD'.includes(walk.selection)?snap.m:u.m,w:'CD'.includes(walk.selection)?snap.w:u.w});
   return;
  case 'turn': walk.history.push({...u,v:-u.v});return;
  case 'erase': walk.history.push({...u,m:[]});return;
  case 'step':
   if(u.x+u.v<0||u.x+u.v>8)return;
   walk.history.push({x:u.x+u.v,v:u.v,m:[...u.m,u.x],w:u.w|(1<<u.x)});
 }
}
function reversalLab(){
 const control=(name,t)=>'<button type="button" data-walk="'+name+'">'+tr(t)+'</button>';
 return `<section class="walklab" aria-label="${tr('آزمایش مسیر|Path experiment')}">
 <div class="walk-head"><h2>${tr('مسیر را امتحان کن|Try the walk')}</h2><bdi id="walk-now" dir="ltr"></bdi></div>
 <div id="walk-graph"></div>
 <div class="walk-controls">
 ${control('play','پخش|Play')}${control('pause','مکث|Pause')}${control('step','یک قدم|Step')}${control('turn','تغییر جهت|Reverse')}${control('reset','از نو|Reset')}
 </div>
 <p class="walk-tip">${tr('از مبدأ چهار قدم برو، جهت را عوض کن و یک قدم برگرد. برای مقایسه با درهٔ مسیر رفت، گام ۳ را انتخاب کن. در دو انتهای نمودار جهت را تغییر بده.|Step four times, reverse, then take one step. Select entry 3 to compare with the outbound trough. Reverse at either edge of the graph.')}</p>
 <div class="walk-save">
 <div class="walk-controls">${control('save','ثبت تصویر|Save snapshot')}${control('erase','پاک کردن حافظه|Clear memory')}</div>
 <label>${tr('هنگام بازیابی|On reload')}<select id="walk-policy">
 ${['A · فقط جسم|A · Body only','B · جسم و حافظه|B · Body and memory','C · جسم و محیط|C · Body and world','D · بازیابی کامل|D · Restore all'].map((t,i)=>'<option value="'+'ABCD'[i]+'">'+tr(t)+'</option>').join('')}</select></label>
 ${control('load','بازیابی|Reload')}<small id="walk-saved"></small>
 </div>
 <label>${tr('حالت مرجع|Reference entry')}<select id="walk-compare" dir="ltr"></select></label>
 <label>${tr('حالت دوم|Compare against')}<select id="walk-inspect" dir="ltr"></select></label>
 <div id="walk-table"></div><div role="status" id="walk-result"></div>
 <small>${tr('هر قدم π/۲ است. هر تغییر، یک ثبت بیرونی دارد. با انتخاب دو ثبت می‌توان گذشته را مقایسه کرد. حرکت و ذخیره همیشه از حالت فعلی انجام می‌شود. M فهرست ایستگاه‌های ترک‌شده و W مجموعهٔ ردپاهاست. برای جرم واحد فقط انرژی جنبشی افقی را حساب می‌کنیم. مکث، نمایش را متوقف می‌کند و سرعت ثبت‌شده را تغییر نمی‌دهد.|Each step is π/2. Compare any two external entries. Motion and saving always use the current state. M lists departed stations and W is the set of footprints. Energy is horizontal kinetic energy for unit mass. Pause freezes the display and preserves recorded velocity.')}</small></section>`;
}
const walkPosition=['0','π/2','π','3π/2','2π','5π/2','3π','7π/2','4π'];
const walkHeight=i=>[0,1,0,-1][i%4];
function walkPlot(u,ref){
 const x=i=>30+51*i, y=i=>93-56*Math.sin(i*Math.PI/2);
 const path=Array.from({length:241},(_,j)=>[x(j/30),y(j/30)].join(',')).join(' ');
 const pos=x(u.x),amp=y(u.x);
 return `<svg viewBox="0 0 468 190" dir="ltr" role="img" aria-label="x = ${walkPosition[u.x]}, y = ${walkHeight(u.x)}, v = ${u.v}">
 <path stroke="var(--line)" d="M20 93H452M30 15V164"/>
 ${walkPosition.map((p,i)=>`<path stroke="var(--line)" stroke-dasharray="3 4" d="M${x(i)} 18V164"/><text x="${x(i)}" y="181">${p}</text>`).join('')}
 <text x="12" y="41">1</text><text x="12" y="154">−1</text>
 <polyline stroke="var(--cyan)" stroke-width="2.8" points="${path}" fill="none"/>
 <circle r="11" cx="${x(ref.x)}" cy="${y(ref.x)}" stroke="var(--violet)" stroke-width="2.5" fill="none"/>
 <circle r="6" cx="${pos}" cy="${amp}" fill="var(--cyan)"/>
 <path transform="translate(${pos} ${amp-(u.x%2?20:36)}) scale(${u.v} 1)" d="M-15 0H15M8 -6l7 6-7 6" fill="none" stroke="var(--cyan)" stroke-width="2.5"/>
 </svg>`;
}
function walkValues({x,v,m,w}){
 const tracks=walkPosition.flatMap((_,i)=>w&(1<<i)?[i]:[]);
 return [walkPosition[x],String(walkHeight(x)),v>0?'+1':'−1',String(v*v/2),m.join(' · ')||'∅',tracks.join(', ')||'∅'];
}
function drawTraversal(){
 const log=walk.history, u=log.at(-1),ref=log[walk.compare],shown=log.at(walk.inspect);
 const values=walkValues(shown),old=walkValues(ref);
 const end=u.x+u.v<0||u.x+u.v>8;
 if(end)stopTraversal();
 $('#walk-now').textContent='#'+(walk.inspect<0?log.length-1:walk.inspect)+'  ·  x = '+values[0]+'  ·  v = '+values[2];
 $('#walk-graph').innerHTML=walkPlot(shown,ref);
 $('#walk-saved').textContent=tr('تصویر شمارهٔ |Snapshot #')+num(walk.saved);
 for(const [selector,offset,selected] of [['#walk-compare',0,walk.compare],['#walk-inspect',1,walk.inspect]]){
  const menu=$(selector);
  if(menu.options.length>log.length+offset)menu.replaceChildren();
  if(offset&&!menu.options.length)menu.add(new Option(tr('حالت فعلی|Current state'),-1));
  for(let i=menu.options.length-offset;i<log.length;i++){
   const item=log[i];
   menu.add(new Option('#'+i+' · x = '+walkPosition[item.x]+' · v = '+(item.v>0?'+1':'−1'),i));
  }
  menu.value=String(selected);
 }
 $('#walk-policy').value=walk.selection;
 const button=k=>document.querySelector('[data-walk="'+k+'"]');
 button('step').disabled=end;
 button('play').disabled=end||!!traversalTimer;
 button('pause').disabled=!traversalTimer;
 const diff=[];
 const rows=['X','y','V','E','M','W'].map((key,i)=>{
  const equal=values[i]===old[i];
  if(!equal)diff.push(key);
  return `<tr><th>${key}</th><td dir="ltr">${old[i]}</td><td dir="ltr">${values[i]}</td><td class="${equal?'':'walk-diff'}">${equal?'=':'≠'}</td></tr>`;
 }).join('');
 $('#walk-table').innerHTML=`<table><thead><tr><th>U</th><th>${tr('مرجع|Reference')}</th><th>${walk.inspect<0?tr('فعلی|Current'):'#'+walk.inspect}</th><th>Δ</th></tr></thead><tbody>${rows}</tbody></table>`;
 $('#walk-result').textContent=diff.length?tr('مؤلفه‌های متفاوت |Differences ')+diff.join(' · '):tr('تمام مؤلفه‌های مدل برابرند.|All model components match.');
}
function mountTraversal(){
 const box=$('.walklab');
 box.querySelectorAll('[data-walk]').forEach(button=>button.onclick=()=>{
  const action=button.dataset.walk;
  stopTraversal();
  if(action==='play'){
   walk.inspect=-1;
   traversalTimer=setInterval(()=>{
    if(!box.isConnected){stopTraversal();return}
    advanceWalk('step');drawTraversal();
   },700);
  }else if(action!=='pause')advanceWalk(action);
  drawTraversal();
 });
 $('#walk-compare').onchange=e=>{walk.compare=+e.target.value;drawTraversal()};
 $('#walk-inspect').onchange=e=>{stopTraversal();walk.inspect=+e.target.value;drawTraversal()};
 $('#walk-policy').onchange=e=>{walk.selection=e.target.value};
 drawTraversal();
}

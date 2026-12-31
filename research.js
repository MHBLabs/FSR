'use strict';
const thoughtCases = [
 ['contraction','اگر جهان از فردا منقبض شود، آیا پیر شدن هم وارونه می‌شود؟|If the universe started shrinking tomorrow, would ageing reverse?', 'مقیاس کیهان تغییر می‌کند و فرایندهای محلی ادامه دارند.|The cosmic scale changes while local processes continue.'],
 ['childhood','اگر اطلاعات ده‌سالگی را به مغز امروز بدهیم، چه کسی در آینه است؟|Whose reflection would we see after restoring information from age ten?', 'اطلاعات گذشته، بدن و محیط امروز|Past information in today’s body and surroundings'],
 ['future-memory','اگر در جهان ده سال پیش، خاطرات امروزت را داشته باشی چه؟|What if you kept today’s memories in the world of ten years ago?', 'محیط گذشته، اطلاعات آینده و امکان تصمیمی تازه|Past surroundings, future information and a new choice']
];
function relatedLinks(ids){
 return `<div class="related">${ids.split(',').map(id=>link(id,hypotheses[id]?`<bdi dir="ltr">${id}</bdi>`:tr(page(id).title)+' '+icon('arrow'))).join('')}</div>`
}
function scenarios(){
 return `<div class="scenarios">${thoughtCases.map(([id,text,hint],i)=>link(id,`<b>${pad(i+1)}</b><span>${tr(text)}<small>${tr(hint)}</small></span>${icon('next')}`)).join('')}</div>`
}
function framework(){
 return `<blockquote class="bridge">${tr(frameworkQuestion)}<small>${tr(frameworkCaption)}</small></blockquote>`
}
function newHome(){
 return `${link('directions',`<div><small>${tr('پرسش پژوهش|Research question')}</small><p>${tr(frameworkQuestion)}</p><span>${tr(frameworkCaption)}</span></div><b>${tr('مسیر پژوهش|Research directions')} ${icon('arrow')}</b>`,'fundamental followup')}
 <div class="continue">${[['experiments','سه آزمایش ذهنی|Three thought experiments'],['wave','آزمایش تعاملی موج|Interactive wave experiment'],['hypotheses','فرضیه‌ها و گزاره‌ها|Research hypotheses']].map(([id,t],i)=>link(id,`${symbol([3,7,0][i])}<span>${tr(t)}</span>${icon('arrow')}`)).join('')}</div>`
}
function documentLinks(){
 const docs=[
  ['Time-and-Identity.pdf','نسخهٔ فارسی در ۱۸ صفحه|18-page Persian document','PDF'],
  ['Time-and-Identity.html','نسخهٔ وب با نمودار تعاملی|Persian web edition with interactive figures','HTML'],
  ['Time-References.bib','کتاب‌نامهٔ ۳۶ منبع برای Zotero|36 references for Zotero','BibTeX']
 ];
 const direct=[[6,'آزمایش موج|Wave experiment'],[12,'۱۲ گزاره|12 propositions'],[13,'۵ مسیر مطالعه|5 reading paths'],[14,'۴ طرح پژوهشی|4 study designs']];
 return `<div class="docs-list">${docs.map(([path,desc,format])=>ext(path,`<b dir="ltr">${format}</b><span>${tr(desc)}<small dir="ltr">${path}</small></span>${icon('external')}`)).join('')}</div>
 <div class="related">${direct.map(([n,t])=>ext('Time-and-Identity.html#p'+n,tr(t)+' · '+tr('ص |p. ')+num(n)+' '+icon('external'))).join('')}</div>`
}

function memoryExperiment(){
 const choices=['حافظهٔ گذشته|Earlier memory','حافظهٔ امروز، همان تصمیم|Today’s memory, same choice','حافظهٔ امروز، تصمیم تازه|Today’s memory, new choice'];
 return `<section class="choiceLab"><h2>${tr('انتخاب در یک دوراهی فرضی|A choice at a fork')}</h2>
 <p>${tr('مسیر قبلی از پل می‌گذشت. امروز می‌دانی که راه جنگلی هم به مقصد می‌رسد. سه اجرا را مقایسه کن.|The old route crossed a bridge. Today you know that a forest trail also reaches the destination. Compare three runs.')}</p>
 <div class="choices">${choices.map((t,i)=>`<button data-memory="${i}" aria-pressed="${i===1}">${tr(t)}</button>`).join('')}</div>
 <div id="trajectory" aria-live="polite"></div></section>`
}
function selectMemory(n){
 document.querySelectorAll('[data-memory]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.memory===n)));
 const words=['همان شرایط، همان انتخاب و همان مسیر در این مثال قطعی.|Same initial state, choice and route in this deterministic example.','وضعیت شناختی عوض شد ولی مسیر قبلی را انتخاب کردی. محیط می‌تواند همان نتیجه را نشان دهد.|Your cognitive state changed but you chose the old path. The external result can stay the same.','تصمیم را تغییر دادی. مسیر متفاوت است ولی مقصد در این مثال مشترک است.|You changed your decision. The route differs even though the destination here is shared.'];
 $('#trajectory').innerHTML=`<div class="pathCode" dir="ltr">${n?'S′ = (E₂, C₄) ≠ S₂':'S₂ = (E₂, C₂)'}</div>
 <svg viewBox="0 0 400 124" aria-hidden="true"><path class="axis" opacity=".55" d="M37 62H90L155 22H245L310 62H362M90 62L155 102H245L310 62"/>
 <path class="${n===2?'lineB':'lineA'}" d="M37 62H90L155 ${n===2?102:22}H245L310 62H362"/>
 ${circle(37,62,6,n?'b':'a')}${circle(362,62,6)}${label(200,15,tr('پل|Bridge'))}${label(200,119,tr('جنگل|Forest'))}
 ${label(37,87,tr('مبدأ|Start'))}${label(362,87,tr('مقصد|Goal'))}</svg><p>${tr(words[n])}</p>`;
}

const waveState={amp:50, phase:0};
function waveLab(){
 const presets=['سینوس خالص|Pure sine','دو هارمونیک|Two harmonics','کسینوس|Cosine'];
 return `<section class="waveLab">
 <div class="labTitle"><div><strong>${tr('یک دوره، سه منحنی|One period, three curves')}</strong><span dir="ltr">N = 1024</span></div>
 <div class="metricBox" aria-live="polite"><small>${tr('خطای نسبی|Relative error')}</small><strong id="metric" dir="ltr"></strong></div></div>
 <div class="choices">${presets.map((t,i)=>`<button data-preset="${i}">${tr(t)}</button>`).join('')}</div>
 <div class="signal" dir="ltr">y(u) = sin(2πu + φ) + a sin(4πu + π/4)</div>
 <div class="legend" dir="ltr"><span>y(u)</span><span>y(−u)</span><span>−y(u)</span></div>
 <svg id="plot" viewBox="0 0 560 220" role="img" aria-label="${tr('موج اصلی، وارونگی زمانی و منفی موج|Original, time-reversed and negated signals')}" dir="ltr">
 ${[0,1,2,3,4].map(i=>`<path d="M${34+i*127} 12V192 M34 ${12+i*45}H542" stroke="var(--line)"/>${label(15,16+i*45,2-i)}${label(34+i*127,212,['0','¼','½','¾','1'][i])}`).join('')}
 <path class="axis" d="M34 102H542" opacity=".55"/>
 <g fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path id="original"/><path id="reversal"/><path id="negative"/></g></svg>
 <div class="axisCaption">${tr('محور افقی سهمی از یک دوره (u) و محور عمودی مقدار سیگنال است.|Horizontal axis · fraction of a period (u)　 Vertical axis · signal value')}</div>
 <div class="labControls">
 <label for="amp">${tr('دامنهٔ هارمونیک دوم|Second harmonic')}<output id="ampValue" dir="ltr"></output><input dir="ltr" type="range" min="0" max="100" step="1" id="amp"></label>
 <label for="phase">${tr('فاز مؤلفهٔ اصلی|Initial phase')}<output id="phaseValue" dir="ltr"></output><input dir="ltr" type="range" min="0" max="180" step="1" id="phase"></label>
 </div>
 <div class="result"><p id="interpretation"></p></div>
 </section>`
}
function drawWave(){
 const {amp,phase}=waveState, a=amp/100,phi=phase*Math.PI/180, N=1024;
 const y=Array.from({length:N},(_,k)=>Math.sin(2*Math.PI*k/N+phi)+a*Math.sin(4*Math.PI*k/N+Math.PI/4));
 let diff=0,power=0;
 const curves=['','',''];
 for(let k=0;k<=N;k++){
   const x=y[k%N],r=y[(N-k)%N];
   if(k<N){diff+=(x+r)**2;power+=x*x}
   if(k%2===0)[x,r,-x].forEach((value,i)=>curves[i]+=(k?'L':'M')+(34+508*k/N).toFixed(2)+' '+(102-45*value).toFixed(2));
 }
 const error=Math.sqrt(diff/power);
 ['original','reversal','negative'].forEach((id,i)=>$('#'+id).setAttribute('d',curves[i]));
 $('#ampValue').textContent='a = '+a.toFixed(2);
 $('#phaseValue').textContent='φ = '+phase+'°';
 $('#metric').textContent=error.toFixed(4);
 $('#interpretation').textContent=tr(error<1e-10?'خط‌چین نارنجی روی منحنی فیروزه‌ای افتاده است. دو تبدیل در این مثال یکسان‌اند.|The dashed orange trace overlays the teal one. Both operations agree here.':error>1.999999?'کسینوس تابعی زوج است. وارونگی زمانی موج اصلی را حفظ کرده است.|Cosine is even. Time reversal leaves the original wave unchanged.':'فاصلهٔ منحنی فیروزه‌ای و خط‌چین نارنجی سهم بخش زوج سیگنال را نشان می‌دهد.|The gap between teal and dashed orange reveals the contribution of the even part of the signal.');
 document.querySelectorAll('[data-preset]').forEach((b,i)=>b.setAttribute('aria-pressed',String(amp===[0,50,0][i]&&phase===[0,0,90][i])));
}
function mountResearch(){
 if($('#trajectory')){
  selectMemory(1);
  document.querySelectorAll('[data-memory]').forEach(b=>b.onclick=()=>selectMemory(+b.dataset.memory))
 }
 if($('#plot')){
  for(const key of ['amp','phase']){
   const slider=$('#'+key);
   slider.value=waveState[key];
   slider.oninput=()=>{waveState[key]=+slider.value;drawWave()}
  }
  document.querySelectorAll('[data-preset]').forEach((b,i)=>b.onclick=()=>{
    $('#amp').value=waveState.amp=[0,50,0][i];
    $('#phase').value=waveState.phase=[0,0,90][i];drawWave()
  });
  drawWave()
 }
}

// Permanent anchors are independent of category and language.
function isHypothesis(id){return Object.hasOwn(hypotheses,id)}
function groupIndex(id){return groups.findIndex(([,ids])=>ids.includes(id))}
function hypothesisDetail(id,open){
 const h=hypotheses[id],proposal=groupIndex(id)===5;
 const kind=proposal?'پیشنهاد پژوهشی|Proposed question':h.kind;
 const status=proposal?'نیازمند اعتبارسنجی مستقل|Needs independent validation':h.status;
 const terms=h.terms?`<dl class="terms">${h.terms.map(([n,d])=>`<div><dt>${n}</dt><dd>${tr(d)}</dd></div>`).join('')}</dl>`:'';
 return `<details class="record" id="${id}" ${open?'open':''}>
 <summary><b dir="ltr">${id}</b><span><span class="termTitle" lang="en" dir="ltr">${h.title}</span><strong>${tr(h.claim)}</strong>
 <small class="status tone-${h.tone||'proposed'}">${tr(status)}</small></span>${icon('down')}</summary>
 <div class="detailBody">
 <div class="kind"><strong>${tr(kind)}</strong> ${btn('copy','link',tr('کپی پیوند|Copy link')+' '+id)}</div>
 <p>${cite(tr(h.body))}</p>
 ${h.equation?`<div class="eq" dir="ltr">${h.equation}</div>`:''}${terms}
 <h3>${tr('راه بررسی و محدودیت‌ها|How to assess it')}</h3>
 <p>${cite(tr(h.test))}</p>
 <h3>${tr('منشأ ایده در گفت‌وگو|Origin in the discussion')}</h3>
 <p>${tr(researchOrigin[id][1])}</p>
 ${recordLinks([...researchOrigin[id][0].split(' '),'source-of-truth'])}
 ${link(h.related,tr(page(h.related).title)+' '+icon('arrow'),'jumplink')}</div></details>`;
}
function registry(){
 const requested=location.hash.slice(1);
 const id=isHypothesis(requested)?requested:'H1';
 const selected=groupIndex(id);
 const ids=groups[selected][1];
 const core=tr('۱۲ گزارهٔ اصلی|12 core propositions'), proposals=tr('۳ پیشنهاد مستقل|3 separate proposals');
 const picker=groups.map(([name,items],i)=>`${i===0||i===5?`<div class="groupLabel">${i===0?core:proposals}</div>`:''}
 ${link(items[0],`<span>${tr(name)}</span><small dir="ltr">${items.join(' · ')}</small>`,'category'+(i===selected?' selected':''))}`).join('');
 const quick=Object.keys(hypotheses).map(key=>link(key,key,'idlink'+(key===id?' active':'')+(groupIndex(key)===5?' candidate':''))).join('');
 return `<div class="wrap registry">
 <div class="regHead"><div><div class="kicker"><i></i><bdi dir="ltr">FSR &nbsp; / &nbsp; RESEARCH</bdi></div>
 <h1>${tr(current.title)}</h1></div>
 <button data-action="search">${icon('search')}${tr('جست‌وجو در پژوهش|Search research')}</button></div>
 <p class="regIntro">${tr('۱۲ گزاره در پنج دسته قرار دارند. رنگ و توضیح کنار هر گزاره، وضعیت آن را نشان می‌دهند. سه پیشنهاد پایانی برای بررسی مستقل مطرح شده‌اند.|The 12 core entries fall into five categories. Each entry states its current status. Three further proposals await independent review.')}</p>
 <div class="related">${link('v-proposals',tr('سه فرضیهٔ پیشنهادی|Three proposals')+' · P1–P3')}${link('v-questions','V-RQ1–14')}${link('matter-result',tr('نتیجهٔ میدان و بار|Field and charge result'))}${link('priority',tr('چهار فرضیهٔ زمان و ارتعاش|Four time and vibration hypotheses')+' · V-H')}${link('assessment',tr('ارزیابی جداگانهٔ فضازمان|Separate spacetime assessment')+' · ST-H')}</div>
 <details class="register-origin"><summary>${tr('فرضیه‌های پیشنهادی ماده و زمان|Matter and time proposals')} · P1–P3 ${icon('down')}</summary>
 <p>${tr('سه پیشنهاد مستقل دربارهٔ جهت چرخش و بار، پایداری در برابر اختلال و نقش رد حافظه. مدل میدان و آزمایش اختلال برای بررسی P1 و P2 در دسترس‌اند. این محاسبات فرضیهٔ منشأ پادماده را تأیید نمی‌کنند.|These proposals concern rotation and charge, perturbation stability and memory records. The field and perturbation labs explore P1 and P2 without establishing the origin of antimatter.')}</p>
 ${relatedLinks('v-proposals,v-questions,identity-tests,field-lab,perturb-lab,phase-lab,three-clocks')}</details>
 <details class="register-origin"><summary>${tr('از چهار فرض آغازین تا فهرست TRSI|From four founding claims to the TRSI register')}${icon('down')}</summary>${lineageTable()}${relatedLinks('H9,trsi,trsi-audit')}</details>
 <div class="idbar" dir="ltr">${quick}</div>
 <div class="regLayout">
 <div class="groupNav">${picker}</div>
 <div class="compactGroups"><label for="category">${tr('دسته|Category')}</label><select id="category">${groups.map(([label,keys],i)=>`<option value="${keys[0]}" ${i===selected?'selected':''}>${tr(label)}</option>`).join('')}</select></div>
 <div class="entries"><div class="entryTitle"><h2>${tr(groups[selected][0])}</h2><span>${selected===5?tr('خارج از فهرست اصلی|Proposals only'):tr('دستهٔ |Group ')+num(selected+1)+tr(' از ۵| of 5')}</span></div>
 ${selected===5?`<p class="proposalNote">${tr('این پرسش‌ها در فهرست رسمی دوازده‌گانه ثبت نشده‌اند. برای هرکدام باید معیار آزمون مستقلی تعریف شود.|These questions sit outside the official twelve. Each needs its own independent validation criteria.')}</p>`:''}
 <div class="hyp">${ids.map(key=>hypothesisDetail(key,key===id)).join('')}</div>
 <div class="regPages">${link(selected?groups[selected-1][1][0]:'directions',tr(selected?'دستهٔ قبلی|Previous group':'پرسش‌های پژوهش|Research questions'),'previous')}${link(selected<5?groups[selected+1][1][0]:'sources',tr(selected===4?'سه پیشنهاد|Proposals':selected===5?'منابع|Sources':'دستهٔ بعدی|Next group')+' '+icon('arrow'),'primary')}</div>
 </div></div></div>`
}
function mountRegistry(){
 $('#category').onchange=e=>navigate(url(e.target.value));
 const selected=$('.record[open]');
 for(const el of document.querySelectorAll('.record')){
   el.querySelector('summary').addEventListener('click',e=>{
    if(!el.open){
     e.preventDefault();
     navigate(url(el.id))
    }
   })
 }
 if(isHypothesis(location.hash.slice(1))&&selected.getBoundingClientRect().top>Math.min(innerHeight*.48,405)){
   selected.scrollIntoView({block:'start'})
 }
}

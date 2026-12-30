'use strict';
// Reference keys stay aligned with the published bibliography.
const studies = [
 ['29','relational-time','تحول نسبت به ساعت درونی|Evolution relative to an internal clock','مدل نظری|Theory'],
 ['07','photon-study','قطبش دو فوتون در نقش ساعت و سامانه|Two photon polarisations as clock and system','نمایش آزمایشگاهی|Laboratory illustration'],
 ['52','clock-correlation','شرایط نیاز به درهم‌تنیدگی|When entanglement is needed','بررسی نظری|Theoretical analysis'],
 ['06','geometry','پیوستگی هندسه و درهم‌تنیدگی|Geometry and entanglement','مدل هولوگرافیک|Holographic model'],
 ['53','causal-sets','ترتیب میان رویدادها|Ordering events','مقالهٔ مروری|Review'],
 ['54','periodic-clocks','محدودیت شمارش با ساعت تناوبی|Limits of periodic clocks','تحلیل کلاسیک و کوانتومی|Classical and quantum analysis']
];
function studyKeywords(id){
 return studies.filter(s=>id==='research'||id===s[1]).map(([ref,,issue])=>issue+references[ref].join(' ')).join(' ');
}
function readingGuide(){
 return '<div class="scenarios">'+studies.map(([ref,id,topic],i)=>link(id,
  `<b>${pad(i+1)}</b><span>${tr(topic)}<small dir="ltr">${references[ref][1]}</small></span>${icon('next')}`)).join('')+'</div>';
}
function studyHeading(n){
 const [ref,,,type]=studies[n-1], [title,authors,url]=references[ref];
 const target=n===6?'https://arxiv.org/html/2409.06479v3':url.replace('arxiv.org/abs/','arxiv.org/pdf/');
 return `<h2 class="study">${pad(n)} · ${tr(type)}</h2>
  ${ext(target,`<span dir="ltr" lang="en">${title}<small>${authors}</small></span>${icon('external')}`,'study-title')}`;
}
function fundamentalQuestions(){
 const q=inquiryQuestions;
 return [['question',coreQuestion],['priority',q.vibration],['spacetime',q.priority],
  ['spacetime',q.space],['snapshot-frames',q.slice],['quantum-links',q.origin],
  ['spacetime-models',q.reality],['distinction',q.distinction],['cycle-memory',q.recurrence],
  ['directions',frameworkQuestion],['research',q.central],...reversalCore,...guideCore];
}
// Read the active language, including table cells and questions embedded in prose.
// Index only manuscript text, never controls or generated links.
function questionGroups(){
 const groupsByChapter=chapters.map(()=>[]);
 const seen=new Set(fundamentalQuestions().map(([,q])=>norm(tr(q))));
 function add(id,source){
  const p=page(isHypothesis(id)?'hypotheses':id);
  const title=isHypothesis(id)?id+' · '+hypotheses[id].title:tr(p.title);
  const text=tr(source).replace(/<[^>]+>|\[\d+\]/g,'').replace(/\[\[[\w-]+\/([^\]]+)\]\]/g,'$1');
  for(const sentence of text.split(/;|(?<=[.!?؟])\s+/)){
   const q=sentence.trim().replace(/^[\d۰-۹]+\.\s*/,'');
   const key=norm(q);
   if(!/[?؟]/.test(q)||seen.has(key))continue;
   seen.add(key);
   groupsByChapter[p.group].push([id,q,title]);
  }
 }
 for(const [id,q] of [...questions,...thoughtCases,...reversalResearch])add(id,q);
 for(const p of pages){
  add(p.id,p.title);
  for(const line of p.lines){
   if(p.id==='emergence'&&line.startsWith('!'))continue; // also filed under priority
   if(!/^[@~]/.test(line))add(p.id,line.replace(/^[%!#>:-]/,''));
  }
 }
 for(const [id,h] of Object.entries(hypotheses)){
  for(const text of [h.claim,h.body,h.test])add(id,text);
 }
 return groupsByChapter;
}
function questionIndex(){
 const main=fundamentalQuestions().map(([id,q],i)=>link(id,`<b>${pad(i+1)}</b><span>${tr(q)}</span>${icon('next')}`,'question-row')).join('');
 const rows=questionGroups().map((items,i)=>{
  if(!items.length)return '';
  return `<details class="question-group" open><summary>${tr(chapters[i])}<b>${num(items.length)}</b>${icon('down')}</summary>
   ${items.map(([id,q,title])=>link(id,`<span>${q}${q===title?'':`<small>${title}</small>`}</span>${icon('next')}`,'question-row')).join('')}</details>`;
 }).join('');
 const prompt=tr('جست‌وجو در همهٔ پرسش‌ها|Search all questions');
 return `<label class="find index-find">${icon('search')}<input type="search" dir="auto" id="filter-questions" aria-label="${prompt}" placeholder="${prompt}"></label>
 <div role="status" id="question-total"></div>
 <section class="indexed"><div class="index-head"><h2>${tr('پرسش‌های بنیادی|Fundamental questions')}</h2><button id="browse-chapters">${tr('سایر پرسش‌ها|Other questions')}${icon('down')}</button></div>${main}</section>
 ${relatedLinks('v-questions,identity-tests,matter-result,v-proposals,paths')}
 <section class="indexed" id="other-questions" tabindex="-1"><h2>${tr('همهٔ پرسش‌های دیگر به تفکیک موضوع|All other questions by topic')}</h2>${rows}</section>`;
}
function mountQuestionIndex(){
 const input=$('#filter-questions');
 const more=$('#other-questions');
 $('#browse-chapters').onclick=()=>{more.focus({preventScroll:true});more.scrollIntoView()};
 const data=Array.from(document.querySelectorAll('.question-row'),row=>[row,norm(row.textContent)]);
 input.oninput=()=>{
  const value=norm(input.value);
  let count=0;
  for(const [row,key] of data){
   row.hidden=!key.includes(value);
   if(!row.hidden)count++;
  }
  for(const group of document.querySelectorAll('.question-group,.indexed')){
   const n=group.querySelectorAll('.question-row:not([hidden])').length;
   group.hidden=!n;
   if(group.tagName==='DETAILS'){
    group.querySelector('summary b').textContent=num(n);
    if(value&&n)group.open=true;
   }
  }
  $('#browse-chapters').hidden=more.hidden;
  $('#question-total').textContent=count?num(count)+tr(' پرسش · هر پرسش را برای دیدن بحث آن انتخاب کن.| questions · Select a question to read the discussion.'):tr('پرسشی پیدا نشد.|No matching questions.');
 };
 input.oninput();
}
function clockCounts(demo,output,n){
 const seconds=10*Math.sqrt(1-(n/100)**2);
 output.textContent=(n/100).toFixed(2)+' c';
 const meter=(id,t)=>`<div><b dir="ltr">${id} · ${t.toFixed(2)} s</b><span>${num(t.toFixed(2))} ${tr('میلیارد نوسان|billion cycles')}</span></div><i style="width:${10*t}%"></i>`;
 demo.innerHTML=`<div class="meters">${meter('A',10)}${meter('B',seconds)}</div>`;
}
function cycleCounter(demo,output,n){
 const bits=(n%8).toString(2).padStart(3,'0');
 output.textContent=num(n);
 demo.innerHTML=`<div class="bit-row" dir="ltr"><strong>A</strong>${[...bits].map(b=>`<b class="bit-${b}">${b}</b>`).join('')}</div>
  <small>${tr('حالت ترکیبی|Joint state')} <bdi dir="ltr">A${bits}</bdi> · ${tr('همان خوانش در چرخه‌های|Same reading at cycles')} ${[n%8,n%8+8,...(n%8===0?[16]:[])].map(num).join(tr('، |, '))}</small>`;
}
function sineStates(demo,n){
 const points=Array.from({length:121},(_,i)=>[34+i*2.9,75-50*Math.sin(i*Math.PI/60)]);
 const [x,y]=points[n*30];
 const direction=tr(['راست|Right','توقف لحظه‌ای|Momentarily at rest','چپ|Left','توقف لحظه‌ای|Momentarily at rest','راست|Right'][n]);
 demo.innerHTML=plot(`<path class="axis" d="M22 75H400M34 10V130"/>
 <polyline class="lineA" points="${points.join(' ')}"/>
 ${[0,1,2,3,4].map(i=>label(34+i*87,151,'S'+'₀₁₂₃₄'[i])+circle(...points[i*30],3)).join('')}
 <path class="axis" stroke-dasharray="3 4" d="M${x} ${y}V137"/>${circle(x,y,7,'b')}`,165)
 +`<small><bdi dir="ltr">x = ${[0,'+1',0,'−1',0][n]}</bdi> · ${direction}</small>`;
}
function geometryPath(){
 const nodes=['ساختار کوانتومی|Quantum structure','الگوی درهم‌تنیدگی|Entanglement pattern','روابط زیرسیستم‌ها|Subsystem relations','پیوستگی هندسی|Geometric connectivity','هندسهٔ فضایی پدیدارشونده|Emergent spatial geometry'];
 return '<figure class="geo-path">'+nodes.map(x=>'<span>'+tr(x)+'</span>').join(icon('arrow'))+'</figure>';
}

'use strict';
const recordFile='RESEARCH_SOURCE_OF_TRUTH.md';
const entryById=id=>historyEntries.find(e=>e.id===id);
const recordIndex=()=>location.hash.slice(1).split('/')[1]||'';
function recordLinks(list){
 return '<div class="record-links">'+list.filter(Boolean).map(id=>{
  if(Object.hasOwn(recordSources,id)){
   const [label,href]=recordSources[id];
   return ext(href,'<bdi>'+tr(label)+'</bdi> '+icon('external'))
  }
  if(entryById(id))return link('timeline/'+id,'<bdi dir="ltr">'+id+'</bdi>','thread-ref');
  return link(id,isHypothesis(id)?'<bdi dir="ltr">'+id+'</bdi>':tr(page(id).title))
 }).join('')+'</div>'
}
function journalIntro(){
 return `<div class="journal-intro"><span>${fa?'۱۹ نوامبر تا ۳۱ دسامبر ۲۰۲۶':'19 Nov to 31 Dec 2026'} · ${tr('وقت تهران|Tehran time')}</span>
 ${link('source-of-truth',icon('book')+tr('سند مرجع پژوهش|Research source of truth'))}</div>
 <div class="chronicle-controls">
 <div role="group" aria-label="${tr('نوع مشارکت|Contribution type')}">
 ${Object.entries({all:'همه|All',p:'پویا|Pouya',a:'دستیار|Assistant',r:'سند و کد|Records'}).map(([v,t])=>`<button data-voice="${v}" aria-pressed="${v==='all'}">${tr(t)}</button>`).join('')}</div>
 <select aria-label="${tr('تاریخ|Date')}" id="event-date"><option value="">${tr('همهٔ تاریخ‌ها|All dates')}</option>${Object.entries(recordDays).map(([k,t])=>`<option value="${k}">${tr(t)}</option>`).join('')}</select>
 </div>
 <div class="chronicle-info"><span id="event-count" role="status"></span>
 <button id="unfold" aria-expanded="false"></button></div>
 <div id="events"></div>
 <details class="scope"><summary>${tr('روش مرور و حدود انتساب|How to read these attributions')}${icon('down')}</summary>
 <p>${tr(coverage)}</p><p>${tr('هر ردیف خلاصهٔ یک موضوع است. زمان‌ها با دقت دقیقه‌اند. موضوع‌های هم‌زمان می‌توانند از یک پیام باشند. پیوندهای مطالعه برای پیگیری محتوا هستند. تاریخ ثبت در مخزن فقط تغییر فایل را مستند می‌کند.|Each entry summarises a topic. Times are shown to the minute. Topics with matching times can come from one message. Reading links provide context. Repository dates document file changes only.')}</p></details>`
}
function journalEntry(e,parts,opened){
 const {id,title,links,sources}=e;
 return `<details class="moment" id="${id}" ${opened?'open':''}>
 <summary><bdi dir="ltr">${id}</bdi><span>${tr(title)}</span>
 <span class="voice-dots" aria-hidden="true">${[...new Set(parts.map(x=>x[0]))].map(v=>`<i data-voice="${v}"></i>`).join('')}</span>${icon('down')}</summary>
 <div class="moment-body">${parts.map(([v,t,body],i)=>`<div class="contribution" data-voice="${v}"><div><strong>${tr(recordVoices[v])}</strong>
 ${i===0?'<span class="entry-day">'+tr(recordDays[e.date])+' '+num(2026)+'</span>':''}${t?`<time dir="ltr" datetime="${e.date}T${t}:00+03:30">${num(t)}</time>`:''}</div><p>${tr(body)}</p></div>`).join('')}
 ${recordLinks([...links,...sources])}
 <div class="moment-end"><small>${tr(e.id==='T01'?'پیش‌زمینهٔ گفت‌وگو|Background discussion':parts.every(x=>x[0]==='r')?'ثبت مستند|Repository or document':parts.some(x=>x[0]==='r')?'گفت‌وگو و ثبت مستند|Discussion and record':'خلاصهٔ گفت‌وگو|Discussion summary')}</small>${btn('copy','link',tr('کپی پیوند رویداد|Copy entry link'))}</div></div></details>`
}
function mountJournal(carry){
 const date=$('#event-date'), more=$('#unfold'), area=$('#events');
 const voices=[...document.querySelectorAll('.chronicle-controls button')];
 let voice=carry?.voice||'all';
 const id=recordIndex();
 const open=carry?.open||[entryById(id)?id:'T02'];
 if(carry)date.value=carry.date;
 function toggleText(){
  const expanded=!area.querySelector('details:not([open])');
  more.setAttribute('aria-expanded',String(expanded));
  more.textContent=tr(expanded?'بستن همه|Collapse all':'باز کردن همه|Expand all')
 }
 function draw(initial=false){
  voices.forEach(b=>b.setAttribute('aria-pressed',String(voice===b.dataset.voice)));
  let count=0;
  area.innerHTML=Object.entries(recordDays).map(([d,title])=>{
   if(date.value&&date.value!==d)return '';
   const events=historyEntries.filter(e=>e.date===d).map(e=>{
    const parts=e.parts.filter(([v])=>voice==='all'||voice===v);
    if(!parts.length)return '';
    count++;
    return journalEntry(e,parts,initial?open.includes(e.id):false)
   }).filter(Boolean);
   if(!events.length)return '';
   return `<section><h2><time datetime="${d}">${tr(title)} ${num(2026)}</time><span>${tr(({[pre]:'پیش‌زمینه|Background',[first]:'پیدایش ایده‌ها|Origins',[tests]:'پژوهش و آزمون|Research and tests',[launch]:'ثبت و انتشار|Publication','2026-12-31':'ماده و زمان|Matter and time'})[d])}</span></h2>${events.join('')}</section>`
  }).join('');
  if(!initial&&count)area.querySelector('details').open=true;
  $('#event-count').textContent=count?num(count)+tr(' رویداد · از قدیم به جدید| entries · Oldest first'):tr('در این تاریخ موردی پیدا نشد.|No entries for this date.');
  more.hidden=!count;
  if(!count)area.innerHTML=`<button class="clear-events">${tr('نمایش همهٔ تاریخ‌ها|Show all dates')}</button>`;
  if(!count)area.firstChild.onclick=()=>{date.value='';draw()};
  if(!initial&&recordIndex())history.replaceState(null,'',url('timeline'));
  toggleText()
 }
 function filtered(){
  draw();
  const bar=$('.chronicle-controls');
  if(bar.getBoundingClientRect().top<parseFloat(getComputedStyle(root).getPropertyValue('--top'))+2)bar.scrollIntoView({block:'start'})
 }
 voices.forEach(b=>b.onclick=()=>{voice=b.dataset.voice;filtered()});
 date.onchange=filtered;
 more.onclick=()=>{const expand=more.getAttribute('aria-expanded')!=='true';area.querySelectorAll('details').forEach(n=>n.open=expand);toggleText()};
 area.addEventListener('toggle',toggleText,true);
 draw(true);
 if(!carry&&entryById(id))document.getElementById(id)?.scrollIntoView({block:'start'})
}
function recordContent(){
 return `<div class="journal-intro"><span>${tr('نسخهٔ|Version')} <bdi dir="ltr">${num(recordVersion)} · ${num(recordDate)}</bdi></span>${link('timeline',tr('خط زمانی ایده‌ها|Timeline of ideas')+' '+icon('arrow'))}</div>
 <p class="record-lede">${tr('پرسش پویا دربارهٔ مکعب جهان به دو مسیر رسید. آیا می‌توان زمان را از تغییرها استخراج کرد؟ اگر تغییرها را وارونه کنیم، چه چیزی به وضعیت قبلی برمی‌گردد؟ این سند منشأ، تعریف و شواهد هر ادعا را کنار هم می‌گذارد.|Pouya’s cube led to two questions. Can time be derived from change? If changes are reversed, what returns to its earlier state? This record connects claims to their origins, definitions and evidence.')}</p>
 ${relatedLinks('paths,matter,time,v-questions,v-proposals')}
 <div class="record-files">${ext(repo+'/blob/main/'+recordFile,icon('book')+tr('سند فارسی در گیت‌هاب|Persian document on GitHub'))}
 <a download href="${recordFile}">${tr('دریافت فایل فارسی|Download Persian file')} <bdi dir="ltr">.md</bdi></a></div>
 <div id="register-sections">${researchSections.map(([title,rows],i)=>{
  let fields;
  if(typeof rows==='string'){
   fields=groups.slice(rows==='main'?0:5,rows==='main'?5:6).map(([family,items])=>`<h3>${tr(family)}</h3>`+items.map(id=>{
    const h=hypotheses[id], [events,origin]=researchOrigin[id];
    return `<div class="claim-row"><strong>${link(id,'<bdi dir="ltr">'+id+'</bdi>')} ${tr(h.claim)}</strong>
    <div class="record-kind">${h.status?tr(h.kind)+' · '+tr(h.status):tr('پیشنهاد دستیار · در انتظار بررسی|Assistant proposal · Pending review')}</div>
    <p>${tr(origin)}</p><p>${cite(tr(h.test))}</p>${recordLinks(events.split(' ').concat([h.related]))}</div>`
   }).join('')).join('')
  }else fields=rows.map(([t,body,refs])=>`<div class="claim-row"><strong>${tr(t)}</strong><p>${cite(tr(body))}</p>${recordLinks(refs.split(' '))}</div>`).join('');
  return `<details class="record-section" id="part-${i+1}" ${(Number(recordIndex())||1)===i+1?'open':''}><summary><b>${pad(i+1)}</b>${tr(title)}${icon('down')}</summary><div>${fields}</div></details>`
 }).join('')}</div><p class="record-lede">${tr(coverage)}</p>`
}
function journalState(){
 if(current?.id==='timeline')return {date:$('#event-date').value,voice:$('.chronicle-controls button[aria-pressed=true]').dataset.voice,open:[...document.querySelectorAll('.moment[open]')].map(e=>e.id)};
 if(current?.id==='source-of-truth')return {open:[...document.querySelectorAll('.record-section[open]')].map(e=>e.id)}
}
function mountRecord(carry){
 if(current.id==='timeline')mountJournal(carry);
 if(current.id==='source-of-truth'){
  if(carry)document.querySelectorAll('.record-section').forEach(e=>e.open=carry.open.includes(e.id));
  else if(recordIndex())document.getElementById('part-'+recordIndex())?.scrollIntoView()
 }
}
function journalResults(q){
 return historyEntries.filter(e=>norm([e.title,e.id,e.date,...e.parts.flat()].join(' ')).includes(q)).map(e=>
  link('timeline/'+e.id,`<small>${tr('خط زمانی|Timeline')} · ${tr(recordDays[e.date])} · ${e.id}</small>${tr(e.title)}`))
}

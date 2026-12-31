'use strict';
const $=q=>document.querySelector(q);
const root=document.documentElement;
const dialog=$('#dialog');
const read=k=>{try{return localStorage.getItem('fsr-'+k)}catch{}};
const save=(k,v)=>{try{localStorage.setItem('fsr-'+k,v)}catch{}};
const pages=manuscript.trim().split(/^::/m).filter(Boolean).map(block=>{
  const [head,...lines]=block.trim().split('\n');
  const [,id,chapter,title]=head.match(/^([\w-]+) (\d+) (.+)$/);
  return {id,group:Number(chapter),title,lines};
});
const page=id=>pages.find(p=>p.id===id);
let fa, current, view=read('view')==='list'?'list':'grid', modal;
const lang=()=>fa?'fa':'en';
const tr=s=>s.split('|')[fa?0:1]??s;
const num=n=>fa?String(n).replace(/\d/g,a=>'۰۱۲۳۴۵۶۷۸۹'[a]):String(n);
const pad=n=>num(String(n).padStart(2,'0'));
const repo='https://github.com/MHBLabs/FSR';
const icons={
  history:'<path d="M3 11a9 9 0 1 1 2.5 7M3 5v6h6M12 7v5l3 2"/>',
  search:'<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16 16 5 5"/>',
  moon:'<path d="M20.9 13A9 9 0 0 1 11 3a9 9 0 1 0 9.9 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1V4M12 20v3M1 12h3M20 12h3M4.1 4.1l2.2 2.2M17.7 17.7l2.2 2.2M4.1 19.9l2.2-2.2M17.7 6.3l2.2-2.2"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  down:'<path d="m6 9 6 6 6-6"/>', next:'<path d="m9 5 7 7-7 7"/>', arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>', menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  external:'<path d="M6 18 18 6M6 6h12v12"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  link:'<path d="m9 15 6-6m-2-4 1-1a4.95 4.95 0 0 1 7 7l-4 4q-3 3-6 0M11 19l-1 1a4.95 4.95 0 0 1-7-7l4-4q3-3 6 0"/>',
  tick:'<path d="m4 12 5 5L20 6"/>'
};
function icon(name){return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">${icons[name]}</svg>`}
function btn(action,name,label,cls=''){
 return `<button type="button" class="square ${cls}" data-action="${action}" aria-label="${label}" title="${label}">${icon(name)}</button>`
}
const onRegistry=()=>location.pathname.endsWith('/hypotheses.html');
function url(id){
 const target=(id==='hypotheses'||isHypothesis(id));
 const file=target?'hypotheses.html':onRegistry()?'index.html':'';
 return file+'?lang='+lang()+(id&&id!=='hypotheses'?'#'+id:'')
}
const link=(id,text,cls='')=>`<a href="${url(id)}" data-route class="${cls}" ${(current?.id??'')===id?'aria-current="page"':''}>${text}</a>`;
const ext=(href,text,cls='')=>`<a href="${href}" class="${cls}" target="_blank" rel="noopener noreferrer">${text}</a>`;
function cite(s){
 return s.replace(/\(([^()]+)\)/g,(match,inner)=>{
 const author=Object.values(reviewAPA).find(([label])=>inner===label||inner.startsWith(label+', '))?.[0];
 if(!author)return match;
 const id=Object.keys(reviewAPA).find(k=>reviewAPA[k][0]===author);
 return ext(references[id][2].split('#')[0],'<bdi dir="ltr">'+match+'</bdi>','inline-link')
 }).replace(/\[\[([\w-]+)\/([^\]]+)\]\]/g,(_,id,title)=>link(id,title,'inline-link')).replace(/\[(\d+)\]/g,(_,n)=>ext(references[n][2],`<bdi dir="ltr">[${num(n)}]</bdi>`,'ref').replace('class="ref"',`class="ref" title="${references[n][0]}" aria-label="${references[n][0]}"`))
}
function header(){
 const dark=root.dataset.mode==='dark';
 const top=`${link('timeline',tr('خط زمانی|Timeline'))}
 ${link('all-questions',tr('پرسش‌ها|Questions'))}
 <button data-action="topics" class="topics">${tr('موضوعات|Topics')} ${icon('down')}</button>
 ${link('paths',tr('نقشهٔ پژوهش|Map'))}
 ${link('lab',tr('آزمایشگاه|Lab'))}
 ${link('hypotheses',tr('فرضیه‌ها|Hypotheses'))}
 ${link('research',tr('تحقیقات|Research'))}
 ${link('sources',tr('منابع|Sources'))}`;
 $('#bar').innerHTML=`<div class="wrap top">
 <a class="brand" dir="ltr" data-route href="${url('')}" aria-label="FSR"><img src="mark.svg" alt="" width="39" height="39">FSR</a>
 <nav>${top}</nav>
 <div class="tools">${btn('search','search',tr('جست‌وجو|Search')+' ( / )')}
 ${btn('mode',dark?'sun':'moon',dark?tr('حالت روشن|Light mode'):tr('حالت تاریک|Dark mode'))}
 <span class="divider"></span><button class="lang" data-action="lang" dir="ltr" lang="${fa?'en':'fa'}">${icon('globe')}${tr('EN|فارسی')}</button>
 ${btn('topics','menu',tr('فهرست موضوعات|Contents'),'mobile')}</div></div>`;
 document.querySelector('meta[name=theme-color]').content=dark?'#090e18':'#f6f9fc';
}
function cards(){
 return questions.map(([id,q,f],i)=>link(id,`<div class="symbol s${i}">${symbol(i)}</div>
 <div class="qtext"><h3>${tr(q)}</h3><span><bdi dir="${fa?'rtl':'ltr'}" class="qno">${pad(i+1)}</bdi>${tr(f)}</span></div>${icon('next')}`,'qcard')).join('')
}
function home(){
 return `<div class="hero"><canvas id="sky" aria-hidden="true"></canvas>
 <div class="wrap"><div class="intro">
 <div class="kicker"><i></i><bdi dir="ltr">${tr('FUNDAMENTAL STRUCTURES OF REALITY|MHB LABS  /  RESEARCH PROJECT')}</bdi></div>
 <h1>${tr('ساختارهای بنیادی <em>واقعیت</em>|Fundamental Structures <em>of Reality</em>')}</h1>
 <p>${tr('از یک قدم ساده تا ماهیت ماده، زمان و هویت|From a single step to the nature of matter, time and identity')}</p>
 <div class="journal-launch">${link('timeline',icon('history')+tr('خط زمانی ایده‌ها|Timeline of ideas'))}${link('source-of-truth',icon('book')+tr('سند مرجع پژوهش|Research record'))}</div></div></div></div>
 <section class="wrap start">${atlasMap()}${identityFigure('result')}<div class="sectionbar"><h2>${tr('یازده پرسش آغازین|Eleven opening questions')}</h2><i></i>
 <div class="switch">${btn('grid','grid',tr('نمای شبکه‌ای|Grid view'),view==='grid'?'chosen':'')}${btn('list','list',tr('نمای فهرست|List view'),view==='list'?'chosen':'')}</div></div>
 <div class="questions ${view}">${cards()}</div>
 <div class="sectionbar inquiry-bar"><h2>${tr('پرسش‌های بنیادی|Fundamental questions')}</h2><i></i>${link('all-questions',tr('همهٔ پرسش‌ها|All questions')+' '+icon('arrow'),'index-link')}</div>
 ${link('question',`<div><small>${tr('فضا و رابطه‌ها|Space and relations')}</small><p>${tr(coreQuestion)}</p></div><b>${tr('شروع مطالعه|Start reading')} ${icon('arrow')}</b>`,'fundamental')}
 ${link('priority',`<div><small>${tr('زمان و ارتعاش|Time and vibration')}</small><p>${tr(inquiryQuestions.vibration)}</p></div><b>${tr('زمان و تغییر|Time and change')} ${icon('arrow')}</b>`,'fundamental')}
 ${link('research',`<div><small>${tr('سؤال محوری پیشنهادی|Proposed central question')}</small><p>${tr(inquiryQuestions.central)}</p></div><b>${tr('بررسی شش مقاله|Explore six papers')} ${icon('arrow')}</b>`,'fundamental')}
 <div class="atlas-fund">${atlasCore()}</div>
 ${reversalHome()}
 ${newHome()}
 </section><footer class="wrap"><span dir="ltr">FSR &nbsp; / &nbsp; MHBLabs</span>${ext(repo,'GitHub '+icon('external'))}</footer>`
}
function contents(){
 return chapters.map((title,i)=>`<details ${(current?.group??0)===i?'open':''}>
 <summary><b>${pad(i+1)}</b>${tr(title)}${icon('down')}</summary>
 ${pages.filter(p=>p.group===i).map(p=>link(p.id,tr(p.title))).join('')}</details>`).join('')
}
function blocks(p){
 let out='',table=false;
 for(const row of p.lines){
   if(row[0]!==':'&&table){out+='</tbody></table></div>';table=false}
   const value=row[0]==='~'?row.slice(1):tr(row.slice(1));
   switch(row[0]){
     case '%':out+=`<div class="table"><table><thead><tr>${value.split(';').map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>`;table=true;break;
     case ':':out+='<tr>'+value.split(';').map(x=>'<td>'+cite(x)+'</td>').join('')+'</tr>';break;
     case '#':out+='<h2>'+value+'</h2>';break;
     case '!':out+='<blockquote>'+cite(value)+'</blockquote>';break;
     case '>':out+='<p class="note">'+cite(value)+'</p>';break;
     case '-':out+='<p class="item">'+cite(value)+'</p>';break;
     case '~':out+='<div class="eq" dir="ltr">'+value+'</div>';break;
     case '@':out+=special(value);break;
     default:if(row.trim())out+='<p>'+cite(tr(row))+'</p>';
   }
 }
 return out+(table?'</tbody></table></div>':'')
}
const sourceGroups=[
 ['مرور ادبیات|Literature review',reviewOrder],
 ['ماده و هویت ذرات|Matter and particle identity','74 59 01 61 62 63 76 81 82 83 84 85 86 87 88 64 65 75 14 66 77 67 73 70 71 78 79'],
 ['موج، فاز و جهت زمان|Waves, phase and time','49 60 55 72 69 24 68 19 29 07 52 54 80'],
 ['حرکت و فضا|Space & motion','14 15 37 40 45'],
 ['زمان|Time','07 19 20 22 23 24 28 29 30 42'],
 ['کیهان|Cosmos','10 25 26 27 35 36 41 43 44'],
 ['کوانتوم و هندسه|Quantum & geometry','01 04 06 08 09 16 17 31'],
 ['ذهن و هویت|Mind & identity','11 12 32 33 38 39 46'],
 ['ارتعاش و فضازمان|Vibration & spacetime','47 48 49 01 50 51 15'],
 ['شش مقاله|Six papers','29 07 52 06 53 54'],
 ['وارونگی و هویت|Reversal and identity','55 56 57 58 07 54'],
 ['همه|All',Object.keys(references).sort().join(' ')]
];
function sourceLinks(i){
 return sourceGroups[i][1].split(' ').map(k=>ext(references[k][2],`<b>[${k}]</b><span>${references[k][0]}<small>${references[k][1]}</small></span>${icon('external')}`)).join('');
}
function special(key){
 if(key==='apa'||key.startsWith('apa:'))return reviewRefs(key.split(':')[1]);
 if(key==='frequency-band')return `<figure style="margin:1.3em 0"><svg viewBox="0 0 360 80" width="100%" dir="ltr" text-anchor="middle" font-size="12" role="img" aria-label="−1 &lt; ω &lt; −1/√2, 1/√2 &lt; ω &lt; 1">
 <path d="M20 30H340" stroke="currentColor" stroke-dasharray="3 4"/>
 <path d="M20 30H66.86 M293.14 30H340" stroke="var(--cyan)" stroke-width="7"/>
 ${[[20,'−1'],[66.86,'−1/√2'],[293.14,'1/√2'],[340,'1']].map(([x,t])=>`<circle cx="${x}" cy="30" r="4" stroke="var(--cyan)" fill="var(--bg,#121827)"/><text x="${x}" y="55" fill="currentColor">${t}</text>`).join('')}
 <text x="180" y="55" fill="currentColor">0</text><text x="180" y="20" fill="currentColor">ω</text></svg>
 <figcaption>${tr('خط‌های پیوسته بازه‌های مجازند. نقاط انتهایی خارج از بازه‌اند. خط‌چین میانی شامل صفر است.|Solid segments show allowed intervals. Endpoints are excluded. The dashed gap includes zero.')}</figcaption></figure>`;
 if(key.startsWith('atlas-'))return atlasFeature(key.slice(6));
 if(key==='timeline')return journalIntro();
 if(key==='source-of-truth')return recordContent();
 if(key==='reversal-lab')return reversalLab();
 if(key==='lineage')return lineageTable();
 if(key==='trsi-origin'||key==='audit-links')return trsiLinks(key);
 if(key.endsWith('-flow')&&Object.hasOwn(reversalFlows,key))return reversalFlow(key);
 if(key==='question-index')return questionIndex();
 if(key==='paper-guide')return relatedLinks('reading-path,matter,time,v-questions,lab')+readingGuide();
 if(key.startsWith('study-'))return studyHeading(+key.slice(6));
 if(key==='model-link')return link('models',tr('مقایسهٔ سه مدل اسنپ‌شات|Compare three snapshot models')+' '+icon('arrow'),'jumplink');
 if(key==='core')return `<blockquote class="big">${tr(coreQuestion)}</blockquote>`;
 if(key.startsWith('see:'))return relatedLinks(key.slice(4));
 if(key==='scenarios')return scenarios();
 if(key==='document')return documentLinks();
 if(key==='wave')return waveLab();
 if(key==='branch')return memoryExperiment();
 if(key==='framework')return framework();
 if(key==='refs')return `${relatedLinks('literature,reading-path,matter-result,source-of-truth,timeline,research,all-questions,v-questions,paths')}${link('research-note',tr(page('research-note').title)+' '+icon('arrow'),'jumplink')}${documentLinks()}
 <p>${tr('شماره‌های ۱ تا ۳۶ به کتاب‌نامهٔ اولیه برمی‌گردند. منابع استفاده‌شده را با شمارهٔ ثابت فهرست کرده‌ایم. مدخل‌های ۵۹ تا ۸۸ به دو شاخهٔ ماده و زمان افزوده شده‌اند.|Numbers 1–36 come from the original bibliography. Cited sources retain their IDs. Entries 59–88 supplement the matter and time paths.')}</p>
 <div class="choices sources">${sourceGroups.map(([t],i)=>`<button data-group="${i}" aria-pressed="${i===0}">${tr(t)}</button>`).join('')}</div>
 <div class="refs" dir="ltr">${sourceLinks(0)}</div>${reviewRefs()}`;
 if(key==='paper')return ext(references['07'][2],references['07'][0]+' '+icon('external'),'paper');
 return figure(key)
}
function article(){
 const i=pages.indexOf(current), next=pages[i+1], prev=pages[i-1];
 const back=tr('خانه|Home');
 return `<div class="wrap reader"><aside>
 <div class="toclabel">${icon('list')}${tr('فهرست موضوعات|Contents')}</div>${contents()}</aside>
 <div class="reading"><article class="${current.group>=15?'guide-article':''}">
 <div class="crumb"><button data-action="topics">${icon('list')} ${tr(chapters[current.group])}</button>
 <span>${pad(i+1)} / ${num(pages.length)}</span>${btn('copy','link',tr('کپی پیوند|Copy link'))}</div>
 <h1>${tr(current.title)}</h1>${guideNav(current)}${blocks(current)}
 ${current.group<15&&current.lines.some(x=>x.startsWith('~'))?relatedLinks('symbols,lab'):''}
 </article><div class="pager">
 ${link(prev?.id??'',`<i>${icon('arrow')}</i><span>${prev?tr('قبلی|Previous'):back}</span>`,'previous')}
 <button data-action="topics" class="mid">${icon('grid')} ${tr('موضوعات|Topics')}</button>
 ${link(next?.id??'',`<span>${next?tr('بعدی|Next'):back}</span> ${icon('arrow')}`,'primary')}
 </div></div></div>`
}
function render(reset=true,carry){
 stopTraversal();
 fa=(new URLSearchParams(location.search).get('lang')||read('lang')||'fa')!=='en';
 root.lang=lang(); root.dir=fa?'rtl':'ltr';
 const hash=location.hash.slice(1);
 const hyp=hash==='hypotheses'||isHypothesis(hash)||(!hash&&onRegistry());
 current=page(hyp?'hypotheses':hash.split('/')[0]);
 // Canonicalise earlier bookmarks, including the original seven deep links.
 if(hyp&&!onRegistry()&&location.protocol!=='file:')history.replaceState(null,'',url(hash));
 if(!hyp&&onRegistry()&&location.protocol!=='file:')history.replaceState(null,'',url(hash));
 document.title=(current?tr(current.title):tr('ساختارهای بنیادی واقعیت|Fundamental Structures of Reality'))+' · FSR';
 header();
 $('#main').innerHTML=hyp?registry():current?article():home();
 if(reset){window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
 if(hyp){mountRegistry();return}
 if(current){
   const side=$('aside'), active=$('aside [aria-current]');
   if(active&&active.offsetTop>side.clientHeight-120)side.scrollTop=Math.max(0,active.offsetTop-side.clientHeight*.60);
   mountRecord(carry);
   mountFigure();
   mountResearch();
   mountExperiment();
   if(current.id==='reversing')mountTraversal();
   if(current.id==='all-questions')mountQuestionIndex();
 }else sky()
}
function navigate(href){
 if(dialog.open)dialog.close();
 const target=new URL(href,location.href);
 if(location.protocol==='file:'&&target.pathname!==location.pathname){location.assign(target);return}
 if(target.href!==location.href)history.pushState(null,'',target);
 render()
}
function norm(s){return s.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064B-\u065F\u200c\s]/g,'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))}
function searchList(q){
 const v=norm(q), items=[];
 if(v)Object.entries(hypotheses).forEach(([key,h])=>{
  const exact=/^h\d+$/.test(v);
  if(exact?norm(key)===v:norm(key+JSON.stringify(h)+groups[groupIndex(key)][0]).includes(v)){
   items.push(link(key,`<small dir="ltr">${key} · ${h.title}</small>${tr(h.claim)}`))
  }
 });
 const recordTerms='سند مرجع پژوهش Research source of truth TRSI '+JSON.stringify(researchSections);
 const ranked=pages.map((p,i)=>{
  const terms={trsi:'TRSI H01 H02 H03 H04 H05 H06 H07 H08 H15 RQ04 RQ05 RQ10 '+JSON.stringify(reversalLineage),timeline:'خط زمان گاه شمار تاریخچه chronology provenance', 'source-of-truth':recordTerms,models:'ابدیت گرایی جهان بلوکی Block Universe Eternalism',snapshots:'مکعب اسنپ شات snapshot',graph:'گراف graph',clock:'ساعت درونی internal clock',photons:'پیج ووترز Page Wootters quantum entanglement',reset:'حافظه memory',universes:'expansion hubble هابل ایستا',identity:'ACSR', 'two-pouyas':'teleportation پارفیت Parfit'};
  const extra=(p.id==='reading-path'?readingPriorities.map(([ref])=>references[ref].join(' ')).join(' '):'')+(p.id==='symbols'?JSON.stringify(atlasSymbols):'')+(p.id==='directions'?frameworkQuestion+frameworkCaption:p.id==='experiments'?JSON.stringify(thoughtCases):p.id==='research-note'?'Time-and-Identity Time-References 36 18 Zotero PDF BibTeX':'')+studyKeywords(p.id)+(terms[p.id]||'')+questions.filter(a=>a[0]===p.id).flat().join(' ')+(p.id==='question'?coreQuestion:'')+(p.id==='sources'?JSON.stringify(references):'');
  const priority=norm(p.title+p.id).includes(v)?2:norm(p.lines.join(' ')+chapters[p.group]+extra).includes(v)?1:0;
  return {p,i,priority}
 }).filter(r=>r.priority).sort((a,b)=>b.priority-a.priority);
 items.push(...ranked.map(({p,i})=>link(p.id,`<small>${pad(i+1)} · ${tr(chapters[p.group])}</small>${tr(p.title)}`)));
 if(v){const matches=journalResults(v); if(/^t\d{2}$/.test(v))items.unshift(...matches);else items.push(...matches)}
 $('#results').innerHTML=items.join('')||'<p>'+tr('موضوعی با این عبارت پیدا نشد.|No matching topics.')+'</p>';
}
function show(type){
 modal=type;
 const search=type==='search';
 dialog.innerHTML=`<div class="dialogHead"><strong id="modalName">${search?tr('جست‌وجو در پژوهش|Search the research'):tr('فهرست موضوعات|Browse topics')}</strong>${btn('close','close',tr('بستن|Close'))}</div>
 ${search?`<label class="find">${icon('search')}<input type="search" dir="auto" autofocus aria-label="${tr('جست‌وجو|Search')}" placeholder="${tr('عبارت، موضوع یا شناسهٔ فرضیه…|Keywords, topics or hypothesis ID…')}"></label><div id="results"></div>`:`<div class="toc"><div class="fast">${[['','خانه|Home'],...guideTools,['matter','ماده|Matter'],['time','زمان|Time'],['timeline','خط زمانی|Timeline'],['source-of-truth','سند مرجع|Research record'],['all-questions','پرسش‌ها|Questions'],['vibration','ارتعاش|Vibration'],['spacetime','فضازمان|Spacetime'],['research','تحقیقات|Research'],['snapshots','اسنپ‌شات‌ها|Snapshots'],['models','مدل‌ها|Models'],['experiments','آزمایش‌های ذهنی|Thought experiments'],['reversing','وارونگی|Reversing'],['trsi','پژوهش TRSI|TRSI study'],['wave','موج|Wave lab'],['directions','مسیر پژوهش|Directions'],['hypotheses','فرضیه‌ها|Hypotheses'],['sources','منابع|Sources']].map(([id,t])=>link(id,tr(t))).join('')}</div>${contents()}</div>`}`;
 dialog.showModal();
 if(search){searchList(''); $('#dialog input').oninput=e=>searchList(e.target.value);$('#dialog input').focus()}
 else{const a=$('.toc [aria-current]');if(a)a.scrollIntoView({block:'center'})}
}
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
document.addEventListener('click',async e=>{
 const a=e.target.closest('a');
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&a.hasAttribute('data-route')){
   e.preventDefault();navigate(a.href);return
 }
 const group=e.target.closest('[data-group]');
 if(group){
   for(const node of group.parentElement.children)node.setAttribute('aria-pressed',String(node===group));
   $('.refs').innerHTML=sourceLinks(+group.dataset.group)
 }
 const b=e.target.closest('[data-action]');if(!b)return;
 const action=b.dataset.action;
 if(action==='close')dialog.close();
 if(action==='mode'){
  root.dataset.mode=root.dataset.mode==='dark'?'light':'dark';save('theme',root.dataset.mode);header();if(!current)sky()
 }
 if(action==='lang'){
   const carry=journalState();
   const l=fa?'en':'fa';
   const query=$('#filter-questions')?.value;
   const rangeValue=$('.sim input')?.value;
   const choice=$('.choices [aria-pressed=true]');
   const selected=choice?.dataset.n, group=choice?.dataset.group;
   const memoryChoice=$('[data-memory][aria-pressed=true]')?.dataset.memory;
   save('lang',l);history.replaceState(null,'','?lang='+l+location.hash);render(false,carry);
   if(query){$('#filter-questions').value=query;$('#filter-questions').oninput()}
   if(rangeValue!==undefined){$('.sim input').value=rangeValue;$('.sim input').oninput()}
   if(selected!==undefined)document.querySelector('[data-n="'+selected+'"]')?.click();
   if(group!==undefined)document.querySelector('[data-group="'+group+'"]')?.click();
   if(memoryChoice!==undefined)selectMemory(+memoryChoice)
 }
 if(action==='topics'||action==='search')show(action);
 if(action==='list'||action==='grid'){
  view=action;save('view',action);$('.questions').className='questions '+view;
  document.querySelectorAll('.switch button').forEach(x=>x.classList.toggle('chosen',x===b))
 }
 if(action==='copy'){
  const shareUrl=new URL(url(b.closest('.moment')?'timeline/'+b.closest('.moment').id:b.closest('.record')?.id||current.id),location.href).href;
  try{await navigator.clipboard.writeText(shareUrl);b.innerHTML=icon('tick');setTimeout(()=>b.innerHTML=icon('link'),1800)}
  catch{window.prompt(tr('پیوند صفحه|Page link'),shareUrl)}
 }
});
document.addEventListener('keydown',e=>{
 if(dialog.open){
   if(e.key==='Enter'&&e.target.matches('input'))$('#results a')?.click();
   return
 }
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea'))return;
 if(e.key==='/'){e.preventDefault();show('search')}
 if(current&&e.key===(fa?'ArrowLeft':'ArrowRight'))$('.primary').click();
 if(current&&e.key===(fa?'ArrowRight':'ArrowLeft'))$('.previous').click()
});
let timer;
addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!current)sky()},150)});
addEventListener('popstate',()=>{dialog.close();render()});
render();

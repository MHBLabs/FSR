// From a trusted checkout: node tools/build-reference.cjs [--check]
// Uses the same local data as the site. No network or third-party packages.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const file=f=>path.join(__dirname,'..',f);
const data=['inquiry','reversal','guide','corpus','references','hypotheses','history','record'].map(n=>fs.readFileSync(file(n+'.js'),'utf8')).join('\n');
const {recordDate,recordVersion,researchSections,researchOrigin,recordSources,historyEntries,recordVoices,coverage,groups,hypotheses,references,manuscript}=vm.runInNewContext(data+
 '\n;({recordDate,recordVersion,researchSections,researchOrigin,recordSources,historyEntries,recordVoices,coverage,groups,hypotheses,references,manuscript})');
const directory=new Map([...manuscript.matchAll(/^::([\w-]+) \d+ (.+)$/gm)].map(([,k,t])=>[k,t]));
const events=new Set(historyEntries.map(e=>e.id));
assert.equal(events.size,historyEntries.length,'Duplicate timeline identifier');
const web='https://mhblabs.github.io/FSR/';
const fa=t=>t.split('|')[0];
const paired=t=>assert(t?.split('|').length===2 && t.split('|').every(Boolean),'Translation missing: '+t);
const markdown=(txt,url)=>'['+txt+']('+url+')';
function cross(k){
 if(Object.hasOwn(recordSources,k)){
  const [name,href]=recordSources[k];
  return markdown(fa(name),new URL(href,web).href)
 }
 if(events.has(k))return markdown(k,web+'?lang=fa#timeline/'+k);
 if(Object.hasOwn(hypotheses,k))return markdown(k,web+'hypotheses.html?lang=fa#'+k);
 assert(directory.has(k),'Missing route '+k);
 return markdown(fa(directory.get(k)),web+'?lang=fa#'+k)
}
const links=keys=>keys.filter(Boolean).map(cross).join(' · ');
const refsUsed=new Set();
function cited(t){
 return fa(t).replace(/\[(\d+)\]/g,(_,n)=>{
  assert(references[n],n);
  refsUsed.add(n);
  return markdown('منبع '+n,references[n][2])
 })
}
const out=[];
const emit=t=>out.push(t,'');
emit('# سند مرجع پژوهش FSR');
emit('**Fundamental Structures of Reality · Research Source of Truth**');
emit('نسخهٔ '+recordVersion+' · تاریخ مبنا '+recordDate+' · زمان‌ها به وقت تهران (UTC+03:30)');
emit(links(['source-of-truth','timeline','hypotheses'])+' · '+markdown('English edition',web+'?lang=en#source-of-truth'));
emit('**شاخه‌های پژوهش**  \n'+links(['paths','matter','time','bridge','lab','symbols','v-questions','v-proposals']));
emit('**پرسش راهنما**  \nدر مدل مکعب پویا، از مقایسهٔ وضعیت‌ها چه چیزی دربارهٔ زمان می‌توان فهمید؟ اگر یک مسیر را برعکس طی کنیم، کدام ویژگی‌ها واقعاً به وضعیت قبلی برمی‌گردند؟');
emit('این سند مرجع تعریف‌ها، منشأ ایده‌ها و وضعیت تصمیم‌های پروژه است. دوازده گزاره در پنج گروه ثبت شده‌اند. سه پیشنهاد دستیار، مقایسه‌های ارتعاش و فضازمان و فهرست محاسباتی TRSI هرکدام جای جداگانه دارند.');
emit('> '+fa(coverage));
emit('## راهنمای مطالعه');
emit(researchSections.map(([title],i)=>'- '+markdown(fa(title),web+'?lang=fa#source-of-truth/'+(i+1))).join('\n')+'\n- [نمایهٔ زمانی و منشأ ایده‌ها](#provenance)\n- [منابع علمی مورد استناد](#references)');
let i=0;
const seen=new Set();
for(const [title,rows] of researchSections){
 paired(title);
 emit('## '+(++i)+' · '+fa(title));
 if(typeof rows==='string'){
  for(const [family,ids] of groups.slice(rows==='main'?0:5,rows==='main'?5:6)){
   emit('### '+fa(family));
   for(const id of ids){
    assert(!seen.has(id),'Duplicate '+id);seen.add(id);
    const h=hypotheses[id], [origin,attribution]=researchOrigin[id];
    [attribution,h.claim,h.test].forEach(paired);
    emit('#### '+cross(id)+' · '+fa(h.claim));
    emit('**وضعیت**　'+(h.status?fa(h.kind)+' · '+fa(h.status):'پیشنهاد دستیار · در انتظار بررسی مستقل'));
    emit('**منشأ**　'+fa(attribution)+' · '+links(origin.split(' ')));
    emit('**معیار بررسی**　'+cited(h.test)+' · '+cross(h.related));
   }
  }
 }else for(const [label,body,refs] of rows){
  if(!label.startsWith('TRSI ·'))paired(label);
  paired(body);
  emit('### '+fa(label));
  emit(cited(body));
  emit(links(refs.split(' ')));
 }
}
assert.equal(seen.size,Object.keys(hypotheses).length);
emit('<a id="provenance"></a>\n\n## نمایهٔ زمانی و منشأ ایده‌ها');
emit('شناسهٔ هر مدخل به تفکیک نقش‌ها و شرح آن در خط زمانی پیوند دارد. رویدادهای یک پیام می‌توانند زمان مشترک داشته باشند. در نبود ساعت قابل اتکا فقط تاریخ درج شده است. پیوند موضوعی برای دنبال کردن محتواست و به‌تنهایی زمان بیان یک ایده را مشخص نمی‌کند.');
const timeline=['| مدخل | تاریخ محلی | موضوع | مشارکت | برای پیگیری |','|---|---|---|---|---|'];
let last='';
for(const e of historyEntries){
 assert(e.date>=last,'Chronology '+e.id); last=e.date;
 paired(e.title);
 const voices=new Set();
 for(const [v,t,body] of e.parts){
  assert(recordVoices[v]);assert(!t||/^\d\d:\d\d$/.test(t));
  paired(body);
  voices.add(fa(recordVoices[v]))
 }
 const linked=links(e.links.concat(e.sources).slice(0,2));
 e.links.concat(e.sources).forEach(cross);
 timeline.push('| '+[cross(e.id),e.date,fa(e.title),[...voices].join('، '),linked].join(' | ')+' |')
}
emit(timeline.join('\n'));
emit('<a id="references"></a>\n\n## منابع علمی مورد استناد');
emit('شماره‌ها مطابق فهرست وب FSR هستند. منابع بیرونی برای بررسی ادعاهای علمی به کار می‌روند. منشأ ایده‌های پروژه در نمایهٔ بالا ثبت شده است. شماره‌های ۳۱ و ۵۳ به یک مرور از سوریا ارجاع می‌دهند.');
emit([...refsUsed].sort().map(n=>{
 const [name,authors,url]=references[n];
 return '- '+n+' · '+markdown(name,url)+' · '+authors
}).join('\n'));
emit('## بازتولید سند');
emit('متن و پیوندها از داده‌های مشترک سایت در [record.js](record.js)، [history.js](history.js)، [hypotheses.js](hypotheses.js)، [corpus.js](corpus.js)، [reversal.js](reversal.js)، [inquiry.js](inquiry.js)، [guide.js](guide.js) و [references.js](references.js) می‌آیند. برای به‌روزرسانی، داده‌ها را در مخزن ویرایش کنید و دستور `node tools/build-reference.cjs` را اجرا کنید. دستور `node tools/build-reference.cjs --check` همسانی سند و داده‌ها را بررسی می‌کند.');
const target=file('RESEARCH_SOURCE_OF_TRUTH.md');
const output=out.join('\n');
if(process.argv.includes('--check'))assert(fs.readFileSync(target,'utf8')===output,'Regenerate the Markdown reference');
else fs.writeFileSync(target,output);
console.log(events.size,'events,',seen.size,'entries,',refsUsed.size,'cited references');


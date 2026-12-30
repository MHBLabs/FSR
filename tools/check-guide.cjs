'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const scripts=f=>[...read(f).matchAll(/<script defer src="([^?]+)\?/g)].map(m=>m[1]);
const files=scripts('index.html');
assert.deepEqual(files,scripts('hypotheses.html'));
const ctx=vm.createContext({document:{documentElement:{dataset:{}},querySelector:()=>({addEventListener(){}}),addEventListener(){}},location:{pathname:'/',hash:''},addEventListener(){},console,assert});
for(const f of files)vm.runInContext(read(f).replace(/\nrender\(\);\s*$/,''),ctx,{filename:f});
vm.runInContext(`
 assert.equal(new Set(pages.map(p=>p.id)).size,pages.length);
 for(const language of [true,false]){
  fa=language;
  const check=(html,id)=>{
   assert(!/undefined|NaN|\\[\\[/.test(html),id);
   for(const [,target] of html.matchAll(/href="(?:index.html|hypotheses.html)?\\?lang=\\w+#([\\w-]+)/g)){
    assert(page(target)||isHypothesis(target),id+' -> '+target);
   }
   for(const [table] of html.matchAll(/<table>.*?<\\/table>/gs)){
    const counts=[...table.matchAll(/<tr>(.*?)<\\/tr>/gs)].map(m=>(m[1].match(/<t[hd]\\b/g)||[]).length);
    assert.equal(new Set(counts).size,1,id+' '+counts);
   }
  };
  current=null;
  check(home(),'home');
  for(const p of pages){
   current=p;
   const html=p.id==='hypotheses'?registry():article();
   check(html,p.id);
   if(!fa&&p.group>=15)assert(!/[آ-ی]/.test(html),p.id);
  }
  for(const [key,s] of Object.entries(labSettings)){
   check(renderTrial(key,s),key);
   for(const [,args] of presets[key]||[])check(renderTrial(key,{...s,...args}),key);
  }
  const indexed=questionGroups().flat();
  assert.equal(indexed.filter(([id])=>id.startsWith('V-RQ')).length,7);
  console.log(lang(),pages.length,'pages,',fundamentalQuestions().length,'core questions,',indexed.length,'other questions,',Object.keys(references).length,'references');
 }
 assert.equal(Object.keys(labSettings).length,7);
 for(const phase of [0,45,90,180]){
  const output=sineTrial({phase,angle:0});
  for(const [i,x] of labAngles.entries()){
   const row=output.split('<tbody>')[1].split('</tr>')[i];
   const values=[...row.matchAll(/<td>([−.\\d]+)<\\/td>/g)].map(m=>Number(m[1].replace('−','-')));
   const q=Math.sin(rad(x+phase)),r=Math.sin(rad(phase-x));
   assert.equal(values.length,6);
   [q,r,-q,Math.sin(rad(phase))**2-Math.sin(rad(x))**2,-(q*q),-q*r].forEach((n,j)=>assert(Math.abs(n-values[j])<.00051));
  }
 }
 assert(renderTrial('mix',{a:440,b:441}).includes('881 Hz'));
 assert(renderTrial('mix',{a:440,b:-440}).includes('880 Hz'));
 assert(renderTrial('rotate',{amp:2,rate:3,time:0}).includes('−12'));
`,ctx);
console.log('Dual-language rendering, internal links, tables and laboratory checks passed.');

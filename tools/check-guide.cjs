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
   if(p.id.startsWith('lr-')){
    assert(html.includes('APA 7') && html.includes('V-RQ'),p.id);
    for(const k of p.lines.find(row=>row.startsWith('@apa:')).slice(5).split(' ')){
     assert(html.includes(reviewAPA[k][0]) && html.includes(reviewAPA[k][1]),p.id);
     assert(html.includes(references[k][2].split('#')[0]),p.id);
    }
   }
   if(!fa&&p.group>=15)assert(!/[آ-ی]/.test(html),p.id);
  }
  for(const [key,s] of Object.entries(labSettings)){
   check(renderTrial(key,s),key);
   for(const [,args] of presets[key]||[])check(renderTrial(key,{...s,...args}),key);
  }
  const indexed=questionGroups().flat();
  assert.equal(indexed.filter(([id])=>id.startsWith('V-RQ')).length,18);
  assert.equal(pages.filter(p=>p.id.startsWith('lr-')).length,12);
  console.log(lang(),pages.length,'pages,',fundamentalQuestions().length,'core questions,',indexed.length,'other questions,',Object.keys(references).length,'references');
 }
 assert.equal(Object.keys(labSettings).length,12);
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
 const articleIds=['literature','lr-phase','lr-swap','lr-limit','lr-life','lr-dirac','transformation','matter-result','field-lab','perturb-lab','flavour-lab','clock-lab','echo-lab','identity-tests','reading-path'];
 for(const id of articleIds)assert(page(id),id);
 assert.equal(readingPriorities.length,10);
 assert.equal(new Set(readingPriorities.map(x=>x[0])).size,10);
 for(const [ref,id] of readingPriorities)assert(references[ref]&&page(id));
 const close=(a,b,eps=1e-9)=>assert(Math.abs(a-b)<eps,a+' vs '+b);
 for(const key of ['field','perturb','flavour','relative','echo']){
  for(const side of [2,3]){
   const state=Object.fromEntries(controls[key].map(c=>[c[0],c[side]]));
   assert(!/NaN|undefined|Infinity/.test(renderTrial(key,state)));
  }
 }
 for(const w of [.71,.8,.95,.97]){
  const {Q,E}=fieldTotals(w),opp=fieldTotals(-w);
  close(Q,-opp.Q);close(E,opp.E);
  // Independent spatial integral, using finite differences for the gradient.
  let charge=0,energy=0;
  const dx=.005,profile=x=>Math.sqrt(fieldSample(w,x).u);
  for(let i=-15000;i<=15000;i++){
   const x=i*dx,u=profile(x)**2,d=(profile(x+dx)-profile(x-dx))/(2*dx);
   charge+=2*w*u*dx;
   energy+=(w*w*u+d*d+u-u*u+.5*u**3)*dx
  }
  close(Q,charge,1e-8);close(E,energy,2e-6);
 }
 for(const lambda of [.8,.9,1,1.1,1.2]){
  const run=getRun(lambda),initial=run[0];
  close(initial.Q,fieldTotals(.8).Q,1e-9);
  assert.equal(run.length,301);
  for(const sample of run){
   close(sample.Q,initial.Q,1e-10);
   close(sample.E/initial.E,1,6e-5);
   assert(sample.width>0&&sample.fraction>0&&sample.fraction<=1)
  }
 }
 const refined=fieldHistory(1,.05,.02);
 const excursion=s=>Math.max(...s.map(r=>Math.abs(r.width/s[0].width-1)));
 assert(excursion(refined)<.3*excursion(getRun(1)));
 close(flavourP(0,1,10),0);
 close(flavourP(45,1,Math.PI/(2*1.267*.0025)),1);
 close(flavourP(35,2,800),flavourP(35,1,400));
 close(echoP(0,2),1);close(echoP(1,Math.PI),0);close(echoP(1,2*Math.PI),1);
 close(readingB(3,60,4),readingB(3,60,5));
 close(Math.abs(readingB(1.5,60,4)-readingB(1.5,60,5)),180);
`,ctx);
console.log('Dual-language rendering, internal links, tables and laboratory checks passed.');

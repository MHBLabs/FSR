// Run from the repository with node tools/check-reversal.cjs [path/to/TRSI].
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const source=name=>fs.readFileSync(path.resolve(__dirname,'..',name+'.js'),'utf8');
const code=['inquiry','reversal','reversal-lab','guide','corpus','hypotheses','research','explore'].map(source).join('\n');
const execute=vm.createContext({});
vm.runInContext(code+`
const pages=manuscript.trim().split(/^::/m).filter(Boolean).map(block=>{
 const [head,...lines]=block.trim().split('\\n');
 const [,id,chapter,title]=head.match(/^([\\w-]+) (\\d+) (.+)$/);
 return {id,group:Number(chapter),title,lines};
});
const page=id=>pages.find(p=>p.id===id);
var fa=true;
const tr=s=>s.split('|')[fa?0:1]??s;
const norm=s=>s.toLowerCase().replace(/[\\s\\u200c]/gu,'');
`,execute);
const read=expr=>JSON.parse(vm.runInContext('JSON.stringify('+expr+')',execute));
for(const lang of ['fa','en']){
 execute.fa=lang==='fa';
 const questions=read('[...fundamentalQuestions().map(([,q])=>norm(tr(q))),...questionGroups().flat().map(([,q])=>norm(q))]');
 assert.equal(new Set(questions).size,questions.length);
 for(const q of read('[reverseOpening,...reversalCore.map(x=>x[1]),...reversalResearch.map(x=>x[1])].map(q=>norm(tr(q)))')){
  assert(questions.includes(q),q);
 }
 for(const id of read('[...reversalCore,...reversalResearch,...questions].map(x=>x[0])')){
  assert(read('!!page('+JSON.stringify(id)+')'),id);
 }
}
assert.deepEqual(read('reversalLineage.map(x=>x[2])'),[['H01'],['H02'],['H06','H08'],['H07']]);
for(const [policy,expected] of Object.entries({A:[1,1],B:[0,1],C:[1,0],D:[0,0]})){
 execute.policy=policy;
 vm.runInContext(`
  advanceWalk('reset');
  for(let i=0;i<4;i++)advanceWalk('step');
  advanceWalk('turn');advanceWalk('step');
  walk.selection=policy;
 `,execute);
 assert.deepEqual(read('[walk.history[3],walk.history.at(-1)].map(s=>[s.x,s.v])'),[[3,1],[3,-1]]);
 vm.runInContext("advanceWalk('load')",execute);
 assert.deepEqual(read('walk.history.map(s=>[+!!s.m.length,+!!s.w]).at(-1)'),expected);
 assert.deepEqual(read('walkValues(walk.history[0])'),['0','0','+1','0.5','∅','∅']);
}
if(process.argv[2]){
 const file=name=>fs.readFileSync(path.resolve(process.argv[2],'research',name+'.csv'),'utf8').trim().split(/\r?\n/).slice(1);
 const rows=name=>file(name).map(s=>s.match(/^([^,]+),(?:"([^"]+)"|([^,]+))/)).map(m=>[m[1],m[2]||m[3]]);
 const hypotheses=rows('HYPOTHESIS_REGISTRY'),questions=rows('RESEARCH_QUESTIONS');
 const unique=items=>{
  const normalized=items.map(x=>x.toLowerCase().replace(/[^a-z0-9]/g,''));
  assert.equal(new Set(normalized).size,items.length);
 };
 unique([...read('Object.values(hypotheses).map(h=>tr(h.claim))'),...hypotheses.map(x=>x[1])]);
 unique([...read('[...fundamentalQuestions().map(x=>tr(x[1])),...questionGroups().flat().map(x=>x[1])]'),...questions.map(x=>x[1])]);
 const ids=hypotheses.map(x=>x[0]);
 for(const id of read('reversalLineage.flatMap(x=>x[2])'))assert(ids.includes(id));
 assert.equal(questions.length,24);
 assert.equal(ids.length,16);
}
console.log('Reversal controls, question index and hypothesis links passed.');

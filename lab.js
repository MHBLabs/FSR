'use strict';
const labAngles=[0,30,45,60,90,135,180,225,270,315,360];
const rad=x=>x*Math.PI/180;
const fmt=x=>Number(x.toFixed(3)).toString().replace('-','−');
const palette=['var(--cyan)','var(--violet)','var(--blue)'];
const controls={
 sine:[['phase','فاز اولیه φ|Initial phase φ',0,180,0,'°'],['angle','زاویهٔ نمونه x|Sample angle x',0,360,45,'°']],
 pair:[['angle','فاز|Phase',0,360,55,'°']],
 circle:[['angle','زاویه|Angle',0,360,35,'°']],
 rotate:[['amp','دامنه A|Amplitude A',0,4,2,'',0.25],['rate','اندازهٔ ω|Angular speed',1,6,3,'',0.5],['time','زمان t|Time t',0,6,0.4,'',0.01]],
 standing:[['angle','فاز زمانی ωt|Time phase ωt',0,360,30,'°']],
 clocks:[['angle','پارامتر بیرونی t|External parameter t',0,360,30,'°']],
 mix:[['a','بسامد اول a|First frequency a',0,1000,440,' Hz'],['b','بسامد دوم b|Second frequency b',-1000,1000,441,' Hz']]
};
const presets={
 sine:[['φ = 0°',{phase:0}],['φ = 45°',{phase:45}],['φ = 90°',{phase:90}]],
 clocks:['مبنا|Baseline','فقط A|A only','هر سه|All three','همراه حافظه|Include memory'].map((s,i)=>[s,{scenario:i}]),
 mix:[[100,200],[440,440],[440,441],[440,-440]].map(([a,b])=>[a+' × '+fmt(b),{a,b}])
};
// Store numbers only, retaining settings across language changes.
const labSettings={};
function experimentFrame(key){
 const defaults=Object.fromEntries(controls[key].map(([id,,, ,v])=>[id,v]));
 if(key==='clocks')defaults.scenario=0;
 labSettings[key]??={...defaults};
 return `<div data-lab="${key}" class="experiment">
 <div class="trial-head"><bdi dir="ltr">FSR / ${key.toUpperCase()}</bdi><button type="button" data-reset>${tr('بازنشانی|Reset')}</button></div>
 <div class="trial-inputs">${controls[key].map(([id,t,lo,hi,v,unit,step])=>`<label><span>${tr(t)}</span><output dir="ltr" data-out="${id}"></output>
 <input type="range" dir="ltr" min="${lo}" max="${hi}" step="${step||1}" data-var="${id}" aria-label="${tr(t)}"></label>`).join('')}</div>
 <div class="trial-presets">${(presets[key]||[]).map(([t],i)=>`<button data-set="${i}"><bdi>${tr(t)}</bdi></button>`).join('')}</div>
 <div class="trial-results"></div></div>`
}
function mountExperiment(){
 const el=$('[data-lab]');
 if(!el)return;
 const key=el.dataset.lab,s=labSettings[key];
 const draw=()=>{
  for(const [id,,,,,unit] of controls[key]){
   const input=el.querySelector('[data-var="'+id+'"]');
   input.value=s[id];
   el.querySelector('[data-out="'+id+'"]').textContent=fmt(s[id])+unit;
  }
  el.querySelectorAll('[data-set]').forEach((b,i)=>b.setAttribute('aria-pressed',Object.entries(presets[key][i][1]).every(([k,v])=>s[k]===v)));
  el.querySelector('.trial-results').innerHTML=renderTrial(key,s);
 };
 el.oninput=e=>{if(e.target.dataset.var){s[e.target.dataset.var]=+e.target.value;draw()}};
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-reset')){for(const [id,,,,v] of controls[key])s[id]=v;if(key==='clocks')s.scenario=0}
  else if(b.hasAttribute('data-set'))Object.assign(s,presets[key][b.dataset.set][1]);
  else if(b.hasAttribute('data-point'))s.angle=+b.dataset.point;
  else return;
  draw();
  if(b.hasAttribute('data-point'))el.querySelector('[data-point="'+s.angle+'"]').focus({preventScroll:true})
 };
 draw()
}
function labSvg(title,body,w=560,h=194){
 return `<svg class="trial-plot" role="img" aria-label="${title}" dir="ltr" viewBox="0 0 ${w} ${h}"><title>${title}</title>${body}</svg>`
}
const labLine=(x,y,u,v,c='var(--line)',width=1)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${width}"/>`;
const labLabel=(x,y,label,colour='var(--faint)')=>`<text text-anchor="middle" x="${x}" y="${y}" fill="${colour}">${label}</text>`;
const labDot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--sub)" stroke-width="1.4"/>`;
function chart(title,funcs,x,labels,axis='°',scale=1){
 const X=d=>42+d*1.36,Y=y=>85-67*y/scale;
 let svg='';
 for(const d of [0,90,180,270,360])svg+=labLine(X(d),14,X(d),156)+labLabel(X(d),180,axis==='°'?d+'°':['0','π/2','π','3π/2','2π'][d/90]);
 for(const v of [-scale,0,scale])svg+=labLine(42,Y(v),532,Y(v),v?'var(--line)':'var(--faint)')+labLabel(20,Y(v)+5,fmt(v));
 if(x!=null)svg+=labLine(X(x),9,X(x),158,'var(--faint)',1.5);
 funcs.forEach((fn,i)=>{
  const points=Array.from({length:361},(_,d)=>X(d).toFixed(1)+','+Y(fn(rad(d))).toFixed(2)).join(' ');
  svg+=`<polyline points="${points}" fill="none" stroke="${palette[i]}" stroke-width="${i?2.5:3.6}" stroke-dasharray="${['none','9 6','2 5'][i]}"/>`;
 });
 if(x!=null)funcs.forEach((f,i)=>svg+=labDot(X(x),Y(f(rad(x))),palette[i],8-i*2.4));
 return `<div class="plot-title">${tr(title)}</div>`+labSvg(tr(title),svg)+`<div class="legend-lab" dir="ltr">${funcs.map((fn,i)=>`<span style="color:${palette[i]}">${labels[i]}${x==null?'':' = '+fmt(fn(rad(x)))}</span>`).join('')}</div>`
}
function phasors(t,r,pair){
 const dial=(cx,a,sign,col)=>{
  const u=cx+r*Math.cos(a),v=102-r*Math.sin(a);
  const arc=sign>0?'M 85 102 A85 85 0 0 0 0 17 l8 -5 M0 17 l8 6':'M 85 102 A85 85 0 0 1 0 187 l8 5 M0 187 l8 -6';
  return `<circle cx="${cx}" cy="102" r="74" fill="none" stroke="var(--line)" stroke-width="2"/>
   <path transform="translate(${cx},0)" d="${arc}" stroke="${col}" stroke-width="2" fill="none"/>`+
   labLine(cx-87,102,cx+87,102,'var(--faint)')+labLine(cx,19,cx,185,'var(--faint)')+
   labLine(cx,v,u,v)+labLine(u,v,u,102)+labLine(cx,102,u,v,col,3)+labDot(u,v,col)+labLabel(cx+98,108,'X')+labLabel(cx-14,21,'Y')+
   labLabel(cx,213,pair?(sign>0?'+ω':'−ω'):'θ',col);
 };
 return labSvg(tr('مؤلفه‌های افقی و عمودی|Horizontal and vertical components'),pair?dial(124,t,1,palette[0])+dial(374,-t,-1,palette[1]):dial(125,t,1,palette[0]),pair?500:250,228)
}
function sineTrial(s){
 const p=rad(s.phase),f=x=>Math.sin(x+p),r=x=>f(-x),a=[f,r,x=>-f(x)],b=[x=>r(x)*f(x),x=>-(f(x)**2),x=>-f(x)*r(x)];
 const rows=labAngles.map((d,i)=>[`<button data-point="${d}" aria-pressed="${s.angle===d}">S${i}</button>`,d+'°',...[...a,...b].map(fn=>fmt(fn(rad(d))))]);
 return chart('ورودی‌ها|Inputs',a,s.angle,['f(x)','f(−x)','−f(x)'])+chart('حاصل‌ضرب‌ها|Products',b,s.angle,['g₁','g₂','g₃'])+
 `<p class="trial-note">${Math.abs(Math.sin(p))<1e-9?tr('در این فاز، g₁ و g₂ در تمام چرخه یکسان‌اند.|At this phase g₁ and g₂ coincide throughout.'):tr('در این فاز، g₁ و g₂ دیگر در سراسر چرخه برابر نیستند.|At this phase g₁ and g₂ no longer coincide throughout.')}</p>`+
 atlasTable(['State','x','f(x)','f(−x)','−f(x)','g₁','g₂','g₃'],rows,'numeric samples')
}
function renderTrial(key,s){
 const {sin,cos,abs}=Math,angle=rad(s.angle||0);
 if(['field','perturb','flavour','echo','relative'].includes(key))return fieldLab(key,s);
 if(key==='sine')return sineTrial(s);
 if(key==='standing')return chart('دو موج و مجموع آن‌ها|Two waves and their sum',[x=>sin(x-angle),x=>sin(x+angle),x=>2*sin(x)*cos(angle)],null,['→','←','Σ'],'rad',2)+`<p class="trial-note">${tr('گره‌های ثابت در صفر، π و ۲π قرار دارند.|Fixed nodes occur at 0, π and 2π.')}</p>`;
 if(key==='circle'||key==='pair')return `<div class="${key==='circle'?'solo':''}">${phasors(angle,74,key==='pair')}</div>`+atlasTable(['θ','cos θ','sin θ'],(key==='circle'?[1]:[1,-1]).map(d=>[fmt(d*s.angle)+'°',fmt(cos(angle)),fmt(d*sin(angle))]),'numeric');
 if(key==='rotate'){
  const r=s.amp**2,w=s.rate,t=w*s.time;
  return phasors(t,s.amp*18.5,true)+atlasTable(['ω','X','Y','R²','E','J'],[1,-1].map(d=>[w*d,s.amp*cos(t),d*s.amp*sin(t),r,r*w*w,d*r*w].map(fmt)),'numeric')
 }
 if(key==='clocks'){
  const rates=[s.scenario?-1:1,s.scenario>=2?-2:2,s.scenario>=2?-3:3];
  return chart('خروجی سه نوسانگر|Three oscillator outputs',rates.map(n=>x=>sin(n*x)),s.angle,['A','B','C'])+
  `<div class="trial-note" dir="ltr">ωB/ωA = ${rates[1]/rates[0]}　 ωC/ωA = ${rates[2]/rates[0]}</div><p>${tr(['هر سه در جهت مبنا هستند.|All follow the baseline.','نشانهٔ هر دو نسبت عوض می‌شود.|Both ratios change sign.','رکورد مبنا نگه داشته شده است. نسبت‌ها تغییری ندارند.|Baseline retained. Ratios do not change.','ناظر به ثبت مستقل قبلی دسترسی ندارد. نمودار را از بیرون می‌بینیم.|No independent earlier record is available. This plot is external.'][s.scenario])}</p>`
 }
 if(key==='mix'){
  const d=abs(s.a-s.b),sum=abs(s.a+s.b),max=Math.max(1,d,sum);
  let svg=labLine(44,92,523,92,'var(--faint)')+labLabel(30,30,'+½')+labLabel(30,168,'−½');
  const lines=d===sum?[]:[[d,.5],[sum,-.5]];
  lines.forEach(([f,c],i)=>{
   const x=52+450*f/max,y=92-127*c;
   svg+=labLine(x,92,x,y,palette[i],4)+labDot(x,y,palette[i])+labLabel(x,y+(i?25:-14),f+' Hz',palette[i])
  });
  return labSvg(tr('ضریب بر حسب فرکانس|Coefficient versus frequency'),svg)+`<div dir="ltr" class="trial-note">${lines.length?'½ cos(2π · '+d+' t) − ½ cos(2π · '+sum+' t)':'0'}</div><p>${!lines.length?tr('حذف کامل دو مؤلفه|Both terms cancel.'):tr('تفاضل و جمع بر حسب هرتز|Difference and sum in Hz')+' <bdi dir="ltr">'+d+' , '+sum+'</bdi>'}</p>`
 }
}

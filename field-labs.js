'use strict';
// Fixed educational parameters. Numeric integrators are independent of the SVG renderer.
Object.assign(controls,{
 field:[['w','اندازهٔ ω|Angular speed',0.71,0.97,0.8,'',0.01],['x','مکان نمونه x|Sample position x',-8,8,0,'',0.1]],
 perturb:[['lambda','ضریب پهنا λ|Width factor λ',0.8,1.2,1.1,'',0.01],['t','زمان مدل t|Model time t',0,12,6,'',0.04]],
 flavour:[['theta','زاویهٔ اختلاط θ|Mixing angle θ',0,45,35,'°'],['energy','انرژی نوترینو E|Neutrino energy E',0.5,5,1,' GeV',0.1],['km','فاصله L|Distance L',0,2000,496,' km']],
 echo:[['delta','خطای نرخ فاز δ|Phase rate error δ',0,2,1,' rad/s',0.05],['duration','مدت رفت t|Forward duration t',0,12,3.14,' s',0.01]],
 relative:[['ratio','نسبت سرعت‌ها r|Rate ratio r',0.5,4,3,'',0.5],['angle','قرائت A|Reading A',0,359,60,'°'],['n','دورهای کامل n|Full turns n',0,6,1,'']]
});
Object.assign(presets,{
 field:[['ω = 0.71',{w:.71}],['ω = 0.8',{w:.8}],['ω = 0.95',{w:.95}]],
 perturb:[['λ = 0.9',{lambda:.9}],['λ = 1',{lambda:1}],['λ = 1.1',{lambda:1.1}]],
 flavour:[['θ = 0°',{theta:0}],['θ = 45°',{theta:45}],['L = 0',{km:0}]],
 echo:[['δ = 0',{delta:0}],['δt ≈ π',{delta:1,duration:3.14}],['δt ≈ 2π',{delta:1,duration:6.28}]],
 relative:[['r = 1.5',{ratio:1.5}],['r = 2',{ratio:2}],['r = 3',{ratio:3}]]
});
// Bowcock, Foster & Sutcliffe, Eqs 2.8 and 2.15–17, beta = 1/2.
// w may be negative. The charge sign follows the e^(+iwt) convention.
function fieldSample(w,x){
 const k=Math.sqrt(1-w*w);
 const u=2*k*k/(1+Math.sqrt(1-2*k*k)*Math.cosh(2*k*x));
 return {u,rho:2*w*u,density:2*u*(1-u+.5*u*u)}
}
function fieldTotals(w){
 const k=Math.sqrt(1-w*w),b=.5;
 const Q=4*w/Math.sqrt(b)*Math.atanh(2*k*Math.sqrt(b)/(1+Math.sqrt(1-4*b*k*k)));
 return {Q,E:(4*w*k+Q*(4*b*(1+w*w)-1))/(8*w*b)}
}
// Real and imaginary components, identical Laplacians. No periodic wrap at the edges.
function fieldHistory(lambda,dx=.1,dt=.04){
 const N=Math.round(64/dx),x=i=>(i-N/2)*dx,make=()=>new Float64Array(N+1);
 const a=make(),b=make(),p=make(),q=make(),steps=Math.round(12/dt);
 for(let i=1;i<N;i++){
  a[i]=Math.sqrt(fieldSample(.8,x(i)/lambda).u);
  q[i]=.8*a[i]/lambda
 }
 const halfStep=()=>{
  for(let i=1;i<N;i++){
   const u=a[i]*a[i]+b[i]*b[i],g=1-2*u+1.5*u*u;
   p[i]+=.5*dt*((a[i+1]+a[i-1]-2*a[i])/(dx*dx)-g*a[i]);
   q[i]+=.5*dt*((b[i+1]+b[i-1]-2*b[i])/(dx*dx)-g*b[i])
  }
 };
 const result=[];
 for(let j=0;j<=steps;j++){
  let E=0,Q=0,core=0,norm=0,moment=0;
  for(let i=1;i<N;i++){
   const u=a[i]*a[i]+b[i]*b[i];
   const grad=((a[i+1]-a[i])**2+(b[i+1]-b[i])**2+(a[i]-a[i-1])**2+(b[i]-b[i-1])**2)/(2*dx*dx);
   const e=p[i]**2+q[i]**2+grad+u-u*u+.5*u**3;
   E+=e;Q+=2*(a[i]*q[i]-b[i]*p[i]);
   const d=Math.abs(x(i));
   if(d<=4)core+=d===4?.5*e:e;
   norm+=u;moment+=d*d*u
  }
  E+=(a[1]**2+b[1]**2+a[N-1]**2+b[N-1]**2)/(2*dx*dx);
  result.push({width:Math.sqrt(moment/norm),centre:Math.hypot(a[N/2],b[N/2]),fraction:core/E,E:E*dx,Q:Q*dx});
  if(j===steps)break;
  halfStep();
  for(let i=1;i<N;i++){a[i]+=dt*p[i];b[i]+=dt*q[i]}
  halfStep()
 }
 return result
}
const runs=new Map();
function getRun(lambda){
 if(!runs.has(lambda))runs.set(lambda,fieldHistory(lambda));
 return runs.get(lambda)
}
const flavourP=(theta,energy,km)=>Math.sin(2*rad(theta))**2*Math.sin(1.267*.0025*km/energy)**2;
const echoP=(delta,t)=>Math.cos(delta*t/2)**2;
const readingB=(ratio,angle,n)=>((angle+360*n)*ratio)%360;
const asPercent=x=>fmt(x*100)+'%';
const resultHtml=t=>'<div class="trial-note" role="status">'+t+'</div>';
function experimentPlot(title,axis,series,lo,hi,bottom,top,marker,format=fmt){
 const X=x=>58+455*(x-lo)/(hi-lo),Y=y=>173-146*(y-bottom)/(top-bottom);
 let svg='';
 for(let i=0;i<=4;i++){
  const x=lo+(hi-lo)*i/4;
  svg+=labLine(X(x),24,X(x),174)+labLabel(X(x),197,fmt(x));
 }
 for(const y of [bottom,(top+bottom)/2,top]){
  svg+=labLine(58,Y(y),513,Y(y),Math.abs(y)<1e-9?'var(--faint)':'var(--line)')+labLabel(28,Y(y)+5,fmt(y))
 }
 svg+=labLabel(286,220,axis)+labLine(X(marker),18,X(marker),176,'var(--faint)',1.5);
 const legend=series.map(([name,f],i)=>{
  const xy=Array.from({length:301},(_,n)=>{
   const x=lo+(hi-lo)*n/300;
   return X(x).toFixed(2)+','+Y(f(x)).toFixed(2)
  });
  svg+=`<polyline fill="none" stroke="${palette[i]}" stroke-width="${i?2.5:3.5}" stroke-dasharray="${i?'8 5':'none'}" points="${xy.join(' ')}"/>`;
  return `<span style="color:${palette[i]}">${name} = ${format(f(marker))}</span>`
 }).join('');
 series.forEach(([,f],i)=>{svg+=labDot(X(marker),Y(f(marker)),palette[i],i?4:7)});
 return `<div class="plot-title">${tr(title)}</div>${labSvg(tr(title),svg,550,232)}<div dir="ltr" class="legend-lab">${legend}</div>`
}
function fieldTrial({w,x}){
 const {E,Q}=fieldTotals(w),sample=fieldSample(w,x);
 return experimentPlot('چگالی انرژی دو پاسخ|Energy density of both solutions','x',[['ℰ₊',t=>fieldSample(w,t).density],['ℰ₋',t=>fieldSample(-w,t).density]],-8,8,0,1,x)
 +experimentPlot('چگالی بار دو پاسخ|Charge density of both solutions','x',[['ρ₊',t=>fieldSample(w,t).rho],['ρ₋',t=>fieldSample(-w,t).rho]],-8,8,-1.5,1.5,x)
 +atlasTable(['ω','|Φ(x)|²','E','Q'],[1,-1].map(d=>[w*d,sample.u,E,Q*d].map(fmt)),'numeric')
 +resultHtml(tr('اختلاف انرژی کل و مجموع دو بار|Total energy difference and charge sum')+' <bdi dir="ltr">ΔE = 0 · Q₊ + Q₋ = 0</bdi>')
}
function perturbTrial({lambda,t}){
 const base=getRun(1),run=getRun(lambda),idx=x=>Math.round(x/.04),j=idx(t);
 const curve=(a,key)=>x=>a[idx(x)][key];
 const plot=(name,key,max)=>experimentPlot(name,'t',[['λ = 1',curve(base,key)],['λ = '+fmt(lambda),curve(run,key)]],0,12,0,max,t);
 const peak=Math.max(...run.map((r,i)=>Math.abs(r.width/base[i].width-1)));
 const drift=Math.max(...run.map(r=>Math.abs(r.E/run[0].E-1)));
 const table=atlasTable(['λ','|Φ(0,t)|','Q(t)','E(t)','Ecore/E'],[[1,base[j]],[lambda,run[j]]].map(([l,r])=>[fmt(l),fmt(r.centre),fmt(r.Q),fmt(r.E),asPercent(r.fraction)]),'numeric');
 const metric=(title,value)=>tr(title)+' <bdi dir="ltr">'+value+'</bdi>';
 return plot('پهنای مؤثر میدان|RMS field width','width',Math.max(2,Math.ceil(Math.max(...run.map(r=>r.width),...base.map(r=>r.width))*2)/2))
 +plot('اندازهٔ میدان در مرکز|Field magnitude at centre','centre',1.4)
 +table+resultHtml(metric('بیشترین اختلاف نسبی پهنا در کل بازه|Peak relative width difference over the run',asPercent(peak))+'<br>'+metric('بیشترین رانش نسبی انرژی نسبت به آغاز همین اجرا|Peak energy drift from this run’s initial value',(100*drift).toExponential(2)+'%'))
}
function relativeTrial({ratio,angle,n}){
 const phases=[angle,readingB(ratio,angle,n),readingB(ratio,angle,n+1)];
 let svg='';
 phases.forEach((deg,i)=>{
  const cx=85+i*165,cy=89,a=rad(deg),col=i?palette[1]:palette[0];
  svg+=`<circle cx="${cx}" cy="89" r="58" fill="none" stroke="var(--line)" stroke-width="2"/>`;
  for(let j=0;j<12;j++){
   const b=Math.PI*j/6;
   svg+=labLine(cx+58*Math.cos(b),cy+58*Math.sin(b),cx+51*Math.cos(b),cy+51*Math.sin(b),'var(--faint)')
  }
  const u=cx+49*Math.cos(a),v=cy-49*Math.sin(a);
  svg+=labLine(cx,cy,u,v,col,3)+labDot(u,v,col)+labLabel(cx,171,['A','B (n)','B (n + 1)'][i],col)+labLabel(cx,195,fmt(deg)+'°','var(--text)')
 });
 return labSvg(tr('مقایسهٔ دو خوانش متوالی|Readings one A cycle apart'),svg,500,210)
 +resultHtml(tr(phases[1]===phases[2]?'پس از یک دور A، قرائت B تکرار می‌شود.|B repeats after one A cycle.':'قرائت A تکراری است و دو قرائت B نیم‌دور اختلاف دارند.|A repeats while the two B readings differ by half a turn.'))
}
function fieldLab(key,s){
 if(key==='field')return fieldTrial(s);
 if(key==='perturb')return perturbTrial(s);
 if(key==='relative')return relativeTrial(s);
 if(key==='flavour'){
  const f=x=>flavourP(s.theta,s.energy,x);
  return experimentPlot('احتمال مشاهدهٔ هر طعم|Detection probability by flavour','L (km)',[['P(α → β)',f],['P(α → α)',x=>1-f(x)]],0,2000,0,1,s.km,asPercent)
   +resultHtml(tr('مجموع احتمال‌ها|Probability sum')+' <bdi dir="ltr">100%</bdi> · '+tr('بیشینهٔ گذار برای این زاویه|Peak transition for this angle')+' <bdi dir="ltr">'+asPercent(Math.sin(2*rad(s.theta))**2)+'</bdi>')
 }
 if(key==='echo')return experimentPlot('احتمال بازیابی حالت اولیه|Initial-state recovery probability','t (s)',[['M(t)',x=>echoP(s.delta,x)]],0,12,0,1,s.duration,asPercent)
  +resultHtml(tr('خطای فاز انباشته|Accumulated phase error')+' <bdi dir="ltr">δt = '+fmt(s.delta*s.duration)+' rad</bdi>')
 throw Error('Unknown lab: '+key)
}

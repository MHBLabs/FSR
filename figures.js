// Static line drawings for the opening disciplines.
function symbol(i){
 const orbit=(r,rx,ry)=>`<ellipse cx="22" cy="22" rx="${rx}" ry="${ry}" transform="rotate(${r} 22 22)"/>`;
 const dot=(x,y,r=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
 const shapes=[
 [0,60,120].map(a=>orbit(a,19,7.3)).join('')+dot(22,22,3)+dot(8,16)+dot(29,38),
 orbit(-28,19,7)+orbit(-28,12,4.6)+orbit(-28,5,2)+dot(21,22)+dot(33,8)+dot(7,28)+'<path d="M37 18q-6 14-24 16M30 10Q11 12 6 24M10 6v7M6.5 9.5h7M33 29v8M29 33h8"/>',
 '<circle cx="22" cy="22" r="15.5"/><path d="M22 11v11l8 5m-8-20v2m0 26v2M7 22h2m26 0h2"/>'+dot(22,22),
 '<path d="M6 13 22 4l16 9v18l-16 9-16-9ZM6 13l16 9 16-9M22 22v18M6 22l16 9 16-9"/><path stroke-dasharray="2 3" d="M6 31l16-9M22 4v18l16 9"/>',
 '<path d="M20 9C19 2 10 5 11 11 5 11 5 17 7 19 1 22 5 30 9 30 7 36 16 41 20 35ZM24 9c1-7 10-4 9 2 6 0 6 6 4 8 6 3 2 11-2 11 2 6-7 11-11 5ZM11 11q6 1 4 6M9 30q6 0 6-6m18-13q-6 1-4 6m6 13q-6 0-6-6M15 27l5 3m9-3-5 3M7 19l4 2m26-2-4 2"/>',
 '<path d="m3 14 8-5 8 5v10l-8 5-8-5Zm0 0 8 5 8-5m-8 5v10m14-9 8-5 8 5v10l-8 5-8-5Zm0 0 8 5 8-5m-8 5v10M21 7h8l-3-3M23 37h-8l3 3"/>'+dot(22,16,1.3)+dot(22,27,1.3),
 '<ellipse cx="10" cy="22" rx="6" ry="16"/><ellipse cx="34" cy="22" rx="6" ry="16"/><path d="M8 14q-4 8 0 16m28-16q4 8 0 16M11 22h22m-5-5 5 5-5 5"/>',
 Array.from({length:7},(_,i)=>`<path d="M3 ${6+i*5.2}C18 ${34-i*4} 26 ${34-i*4} 41 ${6+i*5.2}"/>`).join('')+'<ellipse cx="6" cy="22" rx="3.3" ry="16"/><ellipse cx="38" cy="22" rx="3.3" ry="16"/>',
 '<path d="M3 22h38" stroke-dasharray="2 4"/><path d="M3 22C9 -1 16 -1 22 22S35 45 41 22"/>'+dot(22,22,2.4)+dot(12.5,5,2)+dot(31.5,39,2),
 '<path d="M5 38 22 22 39 38M5 6l17 16L39 6M22 2v40M3 22h38"/><ellipse cx="22" cy="6" rx="17" ry="4"/><ellipse cx="22" cy="38" rx="17" ry="4"/>'+dot(22,22,2.7),
 '<path d="M3 24C9 3 16 3 22 24S35 45 41 24M35 10H20l5-5m-5 5 5 5"/>'+dot(12.5,8,2.4)+dot(31.5,40,2.4)
 ];
 return `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[i]}</svg>`
}

// A projected, twisted torus. All samples are deterministic, with no animation loop.
function sky(){
 const el=$('#sky'); if(!el)return;
 const dark=root.dataset.mode==='dark', W=el.clientWidth, H=el.clientHeight;
 const d=Math.min(2.5,Math.max(1.6,devicePixelRatio));
 el.width=W*d;el.height=H*d;
 const c=el.getContext('2d'), tau=2*Math.PI, {sin,cos}=Math;
 c.scale(d,d);
 let seed=8730421;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function glow(x,y,r,col,a){
   c.globalAlpha=a;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 const mob=W<720;
 const x=mob?W*.5:W*.5+(fa?-1:1)*Math.min(330,W*.245),y=mob?H*.29:H*.54;
 c.translate(x,y);
 const sc=mob?Math.min(.68,W/650,H/510):Math.min(1.07,W/1260,H/291);
 if(dark)c.globalCompositeOperation='lighter';
 c.scale(sc,sc);
 glow(-85,2,245,dark?'#005884':'#86daf5',dark?.43:.45);glow(107,5,196,dark?'#442294':'#c4b8ff',.43);
 for(let i=0;i<1900;i++){
   let x1=(rand()-.5)*1580,y1=(rand()-.5)*450,r=.3+rand()**5*1.25;
   c.fillStyle=dark?'#bbdcff':'#39639c';c.globalAlpha=(.1+.77*rand())*Math.exp(-Math.abs(x1)/500);c.fillRect(x1,y1,r,r)
 }
 c.rotate(-.255);
 function path(fn,n,color,alpha,lw){
   c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=lw;c.beginPath();
   for(let j=0;j<=n;j++){const [x,y]=fn(tau*j/n);c.lineTo(x,y)}
   c.stroke()
 }
 const grad=c.createLinearGradient(-192,0,180,0);
 ['#3567d7','#3bbaf6','#51e4ff','#797bff','#cf80ff'].forEach((col,i)=>grad.addColorStop(i*.25,col));
 function torus(a,b){
   const f=b+1.5*a, r=49+15*sin(3*a+.3), R=123+10*sin(3*a)+r*cos(f);
   return [R*cos(a),R*sin(a)*.42+r*sin(f)*.91+26*sin(2*a+.25)]
 }
 for(let i=0;i<7;i++){
   const off=i*.059-.12;
   path(t=>[(255+13*i)*cos(t),(76+i*5)*sin(t)+off*290*cos(t)],230,grad,i===0?.45:.17,.72)
 }
 for(let i=0;i<106;i++)path(t=>torus(t*2,i*Math.PI/106),410,grad,.23+.08*sin(i*.27),.58);
 for(let i=0;i<144;i++)path(t=>torus(i*tau/144,t),74,grad,.28,.67);
 for(let i=0;i<10900;i++){
   const a=rand()*tau,b=rand()*tau;
   const [u,v]=torus(a,b),s=rand()**6*1.6+.32,z=rand()**6*106;
   c.globalAlpha=rand()*.63;c.fillStyle=dark?(rand()<.4?'#d7f4ff':grad):'#3454ac';
   c.fillRect(u+(rand()-.5)*z,v+(rand()-.5)*z,s,s)
 }
 function star(x,y,r,col){
   glow(x,y,r*9,col,.32);glow(x,y,r*3.5,col,.75);
   c.globalAlpha=1;c.fillStyle=dark?'#f5fcff':col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 for(let i=0;i<26;i++){
   const a=rand()*tau;
   star(255*cos(a),76*sin(a)-34.8*cos(a),rand()**2*2+.6,i%2?'#84e4ff':'#b387fc')
 }
 star(-137,-43,3.8,'#58bcfe');star(128,49,3.4,'#a897fe');star(-49,42,2.4,'#66cfff');
 c.setLineDash([2,5]);path(t=>[405*cos(t),25*sin(t)+cos(t)*114],350,grad,.4,.7);
}
function options(key,labels){
 return `<div class="choices" data-choice="${key}">${labels.map((t,i)=>`<button aria-pressed="${i===0}" data-n="${i}">${tr(t)}</button>`).join('')}</div><div class="demo" aria-live="polite"></div>`
}
const flowData={
 'causal-diagram':[
  ['E₁','E₂','E₃','E₄','E₅','E₆'],
  [[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],
  [[0,1],[0,2],[1,3],[2,3],[2,4],[3,5],[4,5]], {0:'blue',5:'violet'}],
 body:[
  ['انسان|Human','اندام‌ها و بافت‌ها|Organs & tissues','سلول‌ها|Cells','مولکول‌ها|Molecules','اتم‌ها|Atoms','الکترون‌ها|Electrons','هستهٔ اتم|Atomic nucleus','پروتون و نوترون|Protons & neutrons','کوارک‌ها و گلوئون‌ها|Quarks & gluons','میدان‌های کوانتومی|Quantum fields','ساختار بنیادی‌تر احتمالی|Possible deeper structure'],
  [[0,0],[1,0],[2,0],[2,1],[1,1],[0,1],[1,2],[2,2],[2,3],[0,3],[0,4]],
  [[0,1],[1,2],[2,3],[3,4],[4,5],[4,6],[6,7],[7,8],[5,9],[8,9],[9,10,'dash']], {9:'blue',10:'violet'}],
 rebuild:[
  ['جسم در مبدأ|Original object','استخراج ساختار|Extract structure','کدگذاری و ارسال|Encode and send','دریافت اطلاعات|Receive data','مواد اولیه در مقصد|Local materials','بازسازی ساختار|Reconstruct','جسم بازسازی‌شده|Rebuilt object'],
  [[0,0],[1,0],[2,0],[2,1],[1,2],[1,1],[0,1]],
  [[0,1],[1,2],[2,3],[3,5],[4,5],[5,6]],{2:'blue',6:'green'}],
 causes:[
  ['فرض اول|View 1','زمان|Time','تغییر و انبساط|Change & expansion','فرض دوم|View 2','تغییر و انبساط|Change & expansion','پیدایش زمان|Time emerges','فرض سوم|View 3','ساختار بنیادی ناشناخته|Unknown substrate','زمان|Time','فضا و انبساط|Space & expansion'],
  [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2.5],[1,2.5],[2,2],[2,3]],
  [[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[7,9]],{5:'violet',7:'blue'}],
 learning:[
  ['وضعیت زیستی اولیه|Initial biology','ادراک|Perception','محیط و رویدادها|Environment & events','تجربه|Experience','حافظهٔ رویدادی|Episodic memory','دانش و حافظهٔ معنایی|Semantic memory','باورها و ارزش‌ها|Beliefs & values','قضاوت و تصمیم|Judgement & decision','رفتار|Behaviour','نتایج تصمیم|Decision outcomes','هویت و خودمدل‌سازی|Identity & self-model'],
  [[0,0],[1,0],[2,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,5],[2,1],[0,3]],
  [[0,1],[2,1],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,3],[4,10],[5,10],[6,10],[10,7,'via']],{7:'blue',9:'green',10:'violet'}],
 synthesis:[
  ['وضعیت گذشتهٔ جهان|Past world state','تجربهٔ پیشین|Past experience','تغییرات فیزیکی مغز|Physical brain changes','حافظه|Memory','وضعیت کنونی جهان|Present world state','ادراک اکنون|Present perception','مقایسهٔ گذشته و اکنون|Compare past & present','ادراک تغییر|Perceive change','حس گذر زمان|Felt passage of time','هویت شخصی|Personal identity','تصمیم‌گیری|Decision-making','تغییر وضعیت آینده|Change a future state'],
  [[0,0],[1,0],[2,0],[2,1],[0,1],[0,2],[1,2],[1,3],[1,4],[2,2],[2,3],[2,4]],
  [[0,1],[1,2],[2,3],[4,5],[3,6],[5,6],[6,7],[7,8],[3,9],[9,10],[10,11]],{8:'blue',9:'violet'}]
};
function flow(key){
 const [nodes,coords,edges,colors]=flowData[key];
 const positions=coords.map(([x,y])=>[fa?2-x:x,y]);
 const rows=Math.max(...coords.map(p=>p[1]))+1;
 let markup=`<div class="flow" style="--rows:${rows}">`;
 markup+=nodes.map((label,i)=>{
   const [x,y]=positions[i];
   return `<span class="${colors[i]||''}" style="left:${(x+.5)*100/3}%;top:${(y+.5)*100/rows}%">${tr(label)}</span>`
 }).join('');
 const edgePaths=edges.map(([a,b,type])=>{
  const [u,v]=positions[a],[w,z]=positions[b];
  const x=u*100+50,y=v*100+50,X=w*100+50,Y=z*100+50;
  let d;
  if(type==='via')d=`M${x} ${y+30} V${Y} H${X-40*Math.sign(w-u)}`;
  else if(x===X)d=`M${x} ${y+30*Math.sign(z-v)} V${Y-32*Math.sign(z-v)}`;
  else if(y===Y)d=`M${x+39*Math.sign(w-u)} ${y} H${X-40*Math.sign(w-u)}`;
  else d=`M${x+39*Math.sign(w-u)} ${y} H${(x+X)/2} V${Y} H${X-40*Math.sign(w-u)}`;
  return `<path d="${d}" ${type==='dash'?'stroke-dasharray="3,3"':''} marker-end="url(#tip)"/>`;
 }).join('');
 // Route vertical and horizontal segments in the spaces between nodes.
 return markup+`<svg viewBox="0 0 300 ${rows*100}" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="tip" markerWidth="5" markerHeight="7" refX="4.3" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L5 3.5 0 7Z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.25" fill="none">${edgePaths}</g></svg></div>`;
}
const range=(key,label,max,start)=>`<div class="sim"><div class="demo"></div><label>${tr(label)}<input dir="ltr" type="range" min="0" max="${max}" value="${start}" data-range="${key}"><output dir="ltr"></output></label></div>`;
function figure(key){
 if(flowData[key])return flow(key);
 switch(key){
  case 'matrix':return '<div class="eq" dir="ltr">Δr⃗ = <span class="matrix">x₂ − x₁<br>y₂ − y₁<br>z₂ − z₁</span></div>';
  case 'views':return `<div class="pair"><div><strong>${tr('زمان بنیادی است|Fundamental time')}</strong><bdi dir="ltr">Time → Change</bdi>${tr('زمان را مفروض می‌گیریم و جهان در طول آن تغییر می‌کند.|Take time as given. The world changes in it.')}</div><div><strong>${tr('زمان رابطه‌ای یا پدیدارشونده است|Relational or emergent time')}</strong><bdi dir="ltr">Change + Relations → Time</bdi>${tr('می‌پرسیم کدام روابط میان تغییرات معنای زمانی می‌سازند.|Ask which relations among changes yield temporal meaning.')}</div></div>`;
  case 'world':return `<figure><svg viewBox="0 0 450 173" dir="ltr" aria-label="${tr('خط جهان ساکن و متحرک|Rest and motion worldlines')}" role="img"><path d="M55 115H310L394 157H141Z" class="plane"/><path class="axis" d="M55 115V16m-4 7 4-7 4 7M55 115H315l-6-4m6 4-6 4M55 115l90 45-6-1"/><path d="M134 134V25" class="lineA"/><path d="M182 134C256 106 224 54 333 25" class="lineB"/><g fill="currentColor" font-size="12"><text x="39" y="20">T</text><text x="324" y="118">X</text><text x="153" y="165">Y</text><text x="134" y="17" text-anchor="middle">${tr('ساکن|At rest')}</text><text x="330" y="17" text-anchor="middle">${tr('متحرک|In motion')}</text></g></svg></figure>`;
  case 'clock-counts':return range(key,'تندی مسافر|Traveller speed',99,80);
  case 'counter':return range(key,'چرخهٔ بیرونی|External cycle',16,4);
  case 'sine-states':return range(key,'اسنپ‌شات|Snapshot',4,0);
  case 'geometry-path':return geometryPath();
  case 'speed':return range(key,'تندی|Speed',99,60);
  case 'cube':return range(key,'وضعیت|State',4,0);
  case 'distance':return range(key,'وضعیت|State',4,0);
  case 'graph':return options(key,['گراف اولیه|Original graph','تغییر چیدمان|Redraw','افزودن یال A–G|Add edge A–G']);
  case 'ball':return options(key,['سکون|At rest','یک دور|One loop','سه دور|Three loops']);
  case 'universes':return options(key,['A · انبساط|A · Expansion','B · ایستا|B · Static','C · انقباض|C · Contraction']);
  case 'models':return options(key,['A · ثبت اطلاعات|A · Records','B · واقعیت وضعیت‌ها|B · Reality of states','C · منشأ زمان|C · Origin of time']);
  case 'reset':return options(key,['بازگردانی همه‌چیز|Reset everything','حفظ خاطرات|Keep memories']);
  case 'glass':return `<div class="glass" dir="ltr">${['سالم روی میز|Intact on table','در حال سقوط|Falling','برخورد با زمین|Impact','شکسته روی زمین|Broken'].map((s,i)=>`<div><svg viewBox="0 0 90 83"><path class="axis" d="M8 74h74M4 35h34v36"/><g class="lineA" transform="translate(${[23,54,60,58][i]} ${[22,39,62,63][i]}) rotate(${[0,35,67,0][i]})"><path d="${i===3?'M-23 9l8-12 3 12zM-6 6l12-3-6 7zM11 8l6-9 6 6z':'M-11-12H11L7 12H-7Z'}"/></g></svg><b>S${'₀₁₂₃'[i]}</b><span dir="auto">${tr(s)}</span></div>`).join('')}</div>`
 }
}
function plot(inner,h=148){
 return `<svg aria-hidden="true" dir="ltr" viewBox="0 0 420 ${h}">${inner}</svg>`;
}
const circle=(x,y,r,cl='a')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${cl}"/>`;
const label=(x,y,t)=>`<text x="${x}" y="${y}" font-size="12" fill="currentColor" text-anchor="middle">${t}</text>`;
function simulate(key,n){
 const demo=$('.demo'), output=$('.sim output');
 const s='S'+'₀₁₂₃₄'[n];
 if(output)output.textContent=key==='speed'?(n/100).toFixed(2)+' c':s;
 switch(key){
  case 'clock-counts':return clockCounts(demo,output,n);
  case 'counter':return cycleCounter(demo,output,n);
  case 'sine-states':return sineStates(demo,n);
  case 'speed':{
    const t=10*Math.sqrt(1-(n/100)**2);
    demo.innerHTML=`<div class="meters"><div>${tr('چارچوب مرجع|Reference frame')}<b dir="ltr">10.00 s</b></div><i></i><div>${tr('ساعت مسافر|Traveller’s clock')}<b dir="ltr">${t.toFixed(2)} s</b></div><i style="width:${t*10}%"></i></div>`;break
  }
  case 'cube':{
    let cubes='';
    for(let i=0;i<5;i++){
      const x=42+i*84,y=65;
      cubes+=`<g opacity="${i===n?1:.42}" transform="translate(${x} ${y})"><path class="plane" d="M-33-20 0-39 33-20V19L0 38-33 19Z"/><path class="axis" d="M-33-20 0-2 33-20M0-2V38"/><path class="axis" stroke-dasharray="3" d="M0-39V0L33 19M0 0-33 19"/><path d="M-20 5L${i*8-17} ${ -i*5} 20 9" class="lineA"/>${circle(-20,5,3)}${circle(20,9,3)}${circle(i*8-17,-i*5,5,'b')}${label(0,59,'S'+'₀₁₂₃₄'[i])}</g>`
    }
    demo.innerHTML=plot(cubes,132)+`<small>${tr('نقطهٔ بنفش و روابطش تغییر می‌کنند. بین دو وضعیت، هیچ واحد زمانی تعیین نشده است.|The purple point and its links change. No time interval is assigned between states.')}</small>`;break
  }
  case 'distance':{
    const x=30+(n+1)*60;
    demo.innerHTML=plot(`<path d="M30 46H390" class="axis"/>${circle(30,46,6)}${circle(390,46,6)}${circle(x,46,8,'b')}${label(30,29,'B')}${label(x,29,'A')}${label(390,29,'C')}${label((x+30)/2,66,num(2*n+2))}${label((x+390)/2,66,num(10-n*2))}`,78);break
  }
  case 'ball':{
    const loops=[0,1,3][n];let line='';
    for(let i=0;i<loops;i++)line+=`<ellipse cx="${178+i*20}" cy="55" rx="${83+i*20}" ry="${34+i*3}" class="lineB"/>`;
    demo.innerHTML=plot(line+circle(95,55,7)+label(75,60,'A')+label(330,60,'Δr = 0'),110)+`<small>${tr(['توپ در A مانده است.|The ball stayed at A.','توپ پس از یک دور به A برگشته است.|After one loop the ball is back at A.','توپ سه دور زده است و باز هم در A است.|After three loops the ball is again at A.'][n])}</small>`;break
  }
  case 'graph':{
    const nodes=n===1?[[42,93],[99,32],[130,153],[190,71],[239,154],[312,124],[384,66],[266,24]]:[[44,90],[124,32],[124,146],[211,65],[213,155],[298,121],[376,90],[288,32]];
    const edges=['AB','AC','BD','CD','CE','DF','EF','FG','BH','HG'];
    if(n===2)edges.push('AG');
    const names='ABCDEFGH',path=n===2?['AG']:['AB','BH','HG'];
    demo.innerHTML=plot(edges.map(k=>`<path d="M${nodes[names.indexOf(k[0])]}L${nodes[names.indexOf(k[1])]}" class="${path.includes(k)?'lineB':'axis'}"/>`).join('')+nodes.map(([x,y],i)=>`<g>${circle(x,y,14,i===0?'blue':i===6?'violet':'node')}${label(x,y+4,names[i])}</g>`).join(''),181)+`<small>${tr('کوتاه‌ترین مسیر از A به G با وزن‌های واحد|Shortest path from A to G with unit weights')} · <bdi dir="ltr">${n===2?'A → G = 1':'A → B → H → G = 3'}</bdi></small>`;break
  }
  case 'universes':{
    const slope=[-1,0,1][n];
    demo.innerHTML=plot(`<path d="M50 12V116H377" class="axis"/><path d="M58 ${65-38*slope}L358 ${65+38*slope}" class="lineA"/>${label(29,20,'a(t)')}${label(381,130,'t')}${label(210,24,['H > 0','H = 0','H < 0'][n])}`,138)+`<small>${tr(['مقیاس فضا در این بازه افزایش می‌یابد.|The spatial scale increases over this interval.','مقیاس ثابت است. ساعت محلی همچنان می‌تواند کار کند.|The scale is constant. A local clock can still tick.','مقیاس کاهش می‌یابد. علامت H جهت زمان را تعیین نمی‌کند.|The scale shrinks. The sign of H does not set the direction of time.'][n])}</small>`;break
  }
  case 'models':{
    const [formula,desc]=[
     ['S₀ → S₁ → S₂ → S₃','در S₃ ردّی از S₀ و S₁ و S₂ مانده است. یک عکس در اتاق یا خاطرهٔ یک شاهد می‌تواند بخشی از مسیر را روشن کند. این مدل با مشاهدهٔ روزمره سازگار است.|S₃ contains traces of S₀, S₁ and S₂. A photograph or a witness’s memory can reveal part of the path. Ordinary observations support such records.'],
     ['𝒰 = {S₀, S₁, S₂, …}','در خوانشی نزدیک به جهان بلوکی و ابدیت‌گرایی، گذشته و حال و آینده نواحی یک ساختار چهاربعدی‌اند. «اکنون» با جایگاه ناظر ارتباط دارد. این برداشت دسترسی آزاد به تمام تاریخ یا برش‌بندی یکتا را تضمین نمی‌کند. [28]|In a reading close to the block universe and eternalism, past, present and future are regions of a four-dimensional whole. “Now” depends on the observer’s location. Neither free access to history nor unique slices follow. [28]'],
     ['𝒰 = (𝒮, ℛ)','نزدیک‌ترین صورت به پیشنهاد اصلی این پژوهش از مجموعهٔ وضعیت‌های ممکن 𝒮 و روابط میان آن‌ها ℛ آغاز می‌کند. محور زمان مستقلی نداریم. ترتیب علّی، مدت، جهت تغییرات و قوانین فیزیکی باید از همین ساختار به دست آیند. این گام هنوز باز است.|The proposal closest to this research starts with possible states 𝒮 and relations ℛ. There is no independent time axis. Causal order, duration, direction and physical laws must be recovered from that structure. This remains open.']
    ][n];
    demo.innerHTML=`<div class="eq" dir="ltr">${formula}</div><p>${cite(tr(desc))}</p>`;break
  }
  case 'reset':demo.innerHTML=`<h2>${tr(n?'یک تفاوت باقی مانده است|One difference remains':'هیچ شاهدی به یاد نمی‌آورد|No witness remembers')}</h2><p>${tr(n?'ذهنت اکنون اطلاعات ده سال بعد را حمل می‌کند. دست‌کم وضعیت مغز با گذشته فرق دارد. در این صورت بازسازی جزئی است.|Your mind carries information from ten years later. At least the brain differs from its earlier state, making the restoration partial.':'مغز هم به وضعیت قبلی بازمی‌گردد. خاطرات ده سال اخیر از دست می‌روند. حتی خود دستگاه ممکن است هنوز ساخته نشده باشد.|Your brain returns to its earlier state. Ten years of memories disappear. Even the machine may not yet have been built.')}</p>`;break
 }
}
function mountFigure(){
 const input=$('[data-range]'), choices=$('[data-choice]');
 if(input){input.oninput=()=>simulate(input.dataset.range,+input.value);input.oninput()}
 if(choices){
   choices.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    for(const node of choices.children)node.setAttribute('aria-pressed',String(node===b));
    simulate(choices.dataset.choice,+b.dataset.n)
   };
   simulate(choices.dataset.choice,0)
 }
}

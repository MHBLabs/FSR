'use strict';
const atlasPaths=[
 [['particle-modes','ارتعاش و هویت ذرات|Vibration and particle identity','مدهای میدان و ریسمان|Field and string modes'],['charge','بار و پادماده|Charge and antimatter','میدان مختلط و Q-ball|Complex fields and Q-balls'],['stability','پایداری ماده|Material stability','پایداری دینامیکی|Dynamic stability']],
 [['emergence','زمان برآمده|Emergent time','پیج–ووترز|Page–Wootters'],['phase-arrow','جهت زمان|Time’s arrow','فاز و آنتروپی|Phase and entropy'],['trsi','وارونگی و هویت|Reversal and identity','TRSI']]
];
const guideTools=[['literature','مرور ادبیات|Literature review'],['paths','نقشهٔ پژوهش|Research map'],['lab','آزمایشگاه|Laboratory'],['basics','مبانی|Basics'],['symbols','راهنمای نمادها|Symbols'],['v-questions','پرسش‌های پژوهشی|Research questions']];
const guideList=(ids,cls='atlas-links')=>`<div class="${cls}">${ids.split(',').map(id=>link(id,`<span>${tr(page(id).title)}</span>${icon('next')}`)).join('')}</div>`;
const guideHeading=t=>'<h2>'+tr(t)+'</h2>';
const seven=()=>guideList(pages.filter(p=>p.group===18).map(p=>p.id).join(','));
function branchMark(n){
 const curves=Array.from({length:13},(_,i)=>{
  const a=i*0.19;
  return n?`<path d="M3 45 Q26 ${7+i*5} 52 45 T101 45 T151 45" transform="rotate(${i*2-12},76,45)" opacity="${0.5+i*.04}"/>`:
  `<ellipse cx="75" cy="45" rx="44" ry="14" transform="rotate(${a*77},75,45)" opacity="${0.42+i*.045}"/>`
 }).join('');
 return `<svg class="atlas-art" viewBox="0 0 154 90" fill="none" stroke="currentColor" aria-hidden="true">${curves}<circle cx="${n?52:75}" cy="45" r="3" fill="currentColor"/></svg>`
}
function branchLinks(n){
 return `<div class="atlas-rail path-${n}">${atlasPaths[n].map(([id,title,sub])=>link(id,`<span>${tr(title)}<small>${tr(sub)}</small></span>${icon('next')}`)).join('')}</div>`
}
function atlasMap(full=false){
 const pair=['matter','time'].map((id,i)=>`<div class="path-${i}">${link(id,`<span><small>${tr('شاخهٔ پژوهش|Research path')} · ${pad(i+1)}</small><strong>${tr(page(id).title)} ${icon('arrow')}</strong><span>${tr(i?'ساعت، ترتیب و جهت تغییر|Clocks, order and direction':'ذره، بار و پایداری|Particles, charge and stability')}</span></span>${branchMark(i)}`,'atlas-card')}${full?branchLinks(i):''}</div>`).join('');
 return `<div class="atlas-pair">${pair}</div>${full?
 link('bridge',tr(page('bridge').title)+icon('arrow'),'atlas-join')+`<p>${tr('میدان مختلط، پایداری دینامیکی، پیج–ووترز و رابطهٔ فاز و آنتروپی در این مقایسه به هم می‌رسند.|The comparison brings together complex fields, dynamic stability, Page–Wootters, and phase versus entropy.')}</p>`:
 `<div class="atlas-tools">${guideTools.map(([id,t])=>link(id,tr(t)+icon('next'))).join('')}</div>`}`
}
function atlasCore(){
 return guideCore.map(([id,q])=>link(id,`<span>${tr(q)}</span>${icon('next')}`,'question-row')).join('')
}
const atlasGroups=[
 ['آزمایش‌های میدان و ذره|Fields and particles','field-lab,perturb-lab,flavour-lab'],
 ['آزمایش‌های زمان و بازیابی|Clocks and recovery','echo-lab,clock-lab'],
 ['آزمایش‌های تعاملی موج و فاز|Interactive waves and phases','sine-lab,phase-lab,mixing-lab,stillness,basics'],
 ['جهان سه نوسانگر و تجربه‌های پیشین|Three oscillators and earlier experiments','three-clocks,wave,wave-method,reversing,reversal-tests,snapshot-frames,travelling-clocks,cycle-memory,return-tests,time-order,trsi-audit'],
 ['آزمایش‌های ذهنی و مدل‌ها|Thought experiments and models','experiments,contraction,childhood,future-memory,frozen,identical,universes,reset,glass,particle,two-pouyas,atoms,proper-time,acoustics,photons,clock,models,snapshots,graph,dynamic,direction-records,research-note']
];
function atlasArchive(){
 const paths=['vibration,priority,spacetime,spacetime-models,snapshot-frames,quantum-links','walking,moving-space,vector,worldline,vacuum,snapshots,models,approaches,graph,relations,expansion,universes,past,eternalism','death,acsr,transport,teleport,two-pouyas,continuity,learning,identity,engram,synthesis,legacy','research,assessment,directions,all-questions,v-questions,hypotheses,sources,timeline,source-of-truth'];
 return guideList('matter-result,identity-tests,basics,symbols,lab,bridge,reading-path')+guideHeading('هفت سؤال آغازین ارتعاش|Seven opening questions on oscillation')+seven()+paths.map((ids,i)=>guideHeading(['ارتعاش و فضازمان|Oscillations and spacetime','فضا، کیهان و مدل‌های جهان|Space, cosmology and models','ذهن، انتقال و هویت|Mind, transport and identity','شواهد و تاریخچه|Evidence and history'][i])+guideList(ids)).join('')
}
const atlasSymbols=[
 ['میدان و آزمایش‌های تازه|Field and laboratory notation',[
 ['κ, β, cosh','در مدل Q-ball، کاپا مقیاس افت میدان و بتا ضریب جملهٔ توان شش است. کسینوس هذلولوی میانگین نمایی‌های با توان مثبت و منفی است.|In the Q-ball model κ sets the decay scale and β multiplies the sixth power. Hyperbolic cosine averages exponentials of opposite arguments.'],
 ['∂, dx, dt, λ','مشتق جزئی با بقیهٔ متغیرهای مستقل ثابت، گام مکانی، گام زمانی و ضریب کشیدگی در آزمایش اختلال. λ در بحث نور طول موج است.|Partial differentiation holds other independent variables fixed. Grid spacing, time step and stretch factor in the perturbation lab follow. λ in optics means wavelength.'],
 ['Ecore/E, Φ̇, Φ̈','سهم انرژیِ بازهٔ مرکزی از کل انرژی، مشتق اول و مشتق دوم میدان نسبت به زمان.|Fraction of energy in the central window, first and second time derivatives of the field.'],
 ['νₑ, νμ, ντ, α, β','طعم‌های الکترونی، میونی و تاو. در آزمایش دو طعم، α و β دو طعم متفاوت‌اند.|Electron, muon and tau neutrinos. In the two-flavour lab α and β denote distinct flavours.'],
 ['eV, GeV, Δm²','الکترون‌ولت واحد انرژی است. گیگاالکترون‌ولت یک میلیارد الکترون‌ولت است. اختلاف مربع جرم‌ها در واحدهای طبیعی با eV² بیان می‌شود.|An electronvolt is a unit of energy. A GeV is a billion eV. The squared mass splitting is expressed in eV² in natural units.'],
 ['r, n, δt, M(t)','در ساعت‌ها r نسبت نرخ‌ها و n تعداد دورهای کامل است. در پژواک δt حاصل‌ضرب خطای نرخ در مدت و M احتمال بازیابی است.|For clocks r is a rate ratio and n counts full turns. In the echo δt is rate error times duration, and M the recovery probability.']]],
 
 ['مبانی و حرکت|Basics and motion',[
 ['q(t), x, y, z','مقدار تابع در لحظهٔ t یا مختصات فضایی. در sin x، متغیر x زاویه است.|A value at t or spatial coordinates. In sin x, x is an angle.'],
 ['A, R, T','دامنه، شعاع، دورهٔ تناوب بر حسب ثانیه. T در بازپخش گاهی طول ضبط است.|Amplitude, radius and period in seconds. T can also denote recording length.'],
 ['f, ν, Hz, ω','بسامد بر حسب هرتز، برابر چرخه در ثانیه. ω نرخ فاز بر حسب رادیان بر ثانیه است. f(x) نام یک تابع است.|Frequency in hertz, cycles per second. ω measures phase rate in radians per second. f(x) names a function.'],
 ['π, θ, φ, °','π تقریباً ۳٫۱۴ است. θ فاز یا زاویهٔ اختلاط، φ فاز اولیه و ° درجه است. π رادیان برابر ۱۸۰ درجه است.|π is about 3.14. θ is phase or mixing angle, φ initial phase, ° degrees. π radians equal 180°.'],
 ['sin, cos, k, λ','سینوس و کسینوس ارتفاع و مؤلفهٔ افقی روی دایرهٔ واحدند. عدد موج k برابر ۲π تقسیم بر طول موج λ است. در فنر k سختی است.|Sine and cosine are unit-circle height and horizontal projection. Wavenumber k equals 2π over wavelength λ. For a spring k is stiffness.'],
 ['m, v, p, a, E','جرم، سرعت، تکانه، شتاب و انرژی. در اختلاط a و b بسامدند. E در آزمایش موج می‌تواند خطای نسبی باشد.|Mass, velocity, momentum, acceleration and energy. a and b label mixer frequencies. E can also mean relative error in the wave lab.']]],
 ['خواندن عملگرها|Reading operators',[
 ['±, ∓, ≈, ≠, ∝','دو انتخاب علامت، انتخاب مخالف آن، تقریب، نابرابری و تناسب.|Two choices of sign, paired opposite signs, approximation, inequality and proportionality.'],
 ['→, ↔, ⇒, ≔, ≺','تبدیل، ارتباط دوطرفه، نتیجهٔ منطقی، تعریف، تقدم در ترتیب.|Mapping, two-way relationship, implication, definition, precedence.'],
 ['xₙ, x², √x, 1/x','اندیس n عضو را تعیین می‌کند. توان دو یعنی ضرب در خود، رادیکال ریشهٔ دوم و وارون عددی فقط برای x ناصفر تعریف می‌شود.|Subscript n selects a member. Squaring multiplies a value by itself. √ gives a square root. A reciprocal requires nonzero x.'],
 ['Δ, δ, q̇, q̈, d/dt','اختلاف، اختلال کوچک، مشتق اول و دوم زمانی و عمل مشتق‌گیری. نقطه بر متغیر نرخ تغییر زمانی را نشان می‌دهد.|Difference, small perturbation, first and second time derivatives, and differentiation. A dot means change per unit time.'],
 ['Σ, ∫, ∇, N, mod','جمع جمله‌ها، جمع پیوسته، گرادیان فضایی، تعداد و باقی‌ماندهٔ تقسیم. در یک دور زاویه را به پیمانهٔ ۲π می‌خوانیم.|Sum, integral, spatial gradient, count and remainder. One cycle reads the angle modulo 2π.'],
 ['|z|, ‖v‖₂, log₂','اندازهٔ عدد، طول اقلیدسی بردار و لگاریتم پایهٔ دو برای سنجش اطلاعات با بیت.|Magnitude, Euclidean vector length, and base-two logarithm for information in bits.']]],
 ['میدان و کوانتوم|Fields and quantum mechanics',[
 ['i, e, exp, z*, Re','مربع i منفی یک است. e پایهٔ نمایی و exp(x) همان e به توان x است. ستاره مزدوج و Re بخش حقیقی است. در بار ذره، e اندازهٔ بار بنیادی است.|i squares to −1. e is the exponential base, exp(x) means e to the power x. A star conjugates, Re takes the real part. In charge labels e is elementary charge.'],
 ['Φ, ϕ(r), X, Y','میدان مختلط، نمایهٔ شعاعی آن در فاصلهٔ r و دو مؤلفهٔ حقیقی در صفحهٔ داخلی.|Complex field, radial profile at radius r and two real components in the internal plane.'],
 ['Q, ρ_Q, ℰ, V, J','بار پایسته، چگالی بار، چگالی انرژی، پتانسیل و تکانهٔ زاویه‌ای مدل دوبعدی.|Conserved charge, charge density, energy density, potential and planar angular momentum.'],
 ['C, P, 𝒯, U(1)','مزدوج‌سازی بار، وارونگی مکان، وارونگی زمان و گروه چرخش‌های فاز مختلط.|Charge conjugation, spatial parity, time reversal and the group of complex phase rotations.'],
 ['ψ, Ψ, ρ, ℏ, H','تابع موج، حالت کل، چگالی احتمال، ثابت کاهش‌یافتهٔ پلانک و هامیلتونی یا مولد تحول زمانی.|Wavefunction, joint state, probability density, reduced Planck constant and Hamiltonian, the generator of time evolution.'],
 ['|ψ⟩, ⟨t|, ⊗, ⟨a|b⟩','بردار حالت، بردار دوگان قرائت ساعت، ضرب تانسوری برای ساخت سامانهٔ مرکب و دامنهٔ هم‌پوشانی دو حالت.|State vector, dual clock reading, tensor product for a composite system and overlap amplitude.'],
 ['P(α→β), Δm², L','احتمال گذار بین طعم‌ها، اختلاف مجذور جرم‌ها و طول مسیر.|Flavour transition probability, mass-squared difference and travel distance.']]],
 ['زمان، هویت و شبکه|Time, identity and networks',[
 ['t, τ, c, Δs², G','زمان مختصات، زمان ویژه یا زمان ساعت داخلی، سرعت نور، فاصلهٔ فضازمانیِ مربعی و ثابت گرانش.|Coordinate time, proper or internal time, light speed, squared spacetime interval and gravitational constant.'],
 ['a(t), H(t), ΔS','عامل مقیاس کیهان، نرخ هابل و تغییر آنتروپی ترمودینامیکی.|Cosmic scale factor, Hubble rate and thermodynamic entropy change.'],
 ['Sₙ, Uₙ, F, ℋ','حالت در گام n، حالت گستردهٔ مدل ناظر، قانون تحول و دنبالهٔ تاریخی حالت‌ها.|State at step n, extended observer state, update rule and history of states.'],
 ['O, M, W, I, P(O∣A)','مشاهده، حافظه، رد بیرونی، هویت و احتمال مشاهده به شرط A. در پژواک، M اندازهٔ بازیابی است.|Observation, memory, external record, identity and probability given A. In an echo M measures recovery.'],
 ['G = (V,E), Ω, ∅','گراف با مجموعهٔ رأس‌ها و یال‌ها، مجموعهٔ حالت‌های ممکن و مجموعهٔ تهی.|Graph of vertices and edges, possible state set and empty set.']]]
];
function atlasTable(head,rows,cls=''){
 const cells=(row,tag)=>row.map(x=>`<${tag}>${x}</${tag}>`).join('');
 return `<div class="table atlas-table ${cls}" tabindex="0"><table><thead><tr>${cells(head,'th')}</tr></thead><tbody>${rows.map(row=>'<tr>'+cells(row,'td')+'</tr>').join('')}</tbody></table></div>`
}
function atlasFeature(key){
 if(['result','invariants','priority','string','relations','flavours'].includes(key))return identityFigure(key);
 if(key==='map')return atlasMap(true);
 if(key==='archive')return atlasArchive();
 if(key==='matter'||key==='time')return branchLinks(+(key==='time'));
 if(key==='rqs')return vibrationStudy.map(([,q],i)=>link('V-RQ'+(i+1),`<bdi dir="ltr">V-RQ${i+1}</bdi><span>${tr(q)}</span>${icon('next')}`,'question-row vrq')).join('');
 if(key==='labs')return atlasGroups.map(([title,ids],i)=>guideHeading(title)+(i===2?atlasMapTools():'')+guideList(ids)).join('')+guideHeading('هفت پرسش و محاسبات|Seven questions and calculations')+seven();
 if(key==='symbols')return atlasSymbols.map(([heading,rows])=>guideHeading(heading)+atlasTable([tr('نماد|Symbol'),tr('معنا و کاربرد|Meaning and use')],rows.map(([s,t])=>['<bdi dir="ltr">'+s+'</bdi>',tr(t)]),'dictionary')).join('');
 if(key==='reverse')return atlasTable([tr('گام|Step'),'q(t)','q(−t)'],Array.from({length:9},(_,i)=>[i,fmt(Math.sin(i*Math.PI/4)),fmt(-Math.sin(i*Math.PI/4))]),'numeric');
 return experimentFrame(key)
}
function atlasMapTools(){
 return `<div class="lab-lead">${branchMark(1)}<div>${link('sine-lab',tr('شروع با سه حاصل‌ضرب|Start with three products')+icon('arrow'))}<small>${tr('از فاز صفر به ۹۰ درجه برو و محل انطباق را پیدا کن.|Move from 0° to 90° and find the overlap.')}</small></div></div>`
}

function guideNav(p){
 const context={vibration:'frequency,reverse-state',priority:'emergence',wave:'sine-lab',reversing:'lab,sine-lab',experiments:'lab',trsi:'time',assessment:'v-proposals'};
 if(p.group<15)return context[p.id]?relatedLinks(context[p.id]):'';
 if(p.id==='paths')return '';
 const parent={16:'matter',17:'time',18:'lab',19:'lab',20:'v-questions',21:'literature'}[p.group];
 return relatedLinks([parent,'paths','symbols'].filter(id=>id&&id!==p.id).join(','));
}

// Each entry ties a reading priority to its stable citation and a relevant article.
const readingPriorities=[
 ['62','charge','اختلاف فاز و جابه‌جایی بار محلی|Relative phase and local charge swapping'],
 ['63','perturb-lab','رابطهٔ انرژی، بار و پایداری|Relating energy, charge and stability'],
 ['61','matter-result','برانگیختگی‌های دارای بار مخالف|Excitations of opposite charges'],
 ['73','particle-mixing','اندازه‌گیری اختلاط مزون‌های خنثی|Measuring neutral meson mixing'],
 ['01','particle-modes','سهم مُد و قطبش در طیف ذرات|Modes and polarisation in the particle spectrum'],
 ['71','stability','پایداری ماده از اتم تا حجم‌های بزرگ|Stability from atoms to bulk matter'],
 ['29','relational-time','تحول شرطی نسبت به یک ساعت|Evolution conditioned on a clock'],
 ['07','photon-study','نمایش آزمایشگاهی با دو فوتون|Two-photon illustration'],
 ['54','clock-lab','ابهام چرخه‌های تکراری|Ambiguity across repeated cycles'],
 ['68','phase-arrow','حافظه و جهت ترمودینامیکی|Memory and the thermodynamic arrow']
];
function priorityCards(){
 return '<ol class="reading-order">'+readingPriorities.map(([ref,id,t],i)=>{
  const [name,authors,href]=references[ref];
  return `<li><b>${pad(i+1)}</b><div>${ext(href,`<bdi dir="ltr">[${ref}] ${name}</bdi> ${icon('external')}`)}<small dir="ltr">${authors}</small>${link(id,tr(t)+' '+icon('arrow'))}</div></li>`
 }).join('')+'</ol>'
}
function conceptSteps(rows){
 return '<div class="concept-chain">'+rows.map(row=>'<div>'+row.map(x=>'<span>'+tr(x)+'</span>').join('')+'</div>').join('')+'</div>'
}
function identityFigure(key){
 if(key==='priority')return priorityCards();
 if(key==='result')return link('matter-result',`<div><small>${tr('نتیجهٔ مدل میدان مختلط|Complex field result')}</small><strong>${tr(page('matter-result').title)} ${icon('arrow')}</strong></div><bdi dir="ltr">ω → −ω<br>Q → −Q</bdi>`,'result-focus');
 if(key==='invariants')return `<div class="invariants">${[['ω → −ω','جهت چرخش عوض می‌شود|Rotation reverses'],['E → E','انرژی ثابت می‌ماند|Energy stays fixed'],['|Φ|² → |Φ|²','اندازه در هر نقطه حفظ می‌شود|Magnitude stays fixed everywhere'],['Q → −Q','علامت بار برمی‌گردد|Charge changes sign']].map(([f,t])=>`<div><bdi dir="ltr">${f}</bdi><span>${tr(t)}</span></div>`).join('')}</div>`+guideList('field-lab,identity-tests');
 if(key==='string')return conceptSteps([['ریسمان بنیادی|Fundamental string'],['مُد ارتعاشی|Mode','شرایط مرزی|Boundary conditions','هندسه و تقارن|Geometry and symmetry'],['حالت کوانتومی مجاز|Allowed quantum state'],['جرم|Mass','اسپین|Spin','بار و برهم‌کنش|Charges and interactions'],['مشخصات گونهٔ ذره|Particle species labels']]);
 if(key==='relations')return '<div class="time-paths">'+conceptSteps([['زمان به عنوان ورودی|Time as input'],['تغییر و نوسان|Change and oscillation'],['تعریف فرکانس|Define frequency'],['اندازه‌گیری زمان با ساعت|Measure elapsed time']])+conceptSteps([['درجات آزادی|Degrees of freedom'],['روابط و هم‌بستگی‌ها|Relations and correlations'],['انتخاب ساعت داخلی|Choose internal clock'],['توصیف تحول نسبی|Describe relational evolution']])+'</div>';
 if(key==='flavours'){
  const nodes=[[240,44,'νₑ','الکترونی|Electron'],[94,180,'νμ','میونی|Muon'],[386,180,'ντ','تاو|Tau']];
  const edges=[[0,1],[0,2],[1,2]].map(([a,b])=>{
   const [x,y]=nodes[a],[u,v]=nodes[b],angle=Math.atan2(v-y,u-x)*180/Math.PI,d=Math.hypot(v-y,u-x);
   return `<g transform="translate(${x},${y})rotate(${angle})" fill="none" stroke="var(--faint)" stroke-width="2"><path d="M43 0 H${d-43} M53 -6 L43 0 L53 6 M${d-53} -6 L${d-43} 0 L${d-53} 6"/></g>`
  }).join('');
  return labSvg(tr('سه طعم و امکان گذار بین هر جفت|Three flavours and possible transitions between pairs'),edges+nodes.map(([x,y,s,t],i)=>`<circle cx="${x}" cy="${y}" r="36" fill="var(--surface)" stroke="${palette[i]}" stroke-width="2"/><text text-anchor="middle" x="${x}" y="${y+8}" fill="${palette[i]}" style="font:26px serif">${s}</text><text text-anchor="middle" x="${x}" y="${y+60}" fill="var(--text)" style="font:19px Vazirmatn,sans-serif">${tr(t)}</text>`).join(''),480,255)
 }
}

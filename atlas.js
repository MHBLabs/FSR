'use strict';
const atlasPaths=[
 [['particle-modes','ارتعاش و هویت ذرات|Vibration and particle identity','مدهای میدان و ریسمان|Field and string modes'],['charge','بار و پادماده|Charge and antimatter','میدان مختلط و Q-ball|Complex fields and Q-balls'],['stability','پایداری ماده|Material stability','پایداری دینامیکی|Dynamic stability']],
 [['emergence','زمان برآمده|Emergent time','پیج–ووترز|Page–Wootters'],['phase-arrow','جهت زمان|Time’s arrow','فاز و آنتروپی|Phase and entropy'],['trsi','وارونگی و هویت|Reversal and identity','TRSI']]
];
const guideTools=[['paths','نقشهٔ پژوهش|Research map'],['lab','آزمایشگاه|Laboratory'],['basics','مبانی|Basics'],['symbols','راهنمای نمادها|Symbols'],['v-questions','پرسش‌های پژوهشی|Research questions']];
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
 ['آزمایش‌های تعاملی موج و فاز|Interactive waves and phases','sine-lab,phase-lab,mixing-lab,stillness,basics'],
 ['جهان سه نوسانگر و تجربه‌های پیشین|Three oscillators and earlier experiments','three-clocks,wave,wave-method,reversing,reversal-tests,snapshot-frames,travelling-clocks,cycle-memory,return-tests,time-order,trsi-audit'],
 ['آزمایش‌های ذهنی و مدل‌ها|Thought experiments and models','experiments,contraction,childhood,future-memory,frozen,identical,universes,reset,glass,particle,two-pouyas,atoms,proper-time,acoustics,photons,clock,models,snapshots,graph,dynamic,direction-records,research-note']
];
function atlasArchive(){
 const paths=['vibration,priority,spacetime,spacetime-models,snapshot-frames,quantum-links','walking,moving-space,vector,worldline,vacuum,snapshots,models,approaches,graph,relations,expansion,universes,past,eternalism','death,acsr,transport,teleport,two-pouyas,continuity,learning,identity,engram,synthesis,legacy','research,assessment,directions,all-questions,v-questions,hypotheses,sources,timeline,source-of-truth'];
 return guideList('basics,symbols,lab,bridge')+guideHeading('هفت سؤال آغازین ارتعاش|Seven opening questions on oscillation')+seven()+paths.map((ids,i)=>guideHeading(['ارتعاش و فضازمان|Oscillations and spacetime','فضا، کیهان و مدل‌های جهان|Space, cosmology and models','ذهن، انتقال و هویت|Mind, transport and identity','شواهد و تاریخچه|Evidence and history'][i])+guideList(ids)).join('')
}
const atlasSymbols=[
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
 if(key==='map')return atlasMap(true);
 if(key==='archive')return atlasArchive();
 if(key==='matter'||key==='time')return branchLinks(+(key==='time'));
 if(key==='rqs')return vibrationStudy.map(([,q],i)=>link('V-RQ'+(i+1),`<bdi dir="ltr">V-RQ${i+1}</bdi><span>${tr(q)}</span>${icon('next')}`,'question-row vrq')).join('');
 if(key==='labs')return atlasGroups.map(([title,ids],i)=>guideHeading(title)+(i?'':atlasMapTools())+guideList(ids)).join('')+guideHeading('هفت پرسش و محاسبات|Seven questions and calculations')+seven();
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
 const parent={16:'matter',17:'time',18:'lab',19:'lab',20:'v-questions'}[p.group];
 return relatedLinks([parent,'paths','symbols'].filter(id=>id&&id!==p.id).join(','));
}

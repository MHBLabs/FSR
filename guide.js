'use strict';
// Permanent article IDs. The V-RQ labels are independent of H, V-H and TRSI.
const guideChapters=[
 'نقشهٔ پژوهش و مبانی|Research map and basics',
 'ماهیت بنیادی ماده|The nature of matter',
 'ماهیت بنیادی زمان|The nature of time',
 'هفت پرسش دربارهٔ ارتعاش|Seven questions on oscillation',
 'آزمایشگاه|Laboratory',
 'پرسش‌ها و آزمون‌های پیشنهادی|Questions and proposed tests'
];
const guideCore=[
 ['matter','اگر ساختارهای بنیادی جهان ماهیت نوسانی داشته باشند، آیا می‌توان با دست‌کاری جهت نوسان یا فرکانس، ماهیت وجودی ذرات را تغییر داد؟|If the fundamental structures of the universe oscillate, could changing the direction of oscillation or frequency alter what a particle is?'],
 ['time','اگر ساختارهای بنیادی جهان ماهیت نوسانی داشته باشند، آیا می‌توان با دست‌کاری جهت نوسان یا فرکانس، جهت تحول زمانی آن‌ها را تغییر داد؟|If the fundamental structures of the universe oscillate, could changing the direction of oscillation or frequency reverse the direction of their evolution?'],
 ['phase-arrow','آیا جهت زمان در یک سیستم می‌تواند از جهت تحول فاز مجموعه‌ای از نوسانگرهای بنیادی آن استخراج شود؟|Can a system’s arrow of time be inferred from the phase evolution of its fundamental oscillators?'],
 ['stillness','آیا چیزی که ما به‌عنوان سکون یا ثبات مشاهده می‌کنیم، می‌تواند حاصل ترکیب فرایندهای پویای بنیادی با جهت‌های تحول مخالف باشد؟|Can apparent rest or constancy arise from combining underlying processes evolving in opposite directions?'],
 ['stability','آیا ثبات مشاهده‌پذیر ماده می‌تواند از روابط پایدار میان فرایندهای نوسانی بنیادی حاصل شود؟|Can the observed stability of matter arise from stable relations among underlying oscillations?'],
 ['three-clocks','اگر تمام اجزای جهان، از جمله خود ناظر، حافظهٔ ناظر و ابزار اندازه‌گیری زمان، به‌صورت هماهنگ معکوس شوند، چه چیزی در داخل جهان باقی می‌ماند که بتواند وقوع این معکوس‌شدن را تشخیص دهد؟|If the whole universe reverses together, including observers, memories and clocks, what inside it could detect that reversal?'],
 ['charge','اگر انرژی و شکل فضایی یکسان بمانند، آیا تفاوت جهت تحول داخلی می‌تواند منشأ تمایز ماده و پادماده باشد؟|At equal energy and spatial profile, could the direction of internal evolution distinguish matter from antimatter?']
];
const vibrationStudy=[
 ['ساعت درونی|An internal clock','آیا جهت تحول فاز می‌تواند معیاری برای تعریف زمان داخلی یک سیستم باشد؟|Can the direction of phase evolution define an internal clock?',
 'در یک بازهٔ یکنواخت، فازِ بازشده را به زمان تبدیل کن. با یک ساعت مرجع، خطای تخمین مدت را پیش و پس از دور اول بسنج. فازِ تنها دو لحظه به فاصلهٔ یک دوره را یکی نشان می‌دهد. [54]|Convert unwrapped phase to time on a monotonic interval. Compare duration error against a reference before and after one turn. Phase alone identifies instants a period apart. [54]',
 'τ = (θ − θ₀) / ω','periodic-clocks,cycle-memory,emergence'],
 ['بازسازی تاریخچه|Retracing a history','آیا معکوس‌کردن تحول فاز تمام اجزای یک سیستم برای بازسازی تاریخچهٔ آن کافی است؟|Is reversing every phase evolution sufficient to reconstruct a system’s history?',
 'در حالت کلی خیر. در نوسانگر بی‌اتلاف تکانه را برگردان. سپس همان آزمایش را با اصطکاک تکرار کن. فاصله از مسیر مرجع را در همهٔ گام‌ها بسنج. در پژواک لوشمیت، هم‌پوشانی نهایی نزدیک یک از بازیابی حالت اولیه خبر می‌دهد و به‌تنهایی مسیر میانی را تعیین نمی‌کند. H و H′ مولد رفت و مولد مفروض برای بازگشت‌اند. [69]|In general, no. Reverse momentum first without damping and then with friction. Compare every step to the reference. In a Loschmidt echo, a final overlap near one indicates recovery of the initial state but does not specify the intermediate path. H and H′ generate the forward and attempted reverse evolutions. [69]',
 'M(t) = |⟨ψ₀| exp(iH′t/ℏ) exp(−iHt/ℏ) |ψ₀⟩|²','reversal-tests,reverse-state,return-tests'],
 ['ثبات مشاهده‌پذیر|Observable constancy','آیا ثبات مشاهده‌پذیر می‌تواند حاصل تعامل نوسان‌های دارای جهت مخالف باشد؟|Can interactions of oppositely rotating oscillations produce observable constancy?',
 'برای حاصل‌ضرب مختلط با دامنهٔ ثابت بله. اختلاف کوچکی میان اندازهٔ دو بسامد ایجاد کن. بخش حقیقی حاصل‌ضرب اکنون با بسامد اختلاف تغییر می‌کند، هرچند اندازهٔ آن هنوز ثابت است. نوع آشکارساز را در گزارش ثبت کن.|Yes for a complex product of fixed amplitudes. Detune the two rates slightly. The real part now varies at the difference frequency while the magnitude stays constant. Report which detector is used.',
 'Re[e<sup>iωt</sup> e<sup>−i(ω+δ)t</sup>] = cos(δt)','stillness,phase-lab,products'],
 ['اطلاعات جهت|Directional information','آیا تبدیل توابع فرد به زوج می‌تواند مدلی برای مطالعهٔ ازدست‌رفتن اطلاعات جهت زمانی باشد؟|Can mapping odd functions to even ones model the loss of temporal direction information?',
 'از میان دو ورودی هم‌احتمال با علامت مخالف، فقط مربع سینوس را بده. از یک مشاهدهٔ بی‌نویز هم نمی‌توان علامت را با دقتی بالاتر از نصف تشخیص داد. با افزودن سینوس در بازهٔ صفر تا π و قرینه‌اش، به‌جز صفرهای تابع، علامت بازیابی می‌شود. این اتلاف به مشاهده مربوط است.|Draw two opposite inputs with equal probability and reveal only the squared sine. Even a noiseless sample cannot identify the sign better than chance. Add the sine on the interval from −π to π and the sign is recoverable except at zeros. This loss concerns the readout.',
 'g(−x) = f(−x) f(x) = g(x)','parity,sine-lab,event-identity'],
 ['جهت نسبی|Relative direction','آیا جهت زمان را می‌توان از روابط نسبی میان نوسانگرها استخراج کرد؟|Can relative oscillator relations determine time’s direction?',
 'با وارونگی همگانی نسبت سرعت‌های زاویه‌ای ثابت می‌ماند ولی نرخ اختلاف فاز نسبت به مرجع بیرونی علامت عوض می‌کند. دو نسخهٔ داده، یکی با ترتیب نمونه‌ها و دیگری بی‌ترتیب، بساز. دقت تشخیص واژگونی را جدا بسنج. حفظ نسبت برای تعیین پیکان ترمودینامیکی کافی نیست. [19]|Global reversal preserves the frequency ratio but reverses the phase difference rate against an external reference. Compare reversal detection on ordered versus shuffled samples. The ratio cannot establish a thermodynamic arrow. [19]',
 'Δθ = θ₁ − θ₂　  dΔθ/dt = ω₁ − ω₂','phase-arrow,three-clocks,time-order'],
 ['ناظر درونی|An internal observer','تحت چه شرایطی معکوس‌کردن یک سیستم از درون آن قابل‌تشخیص است؟|When is a system’s reversal detectable from within?',
 'دو تاریخچه را با داده‌های در دسترس ناظر مقایسه کن. اگر توزیع همهٔ داده‌ها در دو تاریخچه یکسان باشد، با شانس اولیهٔ برابر هیچ آزمون درونی بر حد حدس تصادفی برتری ندارد. یک بیت حافظهٔ دست‌نخورده اضافه کن و آزمون را تکرار کن. این نتیجه مشروط است. [68]|Compare two histories using the observer’s data. If all accessible records have identical distributions and priors are equal, no internal test beats chance. Repeat with a surviving memory bit. The conclusion is conditional. [68]',
 'P(O ∣ forward) = P(O ∣ reversed)','three-clocks,direction-records,reversing,H7'],
 ['هویت ذره|Particle identity','آیا جهت نوسان یا فرکانس ساختارهای بنیادی می‌تواند تعیین‌کنندهٔ هویت فیزیکی ذرات باشد؟|Could the direction of oscillation or frequency of fundamental structures determine particle identity?',
 'نخست مشخص کن هویت را با کدام اندازه‌گیری می‌سنجی. در میدان مختلط با تقارن سراسری، پاسخ‌های مزدوج را در دامنه و انرژی برابر مقایسه کن. تغییر علامت بار پیش‌بینی می‌شود. برای ادعای تبدیل واقعی باید مسیر انتقال بار به محیط، نوع میدان و محصولات نهایی معلوم باشند. [61] [62] [63]|Specify an identity measurement. Compare conjugate configurations at equal amplitude and energy in a complex field with global symmetry. Opposite charges are predicted. Claiming a conversion also requires a charge transfer channel, a specified field and final products. [61] [62] [63]',
 'Q(−ω) = −Q(ω)　  E(−ω) = E(ω)','matter,charge,phase-lab,particle-mixing']
];
const guideText=`
::paths 15 نقشهٔ پژوهش FSR|FSR research map
دو مسیر را می‌توان مستقل خواند. در شاخهٔ ماده می‌پرسیم چه چیزی نوع ذره را تعیین می‌کند. در شاخهٔ زمان به دنبال نشانه‌ای برای ترتیب و جهت تغییر می‌گردیم. رنگ‌ها مسیر مطالعه را نشان می‌دهند و خط‌ها بیانگر ارتباط موضوعی‌اند.|Read either path independently. Matter asks what defines a particle species. Time looks for a way to order changes and distinguish their direction. Colours mark reading paths and lines connect related topics.
@atlas-map
#موضوعات مشترک و مسیرهای پیشین|Shared topics and earlier paths
@atlas-archive
::basics 15 مبانی فیزیک و ریاضی|Physics and maths primer
#از دایره تا سینوس|From a circle to a sine
نقطه‌ای روی دایره‌ای با شعاع A را تصور کن. زاویهٔ آن با محور افقی را فاز می‌نامیم. مؤلفهٔ عمودی نقطه سینوسِ زاویه ضرب در شعاع است. رادیان نسبت طول کمان به شعاع است. یک دور کامل ۳۶۰ درجه یا ۲π رادیان است.|Imagine a point on a circle of radius A. Its angle from the horizontal is the phase. Its height is the radius times the sine. Radians measure arc length divided by radius. One turn is 360 degrees or 2π radians.
~x = A cos θ　　 y = A sin θ　　 θ = ωt + φ
@atlas-circle
#چرا دانستن موقعیت کافی نیست؟|Why is position insufficient?
نوسانگر از وسط مسیر دو بار در هر دور می‌گذرد. علامت سرعت مشخص می‌کند که بالا می‌رود یا پایین. مشتق، نرخ تغییر لحظه‌ای است. مشتق موقعیت سرعت و مشتق سرعت شتاب است. در حرکت ساده با جرم ثابت، تکانه حاصل‌ضرب جرم و سرعت است.|An oscillator passes the centre twice per cycle. The velocity sign distinguishes rising from falling. A derivative measures instantaneous change. Position gives velocity on differentiation, then acceleration. For simple motion with constant mass, momentum is mass times velocity.
~v = dq/dt　　 p = mv　　 a = d²q/dt²
#میدان، مُد و کوانتوم|Field, mode and quantum
دما نمونه‌ای از میدان است، چون به هر نقطه عددی نسبت می‌دهد. مُد یک الگوی مجاز تغییر میدان است. در میدان آزاد کوانتومی، افزودن یک کوانتوم به یک مُد با فرکانس زاویه‌ای مثبت، انرژی را به اندازهٔ ℏω زیاد می‌کند. این توصیف مستلزم لرزیدن یک گلولهٔ کوچک نیست. [59]|Temperature illustrates a field by assigning a number to each point. A mode is an allowed pattern of change. Adding one quantum to a free mode of positive angular frequency increases its energy by ℏω. This description requires no tiny shaking bead. [59]
#اعداد مختلط و تقارن|Complex numbers and symmetry
عدد مختلط دو مؤلفه را در یک نماد نگه می‌دارد. مزدوج‌گیری علامت بخش موهومی را برمی‌گرداند. ضرب عدد در مزدوجش مربع فاصله از مبدأ است. تقارن یعنی پس از یک تبدیل مشخص، رابطه‌ای معین بی‌تغییر بماند.|A complex number packs two components into one symbol. Conjugation flips the imaginary part. Multiplying by the conjugate gives squared distance from the origin. A symmetry leaves a specified relation unchanged under a transformation.
~i² = −1　　 z = X + iY　　 z* = X − iY　　 zz* = X² + Y²
@see:symbols,frequency,phase-lab
::symbols 15 راهنمای نمادها و فرمول‌ها|Symbols and equations
یک نماد ممکن است در دو مدل معنای متفاوتی داشته باشد. برای نمونه، T در موج دورهٔ تناوب است و در بحث تقارن به وارونگی زمانی اشاره می‌کند. فرمول‌ها را از چپ به راست بخوان.|The same symbol can change meaning by context. T denotes period in waves and time reversal in symmetry discussions. Read equations from left to right.
@atlas-symbols
@see:basics,lab
::matter 16 ماهیت بنیادی ماده|The nature of matter
!${guideCore[0][1]}
با تغییر طول موج نور، رنگ و انرژی هر فوتون تغییر می‌کند. آزمایش تبدیل فرکانس، نورِ تک‌فوتونی ۹۸۰ نانومتری را با کمک پمپ به ۶۰۰ نانومتر تبدیل کرده است. خروجی باز هم فوتون است. برای ادعای تغییر نوع ذره باید ویژگی دیگری را هم اندازه گرفت. [65]|Changing wavelength changes a photon’s energy and colour. In a frequency conversion experiment a pump converted a 980 nm single-photon input to 600 nm light. The output was still photons. A species change needs another diagnostic. [65]
%ویژگی;الکترون;پوزیترون;فوتون|Property;Electron;Positron;Photon
:جرم سکون;mₑ;mₑ;صفر|Rest mass;mₑ;mₑ;Zero
:بار الکتریکی;−e;+e;صفر|Electric charge;−e;+e;Zero
:عدد اسپین;½;½;۱|Spin number;½;½;1
:پادذره;پوزیترون;الکترون;خودش|Antiparticle;Positron;Electron;Itself
#چه چیزی را تغییر می‌دهیم؟|What is being changed?
برای طراحی آزمایش چهار سطح را جدا می‌کنیم. این تقسیم‌بندی ابزار پژوهش FSR است. نوع ذره را با هویت فلسفی یک نمونهٔ منفرد یکی نمی‌گیریم.|FSR uses four working distinctions for experimental design. Species labels do not settle the philosophical identity of an individual excitation.
%سطح;نمونه;معیار|Level;Example;Readout
:حرکت;تغییر سرعت;تکانه|Motion;Speed change;Momentum
:حالت درونی;چرخاندن اسپین;تصویر اسپین روی یک محور|Internal state;Spin rotation;Spin projection
:طعم;نوسان نوترینو;نوع برهم‌کنش در آشکارساز|Flavour;Neutrino oscillation;Detection channel
:محتوای ذره‌ای;نابودی الکترون و پوزیترون;فوتون‌های خروجی|Particle content;Electron–positron annihilation;Outgoing photons
@atlas-matter
@see:V-RQ7,reverse-state,basics
::particle-modes 16 ارتعاش و هویت ذرات، از میدان تا ریسمان|Oscillation and particle identity, from fields to strings
#مُدهای یک میدان|Modes of a field
در نظریهٔ میدان کوانتومی، ذرات برانگیختگی میدان‌ها هستند. برای یک کوانتوم آزاد با بسامد مثبت، انرژی به تکانه و جرم هم بستگی دارد. با قرار دادن p = ℏk در رابطهٔ نسبیتی به سطر دوم می‌رسیم. [59] [61]|In quantum field theory particles are field excitations. For a free quantum of positive frequency the energy also depends on momentum and mass. Substituting p = ℏk in the relativistic relation gives the second line. [59] [61]
~E = ℏω　　 E² = p²c² + m²c⁴
~ω² = c²k² + m²c⁴/ℏ²
پس یک بسامدِ معلوم به‌تنهایی جرم را مشخص نمی‌کند. برای فوتون در خلأ جرم سکون صفر است و تغییر بسامد تکانه را تغییر می‌دهد.|Frequency alone does not determine mass. For a photon in vacuum the rest mass is zero and changing frequency changes momentum.
#مُدهای ریسمان|String modes
در مدل ریسمان، الگوی برانگیختگی، قطبش و شرایط مرزی در تعیین حالت‌های مجاز نقش دارند. تغییر مُد می‌تواند حالت ذره‌ای دیگری بسازد. تغییر علامت یک ضریب لزوماً تغییر مُد نیست. توصیف طبیعت با ریسمان‌های بنیادی هنوز تأیید تجربی قطعی ندارد. [01]|In string models the excitation pattern, polarisation and boundary conditions help determine allowed states. Exciting another mode can give a different particle state. Changing the sign of a coefficient need not change the mode. Fundamental strings remain experimentally unconfirmed. [01]
@see:vibration,charge,particle-mixing
::charge 16 بار و پادماده در میدان مختلط|Charge and antimatter in a complex field
!${guideCore[6][1]}
#جهت در کدام فضا؟|Direction in which space?
دو مؤلفهٔ حقیقی میدان را روی دو محور رسم کن. چرخش در این صفحهٔ داخلی با چرخیدن جسم در اتاق فرق دارد. در مدل اسکالر مختلط با تقارن سراسری U(1)، چرخش یکسان فاز در تمام نقاط، قوانین مدل را ثابت نگه می‌دارد. قضیهٔ نوتر به این تقارن یک بار پایسته نسبت می‌دهد. [61] [62]|Draw the two real field components along two axes. Rotation in this internal plane differs from rotation in a room. In a complex scalar model with global U(1) symmetry a uniform phase shift preserves the laws. Noether’s theorem associates a conserved charge with this symmetry. [61] [62]
~Φ<sub>±</sub>(r,t) = ϕ(r)e<sup>±iωt</sup>
~ρ<sub>Q</sub> = −i(Φ* Φ̇ − Φ Φ̇*) = ±2ωϕ²
~ℰ = |Φ̇|² + |∇Φ|² + V(|Φ|)
با این قرارداد علامت، برای نمایهٔ حقیقی یکسان، جملهٔ وابسته به زمان در انرژی برابر ω²ϕ² است. انتگرال چگالی‌ها روی فضا را مقایسه کن.|With this sign convention and the same real profile, the time-derivative contribution to energy is ω²ϕ². Compare the densities integrated over space.
%پیکربندی;اندازهٔ میدان;انرژی;بار نوتر|Configuration;Magnitude;Energy;Noether charge
:+ω;ϕ(r);E;+Q
:−ω;ϕ(r);E;−Q
>دو پاسخ مجاز با دو بار مخالف، دستور تبدیل یکی به دیگری نیستند. تغییر بار از +Q به −Q مستلزم جبران ۲Q در جای دیگر است. بار این مدل را هم نباید خودبه‌خود بار الکتریکی دانست.|Two allowed opposite-charge solutions give no conversion protocol. Changing +Q into −Q requires compensation of 2Q elsewhere. The model charge need not be electric.
#تبدیل‌های بنیادی|Discrete transformations
%تبدیل;اثر|Operation;Effect
:C;مزدوج‌سازی بار، ذره و پادذره را مبادله می‌کند.|C;Charge conjugation exchanges particle and antiparticle.
:P;وارونگی مختصات فضایی|P;Spatial inversion
:T;وارونگی زمان، تکانه و اسپین را برمی‌گرداند و بار الکتریکی را حفظ می‌کند.|T;Time reversal flips momentum and spin while preserving electric charge.
:CPT;ترکیب هر سه، تحت فروض متعارف نظریهٔ میدان موضعی نسبیتی تقارن است. [64]|CPT;Their combination is a symmetry under standard local relativistic field theory assumptions. [64]
#Q-ball و جابه‌جایی بار|Q-balls and charge swapping
در پتانسیل‌های مناسب، میدان می‌تواند توده‌ای موضعی با فاز چرخان و چگالی انرژی ثابت بسازد. کوپلند، سفین و ژو در شبیه‌سازی ساختارهای مرکب نشان دادند که بارهای موضعی مخالف می‌توانند با آهنگی کندتر از نوسان اجزا جای خود را عوض کنند. اختلاف فاز دو مؤلفه در علامت بار محلی نقش دارد. این ساختار جمعی با یک الکترون بنیادی متفاوت است. [62] [63]|Suitable potentials admit a localised configuration with a rotating phase and stationary energy density. Copeland, Saffin and Zhou simulated composites whose local positive and negative charges swap at a lower frequency than the constituent oscillations. Relative phase matters for the local sign. This collective object differs from a single electron. [62] [63]
@see:phase-lab,particle-mixing,V-RQ7,stability
::particle-mixing 16 چه زمانی هویت آشکارشده تغییر می‌کند؟|When does the detected identity change?
#طعم نوترینو|Neutrino flavour
نوترینوی تولیدشده با طعمی معین، برهم‌نهی حالت‌های جرمی است. فازهای نسبی در مسیر تغییر می‌کنند و احتمال دیدن طعم دیگر عوض می‌شود. در تقریب دو طعم، در خلأ، برای دو طعم متفاوت و در واحدهای ℏ = c = 1 داریم [14] [66]|A neutrino prepared in a given flavour is a superposition of mass states. Relative phases change along the path, varying the probability of another flavour. For two distinct flavours in the two-flavour vacuum approximation with ℏ = c = 1 we have [14] [66]
~P(α → β) = sin²(2θ) sin²(Δm² L / 4E)
θ زاویهٔ اختلاط و Δm² اختلاف مربع جرم‌هاست. تغییر کانال آشکارسازی به معنی تبدیل نوترینو به الکترون نیست.|Here θ is the mixing angle and Δm² the difference of squared masses. A change of detection channel does not turn a neutrino into an electron.
#مزون خنثی و پادذره|Neutral mesons and antiparticles
~K⁰ ↔ K̄⁰　　 D⁰ ↔ D̄⁰　　 B⁰ ↔ B̄⁰　　 Bₛ⁰ ↔ B̄ₛ⁰
در این سامانه‌ها اختلاط کوانتومی حاصل از برهم‌کنش ضعیف، تبدیل میان حالت ذره و پادذره را ممکن می‌کند. نمونهٔ مطالعه‌شده در LHCb مزون D خنثی است. مزون مرکب است و این آزمایش هیچ کنترل مستقیمی بر علامت فرکانس یک الکترون نشان نمی‌دهد. [67] [73]|In these systems weak interactions permit quantum mixing between particle and antiparticle. LHCb has studied neutral D mesons. A meson is composite and this experiment shows no direct control of an electron’s frequency sign. [67] [73]
@see:charge,matter,V-RQ7
::stillness 16 سکون ظاهری و پویایی داخلی|Apparent rest and internal dynamics
!${guideCore[3][1]}
#سه راه برای ثابت ماندن یک مشاهده|Three ways an observation can stay fixed
-در ضرب دو چرخش مزدوج، تغییرات فاز حذف می‌شوند. برای دامنهٔ ثابت حاصل‌ضرب ثابت است.|In a product of conjugate rotations the phases cancel. Fixed amplitudes give a constant product.
~Ae<sup>iωt</sup> Ae<sup>−iωt</sup> = A²
-در جمع دو موج هم‌اندازه با جهت انتشار مخالف، گره‌ها ثابت می‌مانند اما نقاط دیگر حرکت می‌کنند.|Add equal waves travelling in opposite directions. Nodes stay fixed while other points move.
~A sin(kx − ωt) + A sin(kx + ωt) = 2A sin(kx) cos(ωt)
@atlas-standing
-در حالت کوانتومی با انرژی معین و هامیلتونی مستقل از زمان، فاز کلی تغییر می‌کند و چگالی احتمال ثابت است. در برخی حالت‌های هیدروژن با عدد مغناطیسی غیرصفر، جریان احتمال هم غیرصفر است. [70]|In an energy eigenstate of a time-independent Hamiltonian the global phase changes while the probability density stays fixed. Some hydrogen states with nonzero magnetic quantum number also carry nonzero probability current. [70]
~ψ(x,t) = φ(x)e<sup>−iEt/ℏ</sup>　　 ρ = ψ*ψ = |φ(x)|²
>مزدوج تابع موج لزوماً سامانهٔ فیزیکی دومی نیست. در برهم‌نهی انرژی‌های متفاوت، چگالی می‌تواند تغییر کند.|The conjugate need not be a second physical system. A superposition of distinct energies can have changing density.
@see:products,stability,V-RQ3
::stability 16 پایداری ماده در برابر اختلال|Stability of matter under perturbations
!${guideCore[4][1]}
یک عکس ثابت پاسخ نمی‌دهد. به سامانه ضربه‌ای کوچک بزن و ببین دامنهٔ انحراف محدود می‌ماند، رشد می‌کند یا فروکش می‌کند. پایداری، بازگشت دقیق و ثابت ماندن یک مشاهده سه معیار جدا هستند.|A still image cannot answer this. Apply a small perturbation and track whether deviations stay bounded, grow or decay. Stability, exact return and an unchanging readout are distinct tests.
~Φ → Φ + δΦ
%مقیاس;سازوکار و آزمون|Scale;Mechanism and test
:اتم;انرژی جنبشی کوانتومی و جاذبهٔ کولنی به حالت مقید با انرژی کراندار از پایین می‌انجامند.|Atom;Quantum kinetic energy and Coulomb attraction allow bound states with a lower energy bound.
:مادهٔ معمولی;اصل طرد پائولی برای الکترون‌ها در پایداری مادهٔ حجیم نقش دارد. حد پایین انرژی با تعداد ذرات مقایسه می‌شود. [71]|Bulk matter;Pauli exclusion for electrons matters. Compare the energy lower bound with particle number. [71]
:تودهٔ میدان;در یک Q-ball انرژی در بار ثابت را با انرژی ذرات آزاد با همان بار مقایسه می‌کنیم. [63]|Field lump;Compare a Q-ball’s energy at fixed charge with free particles carrying the same charge. [63]
>ثابت ماندن یک حاصل‌ضرب توضیح کافی برای پایداری ماده نیست. برای تعمیم باید دینامیک و راه‌های واپاشی را معلوم کرد.|A constant product cannot by itself explain bulk stability. Generalisation requires dynamics and decay channels.
@see:stillness,charge,return-tests,bridge
`;

const timeGuide=`
::time 17 ماهیت بنیادی زمان|The nature of time
!${guideCore[1][1]}
آهنگ یک ساعت، مسیر تحول سامانه و پیکان زمان سه مسئلهٔ جدا هستند. می‌توان فیلمِ سقوط یک لیوان را وارونه پخش کرد. برای بازسازی واقعی باید موقعیت و تکانهٔ قطعات و اثر محیط را هم در نظر گرفت. [55] [69]|Clock rate, system trajectory and time’s arrow are distinct. A recording of a falling glass can run backwards. Physical reconstruction must also account for fragments’ positions and momenta and for the environment. [55] [69]
@atlas-time
@see:time-sign,frequency-sign,three-clocks,glass,bridge
::emergence 17 زمان برآمده و ساعت رابطه‌ای|Emergent time and relational clocks
!آیا ارتعاش برای وقوع خود به زمان نیاز دارد، یا آنچه ما زمان می‌نامیم می‌تواند از روابط میان ارتعاش‌ها و تغییر وضعیت‌های بنیادی پدید آمده باشد؟|Does oscillation require time, or could time emerge from relations among oscillations and fundamental changes of state?
#دو نوسانگر بدون ساعت بیرونی|Two oscillators without an external dial
در توصیف عادی، فرکانس را با شمارش چرخه در بازهٔ زمانی تعریف می‌کنیم. حالا دو فاز بازشده با مبدأ صفر و سرعت ثابت را مقایسه کن. به‌ازای هر دور A، نوسانگر B سه دور می‌زند.|Ordinarily frequency counts cycles per time interval. Compare two unwrapped phases with zero initial angles and constant rates. For every turn of A, B makes three turns.
~θ<sub>A</sub> = ω<sub>A</sub> t　　 θ<sub>B</sub> = ω<sub>B</sub> t
~θ<sub>B</sub> = (ω<sub>B</sub> / ω<sub>A</sub>) θ<sub>A</sub> = 3θ<sub>A</sub>
حذف جبری t به ما اجازه می‌دهد یک فاز را از روی دیگری پیش‌بینی کنیم. در فرض اولیه هنوز زمان داریم. برای ساختن ساعت سراسری باید مشکل تکرارِ قرائت‌ها را هم حل کنیم. [54]|Eliminating t predicts one phase from another. The original assumptions still used time. A global clock must also resolve repeated readings. [54]
#زمان شرطی|Conditional time
در مدل پیج–ووترز یک حالت کلی پایا می‌تواند بین ساعت و سامانه هم‌بستگی داشته باشد. با انتخاب یک قرائت ساعت، حالت نسبی سامانه را به دست می‌آوریم. آزمایش دو فوتونی موروا این تمایز را نمایش داد. این آزمایش منشأ زمان کیهانی را تعیین نمی‌کند. [29] [07] [52]|In Page–Wootters a stationary joint state can correlate a clock with a system. Conditioning on the clock gives the relative state. Moreva’s two-photon demonstration illustrates this distinction and leaves the origin of cosmic time open. [29] [07] [52]
~H<sub>total</sub> |Ψ⟩ = 0　　 |ψ(t)⟩<sub>S</sub> ∝ <sub>C</sub>⟨t|Ψ⟩
@see:priority,relational-time,photon-study,clock-correlation,V-RQ1
::phase-arrow 17 جهت فاز و پیکان زمان|Phase direction and the arrow of time
!${guideCore[2][1]}
%کمیت;کارکرد;محدودیت|Quantity;Readout;Limit
:قرائت ساعت;فاز در یک چرخه;شمارهٔ دور مبهم است.|Clock reading;Phase within a cycle;Ambiguous cycle number
:ترتیب;توالی حالت‌ها با یک مرجع;جهت مثبت به قرارداد وابسته است.|Order;Sequence relative to a reference;Positive direction is conventional
:پیکان ترمودینامیکی;عدم تقارن آماری فرایندهای کلان;نیازمند بررسی شرایط مرزی و آنتروپی|Thermodynamic arrow;Statistical asymmetry of macroscopic processes;Boundary conditions and entropy matter
آنتروپی ترمودینامیکی به تعداد ریزحالت‌های سازگار با توصیف کلان مربوط است. تغییر جهت چرخش یک عقربه لزوماً این تعداد را کاهش نمی‌دهد. ثبت پایدار خاطرات نیز پدیده‌ای فیزیکی است. ارتباط آن با پیکان ترمودینامیکی به فرض‌های مدل حافظه وابسته است. [19] [68]|Thermodynamic entropy relates to the microscopic possibilities compatible with a macroscopic description. Reversing a clock hand need not decrease their number. Memory formation is itself physical. Its link to the thermodynamic arrow depends on assumptions about the memory. [19] [68]
@see:entropy,arrows,V-RQ5,V-RQ6,three-clocks
::bridge 17 روابط بنیادی میان فاز، هویت و تحول|Relations between phase, identity and evolution
در هر دو شاخه یک روش مشترک داریم. دو حالت را بساز، مشاهدهٔ در دسترس را تعیین کن و مشخص کن کدام تفاوت پس از اندازه‌گیری باقی می‌ماند.|Both paths share a method. Construct a pair of states, specify a readout and ask which differences survive measurement.
%مدل;کمیت ثابت;وجه تمایز|Model;Invariant;Discriminant
:میدان مختلط;انرژی دو پاسخ مزدوج;علامت بار [62]|Complex field;Energy of conjugate configurations;Charge sign [62]
:پایداری دینامیکی;ظاهر اولیه;رشد انحراف پس از اختلال|Dynamic stability;Initial appearance;Deviation after a perturbation
:پیج–ووترز;حالت کلی پایا;هم‌بستگی شرطی با ساعت [29]|Page–Wootters;Stationary joint state;Conditional clock correlation [29]
:فاز و آنتروپی;نسبت بسامدها با وارونگی کلی;ردهای فیزیکی و شرایط مرزی [19]|Phase and entropy;Frequency ratios under global reversal;Records and boundary conditions [19]
>یک روش مقایسهٔ مشترک دلیلی برای منشأ یکسان ماده و زمان نیست.|A shared comparison method does not establish a common origin of matter and time.
@see:charge,stability,emergence,phase-arrow,v-questions
`;
const waveGuide=`
::reverse-state 18 ۱. اگر ارتعاش یک ذرهٔ بنیادی را معکوس کنیم چه می‌شود؟|1. What if we reverse a particle’s oscillation?
ابتدا باید متغیر نوسانی را تعیین کنیم. برای ذرهٔ بنیادی نمی‌توان یک مسیر مکانیکی عمومی فرض کرد. این مثال یک نوسانگر هماهنگ است. برای تفاوت میدان و ریسمان به [[particle-modes/مدهای میدان]] برو. [59] [01]|First specify the oscillating variable. There is no universal mechanical trajectory for an elementary particle. This example uses a harmonic oscillator. See [[particle-modes/field and string modes]]. [59] [01]
~q(t) = A sin(ωt + φ)
#الف · وارونگی دامنه|A · Amplitude inversion
~−q(t) = A sin(ωt + φ + π)
قله و دره جای هم را می‌گیرند. برای تک‌سینوس معادل تغییر فاز ۱۸۰ درجه است و تعداد چرخه‌ها ثابت می‌ماند.|Peaks and troughs swap. For one sinusoid this is a 180° phase shift with the same cycle count.
#ب · وارونگی زمانی سیگنال|B · Time reversal of the trace
~q(−t) = A sin(−ωt + φ)
ترتیب خواندن حول مبدأ برمی‌گردد. برای ضبطی به طول L از q(L−t) استفاده کن. جدول یک دور با دامنهٔ یک، فاز اولیهٔ صفر و گام π/۴ را نشان می‌دهد.|Reverse the order around the origin. For a recording of length L use q(L−t). The table samples one unit-amplitude cycle starting at zero phase in steps of π/4.
@atlas-reverse
#پ · وارونگی حالت دینامیکی|C · Dynamical state reversal
~S = (q,p)　　 𝒯(q,p) = (q,−p)
در یک لحظه جای جسم را نگه دار و تکانه را معکوس کن. نمونهٔ زیر برای جرم و دامنه و بسامد زاویه‌ای واحد است.|Keep the position at the chosen instant and reverse the momentum. Here mass, amplitude and angular frequency are one.
%کمیت;پیش از تغییر;پس از تغییر|Quantity;Before;After
:موقعیت;0.5;0.5|Position;0.5;0.5
:سرعت;+0.866;−0.866|Velocity;+0.866;−0.866
:جهت حرکت;صعود;نزول|Direction;Rising;Falling
:انرژی;0.5;0.5|Energy;0.5;0.5
:بسامد زاویه‌ای;1;1|Angular speed;1;1
اگر دینامیک متقارن و بدون اتلاف باشد مسیر بازپیموده می‌شود. در مکانیک کوانتومی عملگر وارونگی زمان پادیکانی است، یعنی مزدوج‌گیری مختلط را شامل می‌شود و احتمال گذار را حفظ می‌کند. تکانه و اسپین تغییر علامت می‌دهند. تبدیل ذره به پادذره عمل دیگری است. [55] [72] [64]|With reversible, lossless dynamics the motion retraces its path. Quantum time reversal is antiunitary. It involves complex conjugation and preserves transition probabilities. Momentum and spin flip. Charge conjugation is a separate operation. [55] [72] [64]
@see:reversal-tests,sine-lab,charge,V-RQ2
::frequency 18 ۲. فرکانس و ارتعاش چه ارتباطی دارند؟|2. How are frequency and oscillation related?
ارتعاش فرایند رفت‌وبرگشت است. بسامد یا فرکانس تعداد چرخه‌ها در واحد زمان است. برای نوسان تناوبی، دوره مدت یک چرخه و هرتز یک چرخه بر ثانیه است. [49]|Vibration is a back-and-forth process. Frequency counts cycles per unit time. For periodic motion the period lasts one cycle and one hertz is one cycle per second. [49]
~f = 1/T　　 ω = 2πf　　 T = 1/f
%چرخه در یک ثانیه;بسامد (Hz);دوره (s)|Cycles in a second;Frequency (Hz);Period (s)
:1;1;1
:2;2;0.5
:10;10;0.1
:440;440;≈ 0.002273
:1000;1000;0.001
در کوک رایج، نت لا در اکتاو چهارم ۴۴۰ هرتز است. با این حال همان نت روی پیانو و ویولن شکل موج یکسانی ندارد. دامنه، فاز و بسامد هر مؤلفه را برای ساخت یک مدل چندمؤلفه‌ای جمع می‌کنیم.|In common tuning A4 is 440 Hz. Yet a piano and violin playing A4 have different waveforms. Sum components with their own amplitudes, phases and frequencies to model a complex tone.
~q(t) = ∑<sub>n=1</sub><sup>N</sup> Aₙ sin(2πfₙt + φₙ)
دامنه بزرگی نوسان را مشخص می‌کند و فاز جای ما در چرخه را. برای تعیین انرژی فیزیکی باید مدل را هم بدانیم. در نوسانگر جرم و فنر انرژی به جرم، دامنه و بسامد زاویه‌ای وابسته است.|Amplitude sets the excursion and phase locates us in the cycle. Energy also requires a model. A spring oscillator’s energy depends on mass, amplitude and angular frequency.
~E = mω²A²/2
@see:basics,wave,mixing-lab
::time-sign 18 ۳. اگر زمان را معکوس کنیم، جهت فرکانس عوض می‌شود؟|3. Does reversing time flip frequency direction?
در یک نمایش مختلطِ جهت‌دار، بله. تعداد چرخه در ثانیه ثابت است. با قرارداد زیر و ω مثبت، پیکان روی صفحهٔ مختلط پادساعت‌گرد می‌چرخد. تعویض علامت زمان چرخش را ساعت‌گرد می‌کند.|Yes for a directed complex representation. Cycles per second stay the same. For positive ω the convention below gives counterclockwise rotation. Negating time gives clockwise rotation.
~z(t) = Ae<sup>iωt</sup> = A cos(ωt) + iA sin(ωt)
~z(−t) = Ae<sup>−iωt</sup>
@atlas-pair
#فرکانس منفی|Negative frequency
طیف یک سیگنال حقیقی در دو سوی صفر تقارن مزدوج دارد. کسینوس را می‌توان با دو چرخش مخالف ساخت. از این نمایش نمی‌توان وجود دو جریان زمان در طبیعت را نتیجه گرفت. [60]|The spectrum of a real signal has conjugate symmetry around zero. Two opposite rotations can represent a cosine. This representation gives no evidence for two physical flows of time. [60]
~cos(ωt) = (e<sup>iωt</sup> + e<sup>−iωt</sup>)/2
@see:phase-lab,frequency-sign
::frequency-sign 18 ۴. اگر فرکانس را معکوس کنیم، جهت زمان عوض می‌شود؟|4. Does changing the frequency sign reverse time?
خیر. در یک مُد مختلط تک‌فرکانسی، دو تغییر علامت می‌توانند یک خروجی بدهند. این تقارن به معنی توانایی تغییر جهت زمان فیزیکی نیست.|No. Two sign changes can yield the same output in a single complex mode. That symmetry gives no control over the direction of physical time.
~z(t,ω) = Ae<sup>iωt</sup>
~z(−t,ω) = z(t,−ω)　　 z(−t,−ω) = z(t,ω)
%زمان;بسامد علامت‌دار;خروجی|Time;Signed rate;Output
:+t;+ω;اصلی|+t;+ω;Original
:−t;+ω;چرخش معکوس|−t;+ω;Reversed rotation
:+t;−ω;چرخش معکوس|+t;−ω;Reversed rotation
:−t;−ω;اصلی|−t;−ω;Original
پخش وارونهٔ صدای ضبط‌شده ترتیب نمونه‌ها را عوض می‌کند. ساعت دستگاه همچنان جلو می‌رود. [[wave/آزمایش موج]] این تفاوت را با دو مؤلفه نشان می‌دهد.|Reversed playback changes sample order while the device clock advances. Try the two-component [[wave/wave lab]].
@see:phase-arrow,V-RQ5,three-clocks
::oscillation-sign 18 ۵. آیا با معکوس کردن ارتعاش، فرکانس هم معکوس می‌شود؟|5. Does reversing oscillation reverse frequency?
برای اندازهٔ فرکانس و جهت تحول فاز دو ستون جدا لازم است. جهت در این جدول به فاز انتخابی یک تک‌مُد اشاره دارد.|Separate the magnitude from the direction of phase evolution. Direction here refers to the chosen phase of a single mode.
%عملیات;فرمول;اندازهٔ بسامد;جهت فاز|Operation;Formula;Rate magnitude;Phase direction
:وارونگی دامنه;−q(t);ثابت;ثابت|Invert amplitude;−q(t);Same;Same
:بازخوانی معکوس;q(−t);ثابت;مخالف|Read backwards;q(−t);Same;Opposite
:نیم‌دوره جابه‌جایی;q(t+T/2);ثابت;ثابت|Half-period shift;q(t+T/2);Same;Same
:تغییر علامت;ω → −ω;ثابت;مخالف|Flip sign;ω → −ω;Same;Opposite
:دو برابر کردن سرعت;q(2t);دو برابر;ثابت|Double speed;q(2t);Twice;Same
:مقدار ثابت;q(t) = C;فقط صفر;بدون چرخش|Constant;q(t) = C;DC only;None
~sin(−x) = −sin x　　 cos(−x) = cos x
در آزمایش سینوس، فاز اولیه را از صفر به ۹۰ درجه ببر. در ابتدا وارونگی دامنه و زمان روی هم می‌افتند. در انتها موج به کسینوس تبدیل می‌شود و بازخوانی معکوس روی خود موج قرار می‌گیرد.|Change the initial phase from zero to 90° in the sine lab. At first, amplitude and time inversion coincide. At 90° the signal becomes a cosine and its reversal coincides with the original.
@see:sine-lab,wave,wave-method
::products 18 ۶. ضرب فرکانس در معکوس آن چه معنایی دارد؟|6. What does multiplying frequency by its reverse mean?
#۱ · منفی یک عدد|1 · Additive inverse
~f × (−f) = −f²　　 440 Hz × (−440 Hz) = −193600 Hz²
در این سطر f عدد است. واحد حاصل هرتز مربع است. ضریب منفی در معادلهٔ زیر از دو بار مشتق گرفتن از سینوس می‌آید. ضرب عددها به‌خودی‌خود نیرو، انرژی منفی یا نابودی ذره تولید نمی‌کند.|Here f is a number. The unit is hertz squared. The negative coefficient below arises from differentiating a sinusoid twice. Multiplication alone produces no force, negative energy or annihilation.
~d²q/dt² = −ω²q
#۲ · وارون عددی|2 · Reciprocal
~f × (1/f) = fT = 1　　 (f &gt; 0)
دوره بر حسب ثانیه است و حاصل بی‌بُعد، یک چرخه را بیان می‌کند.|The period is in seconds and the dimensionless product counts one cycle.
#۳ · ضرب دو چرخش مختلط|3 · Product of two complex rotations
~z z* = Ae<sup>iωt</sup> Ae<sup>−iωt</sup> = A² e⁰ = A²
برای A حقیقی و ثابت، تنها مؤلفهٔ صفر هرتز می‌ماند. اگر A تغییر کند، مربع آن هم می‌تواند تغییر کند.|With fixed real A only zero frequency remains. A varying amplitude can have a varying square.
#۴ · ضرب سینوس‌های حقیقی|4 · Product of real sines
~sin(ωt) sin(−ωt) = −sin²(ωt) = −½ + ½ cos(2ωt)
میانگین منفی نیم است و روی آن مؤلفه‌ای با دو برابر فرکانس نوسان می‌کند. یک آشکارسازِ حساس به یک مؤلفه و یک آشکارسازِ حساس به کل اندازه، خروجی متفاوتی می‌دهند.|A component at twice the frequency rides on a mean of minus one half. Measuring one component and measuring the full magnitude yield different outputs.
@see:sine-products,stillness,mixing-lab
::sine-products 18 ۷. سه حاصل‌ضرب سینوسی چه تفاوتی دارند؟|7. How do the three sine products differ?
در اینجا f نام تابع است. بسامد فیزیکی را با ν نشان می‌دهیم. ابتدا موج را با فاز صفر و دامنهٔ یک در نظر بگیر.|Here f names a function and ν denotes physical frequency. Start with zero phase and unit amplitude.
~f(x) = sin x　　 x = 2πνt　　 f(−x) = −f(x)
#آزمایش اول · بازخوانی معکوس در اصل|Trial 1 · Reversed times original
~g₁ = f(−x) f(x) = −sin² x = (cos 2x − 1)/2
#آزمایش دوم · منفی تابع در اصل|Trial 2 · Negative times original
~g₂ = −f(x) f(x) = −sin² x = g₁
#آزمایش سوم · منفی تابع در بازخوانی معکوس|Trial 3 · Negative times reversed
~g₃ = −f(x) f(−x) = sin² x = (1 − cos 2x)/2
%ویژگی;f;g₁;g₂;g₃|Property;f;g₁;g₂;g₃
:کمینه;−1;−1;−1;0|Minimum;−1;−1;−1;0
:بیشینه;1;0;0;1|Maximum;1;0;0;1
:میانگین;0;−0.5;−0.5;+0.5|Mean;0;−0.5;−0.5;+0.5
:دوره در x;2π;π;π;π|Period in x;2π;π;π;π
:بسامد نوسانی;ν;2ν;2ν;2ν|AC frequency;ν;2ν;2ν;2ν
:تقارن;فرد;زوج;زوج;زوج|Parity;Odd;Even;Even;Even
نتیجهٔ اول و دوم به‌خاطر فرد بودن سینوس برابرند. سومی همیشه منفی اولی است، حتی اگر تابع را عوض کنیم. در [[sine-lab/آزمایشگاه]] هر سه نمودار و یازده حالت را مقایسه کن.|The first two agree because sine is odd. The third always negates the first, even if the function changes. Compare all curves and eleven states in the [[sine-lab/laboratory]].
@see:sine-lab,parity,mixing-lab
::parity 18 چهار نتیجهٔ آزمایش‌های سینوسی|Four lessons from the sine experiments
#۱ · چه اطلاعاتی پنهان می‌شود؟|1 · Which information is hidden?
برای هر تابع با مقادیر عددی و دامنهٔ متقارن، جابه‌جایی دو عامل نتیجه را تغییر نمی‌دهد. با دیدن حاصل‌ضرب نمی‌توان علامت ورودی را تعیین کرد.|For any scalar function on a symmetric domain swapping factors leaves the product unchanged. The readout cannot determine the sign of the input.
~g(−x) = f(−x)f(x) = g(x)　　 sin²(±30°) = 0.25
#۲ · ساختن بسامدهای جدید|2 · New frequency components
~sin(ax) sin(bx) = ½[cos((a−b)x) − cos((a+b)x)]
ضرب دو سینوس مؤلفه‌های جمع و تفاضل می‌سازد. [[mixing-lab/اختلاط فرکانس]] را با ۴۴۰ و ۴۴۱ هرتز امتحان کن.|Multiplying sines produces sum and difference components. Try 440 and 441 Hz in the [[mixing-lab/frequency mixer]].
#۳ · ثبات در دل تغییر|3 · Constancy amid change
~e<sup>ix</sup>e<sup>−ix</sup> = 1
ثابت بودن این مشاهده، به‌تنهایی سکون مؤلفه‌ها را ثابت نمی‌کند.|This fixed readout alone cannot establish that its components are at rest.
#۴ · جمع، تفریق و ضرب|4 · Sum, difference and product
%عمل;دو سینوس با ورودی x و −x;دو نمایی با توان ix و −ix|Operation;Sines at x and −x;Exponentials at ix and −ix
:جمع;0;2 cos x|Sum;0;2 cos x
:تفریق;2 sin x;2i sin x|Difference;2 sin x;2i sin x
:ضرب;−sin² x;1|Product;−sin² x;1
در آزمایش فیزیکی باید روشن شود چه سازوکاری سیگنال‌ها را جمع یا ضرب می‌کند. برهم‌نهی خطی به‌تنهایی عمل ضرب را انجام نمی‌دهد.|A physical experiment must specify the mechanism that adds or multiplies signals. Linear superposition alone does not multiply them.
@see:V-RQ4,stillness,stability
`;
const labGuide=`
::lab 19 آزمایشگاه FSR|FSR laboratory
از یک آزمایش شروع کن. ابتدا پیش‌بینی کن کدام کمیت ثابت می‌ماند، یک پارامتر را تغییر بده و پیش‌بینی را با مشاهده مقایسه کن. نمودارها محاسبهٔ مدل‌اند و دادهٔ آزمایشگاهی نیستند.|Predict what stays fixed, change one parameter and compare your prediction to the readout. These charts calculate model outputs, not experimental measurements.
@atlas-labs
::sine-lab 19 آزمایشگاه سینوس و سه حاصل‌ضرب|Sine lab and three products
فاز را تغییر بده یا یکی از حالت‌های جدول را انتخاب کن. نمودار نخست سه ورودی و نمودار دوم سه حاصل‌ضرب را نشان می‌دهد. در محل انطباق، خط‌چین روی خط پیوسته می‌افتد.|Vary the phase or select a table row. The first chart shows three inputs and the second their three products. Dashes overlay the solid curve when values coincide.
~f(x) = sin(x + φ)　　 f(−x) = sin(φ − x)
~g₁ = f(−x)f(x)　　 g₂ = −f(x)²　　 g₃ = −f(x)f(−x)
@atlas-sine
#چرا انطباق از بین می‌رود؟|Why does the overlap disappear?
~g₁ = sin²φ − sin²x　　 g₂ = −sin²(x + φ)
اگر فاز صفر باشد، هر دو در ۹۰ درجه به منفی یک می‌رسند. حالا فاز و زاویهٔ نمونه را به ترتیب روی ۹۰ و صفر درجه قرار بده. حاصل اول مثبت یک و دومی منفی یک می‌شود.|At zero phase both reach minus one at 90°. Set the initial phase to 90° and the sample angle to zero. The first product becomes plus one and the second minus one.
@see:sine-products,parity,wave,reversing
::mixing-lab 19 آزمایش اختلاط فرکانس|Frequency mixer
دو بسامد بر حسب هرتز را انتخاب کن. محور افقی فرکانس و ارتفاع خط ضریب کسینوسی علامت‌دار است. میلهٔ رو به پایین علامت منفی ضریب را نشان می‌دهد. این نمودار طیف توان نیست.|Set two frequencies in hertz. The horizontal axis gives frequency and line height gives signed cosine coefficient. Downward stems are negative coefficients. This is not a power spectrum.
~sin(2πat) sin(2πbt) = ½cos(2π(a−b)t) − ½cos(2π(a+b)t)
@atlas-mix
%a (Hz);b (Hz);بسامدهای خروجی (Hz)|a (Hz);b (Hz);Output frequencies (Hz)
:100;200;100 , 300
:440;440;0 , 880
:440;441;1 , 881
:440;−440;0 , 880
دو سطر با فرکانس‌های یکسان را مقایسه کن. تغییر علامت ورودی دوم علامت هر دو ضریب را عوض می‌کند. اگر یکی از ورودی‌ها صفر باشد دو جمله همدیگر را حذف می‌کنند.|Compare rows with matching spectral locations. Negating the second input flips both coefficients. A zero input makes both terms cancel.
@see:products,frequency,parity
::phase-lab 19 آزمایش چرخش داخلی و کمیت‌های پایسته|Internal rotation and conserved quantities
پیکان‌ها دو مسیر ممکن برای نوسانگر دوبعدی با جرم واحد را نشان می‌دهند. محورهای X و Y دو مؤلفه‌اند. اندازهٔ چرخش، انرژی و علامت تکانهٔ زاویه‌ای را مقایسه کن.|Arrows show two possible paths for a two-dimensional unit-mass oscillator. X and Y are its components. Compare the radius, energy and angular momentum sign.
~X = A cos(ωt)　　 Y = A sin(ωt)
~R² = X² + Y²　　 J = XẎ − YẊ = A²ω
~E = (Ẋ² + Ẏ² + ω²R²)/2 = A²ω²
@atlas-rotate
>این مدل یک نوسانگر کلاسیک در واحدهای قراردادی است. J تکانهٔ زاویه‌ای است. شباهت شکل آن به بار نوتر برای شناسایی آن با بار الکترون کافی نیست.|This is a classical oscillator in model units. J is angular momentum. Its form resembles a Noether charge but does not identify it as electron charge.
@see:charge,stillness,V-RQ7
::three-clocks 19 آزمایش ذهنی جهان سه نوسانگر|Thought experiment with three oscillators
فرض کن فقط سه نوسانگر داریم. برای ترسیم از پارامتر بیرونی t استفاده می‌کنیم. ناظر درون مدل به آن دسترسی ندارد.|Imagine just three oscillators. We plot them against an external parameter t that the internal observer cannot access.
~A(t) = sin t　　 B(t) = sin 2t　　 C(t) = sin 3t
@atlas-clocks
#۱ · فقط A|1 · Only A
B و C می‌توانند مرجع باشند. نسبت سرعت زاویه‌ای B به A از ۲ به منفی ۲ تغییر می‌کند. انتخاب مرجع به توان ناظر برای خواندن فاز وابسته است.|B and C can provide references. The B to A angular rate ratio changes from 2 to −2. A usable reference requires phase-sensitive access.
#۲ · هر سه نوسانگر|2 · All three oscillators
~(−2)/(−1) = 2　　 (−3)/(−1) = 3
نسبت‌ها حفظ می‌شوند. با نگه‌داشتن ثبت قبلی و دسترسی به ترتیب خواندن هنوز امکان مقایسه داریم.|Ratios survive. A retained record and an order of readings can still support comparison.
#۳ · ناظر و حافظه هم برگردند|3 · Include the observer and memory
!${guideCore[5][1]}
نمودار در دو سناریوی آخر یکسان است. تفاوت در فرض دسترسی ناظر به ردّ پیشین است. اینجا حافظه را مدل فیزیکی نکرده‌ایم. اگر هیچ مشاهدهٔ متمایزکننده‌ای نماند، تشخیص با دادهٔ داخلی ممکن نیست. [68]|The last two scenarios have identical waveforms. They differ in assumed access to earlier records. Memory is not physically simulated here. If no distinguishing observation survives, internal detection is impossible. [68]
@see:V-RQ5,V-RQ6,emergence,reset
::v-questions 20 پرسش‌های پژوهشی ارتعاش و هویت|Research questions on oscillation and identity
شمارهٔ هر پرسش ثابت است. شش مورد نخست پیشنهادهای دستیارند. صورت‌بندی هفتم از سؤال پویا دربارهٔ ماهیت ذره می‌آید و اولویت شاخهٔ ماده است. هر پرسش را برای دیدن شواهد و معیار آزمون باز کن.|IDs are stable. The first six are assistant proposals. The seventh comes from Pouya’s question about particle identity and leads the matter branch. Open each question for evidence and a test.
@atlas-rqs
@see:all-questions,v-proposals,hypotheses
${vibrationStudy.map(([label,q,body,formula,related],i)=>`::V-RQ${i+1} 20 V-RQ${i+1} · ${label.replace('|','|V-RQ'+(i+1)+' · ')}
!${q}
#ارزیابی و روش آزمون|Assessment and test
${body}
~${formula}
@see:${related},v-questions,v-proposals`).join('\n')}
::v-proposals 20 فرضیه‌های پیشنهادی و معیار رد|Proposed hypotheses and rejection criteria
این پیشنهادهای دستیار برای طراحی آزمون‌اند. شناسه‌های آزمایشی P مستقل از فرضیه‌های اصلی FSR، مجموعه‌های V-H و ST-H و فهرست TRSI هستند. نتیجه‌های جبری هر مدل را از تعمیم فیزیکی آن جدا می‌کنیم.|These assistant proposals guide testing. The provisional P labels are separate from FSR, V-H, ST-H and TRSI. Model identities and physical generalisations require different evidence.
#P1 · جهت داخلی و بار|P1 · Internal orientation and charge
فرضیهٔ اکتشافی این است که در یک سامانهٔ فیزیکی با دو مؤلفهٔ قابل‌اندازه‌گیری، علامت چرخش بتواند علامت بارِ مستقل اندازه‌گیری‌شده را پیش‌بینی کند. قرارداد جهت و مدل را پیشاپیش مشخص کن. اگر برای حالت‌های مزدوج با انرژی برابر علامت بار عوض نشود، این شناسایی برای آن سامانه رد می‌شود. رابطهٔ مدل اسکالر به‌تنهایی آزمون تجربی نیست. [61] [62]|A two-component physical system’s rotation sense might predict the sign of an independently measured charge. Fix the orientation convention and model first. Equal-energy conjugate states without opposite charges would refute the identification for that system. The scalar identity alone is not an experiment. [61] [62]
@see:V-RQ7,charge,phase-lab
#P2 · پایداری یک الگو|P2 · Pattern stability
در یک مدل میدان منتخب پیش‌بینی می‌کنیم الگوی موضعی در بار ثابت پس از اغتشاش کوچک پابرجا بماند. دامنهٔ اختلال، زمان مشاهده و حد تغییر پهنا را پیش از اجرا تعیین کن. رشد انحراف فراتر از آن حد، ادعای پایداری در این دامنه را نقض می‌کند. [63]|In a chosen field model, predict that a localised pattern persists after a small charge-preserving perturbation. Prespecify perturbation size, duration and width tolerance. Growth beyond the bound rejects stability in that regime. [63]
@see:V-RQ3,stability
#P3 · جهت و ثبت داده|P3 · Direction and records
در مدل سه نوسانگر، افزودن رکورد جهت‌دار باید تشخیص مسیر اصلی از معکوس را در نمونه‌های جدید نسبت به ورودیِ فقط نسبت‌ها بهتر کند. برچسب‌های متوازن و خط مبنای ۵۰ درصد را به کار ببر. اگر بهبود قابل اتکا دیده نشود، فرضیه برای آن طراحی پشتیبانی نمی‌شود. [68]|For three oscillators, a directional record should improve held-out reversal detection over ratios alone. Use balanced labels and a 50% baseline. No reliable gain would leave the proposed effect unsupported for that design. [68]
@see:V-RQ1,V-RQ2,V-RQ4,V-RQ5,V-RQ6,three-clocks,H9,hypotheses
`;

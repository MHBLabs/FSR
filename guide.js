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
 ['matter-result','اگر دو ساختار از نظر انرژی، جرم، دامنه، اندازهٔ فرکانس و توزیع فضایی کاملاً یکسان باشند و تنها تفاوت آن‌ها جهت تحول داخلی‌شان باشد، آیا همین تفاوت می‌تواند منشأ تمایز ماده و پادماده باشد؟|If two structures have identical energy, mass, amplitude, frequency magnitude and spatial distribution, could their internal direction of evolution alone distinguish matter from antimatter?'],
 ['matter','چرا الکترون، الکترون است و فوتون، فوتون و چه چیزی این دو گونه را از هم متمایز می‌کند؟|What makes an electron an electron, a photon a photon, and the two species distinct?'],
 ['identity-tests','آیا بعضی ویژگی‌هایی که در فیزیک ذرات به‌عنوان بار یا اعداد کوانتومی می‌شناسیم، می‌توانند از جهت‌گیری دینامیکی درجات آزادی بنیادی‌تر ناشی شوند؟|Could charges or other quantum numbers arise from the orientation of more fundamental internal dynamics?']
];
const vibrationStudy=[
 ['ساعت درونی|An internal clock','آیا جهت تحول فاز می‌تواند معیاری برای تعریف زمان داخلی یک سیستم باشد؟|Can the direction of phase evolution define an internal clock?',
 'در یک بازهٔ یکنواخت، فازِ بازشده را به زمان تبدیل کن. با یک ساعت مرجع، خطای تخمین مدت را پیش و پس از دور اول بسنج. فازِ تنها دو لحظه به فاصلهٔ یک دوره را یکی نشان می‌دهد. [54]|Convert unwrapped phase to time on a monotonic interval. Compare duration error against a reference before and after one turn. Phase alone identifies instants a period apart. [54]',
 'τ = (θ − θ₀) / ω','periodic-clocks,cycle-memory,emergence'],
 ['بازسازی تاریخچه|Retracing a history','آیا معکوس‌کردن تحول فاز تمام اجزای یک سیستم برای بازسازی تاریخچهٔ آن کافی است؟|Is reversing every phase evolution sufficient to reconstruct a system’s history?',
 'در حالت کلی خیر. برهم‌کنش‌ها، اتلاف، هم‌بستگی با محیط و حساسیت به خطا هم تعیین‌کننده‌اند. در نوسانگر بی‌اتلاف تکانه را برگردان. سپس همان آزمایش را با اصطکاک تکرار کن. فاصله از مسیر مرجع را در همهٔ گام‌ها بسنج. در پژواک لوشمیت، هم‌پوشانی نهایی نزدیک یک از بازیابی حالت اولیه خبر می‌دهد و به‌تنهایی مسیر میانی را تعیین نمی‌کند. H و H′ مولد رفت و مولد مفروض برای بازگشت‌اند. [69]|In general, no. Interactions, losses, environmental correlations and error sensitivity also matter. Reverse momentum first without damping and then with friction. Compare every step to the reference. In a Loschmidt echo, a final overlap near one indicates recovery of the initial state but does not specify the intermediate path. H and H′ generate the forward and attempted reverse evolutions. [69]',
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
@atlas-result
#هویت گونه و وضعیت یک نمونه|Species versus the state of one particle
!${guideCore[7][1]}
بار، جرم سکون و عدد اسپین به تشخیص گونه کمک می‌کنند. موقعیت، تکانه، انرژی جنبشی و تصویر اسپین روی یک محور می‌توانند برای دو الکترون فرق کنند. اندازه‌گیری اسپین در یک جهت، نوع ذره را تعیین نمی‌کند. [61] [74] [75]|Charge, rest mass and spin quantum number help distinguish species. Two electrons can differ in position, momentum, kinetic energy and spin projection. Measuring a single spin projection does not identify a species. [61] [74] [75]
با تغییر طول موج نور، رنگ و انرژی هر فوتون تغییر می‌کند. آزمایش تبدیل فرکانس، نورِ تک‌فوتونی ۹۸۰ نانومتری را با کمک پمپ به ۶۰۰ نانومتر تبدیل کرده است. خروجی باز هم فوتون است. برای ادعای تغییر نوع ذره باید ویژگی دیگری را هم اندازه گرفت. [65]|Changing wavelength changes a photon’s energy and colour. In a frequency conversion experiment a pump converted a 980 nm single-photon input to 600 nm light. The output was still photons. A species change needs another diagnostic. [65]
%ویژگی;الکترون;پوزیترون;فوتون|Property;Electron;Positron;Photon
:جرم سکون;mₑ;mₑ;صفر|Rest mass;mₑ;mₑ;Zero
:بار الکتریکی;−e;+e;صفر|Electric charge;−e;+e;Zero
:عدد اسپین;½;½;۱|Spin number;½;½;1
:آمار کوانتومی;فرمیونی;فرمیونی;بوزونی|Quantum statistics;Fermionic;Fermionic;Bosonic
:پادذره;پوزیترون;الکترون;خودش|Antiparticle;Positron;Electron;Itself
:میدان;دیراکِ الکترون;دیراکِ الکترون;الکترومغناطیسی|Field;Electron Dirac field;Electron Dirac field;Electromagnetic field
دو فرمیون یکسان نمی‌توانند در یک حالت تک‌ذره‌ای یکسان قرار بگیرند. بوزون‌ها می‌توانند یک مُد را به اشتراک بگذارند. میدان الکترون هم برانگیختگی الکترونی و هم پوزیترونی دارد. [61] [71]|Identical fermions cannot share the very same one-particle state. Bosons can occupy the same mode. The electron field supports both electron and positron excitations. [61] [71]
#چه چیزی را تغییر می‌دهیم؟|What is being changed?
برای طراحی آزمایش چهار سطح را جدا می‌کنیم. این تقسیم‌بندی ابزار پژوهش FSR است. نوع ذره را با هویت فلسفی یک نمونهٔ منفرد یکی نمی‌گیریم.|FSR uses four working distinctions for experimental design. Species labels do not settle the philosophical identity of an individual excitation.
%سطح;نمونه;معیار|Level;Example;Readout
:حرکت;تغییر سرعت;تکانه|Motion;Speed change;Momentum
:حالت درونی;چرخاندن اسپین;تصویر اسپین روی یک محور|Internal state;Spin rotation;Spin projection
:طعم;نوسان نوترینو;نوع برهم‌کنش در آشکارساز|Flavour;Neutrino oscillation;Detection channel
:محتوای ذره‌ای;نابودی الکترون و پوزیترون;فوتون‌های خروجی|Particle content;Electron–positron annihilation;Outgoing photons
پرسش اصلی پویا به دو ردیف پایانی برمی‌گردد. در ردیف سوم برچسب آشکارسازی را می‌سنجیم. در چهارم، ذرات ورودی و خروجی را جدا می‌شماریم.|Pouya’s question concerns the last two rows. In the third we measure a detection label. In the fourth we count the incoming and outgoing particles separately.
@atlas-matter
@see:literature,transformation,V-RQ7,identity-tests,particle-mixing,reverse-state,basics
::matter-result 16 انرژی یکسان، بار مخالف|Same energy, opposite charge
!${guideCore[6][1]}
در یک مدل مشخص از میدان مختلط، جهت چرخش فاز علامت بار را تعیین می‌کند. دو میدان می‌توانند در هر نقطه اندازه و چگالی انرژی یکسان داشته باشند، اما بارهایشان مخالف باشد. این نتیجه دربارهٔ دو پاسخِ یک معادله است. [61] [76]|In a particular complex-field model, phase rotation sets the sign of charge. Two fields can share the same magnitude and energy density at every point and have opposite charges. This compares two solutions of one equation. [61] [76]
@atlas-invariants
#چرا فقط بار علامت عوض می‌کند؟|Why does only charge change sign here?
یک تودهٔ ساکن با نمایهٔ حقیقی ϕ را در میدان اسکالر مختلط با تقارن سراسری U(1) در نظر بگیر. سرعت چرخش در انرژی به توان دو و در بار به توان یک ظاهر می‌شود. دو جواب مزدوج از نظر توزیع اندازه و انرژی برابرند. در چارچوب سکون، برابری انرژی کل به معنای برابری جرم سکون هم هست. [76]|Consider a lump at rest with real profile ϕ in a complex scalar field with global U(1) symmetry. Rotation rate appears squared in the energy and linearly in the charge. Conjugate solutions share their magnitude and energy profiles. In their rest frame equal total energies also mean equal rest masses. [76]
~Φ<sub>±</sub> = ϕ(x)e<sup>±iωt</sup>　　 |Φ<sub>±</sub>|² = ϕ²(x)
~ℰ<sub>±</sub> = ω²ϕ² + (∂ϕ/∂x)² + V(ϕ)
~ρ<sub>Q,±</sub> = ±2ωϕ²　　 E = ∫ℰ dx　　 Q = ∫ρ<sub>Q</sub> dx
برای نمونه در [[field-lab/آزمایش میدان]] به منحنی انرژی و دو منحنی بار نگاه کن. سپس اندازهٔ فرکانس را تغییر بده. برابری انرژی در هر جفت برقرار می‌ماند، ولی انرژی بین جفت‌های متفاوت می‌تواند تغییر کند.|Compare the energy and charge traces in the [[field-lab/field lab]]. Then vary the frequency magnitude. Energy stays equal within each pair, though it may differ across pairs.
#از مدل تا ذرهٔ واقعی|From a model to a physical particle
%ادعا;پشتوانه;محدودیت|Claim;Support;Limit
:دوران مخالف و بار مخالف;پاسخ تحلیلی میدان اسکالر [76];بار مدل لزوماً الکتریکی نیست.|Opposite rotation and charge;Analytic scalar solution [76];The model charge need not be electric.
:جابه‌جایی بار محلی;شبیه‌سازی ساختار مرکب [62];تغییر بار کل را نشان نمی‌دهد.|Local charge swapping;Numerical composite [62];No change of total charge follows.
:اختلاط ذره و پادذره;اندازه‌گیری مزون‌های خنثی [67] [73];مزون ساختاری مرکب دارد.|Particle–antiparticle mixing;Neutral meson data [67] [73];Mesons are composite.
:تبدیل الکترون به پوزیترون تنها با برگرداندن فاز;شواهدی از این مثال‌ها به دست نمی‌آید.;بار کل باید پایسته بماند. [64]|Electron to positron by phase reversal alone;Not supported by these examples.;Total charge must be conserved. [64]
>نتیجهٔ قابل دفاع این است که اندازه و انرژی برای شناسایی علامت بار کافی نیستند. برای تعمیم به فرمیون‌ها باید سازوکار، پیش‌بینی متمایز و آزمون مستقل ارائه شود.|The defensible conclusion is that magnitude and energy alone cannot identify the charge sign. Extending the idea to fermions requires a mechanism, a distinguishing prediction and an independent test.
@see:field-lab,charge,identity-tests,V-RQ7,v-proposals,reading-path
::identity-tests 16 آزمون‌های هویت ذره|Testing particle identity
!${guideCore[8][1]}
چهار پرسش زیر اجزای V-RQ7 هستند. در هر مورد باید یک کمیت مستقل از متغیری که دست‌کاری می‌کنیم اندازه بگیریم.|The four questions below unpack V-RQ7. Each calls for measuring a quantity independently of the variable being changed.
#V-RQ7.a · آیا تغییر جهت نوسان به‌تنهایی کافی است؟|V-RQ7.a · Is reversing the oscillation alone sufficient?
برای دو جواب میدان مختلط، دامنه و اندازهٔ بسامد را ثابت بگیر. علامت بار مدل تغییر می‌کند. وارونگی تکانهٔ الکترون در مقابل، بار آن را حفظ می‌کند. نوع تبدیل را پیش از مقایسه ثبت کن. [64] [76]|Hold amplitude and frequency magnitude fixed across two complex field solutions. Their model charges differ in sign. Reversing an electron’s momentum preserves its electric charge. Specify the operation before comparing. [64] [76]
#V-RQ7.b · آیا تغییر فاز می‌تواند نوع ذره را تغییر دهد؟|V-RQ7.b · Can a phase change alter the particle type?
افزودن فاز ثابت به کل حالت با تغییر فاز نسبی بین دو مؤلفه متفاوت است. اولی احتمالات یک حالت منفرد را تغییر نمی‌دهد. دومی در نوسان نوترینو احتمال طعم آشکارشده را عوض می‌کند. [77]|A constant overall phase preserves an isolated state’s probabilities. A relative phase can change a neutrino’s detected flavour probabilities. [77]
#V-RQ7.c · آیا مُد ارتعاشی باید به‌طور کامل تغییر کند؟|V-RQ7.c · Must the entire mode change?
«تغییر کامل» را با اعداد اشغال مُدها، قطبش و اعداد کوانتومی دقیق کن. در یک مدل ریسمان ممکن است چند حالت در یک تراز انرژی وجود داشته باشند. بسامد به تنهایی برچسب کافی نیست. [01]|Specify “complete change” through occupation numbers, polarisation and quantum numbers. In a string model several states may share a level. Frequency alone is insufficient. [01]
#V-RQ7.d · آیا چنین تغییری را می‌توان کنترل کرد؟|V-RQ7.d · Can this change be controlled?
تغییر بسامد نور یا جهت اسپین کنترل‌پذیر است. برای ادعای تبدیل گونه، کانال برهم‌کنش، ذرات ورودی و خروجی و تراز بار کل را ثبت کن. بدون این اطلاعات، دو جواب با برچسب متفاوت شاهد اجرای تبدیل نیستند. [65] [75]|Light frequency and spin direction are controllable. A species conversion needs a specified interaction channel, initial and final particles, and charge accounting. Two differently labelled solutions do not demonstrate such a process. [65] [75]
#شواهد را چگونه بخوانیم؟|How should we read the evidence?
%سامانه;کمیت متغیر;وضعیت شواهد|System;Changing quantity;Evidence
:فوتون;بسامد و انرژی;تبدیل بسامد آزمایشگاهی [65]|Photon;Frequency and energy;Laboratory conversion [65]
:الکترون;حالت اسپین;کنترل آزمایشگاهی [75]|Electron;Spin state;Laboratory control [75]
:نوترینو;احتمال طعم;مشاهدهٔ تجربی [66]|Neutrino;Flavour probability;Observation [66]
:مزون خنثی;برچسب ذره یا پادذره;مشاهدهٔ تجربی [67]|Neutral meson;Particle or antiparticle label;Observation [67]
:میدان مختلط;علامت بار;مدل تحلیلی [76]|Complex field;Charge sign;Analytic model [76]
:ریسمان;حالت مجاز;چارچوب نظری [01]|String;Allowed state;Theoretical framework [01]
@see:matter-result,particle-modes,particle-mixing,phase-lab,flavour-lab,v-proposals
::particle-modes 16 ارتعاش و هویت ذرات، از میدان تا ریسمان|Oscillation and particle identity, from fields to strings
#مُدهای یک میدان|Modes of a field
فوتون یک کوانتوم میدان الکترومغناطیسی است و بوزون هیگز برانگیختگی میدان هیگز است. حتی وقتی یک مُد آزاد را با نوسانگر توصیف می‌کنیم، اطلاعاتی مانند نوع میدان و محدودیت‌های کوانتومی آن را هم لازم داریم. [37] [59] [74]|A photon is a quantum of the electromagnetic field and a Higgs boson is an excitation of the Higgs field. Even an oscillator description of a free mode needs the field type and its quantum constraints. [37] [59] [74]
در نظریهٔ میدان کوانتومی، ذرات برانگیختگی میدان‌ها هستند. برای یک کوانتوم آزاد با بسامد مثبت، انرژی به تکانه و جرم هم بستگی دارد. با قرار دادن p = ℏk در رابطهٔ نسبیتی به سطر دوم می‌رسیم. [59] [61]|In quantum field theory particles are field excitations. For a free quantum of positive frequency the energy also depends on momentum and mass. Substituting p = ℏk in the relativistic relation gives the second line. [59] [61]
~E = ℏω　　 E² = p²c² + m²c⁴
~ω² = c²k² + m²c⁴/ℏ²
پس یک بسامدِ معلوم به‌تنهایی جرم را مشخص نمی‌کند. برای فوتون در خلأ جرم سکون صفر است و تغییر بسامد تکانه را تغییر می‌دهد.|Frequency alone does not determine mass. For a photon in vacuum the rest mass is zero and changing frequency changes momentum.
#مُدهای ریسمان|String modes
در مدل ریسمان، الگوی برانگیختگی، قطبش و شرایط مرزی در تعیین حالت‌های مجاز نقش دارند. تغییر مُد می‌تواند حالت ذره‌ای دیگری بسازد. تغییر علامت یک ضریب لزوماً تغییر مُد نیست. توصیف طبیعت با ریسمان‌های بنیادی هنوز تأیید تجربی قطعی ندارد. [01]|In string models the excitation pattern, polarisation and boundary conditions help determine allowed states. Exciting another mode can give a different particle state. Changing the sign of a coefficient need not change the mode. Fundamental strings remain experimentally unconfirmed. [01]
@atlas-string
در این نمودار مسیرها عوامل مؤثر را نشان می‌دهند. برای تغییر مُد در یک مدل باید حالت آغازین، برهم‌کنش و حالت پایانی مجاز را تعیین کرد. [01]|The diagram shows which ingredients matter. To change a mode in a model, specify the initial state, interaction and allowed final state. [01]
@see:identity-tests,vibration,charge,particle-mixing
::charge 16 بار و پادماده در میدان مختلط|Charge and antimatter in a complex field
اگر اندازه و انرژی دو میدان برابر باشد، علامت بارشان را از کدام مشاهده می‌توان خواند؟ برای مقایسهٔ ذره و پادذره به [[matter-result/نتیجهٔ اصلی]] برو.|How can we read the charge sign of two fields with equal magnitude and energy? See the [[matter-result/main conclusion]] for the particle–antiparticle question.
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
در این نمونه با نمایهٔ حقیقی، تبدیل بار را می‌توان با مزدوج‌گیری میدان نمایش داد. در نسخهٔ کوانتومی، عملگرهای ایجاد ذره و پادذره دو نوع برانگیختگی با بار مخالف می‌سازند. هر دو می‌توانند انرژی مثبت داشته باشند. [61] [64]|For this real profile charge conjugation can be represented by conjugating the field. In the quantised theory separate creation operators produce particle and antiparticle excitations of opposite charge. Both can have positive energy. [61] [64]
~C : Φ → Φ*　　 (ϕe<sup>iωt</sup>)* = ϕe<sup>−iωt</sup>
%تبدیل;اثر|Operation;Effect
:C;مزدوج‌سازی بار، ذره و پادذره را مبادله می‌کند.|C;Charge conjugation exchanges particle and antiparticle.
:P;وارونگی مختصات فضایی|P;Spatial inversion
:T;وارونگی زمان، تکانه و اسپین را برمی‌گرداند و بار الکتریکی را حفظ می‌کند.|T;Time reversal flips momentum and spin while preserving electric charge.
:CPT;ترکیب هر سه، تحت فروض متعارف نظریهٔ میدان موضعی نسبیتی تقارن است. [64]|CPT;Their combination is a symmetry under standard local relativistic field theory assumptions. [64]
#Q-ball و جابه‌جایی بار|Q-balls and charge swapping
در پتانسیل‌های مناسب، میدان می‌تواند توده‌ای موضعی با فاز چرخان و چگالی انرژی ثابت بسازد. کوپلند، سفین و ژو در شبیه‌سازی ساختارهای مرکب نشان دادند که بارهای موضعی مخالف می‌توانند با آهنگی کندتر از نوسان اجزا جای خود را عوض کنند. اختلاف فاز دو مؤلفه در علامت بار محلی نقش دارد. این ساختار جمعی با یک الکترون بنیادی متفاوت است. [62] [63]|Suitable potentials admit a localised configuration with a rotating phase and stationary energy density. Copeland, Saffin and Zhou simulated composites whose local positive and negative charges swap at a lower frequency than the constituent oscillations. Relative phase matters for the local sign. This collective object differs from a single electron. [62] [63]
#جابه‌جایی بار با تغییر بار کل چه فرقی دارد؟|How does local swapping differ from changing total charge?
بار محلی مانند موجودی یک ناحیه است. اگر جریان از مرز آن عبور کند، بار داخل می‌تواند تغییر کند و بار کل ثابت بماند. در مقالهٔ جابه‌جایی بار، پژوهشگران ساختاری مرکب را شبیه‌سازی کردند. در آزمایشگاه زیر دو پاسخ منفرد و جداگانه را مقایسه می‌کنیم. [62] [76]|Local charge is the amount in a region. Flux through its boundary can change that amount while the total stays fixed. The charge-swapping study simulated a composite. Our laboratory compares separate single configurations. [62] [76]
@see:field-lab,matter-result,phase-lab,particle-mixing,V-RQ7,stability
::particle-mixing 16 چه زمانی هویت آشکارشده تغییر می‌کند؟|When does the detected identity change?
#طعم نوترینو|Neutrino flavour
سه طعم شناخته‌شده نام خود را از لپتون باردار همراهشان در برهم‌کنش ضعیف می‌گیرند. مسیرهای شکل، امکان تغییر طعم را نشان می‌دهند. احتمال گذارها لزوماً برابر نیست. [14] [66] [77]|The three known flavours take their names from the charged lepton associated with them in weak interactions. The diagram shows possible changes, with no assumption of equal probabilities. [14] [66] [77]
@atlas-flavours
نوترینوی تولیدشده با طعمی معین، برهم‌نهی حالت‌های جرمی است. فازهای نسبی در مسیر تغییر می‌کنند و احتمال دیدن طعم دیگر عوض می‌شود. در تقریب دو طعم، در خلأ، برای دو طعم متفاوت و در واحدهای ℏ = c = 1 داریم [14] [66]|A neutrino prepared in a given flavour is a superposition of mass states. Relative phases change along the path, varying the probability of another flavour. For two distinct flavours in the two-flavour vacuum approximation with ℏ = c = 1 we have [14] [66]
~P(α → β) = sin²(2θ) sin²(Δm² L / 4E)
θ زاویهٔ اختلاط و Δm² اختلاف مربع جرم‌هاست. تغییر کانال آشکارسازی به معنی تبدیل نوترینو به الکترون نیست.|Here θ is the mixing angle and Δm² the difference of squared masses. A change of detection channel does not turn a neutrino into an electron.
کشف نوسان نوترینوها موضوع جایزهٔ نوبل فیزیک ۲۰۱۵ بود. در [[flavour-lab/آزمایش دو طعم]] فاصله را عوض کن و تغییر احتمال را ببین. [66]|Neutrino oscillations were recognised by the 2015 Nobel Prize in Physics. Vary the distance in the [[flavour-lab/two-flavour lab]] to see how the probability changes. [66]
#مزون خنثی و پادذره|Neutral mesons and antiparticles
~K⁰ ↔ K̄⁰　　 D⁰ ↔ D̄⁰　　 B⁰ ↔ B̄⁰　　 Bₛ⁰ ↔ B̄ₛ⁰
در این سامانه‌ها اختلاط کوانتومی حاصل از برهم‌کنش ضعیف، تبدیل میان حالت ذره و پادذره را ممکن می‌کند. نمونهٔ مطالعه‌شده در LHCb مزون D خنثی است. مزون مرکب است و این آزمایش هیچ کنترل مستقیمی بر علامت فرکانس یک الکترون نشان نمی‌دهد. [67] [73]|In these systems weak interactions permit quantum mixing between particle and antiparticle. LHCb has studied neutral D mesons. A meson is composite and this experiment shows no direct control of an electron’s frequency sign. [67] [73]
@see:flavour-lab,matter-result,charge,matter,V-RQ7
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
#دو معنای ثبات در این پژوهش|Two meanings of constancy in this study
%توصیف;معیار;نمونه|Description;Criterion;Example
:سکون حالت;متغیرهای انتخابی حالت تغییر نمی‌کنند.;آونگ ایده‌آل در تعادل و بدون سرعت|Static state;The chosen state variables do not change.;Ideal pendulum at rest in equilibrium
:ثبات مشاهده در تحول داخلی;یک خروجی ثابت می‌ماند ولی متغیرهای درونی تغییر می‌کنند.;اندازهٔ ثابتِ میدان چرخان|Stationary readout;An output stays fixed while internal variables evolve.;Fixed magnitude of a rotating field
در هر دو مورد، برای داوری دربارهٔ پایداری دینامیکی باید پاسخ به اختلال را هم سنجید.|In both cases, dynamic stability requires a separate test of the response to perturbations.
@see:products,stability,V-RQ3,perturb-lab
::stability 16 پایداری ماده در برابر اختلال|Stability of matter under perturbations
!${guideCore[4][1]}
یک عکس ثابت پاسخ نمی‌دهد. به سامانه ضربه‌ای کوچک بزن و ببین دامنهٔ انحراف محدود می‌ماند، رشد می‌کند یا فروکش می‌کند. پایداری، بازگشت دقیق و ثابت ماندن یک مشاهده سه معیار جدا هستند.|A still image cannot answer this. Apply a small perturbation and track whether deviations stay bounded, grow or decay. Stability, exact return and an unchanging readout are distinct tests.
~Φ → Φ + δΦ
%مقیاس;سازوکار و آزمون|Scale;Mechanism and test
:ذرهٔ بنیادی;واپاشی فقط به محصولات مجاز با انرژی کافی و رعایت قوانین پایستگی ممکن است. [64]|Elementary particle;Decay requires accessible final states consistent with conservation laws. [64]
:پروتون و نوترون;نیروی قوی کوارک‌ها را مقید می‌کند. مقید بودن اجزا مانع همهٔ واپاشی‌ها نیست. [78]|Proton and neutron;The strong force binds quarks. Binding constituents does not exclude all decays. [78]
:هسته;برهم‌کنش هسته‌ای و دافعهٔ الکتریکی در انرژی بستگی مؤثرند. بعضی هسته‌ها واپاشی می‌کنند. [79]|Nucleus;Nuclear interactions and electric repulsion contribute to binding. Some nuclei decay. [79]
:اتم;انرژی جنبشی کوانتومی و جاذبهٔ کولنی به حالت مقید با انرژی کراندار از پایین می‌انجامند.|Atom;Quantum kinetic energy and Coulomb attraction allow bound states with a lower energy bound.
:مادهٔ معمولی;اصل طرد پائولی برای الکترون‌ها در پایداری مادهٔ حجیم نقش دارد. حد پایین انرژی با تعداد ذرات مقایسه می‌شود. [71]|Bulk matter;Pauli exclusion for electrons matters. Compare the energy lower bound with particle number. [71]
:تودهٔ میدان;در یک Q-ball انرژی در بار ثابت را با انرژی ذرات آزاد با همان بار مقایسه می‌کنیم. [63]|Field lump;Compare a Q-ball’s energy at fixed charge with free particles carrying the same charge. [63]
>ثابت ماندن یک حاصل‌ضرب توضیح کافی برای پایداری ماده نیست. برای تعمیم باید دینامیک و راه‌های واپاشی را معلوم کرد.|A constant product cannot by itself explain bulk stability. Generalisation requires dynamics and decay channels.
#پس از اختلال چه چیزی را ثبت کنیم؟|What should we record after a perturbation?
آیا ساختار به حالت پیشین برمی‌گردد یا در نزدیکی آن می‌ماند؟ آیا از ناحیهٔ مرکزی انرژی بیرون می‌رود؟ آیا ساختار فرو می‌پاشد یا به الگوی دیگری می‌رسد؟ منحنی پهنا، مقدار میدان در مرکز و انرژی درون یک بازه را با اجرای بدون اختلال مقایسه کن. خروج انرژی از یک بازه می‌تواند ناشی از انتشار موج باشد و به‌تنهایی واپاشی را ثابت نمی‌کند.|Does the structure return or remain nearby? Does energy leave its core? Does it disperse or settle into another pattern? Compare width, central field and energy inside a window with an unperturbed run. Energy can cross a boundary as a wave without proving decay.
@see:perturb-lab,stillness,charge,return-tests,bridge
`;

const timeGuide=`
::time 17 ماهیت بنیادی زمان|The nature of time
!${guideCore[1][1]}
آهنگ یک ساعت، مسیر تحول سامانه و پیکان زمان سه مسئلهٔ جدا هستند. می‌توان فیلمِ سقوط یک لیوان را وارونه پخش کرد. برای بازسازی واقعی باید موقعیت و تکانهٔ قطعات و اثر محیط را هم در نظر گرفت. [55] [69]|Clock rate, system trajectory and time’s arrow are distinct. A recording of a falling glass can run backwards. Physical reconstruction must also account for fragments’ positions and momenta and for the environment. [55] [69]
@atlas-time
@see:time-sign,frequency-sign,three-clocks,glass,bridge
::emergence 17 زمان برآمده و ساعت رابطه‌ای|Emergent time and relational clocks
!آیا ارتعاش برای وقوع خود به زمان نیاز دارد، یا آنچه ما زمان می‌نامیم می‌تواند از روابط میان ارتعاش‌ها و تغییر وضعیت‌های بنیادی پدید آمده باشد؟|Does oscillation require time, or could time emerge from relations among oscillations and fundamental changes of state?
@atlas-relations
در مسیر نخست زمان در معادله وارد شده است. مسیر دوم می‌پرسد با دانستن وضعیت یک زیرسامانه تا چه حد می‌توان وضعیت دیگری را تعیین کرد. [29] [54]|The first path assumes time in the equation. The second asks how much knowing one subsystem tells us about another. [29] [54]
#دو نوسانگر بدون ساعت بیرونی|Two oscillators without an external dial
در توصیف عادی، فرکانس را با شمارش چرخه در بازهٔ زمانی تعریف می‌کنیم. حالا دو فاز بازشده با مبدأ صفر و سرعت ثابت را مقایسه کن. به‌ازای هر دور A، نوسانگر B سه دور می‌زند.|Ordinarily frequency counts cycles per time interval. Compare two unwrapped phases with zero initial angles and constant rates. For every turn of A, B makes three turns.
~θ<sub>A</sub> = ω<sub>A</sub> t　　 θ<sub>B</sub> = ω<sub>B</sub> t
~θ<sub>B</sub> = (ω<sub>B</sub> / ω<sub>A</sub>) θ<sub>A</sub> = 3θ<sub>A</sub>
حذف جبری t به ما اجازه می‌دهد یک فاز را از روی دیگری پیش‌بینی کنیم. در فرض اولیه هنوز زمان داریم. برای ساختن ساعت سراسری باید مشکل تکرارِ قرائت‌ها را هم حل کنیم. [54]|Eliminating t predicts one phase from another. The original assumptions still used time. A global clock must also resolve repeated readings. [54]
#زمان شرطی|Conditional time
در مدل پیج–ووترز یک حالت کلی پایا می‌تواند بین ساعت و سامانه هم‌بستگی داشته باشد. با انتخاب یک قرائت ساعت، حالت نسبی سامانه را به دست می‌آوریم. آزمایش دو فوتونی موروا این تمایز را نمایش داد. این آزمایش منشأ زمان کیهانی را تعیین نمی‌کند. [29] [07] [52]|In Page–Wootters a stationary joint state can correlate a clock with a system. Conditioning on the clock gives the relative state. Moreva’s two-photon demonstration illustrates this distinction and leaves the origin of cosmic time open. [29] [07] [52]
~H<sub>total</sub> |Ψ⟩ = 0　　 |ψ(t)⟩<sub>S</sub> ∝ <sub>C</sub>⟨t|Ψ⟩
برای ساعت ایده‌آل با برهم‌کنش ناچیز و قید جمعی مناسب، حالت شرطی می‌تواند معادلهٔ شرودینگر را دنبال کند. در اینجا t برچسب قرائت ساعت و H زیرنویس S مولد تحول سامانه است. [29] [52]|With an ideal clock, negligible interaction and a suitable additive constraint, the conditional state can obey the Schrödinger equation. Here t labels a clock reading and H with subscript S generates system evolution. [29] [52]
~iℏ ∂|ψ(t)⟩<sub>S</sub> / ∂t = H<sub>S</sub>|ψ(t)⟩<sub>S</sub>
@see:clock-lab,priority,relational-time,photon-study,clock-correlation,V-RQ1
::phase-arrow 17 جهت فاز و پیکان زمان|Phase direction and the arrow of time
!${guideCore[2][1]}
برای N نوسانگر آزاد با نرخ‌های ثابت، فازها را در یک لحظه ثبت کن. اگر از همان لحظه همهٔ نرخ‌ها را برگردانی، مسیر قبلی در فضای فاز بازپیموده می‌شود. قرائت تناوبی یکسان می‌تواند به چند دور مختلف تعلق داشته باشد. [54]|For N free oscillators with constant rates, record their phases at one instant. Reversing all rates from that instant retraces the phase trajectory. The same periodic reading may correspond to several cycles. [54]
~θᵢ(t) = ωᵢt + φᵢ　　 S(t) = (θ₁, …, θ<sub>N</sub>)
~ωᵢ → −ωᵢ　　 θᵢ(t + Tᵢ) ≡ θᵢ(t) (mod 2π)
%کمیت;کارکرد;محدودیت|Quantity;Readout;Limit
:قرائت ساعت;فاز در یک چرخه;شمارهٔ دور مبهم است.|Clock reading;Phase within a cycle;Ambiguous cycle number
:ترتیب;توالی حالت‌ها با یک مرجع;جهت مثبت به قرارداد وابسته است.|Order;Sequence relative to a reference;Positive direction is conventional
:پیکان ترمودینامیکی;عدم تقارن آماری فرایندهای کلان;نیازمند بررسی شرایط مرزی و آنتروپی|Thermodynamic arrow;Statistical asymmetry of macroscopic processes;Boundary conditions and entropy matter
آنتروپی ترمودینامیکی به تعداد ریزحالت‌های سازگار با توصیف کلان مربوط است. تغییر جهت چرخش یک عقربه لزوماً این تعداد را کاهش نمی‌دهد. ثبت پایدار خاطرات نیز پدیده‌ای فیزیکی است. ارتباط آن با پیکان ترمودینامیکی به فرض‌های مدل حافظه وابسته است. [19] [68]|Thermodynamic entropy relates to the microscopic possibilities compatible with a macroscopic description. Reversing a clock hand need not decrease their number. Memory formation is itself physical. Its link to the thermodynamic arrow depends on assumptions about the memory. [19] [68]
%وارونگی;نشانهٔ ممکن|Reversal;Possible indicator
:یک نوسانگر;اختلاف فاز با مرجع سالم|One oscillator;Phase difference against a retained reference
:کل سامانه با ساعت بیرونی;ترتیب نمونه‌ها در ساعت مستقل|System with an external clock;Independent sample order
:سامانه با حافظهٔ دست‌نخورده;مقایسه با ردّ ذخیره‌شده|System with retained memory;Comparison with the saved record
:سامانه و همهٔ مراجع داخلی;فقط در صورت باقی ماندن یک مشاهدهٔ متمایزکننده|System and all internal references;Only if a distinguishing observation survives
:آزمون تقارن T;مقایسهٔ احتمال گذارهای متناظر در آزمایش بابر [80]|T symmetry test;Compare conjugate transition probabilities in BABAR [80]
آزمایش بابر در مزون‌های B خنثی نقض تقارن T را یافت. این نتیجه دربارهٔ احتمال گذارهای خاص است و با وارونه شدن زمان جهان یا توضیح کامل پیکان ترمودینامیکی فرق دارد. [80]|BABAR measured T violation in neutral B mesons. This concerns specific transition probabilities. It does not reverse cosmic time or fully explain the thermodynamic arrow. [80]
@see:clock-lab,entropy,arrows,V-RQ5,V-RQ6,three-clocks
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
guideChapters.push('مرور ادبیات|Literature review');
guideCore.push(['transformation','آیا تحول داخلی یک ساختار می‌تواند شرط لازم برای وجود خود آن ساختار باشد؟|Can internal dynamics be necessary for a structure to exist?']);
vibrationStudy.push(
 ['جهت فاز و بار|Phase direction and charge','آیا جهت تحول داخلی یک میدان می‌تواند علامت برخی اعداد کوانتومی را تعیین کند؟|Can internal phase evolution determine the sign of some quantum numbers?',
 'برای بار نوتر میدان اسکالر، دو جواب مزدوج را با یک قرارداد علامت مقایسه کن. تعمیم به دیگر اعداد کوانتومی نیاز به تقارن متناظر دارد. [76]|Compare conjugate scalar solutions under one sign convention. Other quantum numbers require their own symmetry analysis. [76]','ρ = 2R² θ̇','lr-phase,lr-dirac'],
 ['شرط وجود|Existence condition','آیا وجود ساختارهای موضعی پایدار نیازمند حداقل نرخ تحول فاز داخلی است؟|Do stable localized structures require a minimum internal phase rate?',
 'شرط وجود را از آزمون پایداری جدا کن. کران پایین به پتانسیل بستگی دارد. [76]|Separate existence from stability. The lower bound depends on the potential. [76]','ω₋² = min V(f)/f²','lr-limit,stability'],
 ['نزدیک صفر|Approaching zero','هنگام نزدیک‌شدن نرخ تحول داخلی به صفر، چه اتفاقی برای انرژی، بار و اندازهٔ فضایی ساختار رخ می‌دهد؟|What happens to energy, charge and spatial extent as the internal rate approaches zero?',
 'ابتدا دامنهٔ مجاز را تعیین کن. برای پارامتر آزمایشگاه، نزدیک‌ترین حد به صفر هنوز مثبت است. [76]|Determine the allowed domain first. The lab parameter gives a strictly positive lower bound on speed. [76]','β = ½ ⇒ 1/√2 < |ω| < 1','lr-limit,transformation'],
 ['مسیر تبدیل|Conversion path','آیا مسیر دینامیکی پیوسته‌ای میان دو ساختار با بارهای مخالف وجود دارد؟|Is there a continuous physical trajectory between oppositely charged structures?',
 'برای سامانهٔ بسته با بار پایسته و ناصفر، این تغییر کل بار ممنوع است. در یک ناحیهٔ باز باید شار مرزی را حساب کرد. [62]|A closed system with conserved nonzero charge cannot reverse its total charge. An open region requires boundary flux accounting. [62]','ΔQ = −2Qᵢ','transformation,lr-swap'],
 ['بازتوزیع و هویت|Redistribution and identity','آیا تغییر هویت مشاهده‌شده می‌تواند حاصل بازتوزیع کمیت‌های پایسته باشد؟|Can redistribution of conserved quantities mimic a change of identity?',
 'در شبیه‌سازی منتشرشده علامت بار یک ناحیه را با کل میدان مقایسه کن. معیار هویت ذره را جدا تعریف کن. [62] [81]|Compare regional and whole-field charge in the published simulation. Define particle identity separately. [62] [81]','Q = Q₁ + Q₂','lr-swap,lr-life'],
 ['انرژی و تمایز|Energy and distinction','تحت چه شرایطی ساختاری می‌تواند با حفظ انرژی ویژگی‌های هویتی خود را تغییر دهد؟|Under what conditions can identity change while energy stays fixed?',
 'برابری انرژی دو پاسخ را با پایستگی انرژی در طول یک مسیر مقایسه کن. این دو شرط متفاوت‌اند. [76]|Compare equal endpoint energies with conservation along an actual trajectory. These are distinct conditions. [76]','E(ω) = E(−ω)','lr-phase,transformation'],
 ['مرز تعمیم|Limits of analogy','آیا می‌توان رفتار میدان‌های اسکالر مختلط را در چارچوبی دقیق با رفتار میدان‌های فرمیونی مرتبط کرد؟|How can complex scalar and fermionic fields be compared rigorously?',
 'مولد تقارن و عملگر بار را در هر نظریه مشخص کن و آمار فرمیونی را لحاظ کن. [82]|Identify each symmetry generator and charge operator and account for fermionic statistics. [82]','Qₑ = e(Nₑ₊ − Nₑ₋)','lr-dirac,particle-modes']
);
const phaseTwo=[
 ['zero','فرکانس صفر و مرز پایداری|Zero frequency and stability','stability','تحلیل دقیق|Exact solutions','9,10',
 'آیا با کند کردن چرخش داخلی، تودهٔ میدان تا فرکانس صفر پایدار می‌ماند؟|Does a field lump stay stable as its internal rotation slows toward zero?',
 'در مدل یک‌بعدی، پتانسیل تعیین می‌کند کدام پاسخ‌ها وجود دارند. شیب منحنی بار روی شاخهٔ مثبت برای سنجش پایداری کلاسیک به کار می‌رود. در اینجا f اندازهٔ میدان و β ضریب جملهٔ درجهٔ شش است (Bowcock et al., 2009, Eqs. 2.11–2.22).|In one dimension the potential sets the domain of solutions. The charge slope on the positive branch tests classical stability. Here f is the field magnitude and β the sextic coefficient (Bowcock et al., 2009, Eqs. 2.11–2.22).',
 'V(f) = f² − f⁴ + βf⁶　　 dQ/dω < 0',
 `%مدل;بازهٔ وجود برای ω مثبت;پایداری در مدل|Model;Positive branch;Stability in this model
:β = ½;۱/√۲ تا ۱، بدون دو سر;با نزدیک شدن به کران پایین، انرژی و بار نامحدود رشد می‌کنند و شیب بار منفی است.|β = ½;1/√2 < ω < 1;Energy and charge diverge near the lower bound and the charge slope is negative.
:β = 0;صفر تا ۱، بدون دو سر;فقط بالاتر از ۱/√۲ معیار شیب برقرار است.|β = 0;0 < ω < 1;Only ω > 1/√2 passes the slope test.
#وقتی β صفر است|When β is zero
~Q = 4ω√(1 − ω²)　　 dQ/dω = 4(1 − 2ω²)/√(1 − ω²)
~κ = √(1 − ω²)　　 f(x) = κ sech(κx)　　 E = 4κ(1 + 2ω²)/3
با قرار دادن حد ω به سوی صفر در معادلات ۲٫۱۹ و ۲٫۲۰، در واحدهای بی‌بُعد مقاله، بار به صفر، انرژی به چهار سوم و نمایه به تابع سکنت هذلولوی میل می‌کند. این حد ریاضی نمونه‌ای از باقی ماندن یک نمایهٔ ناپایدار با انرژی غیرصفر است.|Taking ω toward zero in Eqs. 2.19–2.20 gives zero limiting charge, energy 4/3 and a hyperbolic secant profile in the paper’s dimensionless units. This mathematical limit illustrates an unstable profile with nonzero energy.
در مدل اول اصلاً به این حد نمی‌رسیم (Bowcock et al., 2009, Section 2.1).|The first model cannot reach that limit (Bowcock et al., 2009, Section 2.1).`,
 'مقایسهٔ خانوادهٔ پاسخ‌ها سرنوشت یک تودهٔ واقعی تحت تحریک را تعیین نمی‌کند. تغییر ω در این جدول معمولاً بار کل را هم تغییر می‌دهد.|A family of solutions cannot predict the fate of a driven lump. Varying ω across the table generally varies total charge too.','76'],
 ['ground','انرژی نقطهٔ صفر|Zero-point energy','stillness','نظریه و اندازه‌گیری|Theory and measurement','10,15',
 'آیا حذف برانگیختگی‌ها یعنی فرکانس نوسانگر صفر شده است؟|Does removing excitations set the oscillator frequency to zero?',
 'در نوسانگر هماهنگ، n تعداد کوانتوم‌های برانگیختگی است. ω را جرم m و سختی فنر k تعیین می‌کنند. در حالت پایه n صفر است ولی چاه پتانسیل هنوز وجود دارد (Fitzpatrick, n.d.).|In a harmonic oscillator n counts excitations. Mass m and stiffness k set ω. The ground state has n equal to zero while confinement remains (Fitzpatrick, n.d.).',
 'ω = √(k/m)　　 Eₙ = ℏω(n + ½)　　 E₀ = ℏω/2',
 `~⟨x⟩₀ = 0　　 (Δx)₀² = ℏ/(2mω)
برای نوسانگرِ با مرکز صفر، میانگین مکان ثابت است و اندازه‌گیری‌های تکراری روی حالت‌های یکسان پراکندگی دارند. این پراکندگی مسیر رفت‌وبرگشت کلاسیکی را مشخص نمی‌کند.|For a centered oscillator the mean position stays fixed while repeated measurements on identically prepared states have a spread. This spread does not specify a classical trajectory.
#اندازه‌گیری با نور|Optical measurement
پژوهشگران مُد مکانیکی ۳٫۹۹ گیگاهرتزی را سرد کردند و عدم تقارن دو نوار جانبی نور کاوشگر را سنجیدند. این عدم تقارن به سهم نوسانات نقطهٔ صفر در نویز جابه‌جایی حساس بود. میانگین تعداد فونون‌ها ۲٫۶ با عدم قطعیت ۰٫۲ گزارش شد (Safavi-Naeini et al., 2012).|Researchers cooled a 3.99 GHz mechanical mode and compared the probe’s two optical sidebands. Their asymmetry probed the zero-point contribution to displacement noise. Mean occupancy was 2.6 ± 0.2 phonons (Safavi-Naeini et al., 2012).
%عملیات;چه تغییر می‌کند؟|Operation;What changes?
:سرد کردن در ω ثابت;میانگین تعداد فونون‌ها کاهش می‌یابد.|Cooling at fixed ω;Mean phonon occupation falls.
:کاهش k تا صفر در جرم ثابت;قید مکانی برداشته می‌شود و پهنای حالت پایه در حد صفر رشد نامحدود دارد.|Taking k to zero at fixed mass;Confinement disappears and the limiting ground-state width diverges.`,
 'نمونه نزدیک حالت پایه بود. در ω دقیقاً صفر، مدل ذرهٔ آزاد روی خط کامل حالت پایهٔ نرمال‌پذیر ندارد. از این آزمایش نمی‌توان دربارهٔ از بین رفتن یک ذرهٔ بنیادی نتیجه گرفت.|The mode was near its ground state. At exactly zero frequency a free particle on the full line lacks a normalizable ground state. The measurement cannot establish disappearance of an elementary particle.','48 83'],
 ['noether','قضیهٔ نوتر و منشأ پایستگی بار|Noether’s theorem and charge conservation','charge','قضیه و کاربرد|Theorem and application','8,11',
 'اگر جهت فاز علامت بار را تعیین می‌کند، چرا نمی‌توان آن را آزادانه وارونه کرد؟|If phase rotation sets the sign of charge, why can it not be freely reversed?',
 'قضیهٔ اول نوتر برای تقارن پیوستهٔ کنش با پارامترهای ثابت، روی جواب‌های معادلات حرکت قانون بقا می‌دهد. در تقارن فاز سراسری، همهٔ نقاط میدان به اندازهٔ یک زاویهٔ یکسان تغییر فاز می‌دهند (Noether, 1918/1971, Theorem I).|Noether’s first theorem relates a continuous finite-parameter symmetry of the action to conservation on solutions. A global phase shift turns every field value by the same constant angle (Noether, 1918/1971, Theorem I).',
 'Φ → e<sup>iα</sup>Φ　　 ∂ₜρ + ∇·j = 0　　 Q = ∫ρ d³x',
 `در مدل میدان مختلط، افزودن زاویهٔ ثابت α نرخ فاز را تغییر نمی‌دهد. ولی مزدوج‌گیری میدان، نرخ را وارونه می‌کند و جواب دیگری با بار مخالف می‌دهد (Bowcock et al., 2009, Eqs. 2.1–2.4).|In the complex field model a constant shift α leaves the phase rate unchanged. Conjugation reverses that rate and gives a different solution with opposite charge (Bowcock et al., 2009, Eqs. 2.1–2.4).
~θ → θ + α ⇒ θ̇ → θ̇　　 Φ → Φ* ⇒ θ̇ → −θ̇`,
 'اگر شار خالص از مرز صفر باشد، بار کل ثابت است. تعویض دو جواب روی کاغذ تحول مجاز یک سامانهٔ بسته را نشان نمی‌دهد.|Zero net boundary flux fixes total charge. Switching solutions on paper does not specify a closed-system trajectory.','76 84'],
 ['zitter','ریزجنبش دیراک و تداخل|Zitterbewegung and interference','particle-modes','شبیه‌سازی کوانتومی با یون|Trapped-ion quantum simulation','7,14',
 'آیا ریزجنبش در هر حالت دیراکی دیده می‌شود؟|Does every Dirac state exhibit trembling motion?',
 'در شبیه‌ساز تک‌یونی، دو تراز داخلی یون نقش مؤلفه‌های اسپینور و حرکت یون نقش حرکت ذره را بازی کردند. صورت یک‌بعدی همیلتونی مؤثر با سرعت و جرم قابل تنظیم چنین است (Gerritsma et al., 2010).|Two internal ion levels represented spinor components and ion motion represented particle motion. The effective one-dimensional Hamiltonian has adjustable speed and mass parameters (Gerritsma et al., 2010).',
 'H = c<sub>eff</sub> p σₓ + m<sub>eff</sub> c<sub>eff</sub>² σ<sub>z</sub>',
 `ماتریس‌های پائولی روی دو مؤلفهٔ داخلی عمل می‌کنند. وقتی دو بخش انرژی مثبت و منفی بستهٔ موج هم‌پوشانی داشتند، میانگین مکان نوسان کرد. با جدا شدن آن‌ها این اثر کاهش یافت. در حالت آماده‌شده روی شاخهٔ منفی ریزجنبش دیده نشد (Gerritsma et al., 2010, Figs. 2–3).|Pauli matrices act on the two internal components. Overlapping positive and negative energy components produced oscillations of mean position. Separation reduced the effect. A prepared negative-branch state showed no trembling (Gerritsma et al., 2010, Figs. 2–3).`,
 'کمیت اندازه‌گیری‌شده مکان یون در شبیه‌ساز بود. این نتیجه مدرک مشاهدهٔ مستقیم مسیر داخلی الکترون آزاد نیست.|The measured position belonged to the simulated system’s ion. This does not directly resolve internal motion of a free electron.','85'],
 ['solitons','سولیتون‌ها و تصحیحات کوانتومی|Solitons and quantum corrections','stability','شبیه‌سازی تقریبی|Approximate simulation','9,12',
 'وقتی نوسانات کوانتومی را وارد مدل می‌کنیم، بار توده کجا می‌رود؟|Where does the lump’s charge go when quantum fluctuations are included?',
 'در تقریب هارتری ناهمگن، پژوهشگران میدان میانگین و مُدهای کوانتومی را با هم دنبال کردند. تجزیهٔ زیر نمادگذاری توضیحی برای جدا کردن میانگین و نوسان پیرامون آن است (Xie et al., 2024).|An inhomogeneous Hartree calculation followed the mean field and quantum modes together. This notation illustrates the split into a mean and fluctuations around it (Xie et al., 2024).',
 'Φ̂ = ⟨Φ̂⟩ + δΦ̂　　 ⟨δΦ̂⟩ = 0',
 `در محاسبات مقاله بار میان میدان میانگین و مُدهای کوانتومی مبادله شد. تصحیحات کوانتومی بسامد جابه‌جایی بار ساختار مرکب را تغییر دادند و برخوردها معمولاً تبادل تناوبی را تضعیف کردند (Xie et al., 2024).|The calculation showed charge exchange between mean field and quantum modes. Corrections changed the swapping frequency of composites and collisions tended to suppress periodic exchange (Xie et al., 2024).`,
 'بر پایهٔ چکیدهٔ ناشر. تقریب هارتری حل دقیق تمام اثرهای کوانتومی نیست. بار میدان میانگین به‌تنهایی برای حساب بار کل کافی نیست.|Based on the publisher abstract. Hartree is approximate. Mean-field charge alone cannot account for total charge.','86'],
 ['cpt','تقارن ماده و پادماده در تلهٔ پنینگ|Matter and antimatter in a Penning trap','charge','اندازه‌گیری مستقیم|Precision measurement','7,13',
 'آیا نسبت بار به جرم پروتون و پادپروتون از نظر اندازه متفاوت است؟|Do proton and antiproton charge-to-mass ratios differ in magnitude?',
 'میدان مغناطیسی B مسیر بار را خم می‌کند. در حالت ایده‌آل، اندازهٔ بسامد زاویه‌ای سیکلوترونی به اندازهٔ نسبت بار به جرم وابسته است. گروه BASE از طیف‌سنجی تله‌های پنینگ سرد برای مقایسه استفاده کرد (Borchert et al., 2022).|A magnetic field B bends a charged trajectory. The ideal cyclotron angular speed depends on the magnitude of charge divided by mass. BASE used cryogenic Penning-trap spectroscopy for the comparison (Borchert et al., 2022).',
 'ω<sub>c</sub> = |q| B / m　　 R = −(q/m)<sub>p̄</sub> / (q/m)<sub>p</sub>',
 `با این قرارداد، برابری اندازه‌ها و مخالفت علامت‌ها به R برابر یک می‌انجامد. نتیجه با این مقدار سازگار بود. عدم قطعیت نسبی گزارش‌شده ۱۶ قسمت در تریلیون بود (Borchert et al., 2022).|With this sign convention equal magnitudes and opposite signs predict R equal to one. The comparison was consistent with this value at a reported fractional uncertainty of 16 parts per trillion (Borchert et al., 2022).`,
 'بر پایهٔ گزارش ناشر و چکیده. عدد ۱۶ اندازهٔ عدم قطعیت است. میدان خارجی حرکت مداری را تعیین می‌کند و آزمایش دربارهٔ منشأ درونی بار داوری نمی‌کند.|Based on the abstract and publisher summary. The 16 parts describe uncertainty. The external field governs orbital motion and the comparison does not identify the origin of charge.','87'],
 ['emergent','شبه‌ذرات برآمده در یخ اسپینی|Emergent quasiparticles in spin ice','particle-modes','مدل نظری مادهٔ چگال|Condensed matter theory','7,16',
 'چطور آرایش جمعی می‌تواند رفتاری ذره‌مانند با بار مؤثر ایجاد کند؟|How can collective ordering produce particle-like behaviour with an effective charge?',
 'در یخ اسپینی، جهت‌های مغناطیسی روی چهاروجهی‌ها قرار دارند. در آرایش کم‌انرژی دو جهت به داخل و دو جهت به بیرون‌اند. وارونگی یک اسپین مشترک دو نقص با علامت مخالف می‌سازد (Castelnovo et al., 2008, Eq. 3).|Spin ice consists of tetrahedra with magnetic moments. A low-energy configuration has two pointing in and two out. Reversing one shared spin creates oppositely signed defects (Castelnovo et al., 2008, Eq. 3).',
 'Q = ±2μ/a<sub>d</sub>',
 `%چهاروجهی;تعداد رو به داخل;تعداد رو به بیرون;بار مؤثر|Tetrahedron;In;Out;Effective charge
:پیش از وارونگی;۲;۲;صفر|Before flip;2;2;Zero
:همسایهٔ اول پس از وارونگی;۳;۱;یک علامت|First neighbour after flip;3;1;One sign
:همسایهٔ دوم پس از وارونگی;۱;۳;علامت مخالف|Second neighbour after flip;1;3;Opposite sign
در این مدل μ اندازهٔ گشتاور مغناطیسی و a با زیرنویس d فاصلهٔ مرکزهای دو چهاروجهی همسایه است. با وارونگی‌های بعدی می‌توان دو نقص را از هم دور کرد (Castelnovo et al., 2008).|Here μ is the magnetic moment magnitude and a with subscript d is the spacing of adjacent tetrahedron centres. Additional flips can separate the defects (Castelnovo et al., 2008).`,
 'بار مؤثر مغناطیسی درون ماده تعریف می‌شود. این مثال برای بررسی برآمدگی مفید است و منشأ الکترون را تعیین نمی‌کند.|The effective magnetic charge is defined within the material. This example of emergence does not establish the origin of electrons.','88']
];
guideCore.push(['stop-thought','آیا ارتعاش ویژگی یک موجودیت است یا خودِ موجودیت حاصل ارتعاش است؟|Is oscillation a property of an entity or can it constitute the entity?']);
vibrationStudy.push(
 ['توقف و حالت پایه|Stopping and the ground state',phaseTwo[1][5],'مقدار میانگین، پراکندگی و فاصلهٔ ترازها را جدا ثبت کن. [48] [83]|Distinguish the mean, spread and level spacing. [48] [83]','E₁ − E₀ = ℏω','lr-ground,lr-zero,stop-thought'],
 ['هویت جمعی|Collective identity',phaseTwo[6][5],'یک اسپین را روی دو چهاروجهی همسایه دنبال کن و بار مؤثر هر دو را حساب کن. [88]|Track a shared spin and account for both effective charges. [88]','Q₁ + Q₂ = 0','lr-emergent,stop-thought'],
 ['هم‌پوشانی|Overlap','تحت چه شرایطی دو ساختار با جهت تحول مخالف پس از هم‌پوشانی باقی می‌مانند؟|When can oppositely rotating structures persist after overlap?','فاز نسبی، فاصله، پتانسیل و تابش خروجی را مشخص کن. [62] [81]|Specify relative phase, separation, potential and outgoing radiation. [62] [81]','Qₜₒₜ = Q₁ + Q₂','lr-swap,lr-solitons,stop-thought'],
 ['نبود تغییر|Absence of change','اگر هیچ تغییر قابل ثبت نباشد، چگونه می‌توان گذشت زمان را از درون سامانه تشخیص داد؟|If no change can be recorded, how could an internal observer detect elapsed time?','ثابت بودن یک مشاهده‌پذیر را از ثابت بودن همهٔ هم‌بستگی‌ها جدا کن.|Distinguish one stationary observable from stationary correlations across the system.','Δθ = 0 (mod 2π)','stop-thought,emergence,clock-lab']
);
const twoLang=(a,b)=>[0,1].map(i=>a.split('|')[i]+b.split('|')[i]).join('|');
const phaseTwoIndex=phaseTwo.map(([id,t,,kind,q])=>':'+[0,1].map(i=>'[[lr-'+id+'/'+t.split('|')[i]+']];'+q.split(',').map(n=>'V-RQ'+n).join(' · ')+';'+kind.split('|')[i]).join('|')).join('\n');
const phaseTwoText=phaseTwo.map(([id,title,path,kind,q,question,lead,equation,body,limit,refs])=>{
 const links=q.split(',').map(n=>'[[V-RQ'+n+'/V-RQ'+n+']]').join(' · ');
 const pathText={'charge':'بار و پادماده|Charge and antimatter','stability':'پایداری ماده|Stability','stillness':'سکون ظاهری|Apparent stillness','particle-modes':'هویت ذره|Particle identity'}[path];
 const meta=[0,1].map(i=>['[[matter/'+['ماهیت بنیادی ماده','Nature of matter'][i]+']]','[['+path+'/'+pathText.split('|')[i]+']]',kind.split('|')[i],links].join(' · ')).join('|');
 return ['::lr-'+id+' 21 '+title,meta,'!'+question,lead,'~'+equation,body,'>'+twoLang('دامنهٔ نتیجه · |Scope · ',limit),'@see:literature,stop-thought,'+(id==='ground'?'lr-zero':id==='zero'?'lr-limit':'lr-ground'),'@apa:'+refs].join('\n')
}).join('\n');
const labGuide=`
::lab 19 آزمایشگاه FSR|FSR laboratory
از یک آزمایش شروع کن. ابتدا پیش‌بینی کن کدام کمیت ثابت می‌ماند، یک پارامتر را تغییر بده و پیش‌بینی را با مشاهده مقایسه کن. نمودارها محاسبهٔ مدل‌اند و دادهٔ آزمایشگاهی نیستند.|Predict what stays fixed, change one parameter and compare your prediction to the readout. These charts calculate model outputs, not experimental measurements.
@atlas-labs
::field-lab 19 میدان مختلط و بار Q-ball|Complex field and Q-ball charge
نمایهٔ یک تودهٔ ساکن را در یک بُعد فضا بررسی کن. در نمودار بالا خط‌های انرژی دو پاسخ دقیقاً منطبق‌اند. در نمودار پایین، بارشان در هر نقطه علامت مخالف دارد. نشانگر را از مرکز به لبه ببر و اندازهٔ بسامد را تغییر بده. [76]|Inspect a stationary lump in one spatial dimension. The two energy curves coincide above. Charge densities below have opposite signs at every point. Move the marker away from the centre and vary the frequency magnitude. [76]
@atlas-field
#بازسازی پاسخ تحلیلی|Reproducing the analytic solution
از روابط ۲٫۸ و ۲٫۱۱ تا ۲٫۱۷ مقالهٔ بوکاک، فاستر و ساتکلیف با β = ½ و واحدهای بی‌بُعد استفاده می‌کنیم. اندازهٔ نرخ چرخش بین ۱/√۲ و ۱ است. f در این صفحه نمایهٔ میدان است. [76]|We use Eqs. 2.8 and 2.11–2.17 of Bowcock, Foster and Sutcliffe with β = ½ in dimensionless units. The rotation speed lies between 1/√2 and 1. Here f is the field profile. [76]
~V(f) = f² − f⁴ + ½f⁶　　 κ = √(1 − ω²)
~f²(x) = 2κ² / [1 + √(1 − 2κ²) cosh(2κx)]
~Φ = f(x)e<sup>iωt</sup>　　 (df/dx)² = V(f) − ω²f²
~ℰ(x) = 2V(f)　　 ρ<sub>Q</sub>(x) = 2ωf²
چگالی مقدار در یک نقطه است. اعداد E و Q در جدول از انتگرال تحلیلی روی کل خط به دست می‌آیند. محدودهٔ نمودار فقط بخشی از خط است. مقایسهٔ دو جواب در اینجا به معنی اجرای فرایند تبدیل نیست.|Density is local. E and Q in the table use analytic integrals over the entire line. The plot displays only a window. Comparing two solutions does not implement a conversion.
@see:matter-result,charge,perturb-lab,phase-lab
::perturb-lab 19 پاسخ میدان به اختلال|Perturbing the field
در لحظهٔ آغاز، تودهٔ میدان را کمی پهن یا باریک می‌کنیم و سرعت چرخش اولیه را طوری تنظیم می‌کنیم که بار کل در مدل پیوسته حفظ شود. خط پیوسته اجرای مرجع و خط‌چین اجرای دگرگون‌شده است. این آزمایش عددی FSR بر معادلهٔ میدان مقالهٔ [76] تکیه دارد.|At the start we stretch or compress the field profile and adjust its initial rotation rate to preserve total charge in the continuum model. The solid curve is the reference and the dashed curve is the perturbed run. This FSR simulation uses the field equation from [76].
@atlas-perturb
#روش و محدودیت‌ها|Method and limits
برای هر دو اجرا مدل یک‌بعدی آزمایش میدان را با ω = 0.8 به کار می‌بریم. λ ضریب تغییر پهناست. در انتگرال بار، عامل λ ناشی از کشیدگی با ضریب ۱/λ در سرعت خنثی می‌شود.|Both runs use the one-dimensional field model at ω = 0.8. Stretching the width by λ adds a factor λ to the charge integral, cancelled by dividing the angular rate by λ.
~Φ(x,0) = f(x/λ)　　 Φ̇(x,0) = i(ω/λ)Φ(x,0)
~Φ̈ = ∂²Φ/∂x² − (1 − 2|Φ|² + 1.5|Φ|⁴)Φ
معادله را با تفاضل مرکزی فضایی و روش ورلهٔ سرعتی روی بازهٔ منفی ۳۲ تا ۳۲ با دو سر صفر حل می‌کنیم. فاصلهٔ شبکه ۰٫۱ و گام زمانی ۰٫۰۴ است. پهنا ریشهٔ میانگین وزن‌دار x² با وزن مربع اندازهٔ میدان است. سهم انرژی مرکزی در بازهٔ منفی ۴ تا ۴ محاسبه می‌شود.|The solver uses centred spatial differences and velocity Verlet on [−32,32] with zero endpoints, grid spacing 0.1 and time step 0.04. Width is the root mean square of x weighted by squared field magnitude. Core energy fraction uses the interval [−4,4].
>پهنای پایان بازه، بیشترین انحراف پهنا و خطای نسبی انرژی را کنار هم بخوان. بازهٔ کوتاه نمی‌تواند پایداری دائمی یا رفتار مادهٔ واقعی را اثبات کند. برای آزمون P2 آستانهٔ مجاز را پیش از اجرا تعیین کن.|Compare final width, peak relative width deviation and relative energy drift. A short run cannot demonstrate permanent stability or the behaviour of real matter. Choose the P2 tolerance before running.
@see:stability,field-lab,v-proposals
::flavour-lab 19 آزمایش نوسان دو طعم نوترینو|Two-flavour neutrino oscillations
فرض کن نوترینو با طعم α تولید شده است. در مدلِ دو طعم در خلأ، دو احتمال آشکارسازی همواره مجموع یک دارند. فاصله و زاویهٔ اختلاط را عوض کن. یک بار زاویه را صفر بگذار و یک بار به ۴۵ درجه برسان. [66] [77]|Start with a neutrino produced in flavour α. In this two-flavour vacuum model the two detection probabilities sum to one. Change distance and mixing angle. Compare zero mixing with 45° mixing. [66] [77]
@atlas-flavour
#از فرمول تا نمودار|From equation to chart
~u = 1.267 Δm² L / E　　 P(α → β) = sin²(2θ) sin² u
~P(α → α) = 1 − P(α → β)
برای این ضریب عددی، L بر حسب کیلومتر، E بر حسب گیگاالکترون‌ولت و اختلاف مربع جرم بر حسب eV² در قرارداد متداول است. در این مثال Δm² را برابر ۰٫۰۰۲۵ انتخاب کرده‌ایم. نمودار فقط یک تقریب آموزشی است. سه طعم واقعی و اثر عبور از ماده را هم‌زمان شبیه‌سازی نمی‌کند. [77]|Here L is in km, E in GeV and the squared mass splitting in the usual eV² convention. We choose Δm² = 0.0025 for illustration. The plot omits the full three-flavour dynamics and matter effects. [77]
@see:particle-mixing,identity-tests,matter-result
::echo-lab 19 پژواک کوانتومی و خطای بازگشت|Quantum echo and reversal error
یک سامانهٔ دو‌ترازی را با سهم برابر از دو حالت انرژی آماده کن. بعد از زمان t تلاش کن تحول را برای همان مدت معکوس کنی. اگر اختلاف بسامد زاویه‌ای دو تراز در مسیر برگشت به اندازهٔ δ خطا داشته باشد، چه مقدار از حالت اولیه بازیابی می‌شود؟ [69]|Prepare an equal superposition of two energy levels. After time t try to undo the evolution for the same duration. How well does the initial state return if the reverse evolution has an angular splitting error δ? [69]
@atlas-echo
#پاسخ این مدل ساده|This model’s prediction
~|ψ₀⟩ = (|0⟩ + |1⟩)/√2
~M(t) = |(1 + e<sup>iδt</sup>)/2|² = cos²(δt/2)
دو مولد را در یک پایه قطری فرض کرده‌ایم. فقط فاز نسبی خطا دارد. در δt برابر π، هم‌پوشانی صفر و در ۲π دوباره یک می‌شود. در حالت دوم، حتی با وجود خطای غیرصفر بازگشت کامل می‌بینیم. یک نقطهٔ پایانی بازپیمایی کل مسیر را ثابت نمی‌کند.|Both generators are diagonal in the same basis and only relative phase is imperfect. At δt = π the overlap vanishes. At 2π it returns to one despite nonzero error. An endpoint alone cannot certify the entire path.
>این یک محاسبهٔ دوترازی است. در سامانهٔ چندجسمی، هم‌بستگی با محیط، اتلاف و حساسیت به خطا می‌توانند بازیابی را محدود کنند. [24] [69]|This is a two-level calculation. Many-body echoes can be limited by environmental correlations, losses and sensitivity to errors. [24] [69]
@see:V-RQ2,reversal-tests,return-tests
::clock-lab 19 خواندن یک ساعت از روی ساعت دیگر|Reading one clock from another
فرض کن در هر دور A، ساعت B سه دور می‌زند. یک دور کامل به A اضافه کن. حالا نسبت را روی ۱٫۵ بگذار و دوباره امتحان کن. با یک قرائت یکسان از A همیشه همان وضعیت B به دست نمی‌آید. [54]|Suppose B makes three turns per turn of A. Add a full cycle of A. Now set the ratio to 1.5 and try again. Identical readings of A need not give the same state of B. [54]
@atlas-relative
~θ<sub>B</sub> = r(θ<sub>A</sub> + 2πn)　 (mod 2π)　　 r = ω<sub>B</sub>/ω<sub>A</sub>
قرائت A در یک دور است و n تعداد دورهای کامل قبلی است. با فاز آغازین صفر و نسبت صحیح، ابهام یک دور A در قرائت تناوبی B دیده نمی‌شود. اگر نسبت ۳/۲ باشد، یک بیت برای زوج یا فرد بودن n کافی است. این محاسبه به فرض نرخ ثابت و قرائت کامل فاز متکی است.|A gives a within-cycle phase and n counts completed cycles. At zero initial phase and an integer ratio, a missing turn of A leaves B’s wrapped phase unchanged. At ratio 3/2 a single parity bit is enough. This calculation assumes constant rates and full phase readout.
@see:emergence,periodic-clocks,cycle-memory,V-RQ1,V-RQ5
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
~Ψ(t) = X(t) + iY(t)
~X = A cos(ωt)　　 Y = A sin(ωt)
~R² = X² + Y²　　 J = XẎ − YẊ = A²ω
~E = (Ẋ² + Ẏ² + ω²R²)/2 = A²ω²
@atlas-rotate
>این مدل یک نوسانگر کلاسیک در واحدهای قراردادی است. J تکانهٔ زاویه‌ای است. شباهت شکل آن به بار نوتر برای شناسایی آن با بار الکترون کافی نیست.|This is a classical oscillator in model units. J is angular momentum. Its form resembles a Noether charge but does not identify it as electron charge.
در تنظیم اولیه A = 2 و اندازهٔ ω برابر ۳ است. در هر دو جهت R² = 4 و E = 36 می‌ماند. J از ۱۲ به منفی ۱۲ می‌رسد. در میدان صفحهٔ بعد، نقش کمیت جهت‌دار را بار یک تقارن داخلی بازی می‌کند.|At the defaults A = 2 and angular speed 3, both directions give R² = 4 and E = 36. J changes from 12 to −12. In the field example the directional quantity is a charge associated with internal symmetry.
@see:field-lab,identity-tests,charge,stillness,V-RQ7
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
پرسش‌های ۸ تا ۱۸ پیشنهادهای تازهٔ دستیار در [[literature/مرور ادبیات]] هستند و برای بررسی مطرح شده‌اند.|Questions 8–18 are assistant proposals arising from the [[literature/literature review]].
@atlas-rqs
@see:literature,transformation,identity-tests,reading-path
@see:all-questions,v-proposals,hypotheses
${vibrationStudy.map(([label,q,body,formula,related],i)=>`::V-RQ${i+1} 20 V-RQ${i+1} · ${label.replace('|','|V-RQ'+(i+1)+' · ')}
!${q}
${i===6?'@see:identity-tests,matter-result':i===1?'@see:echo-lab':i===0||i===4?'@see:clock-lab':''}
#ارزیابی و روش آزمون|Assessment and test
${body}
~${formula}
@see:${[...new Set([...related.split(','),...phaseTwo.filter(r=>r[4].split(',').includes(String(i+1))).map(r=>'lr-'+r[0]),'v-questions','v-proposals'])].join(',')}`).join('\n')}
::reading-path 20 ده منبع برای مطالعهٔ مرحله‌ای|A ten-source reading path
این ترتیب برای پیگیری سؤال هویت ذره پیشنهاد شده است. شمارهٔ ردیف اولویت مطالعه است و عدد داخل کروشه شناسهٔ ثابت منبع است. برای هر مطالعه، ادعای قابل‌بررسی را از روش و محدودیت آن جدا کن.|This order follows the particle identity question. Row numbers give reading priority and bracketed numbers identify sources. For each work separate the claim from its method and limits.
@atlas-priority
در کنار منبع دوم، معادله‌های ۲٫۱۵ تا ۲٫۱۷ منبع [76] را با [[field-lab/نمودار میدان]] مقایسه کن. مقالهٔ نخست دربارهٔ جابه‌جایی محلی بار است و مقالهٔ آزمایشگاه دو جواب منفرد را توصیف می‌کند.|Alongside the second source, compare Eqs. 2.15–2.17 of [76] with the [[field-lab/field plot]]. The first paper concerns local charge swapping, whereas the laboratory compares individual solutions.
@see:sources,matter-result,research,v-questions
::v-proposals 20 فرضیه‌های پیشنهادی و معیار رد|Proposed hypotheses and rejection criteria
این پیشنهادهای دستیار برای طراحی آزمون‌اند. شناسه‌های آزمایشی P مستقل از فرضیه‌های اصلی FSR، مجموعه‌های V-H و ST-H و فهرست TRSI هستند. نتیجه‌های جبری هر مدل را از تعمیم فیزیکی آن جدا می‌کنیم.|These assistant proposals guide testing. The provisional P labels are separate from FSR, V-H, ST-H and TRSI. Model identities and physical generalisations require different evidence.
#P1 · جهت داخلی و بار|P1 · Internal orientation and charge
فرضیهٔ اکتشافی این است که در یک سامانهٔ فیزیکی با دو مؤلفهٔ قابل‌اندازه‌گیری، علامت چرخش بتواند علامت بارِ مستقل اندازه‌گیری‌شده را پیش‌بینی کند. قرارداد جهت و مدل را پیشاپیش مشخص کن. اگر برای حالت‌های مزدوج با انرژی برابر علامت بار عوض نشود، این شناسایی برای آن سامانه رد می‌شود. رابطهٔ مدل اسکالر به‌تنهایی آزمون تجربی نیست. [61] [62]|A two-component physical system’s rotation sense might predict the sign of an independently measured charge. Fix the orientation convention and model first. Equal-energy conjugate states without opposite charges would refute the identification for that system. The scalar identity alone is not an experiment. [61] [62]
#مرز فرضیهٔ ماده و پادماده|Scope of the antimatter hypothesis
ممکن است جهت تحول یک درجهٔ آزادی داخلی در تشخیص ذره و پادذره نقش داشته باشد. این تفسیر گسترده‌ترِ P1 است. در میدان اسکالر، تعریف بار از پیش به چرخش فاز وابسته است. برای آزمون مستقل باید از یک برهم‌کنشِ جداگانه علامت بار را بخوانیم و در مدل فرمیونی نیز پیش‌بینی متمایز به دست آوریم. [61] [64]|Internal orientation might help distinguish particle from antiparticle. This is the broader reading of P1. In the scalar model the definition of charge already uses phase rotation. An independent test needs a separate interaction to read charge and a distinguishing prediction for a fermionic model. [61] [64]
@see:V-RQ7,identity-tests,matter-result,field-lab,charge,phase-lab
#P2 · پایداری یک الگو|P2 · Pattern stability
در یک مدل میدان منتخب پیش‌بینی می‌کنیم الگوی موضعی در بار ثابت پس از اغتشاش کوچک پابرجا بماند. دامنهٔ اختلال، زمان مشاهده و حد تغییر پهنا را پیش از اجرا تعیین کن. رشد انحراف فراتر از آن حد، ادعای پایداری در این دامنه را نقض می‌کند. [63]|In a chosen field model, predict that a localised pattern persists after a small charge-preserving perturbation. Prespecify perturbation size, duration and width tolerance. Growth beyond the bound rejects stability in that regime. [63]
@see:V-RQ3,stability,perturb-lab
#P3 · جهت و ثبت داده|P3 · Direction and records
در مدل سه نوسانگر، افزودن رکورد جهت‌دار باید تشخیص مسیر اصلی از معکوس را در نمونه‌های جدید نسبت به ورودیِ فقط نسبت‌ها بهتر کند. برچسب‌های متوازن و خط مبنای ۵۰ درصد را به کار ببر. اگر بهبود قابل اتکا دیده نشود، فرضیه برای آن طراحی پشتیبانی نمی‌شود. [68]|For three oscillators, a directional record should improve held-out reversal detection over ratios alone. Use balanced labels and a 50% baseline. No reliable gain would leave the proposed effect unsupported for that design. [68]
@see:V-RQ1,V-RQ2,V-RQ4,V-RQ5,V-RQ6,clock-lab,three-clocks,H9,hypotheses
@see:literature,transformation
::literature 21 مرور ادبیات|Literature review
این مرور موضوعی به [[matter/ماهیت بنیادی ماده]] و [[V-RQ7/هویت ذره]] می‌پردازد. دامنهٔ آن گزینشی است. هر ردیف به شواهد و محدودیت‌های همان موضوع می‌رسد.|This selective review examines [[matter/the nature of matter]] and [[V-RQ7/particle identity]]. Each row links to evidence and its limits.
#مرحلهٔ دوم · آیا توقف نوسان معنای یگانه‌ای دارد؟|Phase two · What does stopping an oscillation mean?
ابتدا [[lr-zero/کاهش بسامد]] را با [[lr-ground/کاهش تعداد برانگیختگی‌ها]] مقایسه کن. اولی می‌تواند معادله یا پاسخ انتخابی را تغییر دهد. دومی می‌تواند در بسامد ثابت رخ دهد.|Compare [[lr-zero/lowering frequency]] with [[lr-ground/removing excitations]]. The former can change the equation or the solution being examined. The latter can occur at fixed frequency.
%موضوع و پیوند مرور;پرسش;نوع شواهد|Topic and review;Question;Evidence
${phaseTwoIndex}
@see:stop-thought,transformation
#مرحلهٔ اول · فاز و هویت|Phase one · Phase and identity
%موضوع و پیوند مرور;پرسش;نوع شواهد|Topic and review;Question;Evidence
:[[lr-phase/فاز و علامت بار]];V-RQ8 · V-RQ13;تحلیل میدان|[[lr-phase/Phase and charge sign]];V-RQ8 · V-RQ13;Field analysis
:[[lr-limit/مرز وجود تودهٔ میدان]];V-RQ9 · V-RQ10;پاسخ دقیق|[[lr-limit/Existence interval]];V-RQ9 · V-RQ10;Exact solution
:[[lr-swap/تغییر علامت بار محلی]];V-RQ11 · V-RQ12;شبیه‌سازی|[[lr-swap/Local charge reversal]];V-RQ11 · V-RQ12;Simulation
:[[lr-life/طول عمر ساختار مرکب]];V-RQ9 · V-RQ12;شبیه‌سازی|[[lr-life/Composite lifetime]];V-RQ9 · V-RQ12;Simulation
:[[lr-dirac/الکترون و پوزیترون]];V-RQ7 · V-RQ14;درس‌نامهٔ نظری|[[lr-dirac/Electron and positron]];V-RQ7 · V-RQ14;Theory lecture
#چگونه شواهد را بخوانیم؟|Reading the evidence
ارجاع‌های نویسنده و سال، متن منبع را باز می‌کنند. شمارهٔ شکل و معادله به نسخهٔ پیوندشده اشاره دارد. نشانی انتشار در کتاب‌نامه آمده است. نمودار بازهٔ فرکانس نمایش یک نامساوی است. داده‌های آزمایشگاه سایت در این مرور به عنوان یافتهٔ مقاله استفاده نشده‌اند.|Author–date citations open the source text. Equation and figure numbers follow that version. Publication links appear below. The frequency diagram illustrates an inequality. Site simulations are excluded from the reported findings.
@see:transformation,v-questions,reading-path,sources
@apa
::lr-phase 21 فاز داخلی و علامت بار نوتر|Internal phase and Noether charge
مسیر [[matter/ماده]] ← [[charge/بار و پادماده]] · تحلیل نظری · [[V-RQ8/V-RQ8]] و [[V-RQ13/V-RQ13]]|Path [[matter/Matter]] · [[charge/Charge and antimatter]] · Theory · [[V-RQ8/V-RQ8]] and [[V-RQ13/V-RQ13]]
!در دو میدان با انرژی برابر، چه کمیتی جهت چرخش را آشکار می‌کند؟|Which quantity distinguishes rotation directions at equal energy?
بوکاک و همکاران در بخش ۲ میدان اسکالر مختلط با تقارن سراسری U(1) را بررسی می‌کنند. بار نوتر کمیتی است که به دلیل این تقارن پایسته می‌ماند. برای نمایهٔ حقیقی f و قرارداد فاز مثبت، روابط زیر از تعریف بار و انرژی به دست می‌آیند (Bowcock et al., 2009, Eqs. 2.1–2.8).|Section 2 studies a complex scalar field with global U(1) symmetry. The associated conserved quantity is its Noether charge. For real profile f and a positive phase convention the charge and energy definitions give the following relations (Bowcock et al., 2009, Eqs. 2.1–2.8).
~Φ = R e<sup>iθ</sup>　　 ρ<sub>Q</sub> = −i(Φ* ∂ₜΦ − Φ ∂ₜΦ*) = 2R² ∂ₜθ
در نمایش قطبی، R اندازه و θ فاز میدان است. در جواب زیر اندازه در هر نقطه ثابت می‌ماند و فاز با نرخ ω می‌چرخد.|In polar form R is the magnitude and θ the phase. In the solution below the local magnitude stays fixed while the phase rotates at rate ω.
~Φ(x,t) = f(x)e<sup>iωt</sup>　　 ρ<sub>Q</sub> = 2ω f²　　 Q = ∫ρ<sub>Q</sub> dx
~E = ∫ [ω² f² + (df/dx)² + V(f)] dx
#نتیجهٔ تحلیلی|Analytic result
برای دو پاسخ مزدوج، علامت ω در انرژی به دلیل توان دوم حذف می‌شود. در بار این علامت باقی می‌ماند. چگالی ρ مقدار موضعی است و انتگرال آن بار کل را می‌دهد.|For conjugate solutions the square removes the sign of ω in the energy. Charge retains the sign. Density is local and its integral gives total charge.
~E(−ω) = E(ω)　　 Q(−ω) = −Q(ω)　　 |Φ|² = f²
>حد نتیجه در FSR · این مقایسه میان دو پاسخ است. برای تبدیل یکی به دیگری باید تغییر بار کل را توضیح داد. بار این مدل را نمی‌توان بدون تعیین برهم‌کنش الکترومغناطیسی به بار الکتریکی نسبت داد.|FSR scope · This compares solutions. A conversion must account for the charge difference. An electromagnetic coupling would be needed to identify an electric charge.
@see:lr-limit,lr-dirac,transformation
@apa:76
::lr-limit 21 آیا می‌توان از فرکانس صفر عبور کرد؟|Can the frequency pass through zero?
مسیر [[matter/ماده]] ← [[stability/پایداری]] · وجود پاسخ موضعی · [[V-RQ9/V-RQ9]] و [[V-RQ10/V-RQ10]]|Path [[matter/Matter]] · [[stability/Stability]] · Localized solutions · [[V-RQ9/V-RQ9]] and [[V-RQ10/V-RQ10]]
!آیا با کاهش نرخ چرخش، تودهٔ میدان تا صفر در همین خانواده باقی می‌ماند؟|Can a localized field remain in this family down to zero rotation rate?
در یک بُعد فضایی، میدان باید دور از مرکز به صفر میل کند. همین شرط و وجود بیشینه در مرکز، دو کران بسامد را تعیین می‌کنند. f اندازهٔ میدان است و β شکل پتانسیل را تعیین می‌کند (Bowcock et al., 2009, Eqs. 2.7–2.17).|In one spatial dimension the field must decay far from its central maximum. These requirements constrain its frequency. Here f is the field amplitude and β controls the potential (Bowcock et al., 2009, Eqs. 2.7–2.17).
~V(f) = f² − f⁴ + βf⁶　　 (df/dx)² = V(f) − ω²f²
~ω₋² = min<sub>f > 0</sub> V(f)/f² = 1 − 1/(4β)　　 ω₊² = 1
#نتیجهٔ شکل ۱ برای β = ½|Figure 1 for β = ½
برای بسامد مثبت، با نزدیک شدن به کران پایین از بالا، انرژی و بار بدون کران رشد می‌کنند. در حد بالایی هر دو به صفر میل می‌کنند. بخش منفی نمودار زیر، قرینهٔ پاسخ منتشرشده تحت مزدوج‌گیری است (Bowcock et al., 2009, Fig. 1).|On the positive branch, energy and charge grow without bound toward the lower limit and vanish toward the upper limit. The negative interval below is the charge-conjugate reflection of the published branch (Bowcock et al., 2009, Fig. 1).
~1/√2 < |ω| < 1
@frequency-band
>برداشت FSR · شاخهٔ جواب‌های موضعی پیش از صفر پایان می‌یابد. از این محاسبه نمی‌توان زمان فروپاشی یا سرنوشت یک تودهٔ تحت تحریک را تعیین کرد. با تغییر β کران هم تغییر می‌کند.|FSR interpretation · The localized branch ends before zero. This calculation cannot predict a driven lump’s fate or decay time. The bound depends on β.
@see:lr-phase,transformation,lr-life
@apa:76
::lr-swap 21 جابه‌جایی بار در یک ساختار مرکب|Charge swapping in a composite
مسیر [[matter/ماده]] ← [[charge/بار و پادماده]] · شبیه‌سازی عددی · [[V-RQ11/V-RQ11]] و [[V-RQ12/V-RQ12]]|Path [[matter/Matter]] · [[charge/Charge and antimatter]] · Numerical evidence · [[V-RQ11/V-RQ11]] and [[V-RQ12/V-RQ12]]
!آیا تغییر علامت بار یک ناحیه به معنای تغییر بار کل است؟|Does a regional sign change reverse total charge?
کوپلند و همکاران تحول دو تودهٔ هم‌پوشان با بار مخالف را در پتانسیل دارای جملهٔ لگاریتمی محاسبه کردند. شکل ۱ تغییر توزیع بار و انرژی را طی یک چرخه و شکل ۲ مجموع بارهای مثبت را نشان می‌دهد. در نمونهٔ بررسی‌شده بار کل صفر است و جابه‌جایی بار کندتر از نوسان هر توده رخ می‌دهد (Copeland et al., 2014, Figs. 1–2).|Overlapping lumps of opposite charge were evolved numerically in a potential with a logarithmic term. Figure 1 follows charge and energy over a cycle and Figure 2 tracks the sum of positive charges. In the illustrated case total charge is zero and swapping is slower than the individual oscillations (Copeland et al., 2014, Figs. 1–2).
#خواندن نتیجه با قانون بقا|Interpreting the result through conservation
~∂ρ/∂t + ∇·j = 0　　 dQ<sub>Ω</sub>/dt = −∮<sub>∂Ω</sub> j·n dS
فرمول دوم صورت انتگرالی معادلهٔ پیوستگی است. Ω ناحیهٔ انتخابی، j جریان بار و n بردار یکهٔ رو به بیرون است. عبور بار از مرز می‌تواند علامت بار داخل را عوض کند.|The second equation is the integral form of continuity. Ω is the region, j the charge current and n its outward unit normal. Flux across the boundary can reverse the enclosed charge.
>محدودیت · این شبیه‌سازی شاهد تبدیل یک الکترون منزوی به پوزیترون نیست.|Limit · The simulation does not demonstrate conversion of an isolated electron into a positron.
@see:lr-life,lr-dirac,transformation
@apa:62
::lr-life 21 طول عمر و پایداری ساختارهای جابه‌جاکنندهٔ بار|Lifetime and stability of charge-swapping composites
مسیر [[matter/ماده]] ← [[stability/پایداری دینامیکی]] · شبیه‌سازی عددی · [[V-RQ9/V-RQ9]] و [[V-RQ12/V-RQ12]]|Path [[matter/Matter]] · [[stability/Dynamic stability]] · Simulation · [[V-RQ9/V-RQ9]] and [[V-RQ12/V-RQ12]]
!آیا تکرار جابه‌جایی بار برای نتیجه‌گیری دربارهٔ پایداری همیشگی کافی است؟|Does repeated charge swapping imply indefinite stability?
مطالعهٔ نخست جابه‌جایی را نشان داد (Copeland et al., 2014). پژوهش بعدی با پتانسیل درجهٔ شش برای سنجش طول عمر، شرایط مرزی جاذب را در دو و سه بُعد فضایی به کار برد تا تابش خروجی کمتر به ناحیهٔ مطالعه برگردد. دو نویسنده در هر دو مقاله مشترک‌اند (Xie et al., 2021, Sections 2–3).|The earlier study established swapping (Copeland et al., 2014). The follow-up used a sextic potential and absorbing boundaries in two and three spatial dimensions to reduce returning radiation during lifetime estimates. The two studies share two authors (Xie et al., 2021, Sections 2–3).
%مرحلهٔ معمول;رفتار گزارش‌شده|Typical stage;Reported behaviour
:آرامش اولیه;ساختار از شرایط آغازین شکل می‌گیرد.|Relaxation;The initial configuration settles.
:بازهٔ نخست;توزیع انرژی اندکی نوسان دارد و بار جابه‌جا می‌شود.|First plateau;Energy density oscillates slightly as charges swap.
:واپاشی سریع;انرژی ناحیه و جدایی بارها سریع افت می‌کنند.|Rapid decay;Regional energy and charge separation fall rapidly.
:بازهٔ دوم;یک تودهٔ نوسانی با چگالی بار بسیار کم باقی می‌ماند.|Second plateau;An oscillon with very small charge densities remains.
در نمونه‌های دوقطبی دوبعدی، طول عمر به بسامد اولیه و فاصلهٔ آغازین بین توده‌ها وابسته بود. جدول توالی گزارش‌شده را خلاصه می‌کند (Xie et al., 2021, Figs. 2–3, 8–10, 17).|In two-dimensional dipoles the lifetime depended on initial frequency and separation. The table summarizes the reported sequence (Xie et al., 2021, Figs. 2–3, 8–10, 17).
>حد نتیجه · عمر طولانی در محاسبهٔ عددی برای اثبات پایداری نامحدود کافی نیست.|Limit · A long numerical lifetime cannot establish indefinite stability.
@see:lr-swap,lr-limit,transformation
@apa:62 81
::lr-dirac 21 حد تعمیم به الکترون و پوزیترون|Limits of the electron–positron analogy
مسیر [[matter/ماده]] ← [[particle-modes/هویت ذره]] · درس‌نامهٔ نظری · [[V-RQ7/V-RQ7]] و [[V-RQ14/V-RQ14]]|Path [[matter/Matter]] · [[particle-modes/Particle identity]] · Lecture notes · [[V-RQ7/V-RQ7]] and [[V-RQ14/V-RQ14]]
!آیا وارونگی یک فاز برای تبدیل الکترون به پوزیترون کافی است؟|Can a phase reversal alone convert an electron to a positron?
در کوانتش میدان آزاد دیراک، دو جملهٔ بسط میدان علاوه بر عامل فاز، اسپینور و عملگر متفاوت دارند. فرمول زیر ساختار بسط را بدون ضرایب نرمال‌سازی نشان می‌دهد (Tong, n.d., Chapter 5).|The free Dirac field expansion pairs each phase with a distinct spinor and operator. Normalization factors are suppressed here (Tong, n.d., Chapter 5).
~ψ(x) ∼ ∑<sub>s</sub> ∫ d³p [a<sub>s</sub>(p) u<sub>s</sub>(p) e<sup>−ip·x</sup> + b<sub>s</sub>†(p) v<sub>s</sub>(p) e<sup>+ip·x</sup>]
در این قرارداد a الکترون را نابود و b† پوزیترون را ایجاد می‌کند. u و v اسپینور، p چهارتکانه و s برچسب اسپین است. هر دو نوع برانگیختگی انرژی مثبت دارند.|In this notation a annihilates an electron and b† creates a positron. Here u and v are spinors, p is four-momentum and s labels spin. Both excitations have positive energy.
#حساب بار در پرسش FSR|Charge accounting for FSR
~ΔQ = (+e) − (−e) = 2e
اگر e اندازهٔ بار الکترون باشد، چنین تغییری در یک زیرسامانه به تغییر جبرانی منفی دو برابر e در بقیهٔ سامانه نیاز دارد. این شرط بقا سازوکار تبدیل ارائه نمی‌دهد.|For e the elementary charge, the rest of the system would have to compensate by −2e. This conservation requirement alone supplies no conversion mechanism.
@see:lr-phase,identity-tests,transformation
@apa:82
${phaseTwoText}
::stop-thought 21 سه آزمایش ذهنی دربارهٔ توقف و هویت|Three thought experiments on stopping and identity
!${guideCore[10][1]}
>پیشنهادهای دستیار برای FSR · این سه سناریو آزمایش ذهنی‌اند. برای هیچ‌کدام داده یا نتیجهٔ تجربی تازه‌ای ادعا نمی‌شود.|Assistant proposals for FSR · These thought experiments make no claim to new measurements.
#۱. توقف ارتعاش|1. Stopping an oscillation
دو نوسانگر یکسان را تصور کن. یکی را سرد کن و در دیگری فنر را ضعیف کن. آیا می‌توان از سکون میانگین مکان به تنهایی تشخیص داد کدام تغییر رخ داده؟ فاصلهٔ ترازها و پراکندگی مکان را مقایسه کن. برای تعمیم به ذره ابتدا باید مشخص کنیم کدام مُد قابل کنترل است و جرم و بار چگونه سنجیده می‌شوند.|Cool one of two identical oscillators and soften the spring of the other. Can a stationary mean position tell the interventions apart? Compare level spacing and position spread. For a particle we first need to identify the controllable mode and define independent mass and charge measurements.
@see:V-RQ15,lr-ground,lr-zero
#۲. دو چرخش مخالف|2. Opposite rotations
دو توده با انرژی برابر و بار مخالف را نزدیک کن. آیا صفر شدن بار کل همان ناپدید شدن انرژی است؟ برای تمایز عبور، تشکیل ساختار مرکب یا واپاشی، انرژی درون ناحیه و انرژی تابش خروجی را جدا دنبال کن.|Bring together equal-energy lumps of opposite charge. Does zero net charge imply vanishing energy? Track energy inside the region and outgoing radiation to distinguish passage, binding and decay.
@see:V-RQ17,lr-life,lr-solitons
#۳. جهان بدون تغییر|3. A world without change
فرض کن حتی حافظه و ساعت هم نتوانند وضعیت تازه‌ای ثبت کنند. چه مشاهده‌ای دو لحظه را متمایز می‌کند؟ ناتوانی در اندازه‌گیری مدت به‌تنهایی پرسش وجود جهان یا زمان را حل نمی‌کند. در ساعت رابطه‌ای باید امکان تمایز قرائت‌ها و هم‌بستگی آن‌ها را سنجید.|Suppose even memory and clocks cannot acquire a new record. What observation could distinguish two instants? Inability to measure duration alone cannot settle whether the world or time exists. A relational clock needs distinguishable readings and correlations.
@see:V-RQ18,emergence,three-clocks,bridge,literature
::transformation 21 وجود، هویت، پایداری و تبدیل‌پذیری|Existence, identity, stability and conversion
!${guideCore[9][1]}
>پیشنهاد پژوهشی دستیار برای FSR · این چارچوب برای مقایسهٔ منابع است. هیچ آزمایش جدیدی در این مرور انجام نشده است.|Assistant proposal for FSR · This framework organizes the evidence. No new experiment was performed for this review.
%مفهوم;معیار بررسی;مطالعه|Concept;Criterion;Review
:وجود;شرایط داشتن پاسخ موضعی با انرژی متناهی;[[lr-limit/کران بسامد]]|Existence;Localized finite-energy solution;[[lr-limit/Frequency bounds]]
:هویت;کمیت متمایزکنندهٔ دو پاسخ;[[lr-phase/علامت بار]]|Identity;Observable distinguishing two solutions;[[lr-phase/Charge sign]]
:پایداری;پاسخ به اختلال و طول عمر;[[lr-life/واپاشی]]|Stability;Perturbation response and lifetime;[[lr-life/Decay]]
:تبدیل‌پذیری;وجود مسیر سازگار با معادلات و بقا;[[lr-swap/شار بار]]|Conversion;Evolution consistent with dynamics and conservation;[[lr-swap/Charge flux]]
#سه مسیر بررسی پیشنهادی|Three proposed lines of inquiry
-کاهش نرخ چرخش تا کران مجاز و بررسی شرط موضعی ماندن میدان.|Decrease phase speed toward its allowed lower bound and examine localization.
-مقایسهٔ دو جهت در انرژی برابر و مشخص‌کردن محل تبادل بار در یک فرایند فرضی.|Compare opposite orientations at equal energy and identify any required charge exchange.
-بررسی حد بالایی بسامد و وابستگی آن به شکل پتانسیل.|Examine the upper frequency limit and its dependence on the potential.
#پرسش‌های باز برای مطالعهٔ بعدی|Open questions for follow-up
-آیا می‌توان با تعیین صریح عامل تحریک، خروج توده از شاخهٔ پاسخ‌های ساکن را بررسی کرد؟|Can an explicit driving mechanism be used to study departure from the stationary branch?
-کدام گروه مستقل نتیجهٔ جابه‌جایی بار را با شرایط مرزی متفاوت بازتولید کرده است؟|Which independent group has reproduced swapping with different boundary conditions?
-برای یک ذرهٔ بنیادی، توقف همهٔ تحولات داخلی چه تعریف مشاهده‌پذیری دارد و آیا ذره باقی می‌ماند؟|For an elementary particle, what observable would define a halt of all internal evolution and would the particle persist?
@see:literature,V-RQ9,V-RQ10,V-RQ11,V-RQ13,V-RQ14,v-proposals

`;

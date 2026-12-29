// The IDs are permanent. Group order is independent of the order of the records.
const groups = [
 ['ماهیت و منشأ زمان|Nature and origin of time',['H1','H2','H10']],
 ['اسنپ‌شات‌ها و اطلاعات گذشته|Snapshots and past information',['H3','H8']],
 ['بازگشت زمان و برگشت‌پذیری|Time travel and reversibility',['H4','H7','H9','H12']],
 ['ماهیت فضا و ساختار واقعیت|Space and the structure of reality',['H5']],
 ['اطلاعات، حافظه و هویت انسان|Information, memory and identity',['H6','H11']],
 ['پیشنهادهای پژوهشی|Proposed directions',['H13','H14','H15']]
];
const hypotheses = {
 H1:{
  title:'Expansion as the Origin of Time',
  claim:'انبساط جهان منشأ زمان است.|Cosmic expansion is the origin of time.',
  status:'نیازمند بازنگری|Needs revision', tone:'orange',
  kind:'فرضیهٔ علّی|Causal hypothesis',
  body:'حتی وقتی روی صندلی نشسته‌ایم، زمین، منظومهٔ شمسی و کهکشان حرکت می‌کنند و مقیاس کیهان تغییر می‌کند. آیا افزایش این مقیاس برای وجود زمان ضروری است؟|Even as we sit still, Earth, the Solar System and our galaxy move, and the cosmic scale changes. Is an increase in that scale necessary for time?',
  test:'جهان ایستای اینشتین برای ادعای ضرورت انبساط در نسبیت عام مثال نقض است. روی یک شاخهٔ یکنواخت، ضریب مقیاس هنوز می‌تواند نقش ساعت را بازی کند. [10] [26]|Einstein’s static universe counters the necessity claim in general relativity. The scale factor can still act as a clock on a strictly monotonic branch. [10] [26]',
  related:'universes'
 },
 H2:{
  title:'Time Emerges from Change',
  claim:'زمان از روابط میان تغییرات پدیدار می‌شود.|Time emerges from relations among changes.',
  kind:'فرضیهٔ محوری|Central hypothesis',tone:'purple',status:'پرسش بنیادی باز|Open fundamental question',
  body:'شاید بتوان از تغییر وضعیت موجودیت‌ها و رابطه‌هایشان به زمان رسید. اگر هیچ چیز در جهان تغییر نکند، چه معنایی برای زمان باقی می‌ماند؟|Changes in entities and their relations might yield a notion of time. If nothing in the universe changes, what meaning can time retain?',
  equation:'Time ≟ f(Change, Relations)',
  test:'دو ساعت درونی انتخاب کن. بدون زمان‌گذاری از پیش، سازگاری ترتیب و نسبت مدت‌ها را بسنج. توضیح منشأ ترتیب، فراتر از یافتن هم‌بستگی است. [29] [07]|Choose two internal clocks. Without preset timestamps, compare event order and duration ratios. Recovering a correlation still leaves the origin of order open. [29] [07]',
  related:'clock'
 },
 H3:{
  title:'Physical Records of the Past',
  claim:'وضعیت فعلی جهان حامل اطلاعاتی از وضعیت‌های گذشته است.|The present state of the universe carries information about past states.',
  kind:'گزارهٔ تجربی|Empirical claim',tone:'green',status:'پشتیبانی‌شده در معنای محدود|Supported in a limited sense',
  body:'خاطره، نور ستاره، فسیل و سند تاریخی نمونه‌هایی از ردّ گذشته‌اند. چه ویژگی‌هایی از یک وضعیت قبلی را می‌توان از وضعیت کنونی بازیابی کرد و با چه دقتی؟|Memories, starlight, fossils and historical documents preserve traces of past events. Which properties of an earlier state can we recover, and how accurately?',
  test:'یک ویژگی را از روی ردّ باقی‌مانده پیش‌بینی کن و با ثبتی مستقل بسنج. امکان بازیابی کامل گذشته اثبات نشده است. [41] [11]|Predict a feature from a trace and check it against an independent record. Complete recovery of the past remains unproven. [41] [11]',
  related:'past'
 },
 H4:{
  title:'Observation Is Distinct from Time Travel',
  claim:'مشاهده یا بازسازی گذشته با سفر به گذشته متفاوت است.|Observing or reconstructing the past differs from travelling to it.',
  kind:'تمایز مفهومی|Conceptual distinction',tone:'green',status:'تمایز منطقی معتبر|Valid distinction',
  body:'اگر در وضعیت سوم، اطلاعات وضعیت دوم را ببینیم، هنوز در وضعیت سوم هستیم. بازسازی وضعیت دوم در وضعیت چهارم هم رویدادی تازه با ویژگی‌های مشابه ایجاد می‌کند.|Reading information about state two while in state three leaves us in state three. Recreating state two in state four produces a new event with familiar properties.',
  test:'دریافت پیام از گذشته را از امکان دسترسی علّی به رویداد گذشته جدا کن. مسیر فوتون و منحنی زمان‌گونهٔ بسته را مقایسه کن. [20]|Distinguish receiving a signal from gaining causal access to an earlier event. Compare a photon’s path with a closed timelike curve. [20]',
  related:'distinctions'
 },
 H5:{
  title:'Relational Emergence of Space',
  claim:'فضا می‌تواند از روابط میان موجودیت‌های بنیادی‌تر پدیدار شود.|Space could emerge from relations among more fundamental entities.',
  kind:'فرضیهٔ بنیادی|Fundamental hypothesis',tone:'purple',status:'پرسش باز در پژوهش فضازمان پدیدارشونده|Open question in emergent spacetime',
  body:'بدون مختصات سه‌بعدی آغاز کن. V مجموعهٔ موجودیت‌ها و E روابط آن‌هاست. کدام ویژگی‌های شبکه می‌توانند فاصله، مکان، بُعد و هندسه را تعیین کنند؟ آیا حرکت را هم می‌توان از تغییر این روابط فهمید؟|Start without three-dimensional coordinates. V denotes entities and E their relations. Which network properties could determine distance, location, dimension and geometry? Can changing links describe motion?',
  equation:'G = (V, E)',
  test:'فاصله و بُعد مؤثر را با چیدمان‌های مختلف بسنج. برای استخراج زمان و علیت و بازیابی نسبیت، به ساختار و قوانین بیشتری نیاز داریم. [06] [31]|Check distance and effective dimension under different drawings. Deriving time and causality and recovering relativity require additional structure and laws. [06] [31]',
  related:'graph'
 },
 H6:{
  title:'Experience-Based Cognitive Identity',
  claim:'هویت شناختی انسان از تعامل تجربه، حافظه، تصمیم‌گیری و ساختار زیستی او شکل می‌گیرد.|Cognitive identity develops through interactions among experience, memory, decisions and biology.',
  kind:'مدل شناختی|Cognitive model',tone:'yellow',status:'چارچوب مفهومی قابل توسعه و آزمون|Conceptual framework open to testing',
  body:'انسان اطلاعات دریافت می‌کند، تصمیم می‌گیرد و با دیدن پیامدها باورهایش را اصلاح می‌کند. در این صورت‌بندی، تجربه، تصمیم و پیامد را جداگانه ثبت می‌کنیم.|People receive information, decide and revise their beliefs after seeing outcomes. This formulation records experience, choice and outcome separately.',
  equation:'Iₜ = f(Bₜ, Mₜ, Kₜ, Eₜ, Vₜ, Dₜ, Oₜ)',
  terms:[['B','ساختار زیستی و عصبی|Biological and neural structure'],['M','حافظه|Memory'],['K','دانش|Knowledge'],['E','تجربه‌ها|Experiences'],['V','ارزش‌ها و باورها|Values and beliefs'],['D','تصمیم‌ها|Decisions'],['O','پیامدهای تصمیم‌ها|Decision outcomes']],
  test:'در ACSR دسترسی به حافظهٔ رویدادی و معنایی را جدا تغییر بده. ثبات ترجیح‌ها را بسنج و کیفیت تصمیم را از موفقیت پیامد جدا نگه دار. شباهت رفتاری به‌تنهایی این‌همانی شخص را ثابت نمی‌کند. [11] [33]|In ACSR vary access to episodic and semantic memory separately. Measure preference stability and separate decision quality from outcome success. Similar behaviour alone cannot establish personal identity. [11] [33]',
  related:'learning'
 },
 H7:{
  title:'Memory Reset under Complete Restoration',
  claim:'بازگرداندن کامل جهان به وضعیت گذشته، مستلزم بازگرداندن حافظهٔ مشاهده‌گر نیز هست.|Restoring the entire universe to an earlier state requires restoring the observer’s memory too.',
  kind:'نتیجهٔ منطقی|Logical consequence',tone:'green',status:'ناشی از تعریف بازگردانی کامل|Follows from complete restoration',
  body:'اگر جهان را دقیقاً به ده سال پیش برگردانیم، مغز هم به وضعیت آن روز برمی‌گردد. خاطرهٔ تازه‌ای از اجرای دستگاه باقی نمی‌ماند.|If the universe returns exactly to its state ten years ago, the brain returns too. No new memory of operating the machine survives.',
  test:'حافظه را جزئی از حالت کل بگیر. تفاوت حتی یک ردّ تازه، برابری کامل را نقض می‌کند. این استدلال امکان اجرای فیزیکی بازگردانی را نشان نمی‌دهد.|Include memory in the total state. Even one changed trace defeats exact equality. This argument leaves physical feasibility undecided.',
  related:'reset'
 },
 H8:{
  title:'Snapshot and Block Universe Compatibility',
  claim:'ممکن است وضعیت‌های مختلف جهان اجزای یک ساختار کلی فضازمان باشند.|Different states of the universe might belong to one spacetime structure.',
  kind:'تفسیر فلسفی|Philosophical interpretation',tone:'blue',status:'مرتبط با جهان بلوکی و ابدیت‌گرایی|Linked to the block universe and eternalism',
  body:'می‌توان برش‌هایی از تاریخ جهان را در یک توصیف کلی کنار هم قرار داد. آنچه گذشته، حال یا آینده می‌نامیم، به موقعیت ما و روابط زمانی میان رویدادها وابسته است.|Slices of cosmic history can be described together. What we call past, present or future depends on where we are and how events are temporally related.',
  equation:'𝒰 = {S₀, S₁, S₂, …, Sₙ}',
  test:'این مجموعه نمایش شماتیک است. ساختار زمانی و علّی را باید افزود. وجود همهٔ رویدادها در یک ساختار مستلزم هم‌زمانی آن‌ها یا وجود برش‌بندی یکتا نیست. [28] [15]|The set is schematic. Temporal and causal structure must be supplied. Common membership implies neither simultaneity nor a unique slicing. [28] [15]',
  related:'eternalism'
 },
 H9:{
  title:'State Reversibility and Temporal Identity',
  claim:'بازپیمایی مسیر می‌تواند آرایش‌های گذشته را بازتولید کند. حتی بازیابی کامل حالت به‌تنهایی بازگشت به همان رخداد گذشته را اثبات نمی‌کند.|Retracing can reproduce earlier configurations. Even full restoration alone does not establish a return to the same past event.',
  kind:'فرضیهٔ پیونددهندهٔ FSR و TRSI|Joint FSR and TRSI proposition',tone:'purple',status:'بازپیمایی مشروط، هویت رخداد باز|Conditional retracing, event identity open',
  body:'این مدخل ادامهٔ پرسش «وارونگی و تاریخچه‌های بدیل» است. با تکانهٔ ناصفر، مسیر وارونه حالت متفاوتی دارد. با برابری همهٔ مؤلفه‌ها فقط در صورتی دو وقوع می‌شماریم که تاریخ را هم در تعریف رخداد وارد کنیم.|This refines Reversed Evolution and Alternative Histories. A reversed nonzero momentum changes the state. When all components agree, a history-based event definition can still distinguish occurrences.',
  equation:'R(q,p) = (q,−p) <br> Uₐ = Uᵦ ⇏ Eventₐ = Eventᵦ',
  test:'خطاهای مکان، تکانهٔ مستقیم و تکانهٔ معکوس را جدا بسنج. در TRSI، فرضیه‌های H02 تا H05 و H15 نقش‌های متفاوت این گزاره را بررسی می‌کنند. فرض تاریخ مستقل به آزمون جدا نیاز دارد. [55] [56]|Measure position, direct momentum and reversed momentum error separately. TRSI H02–H05 and H15 address different parts. Independent history requires its own test. [55] [56]',
  related:'trsi'
 },
 H10:{
  title:'Forward Time in a Contracting Universe',
  claim:'جهان می‌تواند در حال انقباض باشد و همچنان در جهت آینده پیش برود.|A universe can contract while time continues forwards.',
  kind:'امکان نظری|Theoretical possibility',tone:'green',status:'سازگار با برخی مدل‌های کیهان‌شناسی|Compatible with some cosmological models',
  body:'تغییر علامت نرخ انبساط به‌خودی‌خود تعیین نمی‌کند که آنتروپی کاهش یابد، خاطرات پاک شوند یا فرایندهای زیستی وارونه شوند.|A change in the sign of the expansion rate alone cannot predict decreasing entropy, erased memories or reversed biological processes.',
  test:'در دو شاخهٔ انبساط و انقباض، رشد اختلال‌های چگالی و شرایط مرزی را مقایسه کن. نتیجهٔ مدل ۱۹۹۳ با استدلال سال ۱۹۸۵ و چارچوب سال ۱۹۹۴ متفاوت است. [25] [26] [27]|Compare density perturbations and boundary conditions on expanding and contracting branches. The 1993 result differs from the 1985 argument and the 1994 treatment. [25] [26] [27]',
  related:'arrows'
 },
 H11:{
  title:'Developmental Dependence of Cognitive Identity',
  claim:'بازسازی حافظهٔ یک فرد برای بازسازی کامل وضعیت شناختی او کافی نیست.|Restoring a person’s memories alone is insufficient to reconstruct their complete cognitive state.',
  kind:'فرضیهٔ رشدی|Developmental hypothesis',tone:'green',status:'سازگار با یافته‌های علوم اعصاب و روان‌شناسی رشد|Consistent with developmental psychology and neuroscience',
  body:'تجربه و رشد، ساختار پردازش اطلاعات را هم تغییر می‌دهند. خاطرات ده‌سالگی در یک مغز بالغ ممکن است با همان سازوکارهای بزرگسالی تفسیر شوند.|Experience and development also change the machinery that processes information. A mature brain may interpret childhood memories with adult mechanisms.',
  test:'ساختار شبکه، رشد عصبی، وضعیت بدن و زمینهٔ ادراک را از محتوای حافظه جدا کن. شواهد رشد، پشتوانهٔ این تفکیک‌اند. انتقال فرضی خاطرات به این شکل آزموده نشده است. [11] [32] [46]|Separate network structure, neural maturation, bodily state and perceptual context from memory content. Developmental evidence supports this distinction. The proposed memory transfer itself remains hypothetical. [11] [32] [46]',
  related:'development'
 },
 H12:{
  title:'Information Preservation Changes Initial Conditions',
  claim:'حفظ اطلاعات آینده هنگام بازسازی گذشته، شرایط اولیهٔ متفاوتی ایجاد می‌کند.|Keeping information from the future when recreating the past changes the initial conditions.',
  kind:'نتیجهٔ منطقی مدل|Model implication',tone:'green',status:'قابل بررسی در شبیه‌سازی|Can be examined in simulation',
  body:'در این مدل E وضعیت محیط و C وضعیت شناختی ناظر است. محیط گذشته را با اطلاعات امروز ترکیب می‌کنیم. حتی پیش از انتخاب بعدی، دو حالت با هم تفاوت دارند.|Here E is the environment and C the observer’s cognitive state. Pair an earlier environment with information from today. The states differ even before a new decision.',
  equation:'S₂ = (E₂, C₂)　 S′ = (E₂, C₄) <br> C₄ ≠ C₂　 ⇒　 S′ ≠ S₂',
  test:'با محیط و قواعد یکسان، تنها وضعیت شناختی را تغییر بده. تفاوت تصمیم اول و مسیر بعدی را جدا بسنج. شرایط متفاوت می‌توانند به نتیجهٔ یکسان هم برسند.|Hold the environment and rules fixed and vary only the cognitive state. Compare the first choice and later trajectory separately. Different initial conditions can still lead to the same outcome.',
  related:'future-memory'
 },
 H13:{
  title:'Information as a Fundamental Structure of Reality',
  claim:'آیا اطلاعات می‌تواند یکی از ساختارهای بنیادی واقعیت باشد؟|Could information be a fundamental structure of reality?',
  body:'آیا ماده، انرژی، فضا و زمان می‌توانند از ساختارهای اطلاعاتی بنیادی‌تری پدیدار شوند؟|Could matter, energy, space and time emerge from deeper informational structures?',
  test:'ابتدا اطلاعات را به‌عنوان کمیتی فیزیکی و قابل اندازه‌گیری تعریف کن. سپس مشخص کن چه مشاهده‌ای یک مدل اطلاعاتی را از مدل‌های رقیب متمایز می‌کند.|First specify what counts as a physically measurable quantity of information. Identify an observation that distinguishes the informational model from alternatives.',
  related:'directions'
 },
 H14:{
  title:'Emergence of Subjective Time from Memory',
  claim:'آیا تجربهٔ ذهنی گذر زمان از مقایسهٔ وضعیت فعلی با اطلاعات ذخیره‌شدهٔ گذشته پدیدار می‌شود؟|Does the felt passage of time emerge from comparing the present state with stored information about the past?',
  body:'این ایده به ACSR و نقش حافظه، ادراک، توجه و پیش‌بینی مربوط می‌شود. موضوع آن تجربهٔ ذهنی است. منشأ زمان فیزیکی مسئلهٔ دیگری است.|This proposal connects ACSR with memory, perception, attention and prediction. It concerns felt passage. The origin of physical time is a separate question.',
  equation:'T<sub>subjective</sub> ≟ f(Memory, Perception, Attention, Prediction)',
  test:'تشخیص ترتیب، تخمین مدت و گزارش ذهنی گذر زمان را جداگانه اندازه بگیر. برای عامل مصنوعی، سنجه‌های رفتاری را از ادعای آگاهی تفکیک کن. [39]|Measure order judgements, duration estimates and subjective reports separately. In artificial agents distinguish performance measures from claims about consciousness. [39]',
  related:'acsr'
 },
 H15:{
  title:'Persistence of Identity through Information and Process Continuity',
  claim:'آیا تداوم هویت بیش از حفظ همان ذرات اولیه، به سازمان اطلاعات و پیوستگی فرایندهای شناختی وابسته است؟|Does identity depend more on information organisation and cognitive continuity than on retaining the original particles?',
  body:'جایگزینی تدریجی اتم‌ها، انتقال انسان، تله‌پورت و بازسازی مغز موقعیت‌هایی برای مقایسهٔ این معیارها هستند.|Gradual atom replacement, human transport, teleportation and brain reconstruction offer cases for comparing these criteria.',
  test:'یک مسیر پیوسته را با ایجاد دو کپی دارای خاطرات یکسان مقایسه کن. پیش از هر نتیجه‌گیری، شباهت کارکردی و این‌همانی عددی را تعریف کن. [33]|Compare one continuous history with branching into two copies with matching memories. Define functional resemblance and numerical identity before drawing conclusions. [33]',
  related:'continuity'
 }
};


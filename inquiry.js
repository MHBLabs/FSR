// The discussion develops in two stages. V-H and ST-H are local to
// these comparisons; H1…H15 retain their meanings in hypotheses.js.
const inquiryQuestions = {
 vibration:'آیا ارتعاش در بستر زمان اتفاق می‌افتد یا خود زمان می‌تواند محصول تغییرات و نوسانات بنیادی واقعیت باشد؟|Does vibration take place in time, or could time itself arise from fundamental changes and oscillations in reality?',
 priority:'آیا زمان امکان تغییر را فراهم می‌کند، تغییر منشأ پیدایش زمان است، یا هر دو محصول یک واقعیت بنیادی‌تر هستند؟|Does time make change possible, does change give rise to time, or do both emerge from a deeper reality?',
 space:'آیا فضا و زمان برای وقوع ارتعاش ضروری‌اند، یا ممکن است خود فضا و زمان از یک فرایند بنیادی‌تر شبیه به ارتعاش پدید آمده باشند؟|Are space and time necessary for vibration, or could they emerge from a more fundamental process resembling vibration?',
 slice:'اگر هم‌زمانی نسبی باشد، آیا می‌توان یک اسنپ‌شات جهانی و مستقل از ناظر تعریف کرد؟|If simultaneity is relative, can we define an observer-independent snapshot of the entire universe?',
 origin:'اگر هندسهٔ فضا بتواند از درهم‌تنیدگی و زمان از هم‌بستگی میان زیرسیستم‌ها پدیدار شود، آیا منشأ مشترکی برای هر دو وجود دارد؟|If spatial geometry can emerge from entanglement and time from correlations between subsystems, could both have a common origin?',
 reality:'آیا واقعیت درون فضازمان در حال تغییر است، یا فضازمان خود تجلی روابط میان حالت‌های بنیادی واقعیت است؟|Does reality change within spacetime, or is spacetime itself an expression of relations among fundamental states of reality?',
 distinction:'اگر هیچ فضایی و هیچ زمانی وجود نداشته باشد، آیا همچنان امکان وجود دو حالت متمایز از واقعیت وجود دارد؟|Could two distinct states of reality exist in the absence of both space and time?',
 recurrence:'اگر تمام جهان، از ذرات و میدان‌ها تا حافظه‌ها، ناظران و روابط فیزیکی، دقیقاً به یک وضعیت قبلی بازگردد، چه چیزی وقوع چرخهٔ دوم را از چرخهٔ اول متمایز می‌کند؟|If the entire universe, including particles, fields, memories, observers and physical relations, returned to an earlier state exactly, what would distinguish the second occurrence from the first?',
 central:'آیا فضازمان، دینامیک و تناوب فیزیکی می‌توانند از یک ساختار بنیادی متشکل از حالت‌های تمایزپذیر و روابط میان آن‌ها، بدون پیش‌فرض گرفتن فضا یا زمان، پدیدار شوند؟|Can spacetime, dynamics, and physical periodicity emerge from a fundamental structure of distinguishable states and relations without presupposing space or time?'
};
const inquiry = `
::vibration 10 آیا همه‌چیز در اطراف ما در حال ارتعاش است؟|Is everything around us vibrating?
دستت را روی میز بگذار. میز نسبت به اتاق ساکن است، اما در دمای اتاق اتم‌های جامد حول موقعیت‌های تعادلشان می‌لرزند. برای پاسخ باید مشخص کنیم دربارهٔ کل میز حرف می‌زنیم یا اجزای آن. [47]|Rest your hand on a table. The table is at rest in the room, yet at room temperature the atoms in the solid vibrate about their equilibrium positions. The answer depends on whether we mean the table as a whole or its parts. [47]
%مفهوم;تعریف;مثال|Concept;Meaning;Example
:حرکت (Motion);تغییر موقعیت نسبت به یک مرجع؛ لزوماً تکرار نمی‌شود.;حرکت مستقیم قطار|Motion;A change in position relative to a reference frame. It need not repeat.;A train moving straight ahead
:نوسان (Oscillation);افت‌وخیز یک کمیت حول مقدار مرجع;تغییر ولتاژ متناوب|Oscillation;A quantity varies back and forth about a reference value.;Alternating voltage
:ارتعاش (Vibration);معمولاً نوسان مکانیکی حول تعادل;لرزش سیم ساز|Vibration;Usually a mechanical oscillation about equilibrium.;A vibrating string
#در ماده، صوت و نور چه چیزی نوسان می‌کند؟|What oscillates in matter, sound and light?
%ماده یا پدیده;نوع حرکت یا نوسان|Material or phenomenon;What moves or oscillates
:جامد;اتم‌ها می‌توانند به‌صورت جمعی حول موقعیت‌های تعادل نوسان کنند.|Solid;Atoms can vibrate collectively about equilibrium positions.
:مایع;مولکول‌ها جابه‌جا می‌شوند، می‌چرخند و در مولکول‌های چنداتمی پیوندها هم می‌توانند بلرزند.|Liquid;Molecules move past one another and rotate. Bonds in polyatomic molecules can vibrate.
:گاز;ذرات حرکت انتقالی دارند. چرخش و ارتعاش داخلی به ساختار مولکول بستگی دارد. یک اتم آزاد هلیوم پیوندی برای کش‌وقوس ندارد.|Gas;Particles translate. Internal rotation and vibration depend on molecular structure. A free helium atom has no bond to stretch.
:صوت;در موج صوتی در هوا، ذرات محیط حول مکان محلی خود نوسان می‌کنند و اختلال فشار پیش می‌رود.|Sound;In air, particles oscillate locally while a pressure disturbance travels.
:نور;در توصیف کلاسیک موج نور تک‌فام، میدان‌های الکتریکی و مغناطیسی نوسان می‌کنند. محیط مادی لازم نیست.|Light;In a classical monochromatic wave, the electric and magnetic fields oscillate. No material medium is required.
#در صفر مطلق چه می‌ماند؟|What remains at absolute zero?
نوسانگر هماهنگ کوانتومی حتی در حالت پایه انرژی نقطهٔ صفر دارد. در رابطهٔ زیر ω فرکانس زاویه‌ای و ℏ ثابت کاهش‌یافتهٔ پلانک است. [48]|Even in its ground state a quantum harmonic oscillator retains zero-point energy. Here ω is angular frequency and ℏ is the reduced Planck constant. [48]
~E₀ = ℏω / 2
توزیع احتمال مکان در این حالت پهنا دارد و با زمان تغییر نمی‌کند. پس انرژی نقطهٔ صفر به معنای رفت‌وبرگشت روی یک مسیر کلاسیک مثل فنر نیست.|The ground-state position distribution has a finite width and stays constant in time. Zero-point energy does not imply a particle following a classical spring trajectory.
#نظریهٔ ریسمان چه می‌گوید؟|What does string theory say?
در نظریهٔ ریسمان، مدهای ارتعاشی متفاوت یک ریسمان بنیادی می‌توانند به ذرات متفاوتی مربوط شوند. این تبیین هنوز تأیید تجربی قطعی ندارد. [01]|In string theory, different vibrational modes of a fundamental string can correspond to different particles. This account still lacks conclusive experimental confirmation. [01]
#آیا همه‌چیز فرکانس دارد؟|Does everything have a frequency?
-«همه‌چیز در حال ارتعاش است» تعمیمی بیش از حد گسترده است. حرکت یکنواخت یک ذرهٔ آزاد، خودش نوسان نیست.|“Everything vibrates” overgeneralises. A free particle moving uniformly is an example of motion without oscillation.
-بسیاری از سامانه‌ها مدهای طبیعی ارتعاش دارند. یک سیم ساز می‌تواند چندین مد داشته باشد، حتی اگر در لحظهٔ بررسی هیچ‌یک به شکل محسوسی تحریک نشده باشد.|Many systems have natural vibration modes. A string supports several modes even when none is appreciably excited.
-«تمام واقعیت از ارتعاش ساخته شده» حدسی بنیادی و اثبات‌نشده است.|“All reality consists of vibration” remains an unproven conjecture.
#از لرزش میز تا اسنپ‌شات‌های جهان|From a vibrating table to snapshots of the universe
اگر هر وضعیت نوسانگر را در یک اسنپ‌شات ثبت کنیم، پرسش‌های زیر از هم جدا می‌شوند.|Imagine recording the oscillator in a series of snapshots. Four different questions arise.
-آیا زمان لازمهٔ وقوع ارتعاش است؟|Does vibration require time?
-آیا زمان می‌تواند از تغییر وضعیت سامانه‌ها پدیدار شود؟|Can time emerge from changes in the states of systems?
-اگر تمام تغییرات جهان متوقف شوند، آیا زمان همچنان وجود خواهد داشت؟|If all change in the universe stopped, would time still exist?
-اگر یک سامانهٔ ارتعاشی دقیقاً به وضعیت قبلی خود برگردد، چه چیزی دو وقوع یکسان را متمایز می‌کند؟|When an oscillator returns to the same state, what distinguishes the two occurrences?
!${inquiryQuestions.vibration}
@see:priority,periodic-clocks,frozen,identical,er-epr
::priority 10 زمان و ارتعاش، اول مرغ بود یا تخم‌مرغ؟|Time and vibration, a chicken-and-egg problem?
!${inquiryQuestions.vibration}
این تشبیه به مسئلهٔ تقدم وجودی (Ontological Priority) اشاره می‌کند. وجود کدام‌یک به دیگری وابسته است؟ پرسیدن از اینکه کدام زودتر بوده، از پیش ترتیب زمانی را فرض می‌کند. وقتی خود زمان موضوع بحث است، این تعبیر خطر استدلال دوری دارد.|The analogy raises a question of ontological priority. Which depends on the other for its existence? Asking which came earlier already assumes a temporal order. Using that order to explain time risks circular reasoning.
برای نوسان تناوبی، دورهٔ T مدت یک چرخه و فرکانس f تعداد چرخه‌ها در واحد زمان است.|For a periodic oscillation, the period T is the duration of one cycle and frequency f counts cycles per unit time.
~f = 1 / T
در جهت دیگر، به کمک یک پدیدهٔ تناوبی زمان را می‌سنجیم. ساعت آونگی رفت‌وبرگشت آونگ را می‌شمارد. ساعت کوارتز از ارتعاش بلور استفاده می‌کند. ساعت اتمی فرکانس یک نوسان‌ساز را با فرکانس گذار اتمی تنظیم می‌کند. [49]|Conversely, we use periodic processes to measure time. A pendulum clock counts swings, a quartz clock uses crystal vibrations, and an atomic clock locks an oscillator to an atomic transition frequency. [49]
>نیاز به تغییر برای اندازه‌گیری زمان، ضرورت تغییر برای وجود زمان را ثابت نمی‌کند.|Needing change to measure time does not establish that time needs change to exist.
#چهار فرضیه دربارهٔ تقدم وجودی|Four hypotheses about priority
%شناسه;رابطهٔ زمان و ارتعاش|ID;Relation between time and vibration
:V-H1;زمان بنیادی است و ارتعاش در بستر آن رخ می‌دهد.|V-H1;Time is fundamental and vibration occurs within it.
:V-H2;تغییر یا نوعی نوسان بنیادی است و زمان از آن پدید می‌آید.|V-H2;Change or some form of oscillation is fundamental and gives rise to time.
:V-H3;زمان و ارتعاش به یکدیگر وابسته‌اند و هیچ‌یک مقدم نیست.|V-H3;Time and vibration depend on one another, with neither taking priority.
:V-H4;هر دو از ساختاری بنیادی‌تر پدید می‌آیند.|V-H4;Both emerge from a deeper structure.
فرضیهٔ چهارم برای بررسی منشأ مشترک جذاب است. جذابیت پژوهشی به‌تنهایی شاهدی به سود آن نیست. این چهار شناسه مخصوص مقایسهٔ زمان و ارتعاش‌اند و شماره‌های فهرست اصلی FSR را تغییر نمی‌دهند.|The fourth invites a search for a common origin. Its appeal adds no evidence in its favour. The V-H identifiers belong to this comparison and leave the FSR registry intact.
!${inquiryQuestions.priority}
@see:spacetime,clock,periodic-clocks,H2
::spacetime 10 فضازمان و درهم‌تنیدگی چه تفاوتی دارند؟|How do spacetime and entanglement differ?
!${inquiryQuestions.priority}
اگر فضا و زمان مستقل نباشند، پرسش از منشأ زمان به پرسش از منشأ هر دو در کنار تغییر گسترش پیدا می‌کند.|If space and time are interdependent, asking where time comes from leads us to examine both alongside change.
#دو معنای متفاوت پیوند|Two different kinds of connection
در مکانیک نیوتنی کلاسیک، فضا و زمان مطلق و مستقل فرض می‌شدند. در نسبیت، مکان و زمان یک رویداد مختصات یک ساختار چهاربعدی به نام فضازمان (Spacetime) هستند. [50]|Classical Newtonian mechanics treats space and time as absolute and independent. In relativity, the position and time of an event are coordinates in four-dimensional spacetime. [50]
درهم‌تنیدگی کوانتومی (Quantum Entanglement) ویژگی حالت مشترک چند زیرسیستم است. اگر نتوان آن حالت را حتی به شکل آمیزه‌ای آماری از حالت‌های حاصل‌ضرب زیرسیستم‌ها نوشت، حالت درهم‌تنیده است. هر هم‌بستگی‌ای چنین خاصیتی ندارد. پیوند فضا و زمان در نسبیت هم به‌خودی‌خود نمونهٔ آن نیست. برای مثال، دو سکه که همیشه هر دو شیر یا هر دو خط‌اند، می‌توانند صرفاً به‌دلیل آماده‌سازی مشترک با هم هم‌بسته باشند. [06] [52]|Quantum entanglement is a property of a joint state. A state is entangled if even a statistical mixture of product states of the subsystems cannot represent it. Some correlations are separable. The unity of space and time in relativity does not by itself imply quantum entanglement. For example, two coins prepared together can be perfectly correlated, both heads or both tails, through classical preparation alone. [06] [52]
#دو ناظر دربارهٔ چه چیزی توافق دارند؟|What do two observers agree on?
در نسبیت خاص، با c برای سرعت نور در خلأ، رویداد E و مربع فاصلهٔ فضازمانی دو رویداد را با این قرارداد علامت می‌نویسیم.|In special relativity, with c the speed of light in vacuum, we can write an event E and the squared interval between two events using this sign convention.
~E = (x, y, z, ct)
~Δs² = c²Δt² − Δx² − Δy² − Δz²
دو ناظر لَخت ممکن است برای جدایی مکانی و زمانی مقادیر متفاوتی به دست آورند، ولی روی Δs² توافق دارند. دو رویداد در مکان‌های متفاوت که در یک چارچوب هم‌زمان‌اند می‌توانند در چارچوب دیگری در دو زمان رخ دهند. [15] [50]|Inertial observers can disagree about spatial and temporal separations while agreeing on Δs². Two events at different places that are simultaneous in one frame may occur at different times in another. [15] [50]
#نوسانگر در فضازمان|An oscillator in spacetime
~x(t) = A sin(ωt + φ)
در چارچوب سکون تکیه‌گاه، x جابه‌جایی از تعادل، t زمان، A دامنه، ω فرکانس زاویه‌ای و φ فاز اولیه است. این معادله از ابتدا یک مختصات مکانی و یک پارامتر زمانی دارد.|In the support’s rest frame, x measures displacement from equilibrium, t is time, A is amplitude, ω is angular frequency and φ is initial phase. The equation already includes a spatial coordinate and a time parameter.
%مفهوم;نقش در مدل|Concept;Role in the model
:فضا;تعریف موقعیت و جابه‌جایی|Space;Defines position and displacement
:زمان;تعریف ترتیب و مدت تغییرات|Time;Orders changes and measures their duration
:ارتعاش;تغییر نوسانی کمیتی مانند جابه‌جایی|Vibration;Oscillatory change in a quantity such as displacement
!${inquiryQuestions.space}
@see:travelling-clocks,snapshot-frames,quantum-links,simultaneity
::travelling-clocks 10 دو ساعت یکسان چند نوسان ثبت می‌کنند؟|How many cycles do two identical clocks count?
دو ساعت ایده‌آل را کنار هم تنظیم می‌کنیم. هر ساعت در هر ثانیهٔ محلی یک میلیارد نوسان دارد. A روی زمین می‌ماند و B با تندی ۰٫۸ برابر سرعت نور در مسیر رفت و برگشت حرکت می‌کند. چارچوب زمین را لخت می‌گیریم و گرانش و مدت تغییر جهت را نادیده می‌گیریم. [51]|Synchronise two ideal clocks side by side. Each counts a billion cycles per local second. A stays on Earth. B travels out and back at a speed of 0.8c on each leg. Treat Earth as inertial and neglect gravity and the duration of the turnaround. [51]
~dτ = dt √(1 − v²/c²)
برای هر مسیر، زمان ویژهٔ τ را از جمع بازه‌های محلی به دست می‌آوریم. اگر تا ملاقات بعدی در چارچوب زمین ۱۰ ثانیه گذشته باشد، برای B ضریب تبدیل ۰٫۶ است.|Proper time τ accumulates along each path. If the clocks meet again after ten Earth-frame seconds, the factor for B is 0.6.
~τ<sub>B</sub> = 10 s × √(1 − 0.8²) = 6 s
%ویژگی;ساعت A;ساعت B|Quantity;Clock A;Clock B
:تندی نسبت به زمین;صفر;۸۰٪ سرعت نور|Earth-frame speed;Zero;0.8c
:زمان ویژه;۱۰ ثانیه;۶ ثانیه|Proper time;10 s;6 s
:تعداد نوسان;۱۰ میلیارد;۶ میلیارد|Cycles;10 billion;6 billion
:فرکانس محلی;۱ گیگاهرتز;۱ گیگاهرتز|Local frequency;1 GHz;1 GHz
#تندی مسافر را تغییر بده|Vary the traveller’s speed
در این آزمایش زمان زمینی ثابت می‌ماند. تندی را کم کن و ببین دو شمارنده چطور به هم نزدیک می‌شوند.|Keep the Earth interval fixed. Lower the speed to see the cycle counts converge.
@clock-counts
~N = ∫ f₀ dτ
هر ساعت با فرکانس محلی یکسان f₀ کار می‌کند. تفاوت تعداد چرخه‌ها از تفاوت زمان ویژه در دو مسیر می‌آید. این همان هندسهٔ مسئلهٔ دوقلوهاست. [51]|Each clock runs at the same local frequency f₀. The difference in counts reflects the different proper times along the two paths. This is the geometry of the twin problem. [51]
-آیا تفاوت زمان سپری‌شده علت تفاوت تعداد نوسان‌هاست؟|Does the difference in elapsed time cause the difference in cycle counts?
-آیا می‌توان مدت را اساساً با شمار تغییرات فیزیکی تعریف کرد؟|Can we define duration in terms of physical changes alone?
-آیا زمان ویژه و شمار نوسان‌ها هر دو از ساختاری مشترک پدید می‌آیند؟|Do proper time and cycle count emerge from a shared structure?
>نسبیت رابطهٔ کمّی را پیش‌بینی می‌کند. این آزمایش تقدم وجودی زمان یا تغییر را تعیین نمی‌کند.|Relativity predicts the quantitative relationship. This experiment leaves the ontological priority of time and change open.
@see:snapshot-frames,proper-time,worldline,priority
::snapshot-frames 10 آیا جهان یک اسنپ‌شات مشترک دارد؟|Does the universe have a single shared snapshot?
یک نوسانگر ایده‌آل با دامنهٔ واحد را هر یک‌چهارم دوره ثبت کن. از تعادل با سرعت مثبت آغاز می‌کند.|Sample an ideal unit-amplitude oscillator every quarter period. It starts at equilibrium with positive velocity.
@sine-states
%اسنپ‌شات;موقعیت;حرکت|Snapshot;Position;Motion
:S₀;۰;به راست|S₀;0;Rightward
:S₁;<bdi dir="ltr">+۱</bdi>;نقطهٔ بازگشت، سرعت صفر|S₁;+1;Turning point, zero velocity
:S₂;۰;به چپ|S₂;0;Leftward
:S₃;<bdi dir="ltr">−۱</bdi>;نقطهٔ بازگشت، سرعت صفر|S₃;−1;Turning point, zero velocity
:S₄;۰;به راست|S₄;0;Rightward
موقعیت در S₀ و S₂ یکی است، ولی علامت سرعت فرق دارد. در S₄ هم موقعیت و هم سرعت S₀ تکرار شده‌اند. بازگشت حالت یک ذره به‌تنهایی به معنای سفر به رویداد گذشته نیست.|S₀ and S₂ share a position but have opposite velocities. At S₄ both position and velocity match S₀. Recurrence of a particle’s state alone does not imply travel back to the earlier event.
!${inquiryQuestions.slice}
در نسبیت خاص می‌توان برای هر چارچوب لخت برش‌های هم‌زمانی ساخت. نسبیت به‌تنهایی یک برش ممتاز برای همهٔ ناظران تعیین نمی‌کند. [50]|Each inertial frame in special relativity defines simultaneity slices. Relativity alone selects no preferred slicing for all observers. [50]
%مدل;مبنای تعریف تصویر|Model;How it defines a snapshot
:سراسری (Global);یک حالت برای کل جهان در هر لحظه، با انتخاب یک برش سراسری|Global;One state of the universe at each instant, given a chosen global slicing
:نسبی (Relative);حالتی وابسته به چارچوب مرجع ناظر|Relative;A state tied to the observer’s frame
:رابطه‌ای (Relational);روابط میان رویدادها و سامانه‌ها، مانند خوانش یک ساعت کنار وضعیت ذره|Relational;Relations between events and systems, such as a clock reading paired with the particle state
آیا می‌توان ترتیب و مدت را بدون یک ساعت جهانی از این روابط استخراج کرد؟ مدل رابطه‌ای به ما اجازه می‌دهد این سؤال را مستقل از بحث ثبت اطلاعات در مدل‌های قبلی اسنپ‌شات بررسی کنیم.|Can these relations yield order and duration without a universal clock? The relational model lets us ask this separately from the question of what information a snapshot records.
@see:quantum-links,simultaneity,models,periodic-clocks,wave
::quantum-links 10 پیوند زمان رابطه‌ای و هندسهٔ کوانتومی|Relational time and quantum geometry
#زمان از هم‌بستگی ساعت و سامانه|Time from clock–system correlations
پیج و ووترز در ۱۹۸۳ نشان دادند چگونه در یک حالت کلی ایستا می‌توان با شرط گذاشتن روی قرائت ساعت، تحول سامانهٔ دیگر را توصیف کرد. در برخی صورت‌بندی‌ها با حالت‌های آمیخته و ساعت بدون برهم‌کنش، حتی درهم‌تنیدگی ضروری نیست. [29] [52]|In 1983 Page and Wootters showed how conditioning on a clock reading can describe another system’s evolution within a stationary overall state. In some formulations with mixed states and a non-interacting clock, entanglement is not required. [29] [52]
@see:relational-time,photon-study,clock-correlation
#هندسه از درهم‌تنیدگی|Geometry from entanglement
در مدل‌های هولوگرافیک بررسی‌شده توسط مارک ون رامسدونک، کاهش درهم‌تنیدگی بین دو بخش می‌تواند با افزایش فاصلهٔ هندسی و در حد نهایی با گسست نواحی همراه باشد. [06]|In the holographic models studied by Mark Van Raamsdonk, reducing entanglement between two parts can increase geometric separation and, in a limit, disconnect regions. [06]
@see:geometry,er-epr
!${inquiryQuestions.origin}
این دو نتیجه از دو مدل متفاوت می‌آیند. باید نشان داد که یک ساختار واحد هم رابطه‌های ساعت و سامانه و هم هندسهٔ فضایی سازگار با نسبیت را بازتولید می‌کند. این مسئله باز است.|The results come from different models. A common account would need to recover both clock–system relations and spatial geometry compatible with relativity. That remains an open problem.
@see:spacetime-models,research
::spacetime-models 10 از چهار فرضیهٔ زمان تا پنج فرضیهٔ فضازمان|From four time hypotheses to five spacetime hypotheses
در مقایسهٔ اولیه، نقش فضا مشخص نبود. حالا دو امکان را هم جدا می‌کنیم. شاید فضا بنیادی باشد و زمان پدیدار شود، یا شاید زمان بنیادی باشد و فضا پدیدار شود. شناسه‌های ST-H به همین مقایسه تعلق دارند.|The initial comparison left space unspecified. We can now distinguish fundamental space with emergent time from fundamental time with emergent space. ST-H identifies this expanded comparison.
%شناسه;فرضیه;بنیاد پیشنهادی|ID;Hypothesis;Proposed basis
:ST-H1;ارتعاش در فضا و زمان بنیادی رخ می‌دهد.;فضازمان|ST-H1;Vibration occurs within fundamental space and time.;Spacetime
:ST-H2;زمان از تغییر در فضایی بنیادی استخراج می‌شود.;فضا و تغییر|ST-H2;Time is derived from change in fundamental space.;Space and change
:ST-H3;فضا از فرایندهای دینامیکی در زمان پدید می‌آید.;زمان و دینامیک|ST-H3;Space emerges from dynamical processes in time.;Time and dynamics
:ST-H4;فضا، زمان و تغییر متقابلاً به هم وابسته‌اند.;روابط متقابل|ST-H4;Space, time and change depend on each other.;Mutual relations
:ST-H5;فضا، زمان و ارتعاش از یک ساختار عمیق‌تر پدید می‌آیند.;ساختار پیشافضازمانی|ST-H5;Space, time and vibration emerge from a deeper structure.;Pre-spatiotemporal structure
#خطر دور در تعریف ارتعاش|A circularity in the vibration hypothesis
برای اینکه یک تغییر را ارتعاش بنامیم، باید بتوانیم ترتیب وضعیت‌ها و تکرار را تشخیص دهیم. برای تعریف فرکانس، مدت هم لازم است. اگر زمان را با ارتعاشی توضیح دهیم که از قبل بر حسب t تعریف شده، همان چیزی را که می‌خواهیم توضیح دهیم مفروض گرفته‌ایم.|Recognising vibration requires an ordering of states and a way to identify recurrence. Frequency also requires duration. Explaining time using an oscillation already defined in terms of t assumes what the explanation should derive.
%مفهوم پیشنهادی;کارکرد و محدودیت|Candidate concept;Role and limitation
:حالت (State);چه توصیف‌هایی ممکن‌اند؟|State;Which descriptions are possible?
:رابطه (Relation);چه چیزهایی با هم مرتبط‌اند؟|Relation;Which elements are connected?
:اطلاعات (Information);کدام تمایز را می‌توان ثبت کرد؟|Information;Which distinction can be recorded?
:هم‌بستگی (Correlation);دانستن یک مقدار چه چیزی دربارهٔ دیگری می‌گوید؟|Correlation;What does one value tell us about another?
:تمایزپذیری (Distinguishability);چه معیاری دو حالت را از هم جدا می‌کند؟|Distinguishability;What criterion separates two states?
:ترتیب علّی (Causal order);اگر ترتیب را مفروض بگیریم، کدام بخش از زمان را از پیش وارد کرده‌ایم؟|Causal order;If we assume order, what aspect of time have we already introduced?
!${inquiryQuestions.reality}
!${inquiryQuestions.distinction}
برای شروع می‌توانیم فقط دو حالت متمایز را تعریف کنیم و ببینیم برای رسیدن به حرکت و نوسان به چه فرض‌های دیگری نیاز داریم.|Start with two distinct states and examine which further assumptions are needed to recover motion and oscillation.
@see:research,distinction,assessment,priority,hypotheses
::research 11 تحقیقات دربارهٔ منشأ فضا، زمان و ارتعاش|Research on the origins of space, time and vibration
!${inquiryQuestions.central}
این صورت‌بندی پیشنهادی، پرسش کلی پروژه را برای بررسی فیزیکی محدودتر می‌کند. پرسش اولیه دربارهٔ موجودیت‌ها و روابط و مسیر محاسباتی حافظه و هویت همچنان مستقل‌اند.|This working formulation narrows the project’s wider question for a physical investigation. The original question about entities and relations and the computational study of memory and identity remain distinct.
>مرور هدفمند اولیه بر شش مقاله از کتاب‌شناسی پروژه و جست‌وجو در ScholarGPT و arXiv. نتایج مدل‌ها، نمایش آزمایشگاهی و استنتاج‌های FSR جدا آمده‌اند. این بررسی پوشش نظام‌مند تمام ادبیات را ادعا نمی‌کند.|This preliminary review connects six studies from the project bibliography and searches through ScholarGPT and arXiv. It separates theoretical results, experimental illustration and FSR inferences. Coverage is selective.
#شش پرسش پژوهشی|Six research questions
%کد;پرسش;نتیجهٔ اولیه و مسیر مطالعه|ID;Question;Preliminary finding and reading
:RQ1;آیا تمایز بدون فضا و زمان قابل تعریف است؟;از نظر ریاضی بله. [[distinction/مثال دو حالت]]|RQ1;Can we define distinction without space or time?;Mathematically, yes. [[distinction/Two states]]
:RQ2;آیا اطلاعات می‌تواند بنیادی‌تر از فضازمان باشد؟;فرضیه‌ای باز. [[distinction/یک بیت]] و [[H13/پیشنهاد H13]]|RQ2;Could information be more fundamental than spacetime?;An open hypothesis. [[distinction/One bit]] and [[H13/proposal H13]]
:RQ3;آیا زمان می‌تواند از روابط میان سامانه‌ها پدیدار شود؟;تحول شرطی در مدل و آزمایش. [[relational-time/مدل]]، [[photon-study/آزمایش]] و [[clock-correlation/محدودیت‌ها]]|RQ3;Can time emerge from relations between systems?;Conditional evolution in a model and experiment. [[relational-time/Model]], [[photon-study/experiment]] and [[clock-correlation/limits]]
:RQ4;آیا فضا می‌تواند از روابط کوانتومی پدیدار شود؟;در مدل‌هایی خاص. [[geometry/مقالهٔ ۴]] و [[causal-sets/مقایسه با ۵]]|RQ4;Can space emerge from quantum relations?;In specific models. [[geometry/Study 4]] and [[causal-sets/comparison with 5]]
:RQ5;آیا ارتعاش می‌تواند منشأ زمان باشد؟;فاز به‌تنهایی تعداد چرخه‌ها را تعیین نمی‌کند. [[periodic-clocks/مقالهٔ ۶]] و [[cycle-memory/حافظه]]|RQ5;Can vibration give rise to time?;Phase alone cannot count cycles. [[periodic-clocks/Study 6]] and [[cycle-memory/memory]]
:RQ6;آیا فضا، زمان و ارتعاش منشأ مشترکی دارند؟;پاسخ قطعی نداریم. [[assessment/ارزیابی شش فرضیه]]|RQ6;Do space, time and vibration share a common origin?;Unresolved. [[assessment/Six hypotheses assessed]]
#شش مقاله و مسئلهٔ هرکدام|Six papers and the problems they address
@paper-guide
@see:question,directions,all-questions,sources
::distinction 11 دو حالت متمایز بدون فضا و زمان|Two distinct states without space or time
!${inquiryQuestions.distinction}
بدون تعریف فضا، زمان، فاصله، جهت، حرکت، جرم، انرژی یا ارتعاش، دو عضو متمایز در مجموعه‌ای انتزاعی در نظر بگیر.|Consider an abstract set with two distinct elements. We have specified no space, time, distance, direction, motion, mass, energy or vibration.
~Ω = {A, B} &nbsp; &nbsp; A ≠ B
با دو نماد دودویی می‌توان عضو انتخاب‌شده را در یک بیت کد کرد. مقدار صفر و یک صرفاً برچسب‌اند. هنوز هیچ حافظهٔ فیزیکی یا دنبالهٔ زمانی نساخته‌ایم.|One bit can encode which element was chosen. Zero and one are labels. We have yet to construct a physical memory or a time sequence.
~A ↦ 0 &nbsp; &nbsp; B ↦ 1
-آیا A به B تبدیل می‌شود؟ آیا B به A تبدیل می‌شود؟|Does A become B? Does B become A?
-آیا هر دو به یک اندازه واقعی‌اند؟|Are both equally real?
-چه رابطه‌ای جز نابرابری میان آن‌ها برقرار است؟|What relation other than inequality connects them?
-آیا می‌توان آن‌ها را در یک مشاهدهٔ فیزیکی از هم تشخیص داد؟|Could a physical observation distinguish them?
#یک آزمون ساده برای فرض تمایز|A simple test of distinction alone
اگر برچسب‌ها را جابه‌جا کنیم، گزارهٔ نابرابری همچنان درست است. در این ساختار هیچ ویژگی‌ای A را به‌عنوان آغاز بر B ترجیح نمی‌دهد. افزودن رابطهٔ جهت‌دار یا قاعدهٔ گذار، فرض تازه‌ای وارد می‌کند.|Swap the labels and the inequality still holds. Nothing in that structure picks A over B as the beginning. Adding a directed relation or a transition rule introduces a further assumption.
>تمایز ریاضی به‌تنهایی وجود فیزیکی دو حالت، ترتیب، فاصله یا امکان گذار بین آن‌ها را اثبات نمی‌کند.|Mathematical distinction alone establishes neither physical existence nor order, distance or a possible transition.
@see:research,causal-sets,graph,H13,assessment
::relational-time 11 آیا زمان از روابط میان سامانه‌ها پدید می‌آید؟|Can time emerge from relations between systems?
@study-1
پیج و ووترز جهان مدل را به ساعت C و سامانهٔ مورد مشاهده S تقسیم می‌کنند. در یک مثال ساده با N قرائت متمایز و متعامد و وزن یکسان، حالت مشترک را می‌توان چنین نمایش داد. [29]|Page and Wootters divide their model into clock C and observed system S. A simple example with N orthogonal, equally weighted clock readings illustrates the joint state. [29]
~|Ψ⟩ = (1/√N) <span class="sum-limits"><sup>N</sup>∑<sub>n=1</sub></span> |tₙ⟩<sub>C</sub> ⊗ |ψₙ⟩<sub>S</sub>
%قرائت ساعت;حالت شرطی سامانه|Clock reading;Conditional system state
:C₁;S₁|C₁;S₁
:C₂;S₂|C₂;S₂
:C₃;S₃|C₃;S₃
:C₄;S₄|C₄;S₄
حالت کلی می‌تواند ایستا باشد، در حالی که حالت شرطی سامانه با قرائت ساعت فرق می‌کند. شباهت به اسنپ‌شات‌ها در جفت شدن وضعیت‌هاست. بازتولید یک قانون تحول به قید دینامیکی مناسب نیاز دارد. صرف نوشتن جدول، وجود هم‌زمان گذشته، حال و آینده را ثابت نمی‌کند.|The whole can be stationary while the conditional system state varies with the clock reading. The pairings resemble snapshots. Recovering a law of evolution requires a suitable dynamical constraint. A table of pairs cannot establish that past, present and future all coexist.
@see:photon-study,clock-correlation,snapshot-frames,research,H2
::photon-study 11 آزمایش موروا چه چیزی را نشان داد؟|What did Moreva’s experiment show?
@study-2
موروا و همکاران از قطبش دو فوتون درهم‌تنیده استفاده کردند. قرائت یکی نقش ساعت را داشت و تحول دیگری نسبت به آن بررسی شد. [07]|Moreva and colleagues used the polarisations of two entangled photons. One acted as a clock against which the evolution of the other was assessed. [07]
>نمایش آزمایشگاهی تحول شرطی درون فضازمان انجام شد. از این نتیجه نمی‌توان پیدایش زمان کل جهان از وضعیتی بی‌زمان را استنتاج کرد.|The experiment illustrates conditional evolution in a laboratory already in spacetime. It cannot establish how time originated in the universe.
حالت مشترک را یک‌بار به‌صورت کلی و بار دیگر با انتخاب نتیجهٔ اندازه‌گیری ساعت بررسی کن. توزیع شرطیِ نتیجهٔ فوتون دوم می‌تواند برای دو قرائت ساعت متفاوت باشد. همین مقایسه نشان می‌دهد چرا انتخاب ناظر و اطلاعاتی که در اختیار دارد اهمیت پیدا می‌کند.|Consider the joint state first as a whole and then conditioned on a clock measurement. Two readings can yield different conditional distributions for the second photon. The comparison illustrates the importance of which information the observer has access to.
@see:photons,relational-time,clock-correlation,research
::clock-correlation 11 آیا ساعت رابطه‌ای به درهم‌تنیدگی نیاز دارد؟|Does a relational clock require entanglement?
@study-3
سیمونه رییاوتس (Simone Rijavec) حالت‌های خالص و آمیخته و اثر برهم‌کنش ساعت و سامانه را بررسی کرد. در صورت‌بندی بررسی‌شده، برای بعضی حالت‌های آمیخته با ساعت بدون برهم‌کنش می‌توان بدون درهم‌تنیدگی هم تحول شرطی داشت. [52]|Rijavec examined pure and mixed states and clock–system interactions. In the formulation studied, some mixed states admit conditional evolution without entanglement when the clock is non-interacting. [52]
برای FSR این نتیجه انگیزه‌ای برای بررسی هم‌بستگی به معنای عام‌تر است. کافی بودن هر نوع هم‌بستگی برای ساخت یک ساعت از آن نتیجه نمی‌شود.|This motivates studying correlations more broadly in FSR. It does not imply that any correlation will serve as a clock.
@see:relational-time,photon-study,quantum-links,research,H2
::geometry 11 آیا فضا از درهم‌تنیدگی پدید می‌آید؟|Can space emerge from entanglement?
@study-4
در مثال هولوگرافیک ون رامسدونک، دو بخش یک سامانهٔ کوانتومی را در نظر بگیر. با کاهش درهم‌تنیدگی، هندسهٔ متناظر می‌تواند چنان تغییر کند که دو ناحیه از هم دور شوند و اتصال میانشان در یک حد از بین برود. [06]|Consider two parts of a quantum system in Van Raamsdonk’s holographic example. Reducing entanglement can change the corresponding geometry so that the regions pull apart and their connection pinches off in a limit. [06]
@geometry-path
این نمودار مسیر استدلال در یک مدل را نشان می‌دهد. پیکان‌ها توالی زمانیِ ساخته شدن جهان را نمایش نمی‌دهند.|This diagram follows the argument within a model. Its arrows do not represent a chronology of the universe coming into being.
%پدیده;ساختار مورد بررسی;مسئلهٔ باز|Phenomenon;Structure studied;Open problem
:تحول زمانی;هم‌بستگی ساعت و سامانه [29];انتخاب ساعت و قید دینامیکی|Temporal evolution;Clock–system correlations [29];Clock choice and dynamical constraint
:فضای پیوسته;ساختار درهم‌تنیدگی [06];تعمیم هندسهٔ مدل به جهان مشاهده‌شده|Continuous space;Entanglement structure [06];Extension to observed spacetime
این نتایج به دو چارچوب متفاوت تعلق دارند. آیا می‌توان سازوکار پیج–ووترز و هندسهٔ ون رامسدونک را در یک مدل ریاضی مشترک ترکیب کرد؟|These results belong to different frameworks. Could one mathematical model combine the Page–Wootters mechanism and Van Raamsdonk’s geometry?
@see:research,quantum-links,relational-time,causal-sets,H5
::causal-sets 11 آیا می‌توان جهان را از رویدادها و روابط ساخت؟|Can events and relations give rise to a world?
@study-5
نظریهٔ مجموعه‌های علّی (Causal Set Theory) گسسته بودن ساختار بنیادی فضازمان را فرض می‌کند. ترتیب جزئی نشان می‌دهد کدام رویداد می‌تواند پیش از کدام رویداد دیگر در زنجیرهٔ علّی قرار گیرد. میان هر دو عضو قابل مقایسه فقط تعداد متناهی عضو وجود دارد. [53]|Causal set theory postulates a discrete structure underlying spacetime. A partial order specifies which events can precede others causally. Each interval between comparable elements contains only finitely many elements. [53]
@causal-diagram
~E₁ ≺ E₂ ≺ E₄ ≺ E₆
در این نمونه مسیر دیگری از E₁ به E₃ و سپس E₅ و E₆ می‌رود. E₃ به E₄ هم راه دارد. میان E₂ و E₃ در هیچ جهت مسیری وجود ندارد. این دو در ترتیب علّی مقایسه‌ناپذیرند. فاصلهٔ روی کاغذ معنای فیزیکی ندارد و ساعت سراسری تعیین نکرده‌ایم.|A second chain runs through E₁, E₃, E₅ and E₆. E₃ also precedes E₄. No path joins E₂ and E₃ in either direction, so the two are causally incomparable. Spacing on the page has no physical significance and we have assigned no global clock.
>این نمونه به اسنپ‌شات رابطه‌ای نزدیک است، ولی ترتیب را از ابتدا فرض می‌کند. چگونه می‌توان خود ترتیب را از تمایز محض به دست آورد؟|This example resembles a relational snapshot but assumes order from the outset. How could order itself be recovered from distinction alone?
@see:research,snapshot-frames,graph,distinction
::periodic-clocks 11 آیا یک نوسانگر می‌داند چند دور زده است؟|Can an oscillator tell how many cycles have passed?
@study-6
نسخهٔ سوم پیش‌چاپ در ۱۱ مارس ۲۰۲۶ بازنگری شد. پژوهشگران ساعت‌های تناوبی را در دینامیک رابطه‌ای کلاسیک و کوانتومی بررسی می‌کنند. [54]|The third preprint version was revised on 11 March 2026. The authors analyse periodic clocks in both classical and quantum relational dynamics. [54]
این بار از بیشینهٔ مثبت آغاز می‌کنیم و هر بار یک دورهٔ کامل منتظر می‌مانیم. در مثال اسنپ‌شات‌ها هر نمونه فقط یک‌چهارم دوره با قبلی فاصله داشت.|This time start at the positive maximum and sample once per full period. The earlier snapshot example used quarter periods.
~x(t) = A cos(ωt) &nbsp; &nbsp; T = 2π / ω
~x(t + T) = x(t) &nbsp; &nbsp; v(t + T) = v(t)
اگر فقط موقعیت و سرعت لحظه‌ای این نوسانگر ایده‌آل را داشته باشیم، از کجا می‌فهمیم چند دوره سپری شده است؟|Given only this ideal oscillator’s instantaneous position and velocity, how can we tell how many cycles have elapsed?
%نمونه;موقعیت;سرعت;شمارش بیرونی|Sample;Position;Velocity;External count
:S₀;A;۰;۰|S₀;A;0;0
:S₁;A;۰;۱|S₁;A;0;1
:S₂;A;۰;۲|S₂;A;0;2
:S₃;A;۰;۳|S₃;A;0;3
:S₄;A;۰;۴|S₄;A;0;4
ستون آخر را آزمایشگر اضافه کرده است. در توصیف کاملاً رابطه‌ای مقاله، بدون درجهٔ آزادی دیگری برای شمردن، شمارهٔ دور خاصیتی ذاتی برای ساعت تناوبی نیست. [54]|The experimenter added the last column. In the paper’s purely relational setting a winding number has no intrinsic meaning for a periodic clock without additional counting degrees of freedom. [54]
>دانستن فاز به‌تنهایی برای بازسازی تاریخچه کافی نیست. یک شمارنده، اثر فیزیکی در محیط یا هم‌بستگی با سامانه‌ای دیگر می‌تواند اطلاعات اضافه را نگه دارد.|Phase alone cannot reconstruct a history. A counter, a record in the environment or correlations with another system can retain extra information.
آیا تکرار یک حالت، وارونگی مسیر و سفر به گذشته یک معنا دارند؟ برای مقایسه، نوسانگر را با آزمایش موج و بازسازی لیوان دنبال کن.|Do recurrence, path reversal and time travel mean the same thing? Compare this oscillator with the wave experiment and the restoration of a glass.
@see:cycle-memory,snapshot-frames,reverse,glass,wave,research
::cycle-memory 11 آیا حافظه می‌تواند چرخه‌ها را متمایز کند؟|Can memory distinguish cycles?
>آزمایش پیشنهادی FSR بر اساس محدودیت ساعت تناوبی [54]. این مثال شمارش چرخه‌ها را بررسی می‌کند و ادعایی دربارهٔ پیدایش زمان از حافظه ندارد.|An FSR thought experiment motivated by periodic clocks [54]. It tests cycle counting and makes no claim that memory generates time.
نوسانگر را در انتهای هر دور در حالت A با سرعت صفر می‌بینیم. اکنون یک شمارندهٔ سه‌بیتی اضافه می‌کنیم. O حالت نوسانگر، M حافظه و S حالت ترکیبی آن‌هاست.|At the end of each cycle the oscillator is at A with zero velocity. Add a three-bit counter. O denotes the oscillator state, M the memory, and S their joint state.
~Sₙ = (Oₙ, Mₙ)
%چرخه;نوسانگر;حافظه;حالت کل|Cycle;Oscillator;Memory;Joint state
:۰;A;000;A000|0;A;000;A000
:۱;A;001;A001|1;A;001;A001
:۲;A;010;A010|2;A;010;A010
:۳;A;011;A011|3;A;011;A011
:۴;A;100;A100|4;A;100;A100
~O₀ = O₄ &nbsp; &nbsp; M₀ ≠ M₄ &nbsp; ⇒ &nbsp; S₀ ≠ S₄
بازگشت یک زیرسیستم به وضعیت گذشته، بازگشت کل سامانه را تضمین نمی‌کند.|Restoring a subsystem to a previous state does not guarantee restoration of the whole system.
#وقتی حافظه پُر شود چه اتفاقی می‌افتد؟|What happens when memory fills up?
شمارنده را از دور چهارم تا دور هشتم جلو ببر. عدد روی لغزنده را آزمایشگر می‌داند. ناظر داخلی فقط نوسانگر و سه بیت را می‌بیند.|Advance the counter from cycle four to cycle eight. The experimenter knows the slider value. The internal observer sees only the oscillator and three bits.
@counter
شمارندهٔ سه‌بیتی پس از هشت دور دوباره صفر می‌شود. در مدل محدود ما، بدون هیچ ثبت دیگری، چرخه‌های صفر و هشت تمایزپذیر نیستند.|The three-bit counter rolls over after eight cycles. With no other record in this limited model, cycles zero and eight are indistinguishable.
!${inquiryQuestions.recurrence}
هیچ ناظر داخلی تنها با اطلاعات همان وضعیت نمی‌تواند دو بار وقوع را تشخیص دهد. اینکه از نظر وجودی دو رویداد مستقل داریم یا یک رویداد، به تعریف زمان و هویت رویداد بستگی دارد.|No internal observer could distinguish two occurrences from that state alone. Whether they count as distinct events depends on the account of time and event identity.
@see:periodic-clocks,reset,identical,acsr,H7,H12,H14,research
::assessment 11 ارزیابی فرضیه‌ها و سؤال محوری پیشنهادی|Assessing the hypotheses and the proposed central question
مقایسهٔ فضازمان پنج فرضیه داشت. در این ارزیابی، یک پیشنهاد اکتشافی ششم اضافه می‌کنیم. این جدول با شناسه‌های مستقل ST-H به فهرست اصلی فرضیه‌ها ارجاع می‌دهد و آن را بازشماری نمی‌کند.|The spacetime comparison had five alternatives. This assessment adds an exploratory sixth proposal. ST-H labels are local to this comparison. Links to the FSR registry retain its existing identifiers.
%شناسه و فرضیه;پشتوانه یا انگیزه;وضعیت|ID and hypothesis;Support or motivation;Status
:ST-H1 · بنیادی بودن فضازمان;[[travelling-clocks/پیش‌بینی نسبیت]] [51];بنیادی بودن از انطباق ساعت‌ها با مدل نتیجه نمی‌شود.|ST-H1 · Fundamental spacetime;[[travelling-clocks/Relativistic predictions]] [51];Clock agreement with the model cannot establish fundamentality.
:ST-H2 · پیدایش زمان از تغییر;[[relational-time/زمان رابطه‌ای]] [29] و [[H2/H2]];مدل مشروط، با فرض ساعت و قیود|ST-H2 · Time from change;[[relational-time/Relational time]] [29] and [[H2/H2]];Conditional on a clock and constraints
:ST-H3 · پیدایش فضا از دینامیک;[[geometry/هندسهٔ پدیدارشونده]] [06] و [[H5/H5]];تقدم زمان هنوز ثابت نشده است.|ST-H3 · Space from dynamics;[[geometry/Emergent geometry]] [06] and [[H5/H5]];Priority of time remains unproven.
:ST-H4 · وابستگی متقابل;[[priority/مسئلهٔ تقدم]];وابستگی باید تعریف عملیاتی پیدا کند.|ST-H4 · Mutual dependence;[[priority/Question of priority]];Needs an operational definition.
:ST-H5 · منشأ مشترک;[[quantum-links/دو مسیر نظری]];هنوز یک مدل واحد نداریم.|ST-H5 · Shared origin;[[quantum-links/Two theoretical routes]];No unified model established here.
:ST-H6 · ساختار واقعیت از تمایز و روابط;[[distinction/مثال دو حالت]] و [[H13/H13]];پیشنهاد اکتشافی FSR، نیازمند صورت‌بندی ریاضی|ST-H6 · Structure from distinctions and relations;[[distinction/Two states]] and [[H13/H13]];Exploratory FSR proposal requiring formalisation
#از زمان‌سنجی تا مسئلهٔ پیدایش|From timekeeping to emergence
فرضیهٔ ششم یک نامزد مشخص برای ساختار ناشناختهٔ فرضیهٔ پنجم پیشنهاد می‌کند. تازگی و اعتبار این پیشنهاد هنوز بررسی می‌خواهد. ارتعاش به ترتیب و تکرار متکی است. تمایز را می‌توان با فرض‌های کمتری تعریف کرد، ولی برای رسیدن به دینامیک باید منشأ قواعد گذار را هم روشن کرد.|The sixth proposal names a candidate for the fifth hypothesis’s unknown structure. Its novelty and validity remain unverified. Vibration requires order and repetition. Distinction needs fewer assumptions, but deriving dynamics also requires an account of transition rules.
!${inquiryQuestions.central}
در این شش مطالعه، نظریهٔ تجربی پذیرفته‌شده‌ای که همهٔ مراحل را یکجا توضیح دهد پیدا نکردیم. برای پیشروی باید در هر مدل مشخص کنیم کدام روابط را فرض کرده‌ایم و کدام ویژگی‌ها واقعاً از آن‌ها به دست آمده‌اند.|These six studies do not establish an empirically accepted account of all steps together. Each model needs to distinguish assumed relations from the properties actually derived.
#پرسش‌های بعدی|Further questions
-آیا می‌توان تنها از اطلاعات و تمایز ریاضی، هم فاصله و هم مدت را استخراج کرد؟|Can both distance and duration be derived from information and mathematical distinction alone?
-در یک مدل مشترک، کدام هم‌بستگی‌ها هم نقش ساعت دارند و هم هندسه را تعیین می‌کنند؟|In a shared model, which correlations could both serve as a clock and determine geometry?
-آیا یک عامل بدون زمان‌مهر می‌تواند با نوسانگر و حافظهٔ محدود، ترتیب و مدت رخدادها را تخمین بزند؟|Could an agent without timestamps estimate event order and duration using an oscillator and limited memory?
@see:research,spacetime-models,priority,directions,hypotheses,all-questions
::all-questions 12 فهرست پرسش‌های FSR|FSR question index
@question-index
`;

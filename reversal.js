'use strict';
// A single bilingual wording feeds the home page, reader and question index.
const reverseOpening='Reversing به چه معناست؟|What does reversing mean?';
const reversalCore=[
 ['trsi','آیا معکوس کردن تمام تحولات یک سیستم موجب بازگشت به وضعیت پیشین می‌شود یا موجب ایجاد وضعیت جدیدی با ویژگی‌های یکسان می‌شود؟|Does reversing every transition restore an earlier state or produce a new instance with identical properties?','نقطهٔ آغاز TRSI|Origin of TRSI'],
 ['event-identity','اگر هیچ ویژگی فیزیکی یا اطلاعاتی نتواند دو وقوع یک وضعیت کاملاً یکسان را از یکدیگر متمایز کند، آیا فرض وجود دو لحظهٔ متفاوت، خودش یک فرض اضافی دربارهٔ ساختار واقعیت است؟|If no physical or informational feature distinguishes two occurrences of exactly the same state, is positing two distinct moments an extra assumption about reality?','هویت زمانی|Temporal identity'],
 ['direction-records','آیا بدون حافظه و اطلاعات باقی‌مانده از گذشته، تشخیص جهت زمان امکان‌پذیر است؟|Can we infer the direction of time without memories or surviving records of the past?','اطلاعات و جهت زمان|Information and time’s arrow'],
 ['time-order','آیا جهان برای تغییر به ترتیبی بیرون از خودش نیاز دارد؟|Does the universe need an external ordering in order to change?','زمان و تغییر|Time and change']
];
const reversalResearch=[
 ['reversal-tests','از روی ارتفاع موج، در چه نقطه‌ای حتی با دیدن کل مسیر نمی‌توان جهت حرکت را تشخیص داد؟|At which turning point can the entire height trace hide the direction of travel?'],
 ['event-identity','آیا هویت یک حالت فقط به محتوای آن وابسته است یا تاریخچهٔ رسیدن به آن هم جزئی از تعریف است؟|Is a state defined by its contents alone or also by the history that led to it?'],
 ['direction-records','چگونه می‌توان بازگردانی را از یک بازدید طبیعی که همان رد حافظه را به جا می‌گذارد تشخیص داد؟|How could we distinguish restoration from a natural revisit leaving the same memory trace?'],
 ['return-tests','چگونه ماندن در یک ناحیه را از ورود دوباره پس از خروج جدا کنیم؟|How can we separate staying in a region from re-entering after departure?'],
 ['time-order','آیا می‌توان با خواندن یک نوسانگر و بدون دریافت شمارهٔ گام، وضعیت نوسانگر دیگری را در داده‌های تازه پیش‌بینی کرد؟|Can one oscillator predict a second on unseen data without access to the step number?'],
 ['trsi-audit','آزمایش‌های TRSI به کدام بخش‌های پرسش اصلی پاسخ داده‌اند و چه چیزی هنوز باز است؟|Which parts of the founding question have TRSI experiments answered and what remains open?']
];

const reversalText = `
::reversing 14 ${reverseOpening}
روی منحنی سینوسی از مبدأ به سمت راست حرکت کن. در قله ارتفاع یک است. قدم بعدی تو را پایین می‌آورد، اما همچنان سمت راست قله‌ای. برای برگشتن باید جای پاهایت را از آخر به اول طی کنی.|Walk right along a sine curve from the origin. At the crest the height is one. Your next step takes you downhill, still to the right of the crest. To retrace the walk, visit your footprints in reverse order.
~y = sin(x) &nbsp; · &nbsp; ẏ = cos(x) ẋ
اینجا x مختصات افقیِ بازشده بر حسب رادیان است. با ẋ مثبت هم ẏ می‌تواند منفی شود. این مدل حرکت روی یک نمودار را توصیف می‌کند. برای وارونگی یک سیگنال به [[wave/آزمایش موج]] برو.|Here x is the unwrapped horizontal coordinate in radians. A positive ẋ can give a negative ẏ. This is motion along a graph. For time reversal of a signal, see the [[wave/wave lab]].
@reversal-lab
#کدام کمیت برگشته است؟|What has returned?
%گام;مختصات x;ارتفاع y|Step;Coordinate x;Height y
:S₀;0;0
:S₁;π/2;1
:S₂;π;0
:S₃;3π/2;<bdi dir="ltr">−1</bdi>
:S₄;2π;0
:S₅;5π/2;1
:S₆;3π;0
در این جدول S فقط نام ایستگاه است. ادامهٔ مسیر از S₄ به S₅ تکرار الگوی ارتفاع است. در بازپیمایی، ترتیب ایستگاه‌ها عوض می‌شود.|Here S labels a waypoint only. Going from S₄ to S₅ repeats the height pattern. Retracing reverses the waypoint order.
~S₀ → S₁ → S₂ → S₃ → S₄ &nbsp; (ẋ &gt; 0)
~S₄ → S₃ → S₂ → S₁ → S₀ &nbsp; (ẋ &lt; 0)
%مفهوم;معیار|Concept;Criterion
:تکرار · Repetition;یک الگو دوباره دیده می‌شود.|Repetition;A pattern is observed again.
:بازگشت · Recurrence;سامانه دوباره به حالت یا همسایگی مشخص آن می‌رسد. تعریف ناحیه و دقت مهم است.|Recurrence;The system revisits a state or a specified neighbourhood. Resolution matters.
:وارونگی · Reversal;ترتیب مسیر و جهت متغیرهای وابسته به حرکت به‌درستی معکوس می‌شوند.|Reversal;The path order reverses with the appropriate transformation of motion variables.
:بازیابی · Restoration;همهٔ مؤلفه‌های تعیین‌شده از نو تنظیم می‌شوند. بارگذاری تصویر می‌تواند مراحل میانی را حذف کند.|Restoration;All specified components are reinstated. Loading a snapshot can skip the intermediate steps.
#دو عبور از دره|Two passes through the trough
اگر حالت را با مختصات و سرعت افقی تعریف کنیم، هنگام عبور از دره حتی با صفر بودن سرعت عمودی، جهت حرکت افقی ثبت می‌شود.|Include horizontal velocity in the state. At the trough vertical velocity vanishes, yet the horizontal direction remains recorded.
~S = (x, y, vₓ) &nbsp; · &nbsp; v &gt; 0
~S₃ = (3π/2, −1, +v) ≠ S′₃ = (3π/2, −1, −v)
پس مکان همان است و حالت متفاوت. اگر همهٔ مؤلفه‌های تعریف‌شده هم برابر شوند، تنها یک مقدار حالت داریم. برای شمارش دفعات وقوعش به تعریف جداگانهٔ رخداد نیاز داریم.|The point coincides and the states differ. If all defined components agree, there is one state value. Counting its occurrences requires a separate event definition.
@see:trsi,reversal-tests,event-identity,reverse,wave
::trsi 14 از وارونگی مسیر تا هویت زمانی|From reversal to temporal identity
!${reversalCore[0][1]}
@trsi-origin
این پرسش نقطهٔ شروع TRSI است. در عبارت «وضعیت جدید با ویژگی‌های یکسان» باید معلوم کنیم چه چیزی جدید است. اگر حتی یک مؤلفهٔ حالت فرق کند، حالت متفاوت است. اگر همه برابر باشند، آنچه ممکن است تازه باشد وقوع آن حالت در یک تاریخ است.|This is the founding question of TRSI. In “a new state with identical properties”, what is new matters. A single differing component makes a different state. When all agree, the candidate for novelty is an occurrence in a history.
#فرضیهٔ برگشت‌پذیری وضعیت و هویت زمانی|State reversibility and temporal identity
در یک سامانهٔ برگشت‌پذیر و با کنترل مناسب می‌توان مسیر مکانی را بازپیمود. با بازیابی همهٔ متغیرها، حالت پیشین نیز بازتولید می‌شود. از این برابری به‌تنهایی نمی‌توان رسیدن به همان رخداد گذشته را نتیجه گرفت. این صورت دقیق‌تر [[H9/فرضیهٔ H9 در FSR]] است.|A reversible system can retrace a configuration path. Restoring every variable also recovers the earlier state. That equality alone cannot establish a return to the same past event. This refines [[H9/FSR hypothesis H9]].
@lineage
#جهان کوچک آزمایش|A small experimental world
~Uₙ = (Xₙ, Vₙ, Eₙ, Mₙ, Wₙ)
در این مدل X مکان، V سرعت، E انرژی، M حافظه و W محیط است. انرژی می‌تواند از مکان و سرعت به دست آید. در مدل تصادفی، وضعیت مولد اعداد تصادفی را هم برای بازپخش دقیق ذخیره کن. n فقط شمارهٔ گام در دفتر آزمایشگر است. گنجاندن آن در تعریف حالت، تفاوت دو گام را از پیش تحمیل می‌کند.|X denotes position, V velocity, E energy, M memory and W environment. Energy may be derived from position and velocity. Store the random generator state too for exact stochastic replay. The experimenter uses n as a step label. Including it in U would force distinct steps to differ by definition.
@reversal-flow
در [[reversing/آزمایش تعاملی]] یک تصویر بگیر، قدم بزن و جهت را عوض کن. سپس همان تصویر را با و بدون حافظه و محیط بازیابی کن. از میان پنج مؤلفه، کدام‌ها با تصویر اولیه برابرند؟|In the [[reversing/interactive lab]], save a snapshot, walk and turn around. Then reload it with and without memory and environment. Which of the five components match the saved state?
#سه مسیر مستقل پژوهش|Three distinct lines of inquiry
-[[event-identity/برگشت‌پذیری و هویت زمانی]] به تعریف حالت، تصویر و رخداد می‌پردازد.|[[event-identity/Reversibility and temporal identity]] concerns states, snapshots and occurrences.
-[[time-order/منشأ زمان]] نقش ساعت درونی و تقدم زمان یا تغییر را بررسی می‌کند.|[[time-order/The origin of time]] concerns internal clocks and the priority of time or change.
-[[direction-records/اطلاعات و جهت زمان]] به حافظه، آنتروپی و دسترسی ناظر به رد گذشته می‌پردازد.|[[direction-records/Information and time’s arrow]] concerns memory, entropy and access to records.
پاسخ یک شاخه پاسخ دو شاخهٔ دیگر را تعیین نمی‌کند. ارزیابی هر سه در [[trsi-audit/بررسی شواهد TRSI]] آمده است.|An answer in one area does not settle the others. See the [[trsi-audit/TRSI evidence review]] for all three.
@see:reversing,reversal-tests,H9,trsi-audit
::event-identity 14 یک حالت، چند رخداد؟|One state, how many occurrences?
!${reversalCore[1][1]}
دیدن اطلاعات اسنپ‌شات دوم از درون اسنپ‌شات سوم، اطلاعاتِ ناظر در مرحلهٔ سوم را تغییر می‌دهد. حالا به‌جای خواندن یک پرونده، خود جهان را بازیابی کن.|Reading snapshot two inside snapshot three changes what the observer knows at step three. Now restore the world itself instead of reading a file.
~U₀ → U₁ → U₂ → U₃ → U′₂ → U′₁ → U′₀
علامت پریم فقط شاخهٔ برگشت را مشخص می‌کند. اگر تکانه یا حافظه فرق کند، U′₂ ≠ U₂. اگر تمام مکان‌ها، تکانه‌ها، میدان‌ها، اطلاعات ناظر، محیط و روابطِ درون مدل بازیابی شده باشند، U′₂ = U₂. نبود تفاوت قابل مشاهده به‌تنهایی برابری همهٔ متغیرهای پنهان را تضمین نمی‌کند.|Primes label the return branch. If momentum or memory differs, U′₂ ≠ U₂. Restore all positions, momenta, fields, observer records, environmental variables and relations in the model and U′₂ = U₂. Observational agreement alone cannot guarantee equality of hidden variables.
#سه معیار برای «همان»|Three ways to read “the same”
%معیار;مثال|Criterion;Example
:هم‌ارزی مشاهده‌ای;دو جسم ارتفاع یکسانی نشان می‌دهند. ناظر فعلاً جهت را نمی‌بیند.|Observational equivalence;Two objects give the same height. Their directions are hidden from this observer.
:همسانی کیفی;دو نسخهٔ یک ساعت از نظر همهٔ ویژگی‌های مورد مقایسه یکسان‌اند.|Qualitative identity;Two clocks match in all the properties under comparison.
:این‌همانی عددی;ساعت تعمیرشده ممکن است همان یک ساعت باشد، هرچند چند ویژگی آن عوض شده است. ملاک تداوم باید روشن باشد. [56]|Numerical identity;A repaired clock may be one and the same clock through changes in its properties. The criterion of persistence matters. [56]
${reversalResearch[1][1]}
اگر تاریخچه در حافظه یا محیط ثبت شده باشد، همان رد بخشی از حالت است. اگر تنها پژوهشگر بیرونی مسیر را می‌داند، می‌تواند رخداد را زوجِ شماره و حالت تعریف کند.|A record in memory or the environment belongs to the state. If only the external researcher knows the path, they can define an event as a pair of index and state.
~Mₐ ≠ Mᵦ ⇒ Uₐ ≠ Uᵦ
~U₁₀₀ = U₅₀₀ &nbsp; · &nbsp; (100, U₁₀₀) ≠ (500, U₅₀₀)
~Event(U) ≔ U &nbsp; ⇒ &nbsp; Event(U₁₀₀) = Event(U₅₀₀)
با این قرارداد، بازتولید حالت یک وقوع دیگر است. در قراردادی که هویت رخداد را فقط با محتوای حالت تعیین کند، این دو برچسب به یک رخداد ارجاع می‌دهند. هیچ‌یک از دو قرارداد نتیجهٔ آزمایش نیست.|Under that convention restoration gives another occurrence. If event identity depends solely on state content, the two labels refer to one event. Both are conventions.
>پرسش باز این است که آیا وقتی هیچ ثبت داخلی باقی نمانده، جدا دانستن دو لحظه پیامد قابل اندازه‌گیری دارد.|It remains open whether distinguishing two moments has a measurable consequence when no internal record survives.
@see:cycle-memory,identical,reset,continuity,time-order,H4,H9
::reversal-tests 14 از نمودار سینوسی تا جرم و فنر|From the sine curve to a mass on a spring
!${reversalResearch[0][1]}
روی نمودار، گام رفت xₙ₊₁ = xₙ + Δx و گام برگشت xₙ₊₁ = xₙ − Δx است. از ۲π به بعد سه انتخاب داریم.|Use xₙ₊₁ = xₙ + Δx going out and xₙ₊₁ = xₙ − Δx coming back. At 2π there are three choices.
%روش;ارتفاع در نمونه‌های ربع‌دوره|Method;Height at quarter turns
:ادامه;<bdi dir="ltr">0 → 1 → 0 → −1 → 0 → 1 → 0 → −1 → 0</bdi>|Continue;0 → 1 → 0 → −1 → 0 → 1 → 0 → −1 → 0
:بازپیمایی;<bdi dir="ltr">0 → 1 → 0 → −1 → 0 → −1 → 0 → 1 → 0</bdi>|Retrace;0 → 1 → 0 → −1 → 0 → −1 → 0 → 1 → 0
:بارگذاری;<bdi dir="ltr">S₄ → S₀</bdi>، بدون نمونه‌های میانی|Reload;S₄ → S₀ with no intermediate samples
برای هر مبدأ a، فاصلهٔ d از صفر تا ۲π را به ۱۰۰۱ نمونه با دو سر بازه تقسیم کردیم. خطای زیر بزرگ‌ترین اختلاف ارتفاع با برگشت ایدئال است. ضریب k جهت و نسبت سرعت را تعیین می‌کند.|For each starting point a we sampled 1,001 equally spaced offsets d from 0 to 2π inclusive. The error below is the maximum height difference from ideal retracing. k specifies direction and relative speed.
~D = max<sub>d</sub> |sin(a + kd) − sin(a − d)|
%مبدأ;حرکت;بیشینهٔ اختلاف|Start;Motion;Max difference
:2π;برگشت دقیق;0|2π;Ideal return;0
:2π;ادامه;2|2π;Continue;2
:2π;برگشت ۱٪ سریع‌تر;0.06279|2π;Return 1% faster;0.06279
:π/2;برگشت دقیق;0|π/2;Ideal return;0
:π/2;ادامه;≈ 0|π/2;Continue;≈ 0
~sin(π/2 + d) = sin(π/2 − d) = cos(d)
در قله، حتی تمام ارتفاع‌های آینده برای تشخیص دو جهت کافی نیستند، به شرط آنکه اندازهٔ گام‌ها یکسان باشد. یک اندازه‌گیری از مختصات افقی پس از حرکت این ابهام را رفع می‌کند. این بازاجرا با خطای ۱٪، مستقل از آزمایش ۰٫۱٪ مکان در نسخهٔ اول TRSI است.|At the crest the entire future height trace hides direction for matched step sizes. A single unwrapped horizontal position measurement after departure resolves it. This 1% height comparison is independent of the original TRSI 0.1% position test.
#آیا با وارونه کردن سرعت تمام حالت‌ها برمی‌گردند؟|Does flipping velocity recover every state?
~mẍ = −kx &nbsp; · &nbsp; S = (x, v) &nbsp; · &nbsp; E = (mv² + kx²)/2
اینجا x جابه‌جایی جرم است. برای نوسانگر ایدئال با p = mv، تبدیل وارونگی زمانی مکان را حفظ و تکانه را قرینه می‌کند. اگر F تحول یک گام باشد، رابطهٔ زیر برای دینامیک برگشت‌پذیر راه بازپیمایی را نشان می‌دهد. میرایی یا میدان خارجی می‌تواند به کنترل جداگانه نیاز داشته باشد. [55]|Here x is the mass displacement. For this ideal oscillator with p = mv, time reversal preserves position and flips momentum. If F advances one step, the identity below gives a retracing protocol for reversible dynamics. Damping or external fields can require separate controls. [55]
~R(q,p) = (q,−p) &nbsp; · &nbsp; R F R = F⁻¹
جرم و ثابت فنر را یک بگیر. با x₀ = 0.8 و v₀ = 0.3 تا T = 4 پیش برو. در ۱۰۰۰ گام همهٔ حالت‌ها را ذخیره کن. سرعت را برگردان و با همان قانون ۱۰۰۰ گام دیگر بردار. هر گام برگشت را با همتای متناظر در ترتیب عکس مقایسه کن.|Set m = k = 1, x₀ = 0.8 and v₀ = 0.3. Store 1,000 steps to T = 4. Flip velocity and evolve for another 1,000 steps under the same law. Pair each return sample with its counterpart in reverse order.
~qᴿ(t) = qᶠ(T − t) &nbsp; · &nbsp; pᴿ(t) = −pᶠ(T − t)
~Eₓ = √[Σᵢ (x<sub>i</sub><sup>R</sup> − x<sub>n−i</sub><sup>F</sup>)² / (n+1)]
~Eᵥ = √[Σᵢ (v<sub>i</sub><sup>R</sup> + v<sub>n−i</sub><sup>F</sup>)² / (n+1)]
علامت جمع، سرعت وارونه را می‌سنجد. برای برابری مستقیم، تفاضل بگیر. در این اجرا خطای مکان حدود ۲٫۲۶×۱۰⁻¹⁴ و خطای سرعت وارونه ۱٫۶۵×۱۰⁻¹⁴ بود. در پایان سرعت حدود منفی ۰٫۳ است. یک وارونگی دیگر حالت اولیه را تا خطای عددی بازیابی می‌کند.|The sum tests reversed velocity. Use subtraction for direct equality. Position RMS was about 2.26×10⁻¹⁴ and reversed velocity RMS 1.65×10⁻¹⁴. The final velocity is about −0.3. A second flip recovers the initial state to numerical precision.
@see:reversing,trsi-audit,return-tests,H9
::direction-records 14 ناظر، حافظه و جهت زمان|Observers, memory and temporal direction
!${reversalCore[2][1]}
یک عامل ساده روی حلقه‌ای با ۱۷ خانه راه می‌رود. خانه‌هایی را که ترک می‌کند در حافظهٔ رویدادی ثبت می‌کند و روی زمین ردپا می‌گذارد. دانش معنایی او قانون تشخیص خانهٔ آشناست. این تفکیک به [[acsr/بحث حافظه در ACSR]] مربوط است.|A simple agent walks on a ring of 17 sites. It stores departed sites in episodic memory and leaves footprints. Its rule for recognizing familiar sites represents semantic knowledge. This distinction connects to [[acsr/memory in ACSR]].
@observer-flow
عامل پس از پنج قدم به مکان اولیه بازگردانده می‌شود. در هر چهار سناریو، بخش مکانیکی بازیابی می‌شود. «حفظ» یعنی ردهای پنج قدم باقی می‌مانند. «بازیابی» یعنی مؤلفه به محتوای پیش از حرکت برمی‌گردد.|After five steps the agent is reset to its starting site. The mechanical part is restored in every case. Keep means retaining the five-step record. Restore means resetting the component to its earlier contents.
%حالت;حافظه;محیط;سرنخ|Case;Memory;World;Cue
:A;حفظ;حفظ;هر دو|A;Keep;Keep;Both
:B;بازیابی;حفظ;ردپا|B;Restore;Keep;Footprint
:C;حفظ;بازیابی;خاطره|C;Keep;Restore;Memory
:D;بازیابی;بازیابی;هیچ‌کدام|D;Restore;Restore;Neither
${reversalResearch[2][1]}
در ۱۷ جفت آزمون متوازن، قانون «خانه را دیده‌ام یا ردپا دارد» در A تا C دقت ۱۰۰٪ و در D دقت ۵۰٪ داشت. اما پس از یک دور آزاد، هر ۱۷ بار به‌اشتباه اعلام بازگردانی کرد. این عامل آشنایی را تشخیص می‌دهد. برای تشخیص علت بازدید، سرنخ مستقل لازم است.|On 17 balanced pairs, “seen here or footprint present” scored 100% in A–C and 50% in D. After an uninterrupted lap it falsely reported a reset in all 17 trials. Familiarity alone does not identify the cause of the visit.
#مرز استدلال|Limit of the argument
~P(O ∣ original) = P(O ∣ restored)
اگر کل حالت درونی، قانون تحول و توزیع مشاهدات یکسان باشند و راهی از بیرون وجود نداشته باشد، هیچ تصمیمی بر اساس O از حدس مبتنی بر احتمال‌های پیشین بهتر نیست. در دو گروه هم‌اندازه این حد ۵۰٪ است. نبود حافظهٔ شخصی کافی نیست، چون محیط می‌تواند رد داشته باشد.|With identical internal state, transition and observation laws and no outside channel, decisions based on O cannot beat prior-only guessing. For balanced groups this gives 50%. Loss of personal memory alone leaves possible environmental evidence.
>تشخیص یک بازگردانی و تشخیص جهت زمان دو مسئله‌اند. برای بررسی جهت، توالی‌های رفت و وارونه را بدون برچسب، با دسترسی‌های مختلف به هم‌بستگی‌ها مقایسه کن. منشأ پیکان زمان هنوز باز است.|Detecting a reset and inferring a temporal direction are separate tasks. Compare unlabelled forward and reversed sequences at different levels of access to correlations. The origin of the arrow remains open.
@see:reversing,reset,acsr,entropy,H7,H12,H14
::return-tests 14 خروج، بازگشت و پایداری مسیر|Exit, reentry and path stability
!${reversalResearch[3][1]}
در زنجیرهٔ فنری TRSI مکان هر ذرهٔ برچسب‌دار را در خانه‌های مربعیِ یک‌واحدی قرار بده. تا وقتی دست‌کم یک ذره از خانهٔ آغازینش بیرون نرفته، بازدید بعدی را ماندن حساب کن. بازگشت درشت‌دانه اولین ورود دوبارهٔ همه به خانه‌های خودشان است.|In the TRSI spring chain, assign each labelled particle to a unit square. Count persistence until at least one leaves its original cell. The first subsequent simultaneous match of every initial cell is a coarse reentry.
%معیار;چه چیزی سنجیده می‌شود|Criterion;What is measured
:دقیق;برابری مؤلفه به مؤلفه در نمایش عددی انتخاب‌شده|Exact;Component equality in the chosen representation
:تقریبی;بیشترین اختلاف مختصات تا آستانهٔ از پیش مشخص|Approximate;Maximum coordinate error within a declared tolerance
:درشت‌دانه;برابری خانه‌ها با مرزبندی ثابت|Coarse;Matching cells for a fixed partition
:آزاد یا با مداخله;مقایسهٔ ادامهٔ آزاد و برگرداندن سرعت‌ها از یک نقطهٔ مشترک|Free or controlled;Free continuation versus a velocity flip from the same point
در هشت اجرای ۱۰ ذره‌ای، بذرهای ۳۲ تا ۳۹ و پنجرهٔ ۱۶۰ گام، در گام ۸۰ سرعت‌ها را برگرداندیم. اولین ورودهای دوباره پس از خروج در شاخهٔ آزمایش چنین بودند.|In eight ten-particle runs, seeds 32–39, we flipped velocities at step 80 of a 160-step window. First reentries after exit in the intervention branch were
~155, 159, 151, 4, 159, 155, 160, 160
در اجرای چهارم، هر دو شاخه پیش از مداخله در گام ۴ برگشتند. در هفت جفت دیگر فقط شاخهٔ وارونه در این پنجره برگشت. هیچ‌یک به‌تنهایی برابری تکانه‌ها را نشان نمی‌دهد. قضیهٔ بازگشت پوانکاره برای تحول حافظ اندازه در فضای با اندازهٔ متناهی، بازدید دوباره از مجموعه را برای تقریباً همهٔ نقاط آن تضمین می‌کند. این آزمایش محدود اثبات قضیه یا بازگشت دقیق حالت نیست. [58]|In run four both branches returned at step 4 before intervention. In the other seven pairs only the reversed branch returned within this window. Momentum equality does not follow. Poincaré recurrence for a measure-preserving map on a finite measure space concerns revisits to a set for almost every point in it. A finite echo test establishes neither the theorem nor exact state recurrence. [58]
#طرح بعدی، جعبهٔ برخوردی|Next experiment, a collision box
~U = {(xᵢ, yᵢ, vₓᵢ, vᵧᵢ)} &nbsp; · &nbsp; i = 1,…,N
پیشنهاد برای ۱۰۰۰ ذره با برخورد کشسان، وارونگی همهٔ سرعت‌ها را با ۹۹۹ سرعت، خطای کوچک، اصطکاک و نویز مقایسه کن. اندازهٔ سامانه را هم تغییر بده. مدل فعلی فنر دارد و حساسیت آشوبناک را روی نگاشتی جدا می‌سنجد.|For 1,000 elastically colliding particles, compare flipping all velocities with flipping 999, adding small perturbations, friction or noise, and varying size. The current model uses springs and tests chaotic sensitivity on a separate map.
-برای پرسش لوشمیت، اثر وارونگی میکروسکوپی بر جهت تغییر آنتروپی را بررسی کن. برای سنجش پایداری بازگشت، افت شباهت پس از اختلال را مانند آزمون پژواک لوشمیت دنبال کن.|For Loschmidt’s reversibility objection, track the direction of entropy change under microscopic reversal. To study echo stability, track how perturbations reduce return fidelity.
-خطای مکان و سرعت، رانش انرژی و خطای کل مسیر را جدا گزارش کن. برای خانه‌های ثابت با سهم ذرات pᵢ، تغییر آنتروپی اشغال را بر حسب بیت محاسبه کن.|Report position and velocity error, energy drift and path error separately. For a fixed partition with occupancy fractions pᵢ, compute the change in occupancy entropy in bits.
~H = −Σᵢ pᵢ log₂ pᵢ &nbsp; · &nbsp; pᵢ &gt; 0
-اختلاف رکوردهای حافظه، عدم قطعیت باقی‌مانده دربارهٔ ورودی، سهم بازگشت‌های موفق و دقت و هشدار کاذب ناظر را هم ثبت کن. آنتروپی اشغال به تفکیک خانه‌ها وابسته است.|Record differing memory entries, residual uncertainty about the input, fraction of successful returns, observer accuracy and false alarms. Occupancy entropy depends on resolution.
@see:entropy,direction-records,trsi-audit
::time-order 14 چه کسی گام‌ها را می‌شمارد؟|Who counts the steps?
!${reversalCore[3][1]}
~A → B → C → B → A
~0 → 1 → 2 → 3 → 4
ردیف بالا فقط جایگاه روی مسیر را نشان می‌دهد. ردیف پایین تعداد تحول‌ها را می‌شمارد. برای پارامتر ترتیب τ، هنگام رفت dx/dτ مثبت و هنگام برگشت منفی است. در هر دو شاخه Δτ مثبت را فرض کرده‌ایم. بنابراین این شکل برگشت‌ناپذیری بنیادی زمان را اثبات نمی‌کند.|The top row shows a path coordinate. The lower row counts transitions. With ordering parameter τ, dx/dτ is positive going out and negative coming back. We assumed positive Δτ on both branches. The diagram cannot establish fundamental irreversibility.
@order-flow
%سطح;چه چیزی اندازه می‌گیرد|Level;What it tracks
:ترتیب محاسبه;ترتیب اجرای دستورهای شبیه‌ساز، حتی هنگام بارگذاری یک حالت قدیمی|Computational order;The program’s execution order even during a reload
:زمان فیزیکی درونی;خوانش ساعت و روابط متغیرهای داخل مدل|Internal physical time;Clock readings and relations inside the model
:زمان تجربه‌شده;توالی ادراک‌ها و ثبت‌های در دسترس ناظر|Experienced time;The sequence of perceptions and records accessible to an observer
#دو توصیف از یک آزمایش|Two accounts of one experiment
~A &nbsp; · &nbsp; S(t + Δt) = F(S(t), Δt)
~B &nbsp; · &nbsp; S<sub>target</sub> = G(S<sub>clock</sub>)
${inquiryQuestions.priority}
در A پارامتر مستقل حتی با توقف تغییرات می‌تواند جلو برود. در B با توقف همهٔ تغییرات، ساعت درونی هم نشانه‌ای از گذر نمی‌سازد. در هر دو می‌توان برابری حالت را تعریف کرد. در B خوانش تکراری ساعت ممکن است چند پاسخ بدهد. جهت، شمارندهٔ دور یا ساعت دوم می‌تواند به رفع ابهام کمک کند. [54]|In A an independent parameter can advance during a freeze. In B a frozen internal clock supplies no elapsed-time signal. Both allow state equality. In B repeated readings can give multiple targets. Direction, cycle count or a second clock can help. [54]
#پیش‌بینی با دو نوسانگر|Prediction with two oscillators
${reversalResearch[4][1]}
~qᴬ = sin(t + 0.2) &nbsp; · &nbsp; qᴮ = sin(1.37t − 0.4)
در آزمون تکمیلی، دو نوسانگر مستقل را در فاصله‌های نامنظم مشترک نمونه‌برداری کردیم. با ۱۲۸ جفت نخست، رابطهٔ خطی فازها را برازش دادیم. سپس تنها از توالی مکان و سرعت A، مکان B را برای ۳۸۴ نمونهٔ کنارگذاشته‌شده پیش‌بینی کردیم.|In a follow-up we sampled two uncoupled oscillators at shared irregular intervals. We calibrated a linear phase relation on the first 128 pairs. Using only the sequence of A positions and velocities we then predicted B positions on 384 held-out samples.
%شرط;ریشهٔ میانگین مربعات خطا|Condition;Prediction RMSE
:بدون اختلال;کمتر از ۱۰⁻¹⁰|Clean;Below 10⁻¹⁰
:نویز خوانش;0.028|Reading noise;0.028
:توقف A;0.815|A frozen;0.815
:حذف علامت سرعت;1.013|Velocity sign removed;1.013
:تغییر نرخ A;1.075|Rate change in A;1.075
:فاصلهٔ بلند میان نمونه‌ها;1.300|Long sampling gap;1.300
بازسازی فاز پیوسته به ترتیب نمونه‌ها، شناخت فرکانس‌ها و فاصله‌های کافی کوتاه تکیه دارد. پیش‌بینی‌گر ساعت بیرونی را نمی‌خواند، اما تولید داده و مرتب کردن نمونه‌ها همچنان ساختار زمانی دارد. برای انتخاب میان نظریه‌های زمان، پیش‌بینی‌های مشاهده‌پذیر متفاوت لازم است.|Unwrapping phase uses ordered samples, known frequencies and short enough gaps. The predictor receives no external timestamps, yet data generation and ordering retain temporal structure. Choosing between theories of time requires distinct observable predictions.
@see:priority,clock,periodic-clocks,cycle-memory,relational-time,H2
::trsi-audit 14 ارزیابی علمی TRSI|Reviewing the TRSI evidence
!${reversalResearch[5][1]}
@audit-links
#نتیجهٔ محکم، بازپیمایی مکان|A robust result for position
پاسخ تحلیلی نوسانگر را در تمام نقاط شبکه با رانگ–کوتای مرتبهٔ چهارم مقایسه کردیم. با دو برابر شدن تعداد گام‌ها خطا تقریباً ۱۶ برابر کوچک‌تر شد. این رفتار با مرتبهٔ چهار سازگار است.|We compared fourth-order Runge–Kutta against the exact oscillator solution across the grid. Doubling the step count reduced error by roughly a factor of 16, consistent with fourth order.
~x(t) = 0.8 cos(t) + 0.3 sin(t)
%گام;بیشینهٔ خطای مکان|Steps;Max position error
:100;<bdi dir="ltr">3.97 × 10⁻⁸</bdi>
:200;<bdi dir="ltr">2.46 × 10⁻⁹</bdi>
:400;<bdi dir="ltr">1.53 × 10⁻¹⁰</bdi>
در EXP-02-001 با ۴۰۰ گام، خطای بازپیمایی مکان ۲٫۲۱×۱۰⁻¹²، خطای تکانه پس از لحاظ علامت ۱٫۶۲×۱۰⁻¹² و اختلاف مستقیم تکانه ۱٫۰۸۸۵ بود. این‌ها خطای مسیر رفت و برگشت‌اند و با خطای مقایسهٔ تحلیلی جدول فرق دارند.|At 400 steps in EXP-02-001 the return RMS was 2.21×10⁻¹² for position, 1.62×10⁻¹² for sign-adjusted momentum and 1.0885 for direct momentum. These round-trip errors differ from the analytic grid errors above.
#حدود شواهد نسخهٔ اول|Limits of the original evidence
-بحرانی برای تفسیر حافظه · در p04.py ردها از برچسب آزمایش ساخته شدند. دقت ۱۰۰٪، ۵۰٪ و صفر برای رد درست، بازیابی کامل و رد وارونه، خواندن کانال را می‌سنجد. [[direction-records/کنترل بازدید طبیعی]] مشکل تشخیص کاذب را نشان می‌دهد.|Critical for memory claims · In p04.py labels generated the records. Scores of 100%, 50% and zero with faithful, restored and inverted records test channel reading. The [[direction-records/natural revisit control]] exposes false alarms.
-بحرانی برای منشأ زمان · در p06.py بازیابی شمارنده از فاز و دور یک همانی حسابی است. [[time-order/آزمون دو نوسانگر]] فقط امکان پیش‌بینی رابطه‌ای مشروط را می‌سنجد.|Critical for time-origin claims · In p06.py reconstructing a counter from phase and cycle is an identity. The [[time-order/two-oscillator check]] tests conditional prediction only.
~n = p ⌊n/p⌋ + (n mod p)
-اهمیت زیاد · در p05.py داده و معیار اصلی EXP-05-013 با EXP-05-001 تکراری بود. از هشت ثبت نخست پنج مورد در گام یک بودند. [[return-tests/شرط خروج]] و شاخهٔ آزاد اکنون مقایسه را معنادار می‌کنند.|High priority · In p05.py EXP-05-013 repeated the data and metric of EXP-05-001. Five of eight first hits came at step one. The [[return-tests/exit requirement]] and a free control separate persistence from reentry.
-خطای نرم‌افزاری · در lab.py روش انتخابی به حل‌گر نمی‌رسید. این ایراد محدود به مسیر داشبورد بود. هسته نیز برای آونگ دوگانه بعضی روش‌های ناسازگار را می‌پذیرفت. شاخهٔ پژوهش هر دو مورد را اصلاح کرده است.|Software · lab.py dropped the method selected in the dashboard. Direct phase runs bypassed this bug. The core also accepted incompatible double-pendulum solvers. Both are corrected on the research branch.
%حل‌گر;رانش انرژی پس از اصلاح، ۲۰۰ گام|Solver;Corrected energy drift, 200 steps
:RK4;<bdi dir="ltr">6.49 × 10⁻¹¹</bdi>
:Euler;0.030393
:Verlet;0.000032
:Symplectic;0.005990
#پوشش فهرست و پاسخ علمی|Coverage and scientific answers
ماتریس اولیه هر ۲۴ شناسه را دارد. کنترل ساختاری در p09.py ربط علمی هر پیوند را تعیین نمی‌کند. ارزیابی تازه شواهد هر پرسش را جدا بررسی می‌کند.|The original matrix covers all 24 IDs. The structural check in p09.py cannot judge scientific relevance. The review assesses the evidence for each question separately.
%پرسش;اصلاح و دامنهٔ پاسخ|Question;Correction and scope
:RQ18;توقف همه با EXP-06-001 سنجیده می‌شود. از درون نشانه‌ای از گذر نمی‌ماند.|RQ18;EXP-06-001 freezes everything. No internal passage signal remains.
:RQ19;آزمایش‌های 06-004 تا 006 ساعت، سامانه و هر دو را جدا برمی‌گردانند.|RQ19;06-004 through 006 reverse the clock, system and both separately.
:RQ20;تطابق درون نمونهٔ 06-011 بین نظریه‌های زمان داوری نمی‌کند. باز است.|RQ20;The in-sample agreement of 06-011 leaves theory choice open.
:RQ22;خطای مسیر و رد اطلاعات سنجیدنی‌اند. بیت جهتِ از پیش تعیین‌شده در 07-012 هویت لحظه را نمی‌آزماید.|RQ22;Retracing errors and records are measurable. A direction bit supplied in 07-012 cannot test the identity of an instant.
#منابع و نتیجه|Sources and conclusion
در فهرست نسخهٔ اول وضعیت هر هفت منبع «بررسی‌نشده» بود. مشخصات انتشار آزمایش پاک‌کردن بیتِ بِرو و همکاران [57] و مطالعهٔ ساعت کوانتومی موروا و همکاران [07] جداگانه بررسی شد. این دو بررسی برای ادعای نوآوری، تأیید همهٔ نتایج یا اثبات منشأ زمان کافی نیستند.|All seven sources in the v1 registry were marked unverified. Publication records for the bit-erasure experiment by Bérut and colleagues [57] and the quantum clock experiment by Moreva and colleagues [07] were checked separately. Two checks cannot establish novelty, validate every finding or settle the origin of time.
!تکرار الگو، وارونگی مسیر، بازیابی حالت و بازگشت به گذشته چهار مفهوم متمایزند. چند مورد می‌توانند با هم رخ دهند. برابری کامل حالت در مدل قابل تعریف است. هویت خودِ رخداد هنوز با این آزمایش‌ها تعیین نشده است.|Pattern repetition, trajectory reversal, state restoration and return to the past are distinct concepts that can coincide. A model can define complete state equality. These experiments leave the identity of the event unsettled.
@see:event-identity,reversing,trsi,time-order,direction-records,sources
`;

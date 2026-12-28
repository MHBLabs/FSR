// Each entry has a permanent link. The two text columns are Persian and English.
// % and : are table headings and rows. ~ is a formula, @ is an interactive figure.
const chapters = [
'پرسش آغازین|Starting point',
'حرکت و فضا|Motion and space',
'اسنپ‌شات‌های جهان|Snapshots of the universe',
'زمان و ذهن|Time and the mind',
'انتقال و هویت|Transport and identity',
'جهانِ رابطه‌ها|A world of relations',
'کیهان و گذشته|Cosmos and past',
'بازگشت زمان|Reversing time',
'حافظه و هویت|Memory and identity',
'چارچوب پژوهش|Research framework'
];
const questions = [
['walking','وقتی در فضا حرکت می‌کنیم، از میان چه چیزهایی عبور می‌کنیم؟|What do we pass through as we move through space?','فیزیک ذرات و نظریه میدان کوانتومی|Particle physics and quantum field theory'],
['moving-space','آیا خود فضا می‌تواند در فضای دیگری حرکت کند؟|Can space itself move through another space?','کیهان‌شناسی و ابعاد بالاتر|Cosmology and higher dimensions'],
['vector','آیا زمان همان بردار حرکت است؟|Is time the displacement vector?','نسبیت و هندسه فضازمان|Relativity and spacetime geometry'],
['snapshots','آیا زمان از ارتباط میان وضعیت‌های متوالی جهان به وجود می‌آید؟|Does time arise from relations between successive states of the universe?','زمان رابطه‌ای و گرانش کوانتومی|Relational time and quantum gravity'],
['death','پس از مرگ، زمان و انرژی انسان چه می‌شوند؟|What happens to our time and energy after death?','ترمودینامیک، زیست‌شناسی و آگاهی|Thermodynamics, biology and consciousness'],
['transport','آیا می‌توان ماده را تجزیه، منتقل و بازسازی کرد؟|Can matter be taken apart, transported and rebuilt?','فیزیک کوانتومی و نظریه اطلاعات|Quantum physics and information theory'],
['portal','تفاوت تله‌پورت و پورتال چیست؟|How does teleportation differ from a portal?','انتقال اطلاعات و هندسه فضازمان|Information transfer and spacetime geometry'],
['er-epr','ارتباط کرم‌چاله با نظریه ریسمان چیست؟|How are wormholes connected to string theory?','گرانش کوانتومی و هولوگرافی|Quantum gravity and holography']
];
const coreQuestion='آیا جهان مجموعه‌ای از موجودیت‌هایی است که در فضا و زمان حرکت می‌کنند، یا ممکن است خود فضا و زمان از روابط و تغییرات میان موجودیت‌ها به وجود آمده باشند؟|Is the universe a collection of entities moving through space and time, or could space and time themselves arise from relationships and changes among those entities?';
const manuscript = `
::question 0 پرسش بنیادی|The fundamental question
@core
دو تصویر را در نظر بگیر. در اولی، روی نقشه‌ای از پیش موجود حرکت می‌کنی. در دومی، فقط می‌دانی فاصله‌ات تا خانه بیشتر و تا ایستگاه کمتر شده است. آیا می‌شود خود نقشه را از همین رابطه‌ها ساخت؟|Imagine walking across a map. Now set the map aside. All you know is that home is getting farther away and the station is getting closer. Could the map itself be reconstructed from such relations?
#ایدهٔ پژوهش|The research idea
با یک قدم شروع می‌کنیم. بعد می‌پرسیم یک تصویر از جهان چه چیزی را ثبت می‌کند، مقایسهٔ دو تصویر چه چیزی دربارهٔ زمان می‌گوید و حافظه چگونه گذشته را در اکنون نگه می‌دارد.|We start with a single step. What would one image of the universe capture? What could comparing two images tell us about time? How does memory keep the past in the present?
>در طول مسیر، هر جا از مدل فرضی به فیزیک آزموده‌شده می‌رسیم، باید بپرسیم چه چیزی واقعاً قابل اندازه‌گیری است.|At each step we can ask which part of the picture has a measurable consequence.
::walking 1 وقتی یک انسان راه می‌رود، واقعاً چه اتفاقی می‌افتد؟|What actually happens when a person walks?
فرض کن انسانی از نقطهٔ A به B می‌رود. از دور، جابه‌جایی یک جسم یکپارچه را می‌بینیم. با بزرگ‌نمایی، سطوح مختلف سازمان‌یافتگی بدن آشکار می‌شود.|Imagine a person walking from A to B. From a distance, one body changes position. Zoom in and different levels of organisation come into view.
@body
سلول خودش ذرهٔ بنیادی نیست. هر سلول سامانه‌ای زیستی متشکل از شمار عظیمی مولکول است. حرکت آن با برهم‌کنش ذرات و میدان‌ها، انقباض عضلات و انتقال انرژی همراه است.|A cell is a biological system made of vast numbers of molecules. A step involves interacting particles and fields, contracting muscles and transfers of energy.
>پیکان‌های پایانی نشان می‌دهند ذرات را با میدان‌ها توصیف می‌کنیم. خط‌چین انتهای نمودار یک احتمال پژوهشی است. [37]|The last arrows indicate a field description of particles. The dashed line marks a more speculative step. [37]
::surroundings 1 در فضای اطراف ما چه می‌گذرد؟|What surrounds us?
همین حالا که می‌خوانی، بسیاری از چیزهایی که از کنارت یا از درون بدنت می‌گذرند با چشم دیده نمی‌شوند. حضور بعضی از آن‌ها به محیط بستگی دارد.|As you read, many things passing near you or through you are invisible to the naked eye. Some depend on the surroundings.
%موجودیت;رؤیت مستقیم با چشم|Entity;Visible to the naked eye?
:مولکول‌های نیتروژن و اکسیژن;خیر|Nitrogen and oxygen molecules;No
:بخار آب;معمولاً خیر|Water vapour;Usually no
:امواج رادیویی;خیر|Radio waves;No
:امواج وای‌فای;خیر|Wi-Fi signals;No
:تابش فروسرخ;خیر|Infrared radiation;No
:میدان مغناطیسی زمین;خیر|Earth’s magnetic field;No
:میدان گرانشی;خیر|Gravitational field;No
:نوترینوها;خیر|Neutrinos;No
:پرتوهای کیهانی و ذرات ثانویهٔ آن‌ها;معمولاً خیر|Cosmic rays and their secondary particles;Usually no
:میدان‌های کوانتومی;به‌صورت مستقیم خیر|Quantum fields;No direct visual access
:مادهٔ تاریک احتمالی در منظومهٔ شمسی;ذرات آن مستقیماً شناسایی نشده‌اند|Possible dark matter in the Solar System;No confirmed direct particle detection
>طبق توضیح فرمی‌لب، هر ثانیه تریلیون‌ها نوترینو از بدن انسان می‌گذرند. احتمال برهم‌کنش آن‌ها آن‌قدر کم است که بسیاری از دیوارها و حتی زمین عبور می‌کنند. [14]|Fermilab estimates that trillions of neutrinos cross your body every second. They interact so rarely that many pass through walls and even Earth. [14]
::vacuum 1 آیا خلأ واقعاً خالی است؟|Is a vacuum really empty?
از محفظه‌ای تمام هوایی را که می‌توانی بیرون بکش. تعداد مولکول‌ها به‌شدت کم می‌شود. در توصیف نظریهٔ میدان کوانتومی، میدان‌ها همچنان بخشی از مدل فیزیکی محفظه‌اند.|Pump as much air as you can out of a chamber. The molecule count plummets. Quantum field theory still uses fields to describe the chamber.
#خلأ کوانتومی|The quantum vacuum
در تعریف معمول در فضازمان تخت، خلأ حالت کمینهٔ انرژی میدان‌هاست. یک ذره می‌تواند برانگیختگی کوانتومی میدان متناظر باشد. [37]|In standard flat-spacetime treatments, the vacuum is a lowest-energy state of the fields. A particle can be a quantised excitation of its corresponding field. [37]
%نمونهٔ میدان;برانگیختگی متناظر|Example field;Corresponding excitation
:الکترون;الکترون|Electron;Electron
:الکترومغناطیسی;فوتون|Electromagnetic;Photon
:میدان‌های کوارک;کوارک‌ها|Quark fields;Quarks
:هیگز;بوزون هیگز|Higgs;Higgs boson
:میدان‌های نوترینو;نوترینوها|Neutrino fields;Neutrinos
!با هر قدم، آرایشی پیچیده از ماده و میدان‌ها تغییر مکان می‌دهد و هم‌زمان درون خود تحول پیدا می‌کند.|With each step, a complex arrangement of matter and fields changes position while continuing to evolve internally.
::moving-space 1 آیا خود فضای سه‌بعدی می‌تواند در فضای دیگری حرکت کند؟|Could three-dimensional space move through another space?
اگر روی سطح یک بادکنک نقطه‌هایی رسم کنی و آن را باد کنی، فاصلهٔ نقطه‌ها روی سطح زیاد می‌شود. موجودی که روی سطح زندگی می‌کند می‌تواند این تغییر را با خط‌کش بسنجد، حتی اگر از اتاق بیرون بادکنک چیزی نداند.|Draw dots on a balloon, then inflate it. A creature confined to the surface could measure the increasing distances with a ruler, even without knowledge of the surrounding room.
#درون فضا چه می‌سنجیم؟|What can we measure from within?
در کیهان‌شناسی استاندارد، انبساط را با تغییر مقیاس فاصله‌های بزرگ میان ناظران هم‌رو توصیف می‌کنیم. برای تعریف این تغییر به مرکز انبساط یا فضای بیرونی نیاز نداریم. شکل کروی بادکنک هم فرضی دربارهٔ شکل جهان نیست. [35] [36]|Standard cosmology describes expansion through changes in large-scale distances between comoving observers. It needs no external room or central point. The balloon’s shape carries no assumption about the shape of the universe. [35] [36]
#اگر بُعد دیگری وجود داشته باشد چه؟|What if there is another dimension?
در برخی مدل‌های ابعاد بالاتر می‌توان جهان قابل مشاهده را مانند زیر‌فضایی در یک محیط بزرگ‌تر مدل کرد. در آن صورت باید هندسهٔ محیط و مرجع حرکت را تعیین کنیم. یک جاسازی ریاضی به‌تنهایی شاهد تجربی برای وجود آن محیط نیست. [01] [45]|Some higher-dimensional models describe our observable world as a subspace of a larger geometry. We would need to specify that geometry and a reference for motion. A mathematical embedding alone supplies no observational evidence for that environment. [01] [45]
!اگر دو مدل تمام فاصله‌ها و نتایج آزمایش‌های داخلی را یکسان پیش‌بینی کنند، چه مشاهده‌ای می‌تواند حرکت بیرونی را آشکار کند؟|If two models predict the same distances and all the same internal observations, what could reveal external motion?
::vector 1 آیا بردار حرکت همان زمان است؟|Is the displacement vector time?
مختصات آغاز و پایان یک پیاده‌روی را در یک چارچوب مشخص بنویسیم. با کم کردن مختصات متناظر، بردار جابه‌جایی به دست می‌آید.|Write down the start and end of a walk in one reference frame. Subtract the corresponding coordinates to obtain the displacement vector.
~A = (x₁, y₁, z₁)　 B = (x₂, y₂, z₂)
@matrix
%فرد;مبدأ;مقصد;مدت در چارچوب اتاق|Walker;Start;End;Time in the room frame
:اول;A;B;۱۰ ثانیه|First;A;B;10 seconds
:دوم;A;B;۱۰۰ ثانیه|Second;A;B;100 seconds
:سوم;A;A;۱۰۰ ثانیه|Third;A;A;100 seconds
فرد سوم می‌تواند ۱۰۰ متر راه برود و به مبدأ برگردد. زمان گذشته و جابه‌جایی خالص صفر است. دو نفر اول هم با جابه‌جایی یکسان، مدت‌های متفاوتی در راه بوده‌اند.|The third person could walk 100 metres in a loop. Time has elapsed although net displacement is zero. The first two share a displacement and take different amounts of time.
!پاسخ فیزیک فعلی منفی است. از بردار جابه‌جایی به‌تنهایی نمی‌توان مدت حرکت را به دست آورد.|In current physics the answer is no. Displacement alone cannot determine elapsed time.
::worldline 1 از دو رویداد تا خط جهان|From two events to a worldline
به هر نقطه یک زمان اضافه کن. اکنون A و B دو رویدادند. در نسبیت خاص، با قرارداد مؤلفهٔ زمانی در ابتدا، جدایی چهار‌بعدی آن‌ها را چنین می‌نویسیم. [15]|Add a time to each position. A and B now represent events. In special relativity, their four-dimensional separation can be written with the temporal component first. [15]
~A = (x₁, y₁, z₁, t₁)　 B = (x₂, y₂, z₂, t₂)
~ΔX<sup>μ</sup> = (cΔt, Δx, Δy, Δz)
@world
خط جهان مسیر یک موجودیت در فضازمان است. روی صندلی هم خط جهان تو ادامه دارد. در چارچوب اتاق، مسیر جسم ساکن موازی محور زمان است و مسیر جسم متحرک می‌تواند مایل یا خمیده باشد.|A worldline traces an object through spacetime. Yours continues while you sit. In the room frame, a stationary object runs parallel to the time axis. A moving one can trace a sloping or curved path.
>در شکل، X و Y دو جهت مکانی روی صفحه و T زمان است. نمایش هر سه جهت مکان با زمان چهار مختصات می‌خواهد. می‌توان زمان را با رنگ یا اسنپ‌شات‌های متوالی نشان داد.|X and Y span a spatial plane, while T represents time. Three spatial directions plus time require four coordinates. Colour or successive snapshots can encode the extra coordinate.
::proper-time 1 ساعت همراه مسافر چه می‌خواند؟|What does the traveller’s clock read?
در نسبیت خاص، با صرف‌نظر از گرانش، زمان ویژهٔ ساعت مسافر را با زمان مختصاتی یک چارچوب لخت مقایسه می‌کنیم. [15]|In special relativity, neglecting gravity, compare the traveller’s proper time with the coordinate time of an inertial frame. [15]
~dτ = dt √(1 − v²/c²)
@speed
%نماد;تعریف|Symbol;Meaning
:dτ;زمان ویژهٔ سپری‌شده روی ساعت مسافر|dτ;Proper time on the traveller’s clock
:dt;بازهٔ زمان مختصاتی چارچوب مرجع|dt;Coordinate time interval in the chosen frame
:v;تندی مسافر در همین چارچوب|v;Speed of the traveller in that frame
:c;سرعت نور در خلأ|c;Speed of light in vacuum
در سرعت ثابت ۰٫۶ برابر سرعت نور، به ازای ۱۰ ثانیه در چارچوب مرجع، ساعت مسافر ۸ ثانیه ثبت می‌کند. مسافر در کنار ساعت خودش کندی غیرعادی حس نمی‌کند.|At a constant speed of 0.6 times the speed of light, 10 seconds in the reference frame correspond to 8 seconds on the traveller’s clock. The traveller notices nothing unusual about their own clock.
::snapshots 2 اسنپ‌شات‌های جهان|Snapshots of the universe
جهان را درون یک مکعب تصور کن. مکعب فقط ابزار مدل‌سازی است. انسان‌ها، ذرات، میدان‌ها، سیاره‌ها و ستاره‌ها، توزیع انرژی، روابط، برهم‌کنش‌ها و هندسهٔ فضا همگی در توصیف هر وضعیت سهم دارند.|Picture the universe inside a cube. The cube is a modelling device. A state would describe people, particles, fields, planets and stars, energy distribution, interactions, relations and spatial geometry.
@cube
نخستین ثبت را S₀ می‌نامیم. در S₁ بعضی چیزها تغییر کرده‌اند. اگر فعلاً یک ترتیب فرض کنیم، می‌توان تاریخ و یک قاعدهٔ تحول تعیین‌گرایانه را این‌گونه نوشت.|Call the first record S₀. By S₁, some features have changed. If we provisionally assume an order, we can write a history and a deterministic update rule.
~ℋ = (S₀, S₁, S₂, …, Sₙ)　　 Sₙ₊₁ = F(Sₙ)
در این مدل F قانون تحول است. برای تحول تصادفی می‌توان از توزیع احتمال وضعیت بعدی به شرط وضعیت فعلی استفاده کرد، اگر وضعیت فعلی اطلاعات کافی داشته باشد.|Here F supplies the dynamics. For stochastic evolution we could use a conditional probability distribution over next states if the current state contains sufficient information.
!آیا زمان از ارتباط میان این وضعیت‌ها پدید می‌آید؟ چه چیزی ترتیب آن‌ها را تعیین می‌کند؟|Could time emerge from relations between states? What fixes their order?
@model-link
::two-views 2 دو برداشت متفاوت از زمان|Two views of time
@views
#تفاوت دقیق کجاست؟|Where do the views differ?
روی یک میز، شمعی می‌سوزد و آونگی نوسان می‌کند. می‌توانیم طول شمع و مکان آونگ را تابع یک پارامتر زمانی بنویسیم. راه دیگر آن است که بپرسیم با هر صد نوسان، شمع چقدر کوتاه‌تر می‌شود.|On a table a candle burns and a pendulum swings. We could express both candle length and pendulum position as functions of a time parameter. Or we could ask how much shorter the candle gets every hundred swings.
مقایسهٔ مستقیم، زمان‌سنجی رابطه‌ای را نشان می‌دهد. برای ادعای قوی‌ترِ پیدایش زمان باید منشأ ترتیب، مدت و جهت را هم توضیح داد. نظریه‌های رابطه‌ای و پدیدارشونده الزاماً یکسان نیستند. [28] [30]|The direct comparison illustrates relational timekeeping. A stronger account of emergence must explain order, duration and direction. Relational and emergent theories need not be identical. [28] [30]
!اگر هیچ‌یک از دو سامانه تغییر نکند، چه چیزی برای مقایسه باقی می‌ماند؟|If neither system changes, what remains to compare?
::frozen 2 آزمایش اول، جهانی که هیچ تغییری نمی‌کند|First experiment · A world without change
فرض کن می‌توان همه‌چیز را یک‌باره متوقف کرد. این فقط یک آزمایش ذهنی است. حتی یک مشاهده‌گر بیرونی هم در اختیار نداریم.|Suppose, purely as a thought experiment, that everything could stop at once. There is no outside observer.
-هیچ ذره‌ای حرکت و هیچ میدانی تغییر نمی‌کند.|No particle moves and no field changes.
-هیچ ساعتی کار نمی‌کند و هیچ نور یا سیگنالی منتشر نمی‌شود.|No clock ticks and no light or signal propagates.
-هیچ فرایند مغزی رخ نمی‌دهد و هیچ حافظه‌ای شکل نمی‌گیرد.|No brain process occurs and no memory forms.
!همه‌چیز دوباره به جریان می‌افتد. از کجا می‌فهمیم وقفه یک ثانیه بود یا یک میلیارد سال؟|Everything resumes. How could we tell a second from a billion years of stillness?
هیچ ردّ فیزیکی درون جهان نداریم که این دو پاسخ را از هم جدا کند. ناتوانی در اندازه‌گیری قطعی است، اما تفسیر آن باز می‌ماند.|No physical trace inside the universe distinguishes those answers. The measurement fails, yet its interpretation remains open.
%خوانش;پرسش باقی‌مانده|Reading;Question that remains
:زمان مستقل;آیا زمانی گذشت که در هیچ ساعتی ثبت نشد؟|Independent time;Did an interval pass unrecorded?
:زمان رابطه‌ای;آیا در نبود هرگونه تغییر، «مدت» اصلاً معنایی دارد؟|Relational time;Is there a meaningful duration in the absence of all change?
::identical 2 آزمایش دوم، دو تصویر یکسان|Second experiment · Identical images
در دو عکسِ یک اتاق، توپ در نقطهٔ A دیده می‌شود. میان دو عکس چه اتفاقی افتاده؟ هر سه مسیر زیر با آنچه می‌بینیم سازگارند.|Two photographs show a ball at point A in a room. What happened in between? All three histories fit the images.
@ball
#یک وضعیت چه اطلاعاتی لازم دارد؟|What belongs in a state?
~Sₙ = {Qₙ, Pₙ, Φₙ, Gₙ, …}
%نماد;در یک توصیف کلاسیکی|Symbol;In a classical description
:Q;موقعیت و پیکربندی اجسام|Q;Positions and configurations
:P;تکانه‌ها|P;Momenta
:Φ;میدان‌ها و داده‌های لازم برای تحولشان|Φ;Fields and the data required to evolve them
:G;هندسهٔ فضا و داده‌های گرانشی|G;Spatial geometry and gravitational data
:n;شناسهٔ وضعیت|n;State label
دو عکس یکسان لزوماً دو حالت فیزیکی کامل یکسان نیستند. حتی بازگشت کامل حالت یک نوسانگر، تعداد دوره‌های طی‌شده را به‌تنهایی آشکار نمی‌کند. در مکانیک کوانتومی هم نمی‌توان برای همهٔ ذرات مکان و تکانهٔ دقیق هم‌زمان ثبت کرد.|Identical photographs need not represent identical physical states. Even exact recurrence of an oscillator’s state alone cannot count completed cycles. Quantum mechanics also rules out assigning simultaneous sharp positions and momenta to all particles.
::clock 2 چالش تعریف دوری و ساعت درونی|Circular definitions and an internal clock
!اگر هر ثانیه یک اسنپ‌شات بگیریم، برای تعریف زمان از خود زمان استفاده کرده‌ایم. انتخاب یک میلیاردم ثانیه هم مشکل را حل نمی‌کند.|Taking one snapshot per second assumes the very time we set out to define. Using a billionth of a second leaves the problem intact.
در نسخهٔ نخست هیچ فاصلهٔ زمانی از پیش تعیین نکن. وضعیت‌ها و روابط را مشخص کن و زیرسامانه‌ای را به‌عنوان ساعت انتخاب کن. حالا تغییر یک پدیده را در برابر خوانش آن ساعت گزارش کن.|Start without a preset interval. Specify states and relations and select a subsystem as a clock. Report how another phenomenon changes with its readings.
%ساعت پیشنهادی;آنچه باید ردیابی کنیم|Candidate clock;What to track
:گذار اتمی;تعداد چرخه‌های نوسان مرجع تنظیم‌شده با گذار|Atomic transition;Cycles of a reference oscillator tuned to the transition
:آونگ;شمار نوسان‌های کامل|Pendulum;Count of complete swings
:زمین;دوران نسبت به یک مرجع نجومی|Earth;Rotation relative to an astronomical reference
:سامانهٔ کوانتومی;هم‌بستگی خوانش ساعت با وضعیت بخش دیگر|Quantum system;Correlations between a clock reading and the other subsystem
>موقعیت عقربه هر دور تکرار می‌شود. برای تشخیص دور اول از دور دهم، به شمارنده یا ردّ دیگری نیاز داریم. خودِ برچسب n هم هنوز منشأ ترتیب را توضیح نمی‌دهد. [29]|A hand returns to the same position each revolution. Distinguishing the first turn from the tenth takes a counter or another record. The index n still leaves the origin of order unexplained. [29]
::planck 2 آیا زمان پلانک فاصلهٔ بین فریم‌هاست؟|Is Planck time the gap between frames?
با ترکیب ثابت کاهیدهٔ پلانک، ثابت گرانش و سرعت نور، یک مقیاس طبیعی با بُعد زمان به دست می‌آید. [42]|Combining the reduced Planck constant, gravitational constant and speed of light gives a natural scale with dimensions of time. [42]
~t<sub>P</sub> = √(ℏG / c⁵) ≈ 5.39 × 10<sup>−44</sup> s
فیلمی را تصور کن که در هر فریم تمام جهان را به‌روزرسانی می‌کند. این تصویر می‌تواند الهام‌بخش یک مدل گسسته باشد. مقدار بالا به‌تنهایی نرخ نمایش فیلم را تعیین نمی‌کند.|Imagine a film in which each frame updates the entire universe. It can inspire a discrete model. The number above supplies no evidence for a particular frame rate.
!کوچک‌ترین واحد بودن زمان پلانک یا وجود تیک جهانی اثبات نشده است. حتی گسستگی روابط علّی لزوماً به معنای فریم‌های هم‌زمان نیست. [31]|Neither a minimum tick of Planck duration nor a universal clock has been established. Even discrete causal relations need not imply synchronous frames. [31]
::simultaneity 2 آیا «اکنون» برای همه یکی است؟|Does everyone share a single “now”?
دو صاعقه را در دو سر یک قطار بلند تصور کن. ناظری روی سکو آن‌ها را پس از تصحیح تأخیر نور هم‌زمان می‌یابد. ناظری در قطارِ در حال حرکت می‌تواند پس از همان تصحیح در چارچوب خود، برایشان زمان‌های متفاوتی به دست آورد. [15]|Imagine lightning at opposite ends of a long train. A platform observer assigns simultaneous times after correcting for light travel. A moving observer can make the same correction in the train frame and assign different times. [15]
#برش‌بندی فضازمان|Foliation
در شرایط مناسب می‌توان فضازمان را به برش‌های فضایی سه‌بعدی تقسیم کرد. انتخاب برش‌ها عموماً یکتا نیست. زمان کیهانی در مدل‌های همگن نمونه‌ای مفید از یک انتخاب مبتنی بر تقارن است. [36]|Under suitable conditions, spacetime can be sliced into three-dimensional spatial surfaces. Such a foliation is generally nonunique. Cosmic time in homogeneous models is a useful symmetry-based choice. [36]
>برای بازسازی تاریخ، بپرس کدام رویداد می‌تواند بر کدام رویداد دیگر اثر بگذارد. برای دو رویداد با جدایی فضاگونه، تقدم زمانیِ مشترک برای همهٔ چارچوب‌های لخت لازم نیست. [31]|For a history, ask which events can influence which others. Spacelike-separated events need not share one temporal order across inertial frames. [31]
::approaches 2 هفت رویکرد به زمان و ساختار جهان|Seven approaches to time and structure
میزان نزدیکی در این جدول شباهت به ایدهٔ اسنپ‌شات‌ها را نشان می‌دهد. اعتبار تجربی رویکردها را جداگانه باید سنجید.|Closeness here measures resemblance to the snapshot idea. Empirical support is a separate question.
%رویکرد;ایدهٔ اصلی;نزدیکی|Approach;Central idea;Closeness
:زمان رابطه‌ای;تغییر سامانه‌ها نسبت به هم سنجیده می‌شود. [30];بسیار زیاد|Relational time;Compare changes in systems with one another. [30];Very high
:جهان بلوکی;تاریخ کامل در یک ساختار چهاربعدی توصیف می‌شود. [28];زیاد|Block universe;Describe history as a four-dimensional whole. [28];High
:فیزیک بی‌زمان باربور;پیکربندی‌ها و نسبت تغییرات، بدون زمان بنیادی. [30];بسیار زیاد|Barbour’s timeless physics;Configurations and relative changes without fundamental time. [30];Very high
:سازوکار پیج–ووترز;تحول مشروط به خوانش یک ساعت کوانتومی درونی. [29];بسیار زیاد|Page–Wootters mechanism;Evolution conditioned on an internal quantum clock. [29];Very high
:نظریهٔ مجموعه‌های علّی;رویدادهای گسسته با ترتیب جزئی علّی. [31];زیاد|Causal set theory;Discrete events with a causal partial order. [31];High
:فضازمان پدیدارشونده;امکان برآمدن هندسه از ساختارهایی بنیادی‌تر. [06];زیاد|Emergent spacetime;Geometry could arise from more basic structures. [06];High
:فیزیک دیجیتال;بررسی توصیف بنیادی جهان با قواعد محاسباتی.;مفهومی|Digital physics;Explore computational rules as a basis for physics.;Conceptual
::photons 2 وقتی یک فوتون ساعت می‌شود|When a photon becomes a clock
@paper
موروا و همکارانش در پیش‌چاپ سال ۲۰۱۳، با دو فوتون درهم‌تنیده سازوکار پیج–ووترز را نمایش دادند. مقاله در سال ۲۰۱۴ در Physical Review A چاپ شد. [07] [29]|In a 2013 preprint, Moreva and colleagues illustrated the Page–Wootters mechanism with two entangled photons. The paper appeared in Physical Review A in 2014. [07] [29]
%توصیف;آنچه می‌بینیم|Description;What appears
:کل سامانه;حالت مشترک دو فوتون در توصیف کلی ایستا می‌ماند.|Composite system;The joint two-photon state is stationary in the global description.
:از درون سامانه;با انتخاب قطبش یک فوتون به‌عنوان ساعت، وضعیت شرطی فوتون دیگر به خوانش ساعت وابسته است.|Internal perspective;Using one photon’s polarisation as a clock, the other photon’s conditional state depends on the reading.
!این آزمایش نشان می‌دهد چگونه هم‌بستگی می‌تواند در یک سامانهٔ مشخص نقش تحول زمانی را بازی کند. منشأ زمان کل جهان همچنان پرسشی باز است.|The experiment illustrates how correlations can encode evolution in a particular system. The origin of time in our universe remains open.

::death 3 وقتی انسان می‌میرد، برای زمان او چه اتفاقی می‌افتد؟|What happens to a person’s time after death?
%نوع زمان;معنا;پس از مرگ|Kind of time;Meaning;After death
:فیزیکی;مدت قابل اندازه‌گیری با ساعت;فرایندهای فیزیکی ماده ادامه دارند.|Physical;Duration measured with clocks;Physical processes in the material continue.
:زیستی;توالی فرایندهای حیاتی و سوخت‌وساز;هماهنگی حیاتی کل بدن پایان می‌یابد. برخی فعالیت‌های سلولی مدتی باقی می‌مانند.|Biological;Sequence of vital and metabolic processes;Integrated life ends. Some cellular activity persists temporarily.
:ذهنی;ادراک و تجربهٔ گذر زمان;با مرگ برگشت‌ناپذیر مغز، مبنای شناخته‌شدهٔ تجربهٔ آگاهانه از دست می‌رود.|Subjective;The felt passage of time;Irreversible brain death removes the known basis for conscious experience.
بدن با محیط گرما مبادله می‌کند. واکنش‌های شیمیایی و فعالیت میکروارگانیسم‌ها ادامه می‌یابند، مواد آلی تجزیه می‌شوند و اتم‌ها وارد چرخه‌های طبیعی می‌شوند. انرژی ذخیره‌شده تغییر شکل می‌دهد یا به محیط منتقل می‌شود.|The body exchanges heat with its surroundings. Chemical reactions and microbial activity continue, organic matter decomposes and atoms re-enter natural cycles. Stored energy changes form or transfers to the environment.
>در مرگ مغزیِ تأییدشده امکان بازیابی آگاهی وجود ندارد. برای ادامهٔ تجربهٔ آگاهانه مستقل از مغز پس از آن شواهد تجربی قابل اتکایی نداریم. بقای انرژی به‌تنهایی چیزی دربارهٔ بقای تجربه نمی‌گوید. [38]|After confirmed brain death, consciousness cannot recover. Reliable empirical evidence for continuing conscious experience independent of the brain is lacking. Conservation of energy alone tells us nothing about the persistence of experience. [38]
::acsr 3 آیا می‌شود بدون حافظه گذر زمان را تجربه کرد؟|Can we experience time passing without memory?
#پیوند با پژوهش ACSR|The link to ACSR
در پروژهٔ «پژوهش سامانه‌های شناختی سازگار» (Adaptive Cognitive Systems Research)، می‌توان بررسی کرد که ادراک، توجه، حافظهٔ رویدادی و معنایی، پیش‌بینی، تصمیم‌گیری و مدل‌سازی خود چگونه با هم کار می‌کنند.|Adaptive Cognitive Systems Research (ACSR) offers a setting for studying how perception, attention, episodic and semantic memory, prediction, decision-making and self-modelling interact.
~T<sub>subjective</sub> = f(Memory, Attention, Perception, Prediction, …)
این فرمول یک پیشنهاد مفهومی است. شاید مقایسهٔ بازنمایی گذشته با ادراک اکنون و پیش‌بینی آینده به تجربهٔ گذر زمان کمک کند. تشخیص فاصلهٔ دو صدا، به یاد آوردن ترتیب رخدادهای دیروز و احساس تند گذشتن یک ساعت می‌توانند نیازهای حافظه‌ای متفاوتی داشته باشند. [39]|This is a conceptual proposal. Comparing past representations with present perception and future predictions may contribute to felt passage. Discriminating two tones, recalling yesterday’s sequence of events and feeling that an hour flew by may rely on different kinds of memory. [39]
!آزمون پیشنهادی برای ACSR این است که دسترسی عامل به حافظهٔ رویدادی بلندمدت را تغییر دهیم و دقت تشخیص مدت و ترتیب را جدا بسنجیم. عملکرد عامل به‌تنهایی دربارهٔ تجربهٔ آگاهانهٔ آن داوری نمی‌کند.|One possible ACSR test varies access to long-term episodic memory and scores duration and order judgements separately. Performance alone cannot settle whether the agent has conscious experience.
::transport 4 آیا می‌توان یک جسم را تجزیه، منتقل و بازسازی کرد؟|Could we take an object apart, transport it and rebuild it?
#مدل اول، جابه‌جایی خود ماده|Model one · Transporting matter
فرض کن می‌خواهی سیبی را از شهری به شهر دیگر ببری. ساختار سیب را شناسایی کن، آن را به اجزا تقسیم کن، همان اجزا را بفرست و در مقصد به آرایش اولیه برگردان.|Imagine moving an apple between cities. Identify its structure, divide it into parts, ship those same parts and restore their arrangement at the destination.
%مرحله;چه چیزی باید حفظ شود؟|Stage;What must be retained?
:۱ · توصیف;آرایش و ویژگی‌هایی که برای هدف ما اهمیت دارند|1 · Describe;The arrangement and features relevant to our goal
:۲ · جداسازی;اجزا و اطلاعات محل قرارگیری آن‌ها|2 · Separate;The parts and information on where each belongs
:۳ · جابه‌جایی;خود ماده در طول مسیر و طی مدتی معین|3 · Transport;The material itself, travelling over time
:۴ · بازسازی;پیوندها و سازمان‌یافتگی لازم برای عملکرد|4 · Rebuild;Bonds and organisation needed for function
ممکن است برای بعضی ویژگی‌ها توصیف مولکولی یا اتمی کافی باشد. بازسازی سیبی زنده با همان وضعیت زیستی بسیار دشوارتر است. به‌دلیل حبس رنگ، کوارک‌ها را هم نمی‌توان مانند قطعات عادی جداگانه حمل کرد. [40]|Molecular or atomic detail might suffice for some properties. Restoring the living apple’s biological state would be far harder. Colour confinement also prevents transporting isolated quarks like ordinary parts. [40]
::rebuild 4 اگر فقط اطلاعات را بفرستیم چه؟|What if only information travels?
#مدل دوم، ساخت با مادهٔ محلی|Model two · Reconstruction with local matter
فرض کن در مقصد همهٔ مواد اولیه موجودند. اکنون آنچه از مبدأ به مقصد می‌رود توصیف ساختار است. اسکن و چاپ سه‌بعدی نمونهٔ ساده‌ای از انتقال شکل به این روش است.|Suppose the destination already has the raw materials. The sender transmits a structural description. Scanning and 3D printing illustrate a simple version for shape.
@rebuild
#از یک شکل تا یک انسان|From a shape to a person
حجم داده، محدودیت‌های اندازه‌گیری کوانتومی، تغییر پیوستهٔ جسم و تعامل آن با محیط، ثبت دقیق را دشوار می‌کنند. در مقصد باید ساختار بافت زنده و فعالیت مغز را هم بازساخت. حتی آن‌گاه مسئلهٔ تداوم هویت باز می‌ماند.|Data volume, quantum measurement limits, ongoing change and environmental interactions complicate capture. The receiver would also have to restore living tissues and brain activity. Personal continuity would remain an open question.
>فناوری شناخته‌شده‌ای برای انجام چنین بازسازی‌ای روی انسان وجود ندارد.|No known technology can perform this reconstruction on a human being.
::teleport 4 تله‌پورت کوانتومی چه چیزی را منتقل می‌کند؟|What does quantum teleportation transfer?
#مدل سوم، انتقال حالت کوانتومی|Model three · Quantum state transfer
در پروتکل استاندارد یک کیوبیتی، فرستنده و گیرنده یک جفت درهم‌تنیده به اشتراک می‌گذارند. فرستنده روی کیوبیت ورودی و سهم خود از جفت، اندازه‌گیری بل انجام می‌دهد و دو بیت کلاسیک می‌فرستد. گیرنده با آن دو بیت عمل اصلاحی مناسب را انتخاب می‌کند. [17]|In the standard one-qubit protocol, the parties share an entangled pair. The sender performs a Bell measurement on the input qubit and their half of the pair, then sends two classical bits. The receiver uses those bits to select the correction. [17]
~1 entangled pair + 2 classical bits → 1 qubit state
-در پایان، سامانهٔ مقصد حالت ورودی را می‌گیرد. مادهٔ مبدأ از مسیر میان دو نقطه ناپدید نمی‌شود.|The receiving system acquires the input state. Matter does not vanish from the sender and reappear at the destination.
-اندازه‌گیری، حالت اولیه را به‌عنوان یک نسخهٔ مستقل در مبدأ باقی نمی‌گذارد.|The measurement leaves no independent copy of the input state at the sender.
-نیاز به پیام کلاسیک، ارسال پیام سریع‌تر از نور را منتفی می‌کند.|The classical message rules out faster-than-light signalling.
>قضیهٔ عدم تکثیر (No-Cloning) می‌گوید هیچ فرایند کوانتومی جهان‌شمولی نمی‌تواند یک حالت ناشناختهٔ دلخواه را بی‌نقص تکثیر کند. [17]|The no-cloning theorem rules out a universal quantum process that perfectly copies any arbitrary unknown state. [17]
::two-pouyas 4 اگر دو پویا داشته باشیم، کدام‌یک همان انسان است؟|If there are two Pouyas, which is the original person?
در تهران وارد دستگاهی می‌شوی. در برلین کسی با خاطرات، شخصیت، دانش، احساسات، علایق، پروژه‌ها و باورهای تو ساخته می‌شود. حتی لحظهٔ ورود به دستگاه را به یاد دارد و مطمئن است که پویاست.|You step into a machine in Tehran. In Berlin someone is reconstructed with your memories, personality, knowledge, feelings, interests, projects and beliefs. He remembers entering the machine and is certain he is Pouya.
!دستگاه اشتباه می‌کند. پویا در تهران هم زنده است. کدام‌یک تویی؟|The machine malfunctions. Pouya in Tehran is still alive. Which one is you?
%معیار;پیامد در این مثال|Criterion;Implication here
:تداوم بدن;مسیر بدن اولیه در تهران ادامه دارد.|Bodily continuity;The original body continues in Tehran.
:تداوم روان‌شناختی;هر دو نفر خاطرات و قصدهای پیشین را گزارش می‌کنند.|Psychological continuity;Both report the earlier memories and intentions.
:این‌همانی عددی;اگر دو نفر اکنون متمایزند، هر دو نمی‌توانند به معنای دقیق همان یک فرد باشند.|Numerical identity;Two distinct people cannot both be strictly identical to one earlier person.
این «پارادوکس تله‌پورت» با آثار درک پارفیت پیوند دارد. فرض آزمایش، بازسازی کارکردی است و به کپی کامل حالت کوانتومی بدن احتیاج ندارد. [33]|This teletransportation paradox is associated with Derek Parfit. It assumes adequate functional reconstruction without requiring an exact quantum copy of the body. [33]
::portal 4 تفاوت تله‌پورت و پورتال چیست؟|How does a portal differ from teleportation?
%ویژگی;تله‌پورت بازسازی‌محور;پورتال فرضی|Feature;Reconstruction-based teleportation;Hypothetical portal
:سازوکار;ارسال اطلاعات و بازسازی;اتصال هندسی دو ناحیه|Mechanism;Information and reconstruction;Geometric link between regions
:تجزیهٔ جسم;ممکن است لازم باشد;ضرورتی ندارد|Disassembly;May be required;May be unnecessary
:بازسازی جسم;بله;خیر|Reassembly;Yes;No
:تغییر هندسه;ضروری نیست;در مدل کرم‌چاله‌ای بله|Geometry change;Not required;Yes in a wormhole model
:تداوم مسیر;ممکن است قطع شود;می‌تواند پیوسته باشد|Path continuity;May break;Could be continuous
:چالش هویت;جدی، به‌ویژه در کپی;در مسیر پیوسته کمتر است|Identity;Serious, especially for copies;Less acute on a continuous path
:مفهوم مرتبط;انتقال حالت کوانتومی، فقط به‌عنوان مقایسه;کرم‌چالهٔ عبورپذیر|Related concept;Quantum state transfer as an analogy;Traversable wormhole
:انتقال انسان;در دسترس نیست;فرضی|Human transport;Unavailable;Hypothetical
~L<sub>normal</sub> = 1,000,000 km　　 L<sub>wormhole</sub> = 10 m
مسیر بیرونی را نور در حدود ۳٫۳۴ ثانیه می‌پیماید. در یک مدل فرضی ایستا با ساعت‌های هماهنگ و بدون اختلاف قابل توجه نرخ ساعت‌ها، طی میان‌بُر ده‌متری با تندی ۵ متر بر ثانیه، ۲ ثانیه طول می‌کشد. مسافر در هیچ نقطه‌ای از نور محلی سریع‌تر نرفته است. چنین مسیری مشاهده نشده است. [16]|Light takes about 3.34 seconds along the outside path. In a hypothetical static model with synchronised clocks and negligible clock-rate differences, a 10-metre shortcut at 5 m/s takes 2 seconds. The traveller never locally outruns light. No such route has been observed. [16]
::er-epr 4 کرم‌چاله، ریسمان و تله‌پورت کوانتومی|Wormholes, strings and quantum teleportation
~ER = EPR
%نماد;نام;ایده|Symbol;Name;Idea
:ER;Einstein–Rosen;پلی هندسی میان دو ناحیهٔ فضازمان|ER;Einstein–Rosen;A geometric bridge between spacetime regions
:EPR;Einstein–Podolsky–Rosen;هم‌بستگی‌های درهم‌تنیدگی کوانتومی|EPR;Einstein–Podolsky–Rosen;Quantum entanglement correlations
#ریسمان کجای داستان است؟|Where does string theory enter?
یکی از مسیرها دوگانگی هولوگرافیک AdS/CFT است که در نظریهٔ ریسمان توسعه یافت. در نمونه‌های مشخص، یک توصیف گرانشی در حجم و یک نظریهٔ کوانتومی روی مرز با هم متناظرند. این چارچوب امکان مطالعهٔ هندسه از راه هم‌بستگی مرزی را می‌دهد. [04] [06]|One route is the holographic AdS/CFT duality developed in string theory. In specific examples, a gravitational bulk has a corresponding quantum theory on its boundary. This lets researchers study geometry through boundary correlations. [04] [06]
در ۲۰۱۳ مالداسنا و ساسکیند ارتباط بنیادی میان درهم‌تنیدگی و پل هندسی را حدس زدند. از این حدس نمی‌توان تونلی عبورپذیر میان هر جفت ذره نتیجه گرفت. [08]|In 2013 Maldacena and Susskind conjectured a deep connection between entanglement and geometric bridges. This implies no traversable tunnel between arbitrary entangled particles. [08]
در پیش‌چاپ ۲۰۱۶، گائو، جفریس و وال نشان دادند یک برهم‌کنش ویژه میان دو مرز در مدلی نظری می‌تواند پل را عبورپذیر کند. آن‌ها ارتباط با تله‌پورت کوانتومی را نیز بررسی کردند. این نتیجه به شرایط همان مدل وابسته است. [09]|In a 2016 preprint, Gao, Jafferis and Wall showed how coupling two boundaries in a particular theoretical model could make a bridge traversable. They also discussed a link to quantum teleportation. The result depends on the model’s special conditions. [09]
::graph 5 اگر خود مکعب هم بنیادی نباشد چه؟|What if the cube itself is not fundamental?
مختصات x و y و z را فعلاً کنار بگذار. موجودیت‌ها و روابط آن‌ها را به شکل یک گراف در نظر بگیر. در این آزمایش، تنها اتصالات اهمیت دارند.|Set the x, y and z coordinates aside. Represent entities and their relations as a graph. In this experiment only connectivity matters.
~V = {v₁, v₂, …, vₙ}　　 E = {eᵢⱼ}　　 G = (V, E)
@graph
%مفهوم;منشأ فرضی در مدل|Concept;Proposed origin in this model
:فاصله;ساختار و وزن رابطه‌ها|Distance;Structure and weights of links
:فضا;هندسهٔ حاصل از شبکه|Space;Geometry induced by the network
:زمان;ترتیب علّی تغییرات|Time;Causal order of changes
:حرکت;تغییر روابط مکانی|Motion;Changing spatial relations
:ماده;الگوهای پایدار در ساختار|Matter;Stable structural patterns
:برهم‌کنش;تحول وابستهٔ موجودیت‌ها|Interaction;Coupled evolution of entities
:حافظه;حفظ اطلاعات وضعیت‌های قبلی|Memory;Retained information about prior states
:هویت;تداوم یک الگوی سازمان‌یافته|Identity;Continuity of an organised pattern
::relations 5 سه پرسش از یک شبکه|Three questions about one network
این گراف یک پیشنهاد مفهومی است. برای رسیدن به نظریهٔ فیزیکی باید نشان دهیم هندسهٔ سه‌بعدی، نسبیت، قوانین کوانتومی و انرژی چگونه از آن حاصل می‌شوند. حتی انتخاب «کوتاه‌ترین مسیر» برای فاصله خودش یک فرض مدل است. [06] [31]|This graph is a conceptual proposal. A physical theory would have to recover three-dimensional geometry, relativity, quantum laws and energy. Even choosing shortest paths to define distance is a modelling assumption. [06] [31]
#فاصله|Distance
اگر فاصله از رابطه‌ها به وجود بیاید، تغییر کدام رابطه می‌تواند دو موجودیت را به هم نزدیک‌تر کند؟ در مثال شبکه، افزودن یک یال ممکن است مسیر کمینه را کوتاه کند.|If distance arises from relations, which change could bring two entities closer? In the example, adding an edge can shorten the minimum path.
#زمان|Time
اگر زمان از روابط علّی میان وضعیت‌ها پدید بیاید، بدون تغییر چه معنایی دارد؟ ترتیب به‌تنهایی طول یک بازه را تعیین نمی‌کند.|If time arises from causal relations among states, what would it mean without change? Order alone does not determine the length of an interval.
#هویت|Identity
اگر هویت به تداوم یک ساختار اطلاعاتی وابسته باشد، آیا جایگزینی تدریجی اجزای مادی، هویت را تغییر می‌دهد؟|If identity depends on a continuing information structure, would gradually replacing its material parts change it?
::particle 5 جهانِ تک‌ذره‌ای|A universe of one particle
!فرض کن تمام جهان فقط یک ذره دارد. اگر حرکت کند چگونه می‌فهمیم حرکت کرده است؟|Imagine that only one particle exists. If it moves, how would we know?
هیچ ذرهٔ دیگر، ساعت، مشاهده‌گر یا مرجع مکانی وجود ندارد. حتی در خود ذره هم فرایند قابل مشاهده‌ای برای شمارش فرض نکن. آیا مکان، سرعت و زمان معنایی دارند؟|There is no other particle, clock, observer or spatial reference. Assume no observable internal process to count either. What meaning could position, speed or time have?
اگر از پیش هندسه و پارامتر زمانی بدهیم، می‌توانیم مسیر مختصاتی بنویسیم. در توصیفی که فقط از روابط میان ذرات شروع می‌کند، اینجا هیچ فاصلهٔ دوتایی برای مقایسه نداریم.|Given a geometry and a time parameter, we could write a coordinate trajectory. A description starting solely from interparticle relations has no pairwise distance to compare here.
>از نبود راه سنجش در این مدل نمی‌توان به‌تنهایی نبود زمان را نتیجه گرفت.|A lack of measurement in this model alone cannot settle whether time exists.
::film 5 اگر تمام فریم‌ها از قبل وجود داشته باشند|If every frame already exists
!فرض کن وضعیت‌های گذشته، حال و آینده مانند فریم‌های یک فیلم روی حافظهٔ رایانه موجودند. آیا نحوهٔ دسترسی آگاهی و حافظه به این وضعیت‌ها حس گذر زمان را می‌سازد؟|Imagine that past, present and future states all exist like frames stored on a computer. Could the way consciousness and memory access them produce the feeling of passage?
در یک فیلم، دستگاه پخش ترتیب و سرعت را تعیین می‌کند. اگر دستگاهی بیرون جهان فرض کنیم که فریم‌ها را «یکی پس از دیگری» می‌خواند، دوباره یک زمان بیرونی وارد کرده‌ایم.|A movie player determines the sequence and speed of frames. A player outside the universe reading frames “one after another” would reintroduce external time.
#نسخهٔ قابل بررسی|A question we can investigate
در هر فریم، ردّ چه رویدادهایی در حافظهٔ ناظر وجود دارد؟ چرا ناظرِ یک فریم معمولاً از آنچه گذشته خبر دارد و از آینده پیش‌بینی می‌سازد؟ این پرسش به حافظه و پیکان زمان مربوط است. [19] [28]|Which events leave traces in an observer’s memory within each frame? Why does an observer typically remember the past and anticipate the future? This ties memory to the arrow of time. [19] [28]
::atoms 5 جایگزینی اتم به اتم|Replacing one atom at a time
!همهٔ اتم‌های بدنت را یکی‌یکی با اتم‌های هم‌نوع جایگزین می‌کنیم. فعالیت مغزت حتی یک لحظه متوقف نمی‌شود. در پایان هنوز همان پویا هستی؟|Replace each atom in your body with one of the same kind. Brain activity never pauses. Once every original atom is gone, are you still Pouya?
اگر پاسخ مثبت است، دقیقاً چه چیزی حفظ شده؟ جنس ماده، پیوستگی زیستی، سازمان شبکه، خاطرات یا مسیر علّیِ تصمیم‌ها؟|If so, what survived? The kind of material, biological continuity, network organisation, memories or the causal history of decisions?
%معیار پیشنهادی;در پایان آزمایش|Proposed criterion;At the end
:همان اتم‌های اولیه;هیچ‌کدام باقی نمانده‌اند.|Same original atoms;None remain.
:تداوم فعالیت مغز;بنا به فرض حفظ شده است.|Continuity of brain activity;Preserved by assumption.
:تداوم روان‌شناختی;باید حفظ حافظه، ارزش‌ها و عملکرد را جدا بررسی کرد.|Psychological continuity;Memory, values and function require separate checks.
>تفاوت مهم با مثال برلین این است که در اینجا یک مسیر پیوسته داریم و نسخهٔ دوم ایجاد نمی‌شود. [33]|The Berlin experiment branches. This case follows one continuous path without creating a second person. [33]
::themes 5 سه ایده برای ادامهٔ پژوهش|Three ideas to carry forward
#۱ · تغییر و انبساط|1 · Change and expansion
شاید زمان محصول تغییرات جهان یا انبساط آن باشد. برای بررسی، جهانی با مقیاس ثابت را با جهانی در حال انقباض مقایسه می‌کنیم.|Time might result from change or even cosmic expansion. We can examine this by comparing a static scale with a contracting one.
#۲ · اطلاعات باقی‌مانده از گذشته|2 · Surviving information
شاید بخشی از گذشته از راه اطلاعات به‌جامانده در دسترس باشد. باید میان خود رویداد، ردّ فیزیکی و بازسازی ذهنی آن فرق بگذاریم.|We might access aspects of the past through surviving records. An event, its physical traces and our reconstruction require separate descriptions.
#۳ · هویت به‌مثابه فرایند|3 · Identity as a process
شاید هویت شناختی از اطلاعات، تجربه‌ها و تصمیم‌های فرد شکل بگیرد. مقایسهٔ تداوم یک فرایند با ساختن نسخهٔ دوم، مرز این ایده را روشن می‌کند.|Information, experience and decisions might shape cognitive identity. Comparing the continuity of a process with the creation of a second copy tests the limits of that idea.
::expansion 6 آیا انبساط جهان زمان را به وجود می‌آورد؟|Does cosmic expansion create time?
روی صندلی نسبت به اتاق ساکنی. زمین می‌چرخد و دور خورشید می‌گردد. خورشید گرد مرکز راه شیری حرکت می‌کند و راه شیری نسبت به کهکشان‌های دیگر سرعت دارد. در مقیاس بزرگ کیهان منبسط می‌شود. در بدنت نیز فرایندهای فیزیکی و شیمیایی بی‌شماری در جریان‌اند.|You sit still relative to the room. Earth spins and orbits the Sun, the Sun orbits the Milky Way’s centre and the galaxy moves relative to others. On large scales the cosmos expands. Countless physical and chemical processes unfold inside your body.
%برداشت اولیه;پیشنهاد;مسئله|Initial idea;Proposal;Difficulty
:حرکت;حرکت زمان را می‌سازد.;حرکت نسبت به کدام مرجع؟|Motion;Motion generates time.;Motion relative to what?
:تغییر;تغییر زمان را می‌سازد.;چگونه تغییر را بدون فرض زمان تعریف کنیم؟|Change;Change generates time.;How can we define change without assuming time?
:انبساط;افزایش مقیاس کیهان زمان را می‌سازد.;اگر مقیاس ثابت بماند چه؟|Expansion;Cosmic expansion generates time.;What if the scale stays constant?
#ضریب مقیاس و پارامتر هابل|Scale factor and Hubble parameter
~H(t) = ȧ(t) / a(t)
ضریب مقیاس a(t) فاصلهٔ نقاط هم‌رو را در مدل همگن مقیاس می‌دهد. H نرخ نسبی تغییر آن بر حسب زمان کیهانی است. معادله از قبل t را به کار می‌برد، پس خودش منشأ زمان را توضیح نمی‌دهد. [36]|The scale factor a(t) scales distances between comoving points in a homogeneous model. H measures its relative change per unit cosmic time. This formula already uses t, so it cannot establish the origin of time. [36]
::universes 6 آزمایش سه جهان|The three-universe experiment
@universes
آیا در جهان B ساعت‌ها می‌ایستند؟ آیا در C زمان وارونه می‌شود؟ اگر نرخ انبساط بیشتر شود، ساعت نسبت به چه مرجعی تندتر می‌رود؟ در سامانه‌های مقید گرانشی که با انبساط کیهان بزرگ نمی‌شوند چه اتفاقی می‌افتد؟|Would clocks stop in B? Would time reverse in C? If expansion accelerated, what reference would reveal a faster clock? What about gravitationally bound systems that do not expand with the universe?
در مدل ایستای اینشتین، مقیاس فضا ثابت است و زمان همچنان در هندسه تعریف می‌شود. حتی پایداری چنین جهانی در طول زمان بررسی شده است. بنابراین در نسبیت عام، انبساط شرط لازم وجود زمان نیست. انقباض هم به‌تنهایی وارونگی پیکان ترمودینامیکی را ایجاب نمی‌کند. [10] [26]|Einstein’s static universe has a constant spatial scale and a well-defined time coordinate. Its stability over time has even been studied. In general relativity expansion is therefore unnecessary for time to exist. Contraction alone does not require the thermodynamic arrow to reverse. [10] [26]
!آیا می‌توانیم ضریب مقیاس را ساعت کیهانی بگیریم؟ روی شاخه‌ای که a به‌طور اکید یک‌جهته تغییر می‌کند، بله. در بازگشت به یک مقدار قبلی باید شاخهٔ تحول را هم مشخص کنیم.|Could the scale factor serve as a cosmic clock? Yes, on a strictly monotonic branch. If the same scale recurs we must also identify the branch.
::causes 6 کدام‌یک علت است؟|Which way does the explanation run?
@causes
این سه نمودار مسیرهای احتمالی توضیح را نشان می‌دهند. در خوانش اول، تغییر را با زمان پارامتربندی می‌کنیم. در دومی باید از رابطه‌ها به زمان برسیم. در سومی هر دو محصول ساختاری عمیق‌ترند.|These sketches show possible directions of explanation. In the first, time parametrises change. In the second, relations would have to yield time. In the third, both would follow from a deeper structure.
>هم‌زمانی تغییر و انبساط میان این سه تبیین داوری نمی‌کند. برای تمایز، هر مدل باید پیش‌بینی قابل مقایسه‌ای برای خوانش ساعت‌ها ارائه کند.|The coexistence of change and expansion cannot decide among these accounts. Distinguishing them takes comparable predictions about clock readings.
::past 6 آیا گذشته همچنان وجود دارد؟|Does the past still exist?
هزار سال پیش کسی اتفاقی را دید و آن را در کتابی نوشت. نویسنده دیگر زنده نیست. کتاب مانده و اکنون تو آن را می‌خوانی.|A thousand years ago someone witnessed an event and wrote it in a book. The author died. The book survived, and today you read it.
%مفهوم;در این مثال|Concept;In this example
:رویداد;آنچه هزار سال پیش اتفاق افتاد|Event;What happened a thousand years ago
:اطلاعات رویداد;آنچه نویسنده در کتاب ثبت کرد|Information;What the author recorded in the book
:بازنمایی;تصویری که اکنون در ذهن تو ساخته می‌شود|Representation;The image you form in your mind today
نشانه‌های گذشته را در حافظهٔ مغز، کتاب‌ها، عکس و فیلم، فسیل‌ها، لایه‌های زمین، نور ستاره‌ها، تابش زمینهٔ کیهانی و DNA می‌یابیم. هر کدام گزینشی، دگرگون‌شدنی و نیازمند تفسیرند.|Traces survive in memories, books, images, films, fossils, geological strata, starlight, the cosmic microwave background and DNA. Each is selective, subject to change and open to interpretation.
!جهان امروز بخشی از تاریخ خود را حمل می‌کند. از این مشاهده نمی‌توان وجود آرشیوی کامل یا امکان بازیابی هر رویداد را نتیجه گرفت.|The present carries part of its history. That observation gives no guarantee of a complete archive or recovery of every event.
::light 6 ما همین حالا هم گذشته را می‌بینیم|We already see the past
نور برای رسیدن به ما به زمان نیاز دارد. مقادیر زیر تقریب‌هایی برای مسیر نورند. [41] [43] [44]|Light takes time to reach us. These are approximate light travel times. [41] [43] [44]
%منبع نور یا بازتاب;قدمت تصویری که می‌بینیم|Light source or reflector;Approximate lookback time
:فردی در فاصلهٔ یک متر;۳٫۳ نانوثانیه|A person one metre away;3.3 nanoseconds
:ماه;۱٫۳ ثانیه|Moon;1.3 seconds
:خورشید;۸ دقیقه و ۲۰ ثانیه|Sun;8 minutes 20 seconds
:پروکسیما قنطورس، نزدیک‌ترین ستاره به خورشید;۴٫۲ سال|Proxima Centauri, the nearest star to the Sun;4.2 years
:کهکشان آندرومدا;حدود ۲٫۵ میلیون سال|Andromeda Galaxy;About 2.5 million years
#تلسکوپی در فاصلهٔ هزار سال نوری|A telescope a thousand light-years away
اگر تمدنی در آن فاصله فوتون‌های کافی از زمین دریافت کند، در تقریب فضای تخت و سکون نسبی، زمین هزار سال پیش را می‌بیند. تشخیص اشخاص به قدرت تفکیک و سیگنالی خارق‌العاده نیاز دارد. لزوماً جزئیات کافی به تلسکوپ نمی‌رسد.|In the flat-space approximation with negligible relative motion, a civilisation there collecting enough light sees Earth as it was a thousand years ago. Resolving individuals would require extraordinary resolution and signal. Enough detail might never reach the telescope.
>دریافت نور دسترسی اطلاعاتی است. با حرکت معمولی از زمین نمی‌توان به فوتون‌هایی که قبلاً در همان مسیر رفته‌اند رسید و از آن‌ها سبقت گرفت.|Receiving light is informational access. A traveller leaving Earth by ordinary means cannot catch and overtake photons already departing along the same route.
::models 6 سه معنای اسنپ‌شات جهان|Three meanings of a snapshot
آیا اسنپ‌شات ردّ یک وضعیت است، بخشی از خود واقعیت است یا مادهٔ اولیه برای تعریف زمان؟ هر مدل را جدا بررسی کن.|Is a snapshot a trace, a part of reality itself or the starting point for defining time? Examine each model in turn.
@models
>مدل A دربارهٔ شواهد اکنون است، B دربارهٔ آنچه وجود دارد و C دربارهٔ چگونگی استخراج زمان. درست بودن یکی، دو مدل دیگر را ثابت نمی‌کند.|A concerns present evidence, B concerns what exists and C concerns deriving time. Establishing one leaves the other two undecided.

::reverse 7 چگونه می‌توان زمان را به عقب برگرداند؟|What would it mean to turn time back?
%معنا;چه اتفاقی می‌افتد؟;مثال|Meaning;What happens?;Example
:مشاهدهٔ گذشته;اطلاعات قدیمی دریافت می‌کنیم.;دیدن نور یک ستاره|Observing the past;Old information arrives.;Seeing starlight
:بازسازی گذشته;وضعیت مشابهی از نو می‌سازیم.;تعمیر یک لیوان|Reconstructing the past;A similar state is recreated.;Repairing a glass
:معکوس کردن تحول فیزیکی;سامانه دنبالهٔ حالت‌ها را با وارونگی مناسب طی می‌کند.;پژواک در یک سامانهٔ کنترل‌شده [24]|Reversing physical evolution;A system retraces states with suitable reversal.;An echo in a controlled system [24]
:سفر واقعی به گذشته;به رویدادی در گذشته دسترسی علّی پیدا می‌کنیم.;مسیر زمان‌گونهٔ بسته در یک مدل ریاضی [20]|Travelling to the past;A past event becomes causally accessible.;A closed timelike path in a mathematical model [20]
#فرق تکرار، بازگشت و وارونگی|Repetition, recurrence and reversal
تکرار یعنی الگویی دوباره رخ دهد. بازگشت یعنی سامانه دوباره به یک حالت قبلی یا نزدیکی آن برسد. وارونگی یعنی مسیر تحول با ترتیب معکوس و تبدیل مناسب کمیت‌هایی مانند تکانه طی شود. هیچ‌یک به‌تنهایی سفر به گذشته را اثبات نمی‌کند.|Repetition means a pattern occurs again. Recurrence brings a system back to or near a previous state. Reversal retraces evolution in reverse order with appropriate transformations of quantities such as momentum. None alone establishes travel to the past.
::glass 7 برای بازگرداندن یک لیوان چه چیزی باید برگردد؟|What must return to restore a glass?
@glass
جمع کردن تکه‌ها شاید شکل لیوان را برگرداند. برای بازگردانی دقیق باید موقعیت، تکانه و وضعیت درونی مولکول‌های لیوان را هم لحاظ کنیم. مرز مسئله کجاست؟|Reassembling the pieces might restore the shape. Exact restoration also involves molecular positions, momenta and internal states. Where does the system end?
%بخش;آثار شکستن|Part of the system;Traces of breaking
:محیط نزدیک;گرمای پخش‌شده، صوت، تغییر هوا و سطح زمین|Immediate surroundings;Dispersed heat, sound, disturbance of air and floor
:محیط دورتر;فوتون‌های پراکنده‌شده از صحنه|Farther away;Photons scattered from the scene
:ناظر;تغییرات مغز کسی که شکستن را دیده است|Observer;Brain changes in someone who saw it break
!شکستن فقط درون لیوان رخ نداده است. هرچه اثرهای بیشتری را در تعریف «بازگردانی» بگنجانیم، مرز سامانه بزرگ‌تر می‌شود.|Breaking leaves traces far beyond the glass. The more traces we require restoration to undo, the larger our system becomes.
::entropy 7 چرا زمان یک‌طرفه به نظر می‌رسد؟|Why does time seem to run one way?
یخ در اتاق گرم ذوب می‌شود، عطر در هوا پخش می‌شود، لیوان می‌شکند و گرما خودبه‌خود از جسم گرم به سرد می‌رود. پیری نیز فرایندی جهت‌دار در سامانهٔ زیستی باز است.|Ice melts in a warm room, perfume spreads, glass shatters and heat spontaneously flows from hot to cold. Ageing also has a direction in an open biological system.
~ΔS ≥ 0
در بیان ماکروسکوپی قانون دوم، آنتروپی سامانهٔ منزوی کاهش نمی‌یابد. اینجا S آنتروپی است. در بیان آماری، حالت‌های تعادلی معمولاً با شمار بسیار بیشتری از آرایش‌های میکروسکوپی سازگارند. [19] [23]|In the macroscopic second law, an isolated system’s entropy does not decrease. S here means entropy. Statistically, equilibrium typically corresponds to vastly more microscopic configurations. [19] [23]
بسیاری از قوانین میکروسکوپی با وارونگی مناسب زمان تقارن دارند، هرچند در فیزیک ذرات استثناهایی وجود دارد. منشأ شرایط کم‌آنتروپی گذشته و پیوند آن با پیکان ترمودینامیکی زمان همچنان محل پژوهش است. [19]|Many microscopic laws have a suitable time-reversal symmetry, with exceptions in particle physics. The origin of the low-entropy past and its connection to the thermodynamic arrow remain research questions. [19]
::five 7 پنج پرسش متفاوت دربارهٔ زمان|Five distinct questions about time
%موضوع;پرسش;مثال در این پژوهش|Topic;Question;Example in this project
:ماهیت;زمان چیست؟;بُعد، پارامتر یا رابطه|Nature;What is time?;Dimension, parameter or relation
:منشأ;چرا زمان وجود دارد؟;ساختار وضعیت‌ها|Origin;Why does time exist?;Structure of states
:جهت;چرا گذشته و آینده متفاوت‌اند؟;آنتروپی و ثبت‌ها|Direction;Why do past and future differ?;Entropy and records
:اندازه‌گیری;مدت را چطور می‌سنجیم؟;ساعت اتمی و زمان ویژه|Measurement;How do we measure duration?;Atomic clocks and proper time
:تجربه;چرا احساس می‌کنیم زمان می‌گذرد؟;توجه و مقایسهٔ خاطرات|Experience;Why do we feel time passing?;Attention and comparison of memories
!ساعتی که مدت را بسیار دقیق می‌سنجد لزوماً به ما نمی‌گوید چرا گذشته را به یاد می‌آوریم.|An extraordinarily accurate clock need not tell us why we remember the past.
::reset 7 پارادوکس بازگرداندن جهان به ده سال پیش|The paradox of resetting the universe by ten years
فرض کن دستگاهی می‌سازی که می‌تواند کل وضعیت جهان را به ده سال پیش برگرداند. دربارهٔ خاطرات این ده سال یک انتخاب کن.|Suppose you build a machine to restore the complete state of the universe ten years ago. Make a choice about the intervening memories.
@reset
برای تشخیص آگاهانهٔ بازگشت از راه خاطره، باید اطلاعاتی از فاصلهٔ حذف‌شده باقی بماند. همان اطلاعات، بازگردانی را از حالت دقیق اولیه متمایز می‌کند.|Recognising the reset through memory requires retaining information from the erased interval. That information would distinguish the result from the exact earlier state.
!حتی اگر همان وضعیت را بی‌کم‌وکاست بسازیم، آیا به همان رویداد گذشته رسیده‌ایم یا وضعیت یکسانی را دوباره ایجاد کرده‌ایم؟|Even if we reproduce every detail of a state, have we reached the same event or created another occurrence of that state?
::ctc 7 سفر واقعی به گذشته|Travel into one’s own past
در بعضی جواب‌های معادلات نسبیت عام، مسیر زمان‌گونه‌ای می‌تواند بسته باشد. چنین مسیری را منحنی زمان‌گونهٔ بسته یا CTC می‌نامند. [20]|Some solutions of Einstein’s field equations admit a closed timelike curve, or CTC. [20]
%دیدگاه;آنچه رخ می‌دهد|Perspective;What happens
:مسافر;ساعت محلی در امتداد مسیر زمان ویژهٔ بیشتری ثبت می‌کند.|Traveller;The local clock accumulates proper time along the path.
:هندسهٔ کلی;مسیر آینده‌سو می‌تواند دوباره به همان رویداد برسد.|Global geometry;A future-directed path can return to the same event.
:مدل اسنپ‌شات;تکرار مقدار متغیرها به‌خودی‌خود چنین مسیری نمی‌سازد.|Snapshot model;Repeating variable values alone does not create such a path.
>وجود جواب ریاضی با امکان ساخت فیزیکی آن فرق دارد. شواهد تجربی قابل اتکایی برای ایجاد چنین راهی در جهان واقعی در اختیار نداریم.|Mathematical existence and physical construction are different claims. We lack reliable experimental evidence for creating such a path in our universe.
::dynamic 7 بازگشت به موجودیت‌ها و روابط|Returning to entities and relations
از وجود ماده، انرژی و ارتعاش نمی‌توان نتیجه گرفت همه‌چیز مستقیماً به همه‌چیز وصل است یا سراسر واقعیت از ریسمان‌های مرتعش ساخته شده است. اینجا فقط یک گراف متغیر را فرض می‌کنیم.|Matter, energy and vibration alone establish neither universal direct connections nor that reality consists entirely of vibrating strings. Here we assume only a changing graph.
~Gₙ = (Vₙ, Eₙ)　　 Gₙ₊₁ = F(Gₙ)
در این مدل V موجودیت‌ها و E روابط‌اند. می‌توانیم رأس‌ها را ثابت بگیریم و فقط وزن یا ساختار رابطه‌ها را تغییر دهیم. فرض کن فاصلهٔ B تا C ثابت و برابر ۱۲ واحد است.|Here V denotes entities and E their relations. Vertices can remain fixed while link weights or connectivity change. Suppose B and C remain 12 units apart.
@distance
%وضعیت;فاصلهٔ A تا B;فاصلهٔ A تا C|State;Distance A to B;Distance A to C
:S₀;۲;۱۰|S₀;2;10
:S₁;۴;۸|S₁;4;8
:S₂;۶;۶|S₂;6;6
:S₃;۸;۴|S₃;8;4
:S₄;۱۰;۲|S₄;10;2
A نسبت به B دورتر و نسبت به C نزدیک‌تر شده است. آیا حرکت می‌تواند حاصل تحول همین روابط باشد؟ هنوز فاصله را داده‌ایم و n را مرتب فرض کرده‌ایم. استخراج خودِ فاصله و ترتیب دو مسئلهٔ حل‌نشده‌اند.|A moves away from B and closer to C in relative terms. Could motion arise from relational change alone? We still supplied the distances and assumed an ordered n. Deriving both distance and order remains open.
::learning 8 هویت انسان در چرخهٔ یادگیری|Identity in a learning loop
انسان اطلاعات دریافت می‌کند، تجربه می‌اندوزد، تصمیم می‌گیرد و با دیدن پیامدها باورهایش را اصلاح می‌کند. در این مدل پیشنهادی برای مطالعه در ACSR، حافظهٔ رویدادی و دانش معنایی هم در خودمدل‌سازی نقش دارند.|People take in information, experience events, decide and revise beliefs in light of outcomes. In this proposal for ACSR, episodic memory and semantic knowledge both contribute to self-modelling.
@learning
>نتیجهٔ خوب می‌تواند حاصل شانس باشد. برای مطالعهٔ چرخه، کیفیت تصمیم در لحظهٔ انتخاب را جدا از موفقیت پیامد می‌سنجیم.|A good outcome can be lucky. For this loop we would evaluate the quality of a decision at choice time separately from the success of its outcome.
::identity 8 چه چیزهایی هویت شناختی را شکل می‌دهند؟|What shapes cognitive identity?
~Iₜ = f(Bₜ, Mₜ, Kₜ, Vₜ, Pₜ, Gₜ, Hₜ, …)
%نماد;در این مدل پیشنهادی|Symbol;Role in the proposal
:Iₜ;هویت شناختی فرد|Iₜ;Cognitive identity
:Bₜ;وضعیت زیستی و عصبی|Bₜ;Biological and neural state
:Mₜ;حافظه|Mₜ;Memory
:Kₜ;دانش|Kₜ;Knowledge
:Vₜ;ارزش‌ها|Vₜ;Values
:Pₜ;ترجیحات و ویژگی‌های شخصیتی|Pₜ;Preferences and personality traits
:Gₜ;اهداف|Gₜ;Goals
:Hₜ;تاریخچهٔ تجربه‌ها و تصمیم‌ها|Hₜ;History of experiences and decisions
این نمادها به همین مدل تعلق دارند. تابع f هنوز تعیین نشده است. می‌توان در یک عامل آزمایشی، با ثابت نگه داشتن دانش، دسترسی به تاریخچه را تغییر داد و ثبات ترجیح‌ها را سنجید. این فقط یک شاخص رفتاری است.|These symbols are local to this model. The function f is unspecified. In a test agent one could hold knowledge fixed, vary access to history and measure preference stability. This would give a behavioural indicator only.
::engram 8 اطلاعات چگونه در مغز ذخیره می‌شوند؟|How is information stored in the brain?
نورون‌ها از راه سیناپس‌ها با هم ارتباط دارند. «انگرام» به ردّ فیزیکی و زیستی یک خاطره اشاره می‌کند. شبکه‌هایی از سلول‌ها و تغییرات آن‌ها در شکل‌گیری، تثبیت و بازیابی خاطرات نقش دارند. [11] [12]|Neurons communicate through synapses. An engram is a physical, biological trace of a memory. Ensembles of cells and their changes contribute to encoding, consolidation and retrieval. [11] [12]
%سطح;نمونهٔ تغییر|Level;Examples of change
:سیناپس;قدرت ارتباط، تعداد و نوع گیرنده‌های عصبی|Synapse;Connection strength, receptor number and type
:ساختار سلول;شکل و تعداد خارهای دندریتی|Cell structure;Shape and number of dendritic spines
:فعالیت الکتریکی;تحریک‌پذیری نورون‌ها|Electrical activity;Neuronal excitability
:مولکولی;بیان ژن‌ها و سنتز پروتئین‌های تازه|Molecular;Gene expression and new protein synthesis
:شبکه;سازمان ارتباط و فعالیت گروه‌های نورونی|Network;Connectivity and ensemble activity
!شیمی بخشی از پاسخ است. برای توضیح بازنمایی یک خاطره باید سازمان و وضعیت فیزیکی شبکهٔ عصبی را هم در نظر گرفت.|Chemistry is part of the answer. Explaining a memory also requires considering the organisation and physical state of neural networks.
::copy 8 آیا می‌شود مغز را مولکول به مولکول منتقل کرد و خاطرات را جا گذاشت؟|Could we transfer a brain molecule by molecule but leave memories behind?
اگر شناخت کاملاً به وضعیت فیزیکی مؤثر وابسته باشد، اطلاعات خاطرات نیز بخشی از همان آرایش و وضعیت است. دانستن فهرست مولکول‌ها با بازسازی همهٔ روابط و حالت‌هایشان فرق دارد.|If cognition depends fully on the relevant physical state, memory information is embodied in that state. Knowing an inventory of molecules differs from restoring their complete arrangement and dynamics.
%آنچه بازسازی می‌کنیم;انتظار مشروط|What is reproduced;Conditional expectation
:DNA یکسان;شباهت ژنتیکی|Identical DNA;Genetic similarity
:ساختار عمومی بدن;شباهت زیستی|Overall body structure;Biological similarity
:ساختار کلی مغز;شباهت معماری عصبی|Gross brain structure;Similar neural architecture
:سیناپس‌ها و وضعیت‌های مرتبط با حافظه;شباهت شناختی بیشتر|Synapses and memory-related states;Greater cognitive resemblance
:تمام وضعیت‌های فیزیکی مؤثر بر شناخت;با فرض بالا، بازتولید کارکرد شناختی اولیه|All cognitively relevant physical states;Initial cognitive function reproduced under the stated assumption
دوقلوهای همسان با ژنتیک بسیار مشابه، تجربه‌ها و هویت‌های متفاوت دارند. اگر خاطره‌های دو نفر فرق کند، طبق فرض بالا نمی‌توان تمام جزئیات فیزیکیِ مؤثر بر حافظه را یکسان گرفت.|Identical twins can have very similar genetics but different histories and identities. Under the assumption above, different memories entail some difference in the physical details relevant to memory.
::continuity 8 انتقال، کپی و تداوم شخص|Transfer, copying and personal continuity
%سناریو;چالش هویت|Scenario;Identity question
:جایگزینی تدریجی با حفظ فعالیت مغز;آیا تداوم فرایند کافی است؟|Gradual replacement with ongoing brain activity;Does process continuity suffice?
:تجزیهٔ کامل و ساخت در مقصد;آیا گسست فرایند اهمیت دارد؟|Complete disassembly and rebuilding;Does interruption matter?
:کپی کامل با بقای اصل;دو مسیر هویتی از هم جدا می‌شوند.|A copy alongside the surviving original;Two personal histories diverge.
:بدن بدون اطلاعات آموخته‌شده;تاریخچهٔ شناختی متفاوتی شکل می‌گیرد.|Body without learned information;A different cognitive history develops.
#شباهت کیفی و این‌همانی عددی|Qualitative and numerical identity
دو نسخه می‌توانند تمام ویژگی‌های مورد مقایسه را مشترک داشته باشند. این شباهت کیفی است. این‌همانی عددی می‌پرسد آیا واقعاً با یک موجود واحد سروکار داریم. [33]|Two instances may share every property under comparison. That is qualitative sameness. Numerical identity asks whether they are literally one and the same individual. [33]
!حفظ خاطرات می‌تواند ویژگی‌های هویتی را بازتولید کند. تضمین تداوم تجربهٔ اول‌شخص از آن به دست نمی‌آید.|Preserved memories may reproduce aspects of identity. They offer no guarantee of first-person continuity.
::synthesis 8 پیوند زمان، حافظه و هویت|Connecting time, memory and identity
در هر وضعیت جهان Sₙ، ناظر وضعیت شناختی Cₙ دارد. بخشی از اطلاعات وضعیت‌های قبلی در حافظهٔ کنونی او بازنمایی می‌شود.|In each world state Sₙ an observer occupies a cognitive state Cₙ. Present memory represents some information from earlier states.
~S₀, S₁, …, Sₙ　　 C₀, C₁, …, Cₙ
~Mₙ = Encode(C₀, C₁, …, Cₙ₋₁)
حافظه انتخابی، ناقص و بازسازنده است. Encode در اینجا صرفاً نماد یک فرایند ساده‌شده است.|Memory is selective, incomplete and reconstructive. Encode is a simplified placeholder.
@synthesis
!فرضیهٔ پیوندی این است که تجربهٔ ذهنی گذر زمان و بخشی از هویت شخصی ممکن است هر دو به توانایی حفظ، بازنمایی و مقایسهٔ اطلاعات وضعیت‌های قبلی وابسته باشند.|The connecting hypothesis is that both felt passage and some aspects of personal identity may depend on retaining, representing and comparing information about prior states.
این ایده به تجربهٔ ذهنی مربوط است. دربارهٔ وجود زمان فیزیکی در غیاب انسان یا حافظه حکمی نمی‌دهد.|This concerns subjective experience. It leaves the existence of physical time without humans or memory undecided.
::legacy 8 هزار سال پس از یک زندگی|A thousand years after a life
به نویسندهٔ کتاب برگردیم. شاید ردّ او امروز در یک اثر هنری، فرزندان، معماری شهر، باورهای اجتماعی یا حتی تصمیمی که خوانندهٔ کتاب می‌گیرد حضور داشته باشد.|Return to the author of the book. Their traces may survive in art, descendants, the architecture of a city, shared beliefs or a choice made by a reader today.
%نوع تداوم;پس از مرگ|Continuity;After death
:ماده;اتم‌ها وارد ساختارهای دیگر می‌شوند.|Matter;Atoms enter other structures.
:انرژی;انرژی به محیط منتقل می‌شود و شکل‌های تازه‌ای می‌گیرد.|Energy;Energy transfers to the surroundings and changes form.
:اطلاعات;برخی ثبت‌ها، خاطرات و آثار فرد باقی می‌مانند.|Information;Some records, memories and effects survive.
:آگاهی;برای ادامهٔ آن پس از مرگ برگشت‌ناپذیر مغز شواهد قابل اتکا نداریم. [38]|Consciousness;Reliable evidence of continuation after irreversible brain death is lacking. [38]
!عمر یک اثر می‌تواند بسیار بیشتر از عمر زیستی پدیدآورنده‌اش باشد. تداوم اطلاعات و تداوم تجربه دو پرسش جداگانه‌اند.|An effect can outlast the biological life of its author. Persistence of information and persistence of experience are separate questions.
::hypotheses 9 هفت فرضیهٔ اولیه|Seven initial hypotheses
شناسه‌های این هفت گزاره ثابت‌اند. بعضی ادعای تجربی‌اند و برخی تمایز مفهومی یا نتیجهٔ منطقی. برای دیدن روش بررسی هر گزاره، آن را باز کن.|The seven statements have fixed identifiers. Some are empirical proposals, others conceptual distinctions or logical consequences. Open a statement to see how to assess it.
@hyp
::sources 9 منابع و یادداشت‌های پژوهش|Sources and research notes
@refs
`;
const hypotheses=[
 ['universes','زمان محصول انبساط جهان است.|Time is a product of cosmic expansion.','نیازمند بازنگری|Needs revision','جهان ایستای اینشتین برای ادعای ضرورت انبساط در نسبیت عام مثال نقض است. کاربرد ضریب مقیاس به‌عنوان ساعت روی یک شاخه را جدا بررسی کن. [10]|Einstein’s static universe counters the necessity claim in general relativity. Test the scale factor separately as a clock on a monotonic branch. [10]'],
 ['clock','زمان از روابط میان تغییرات پدیدار می‌شود.|Time emerges from relations among changes.','دارای پیشینهٔ علمی و فلسفی|Scientific and philosophical precedents','دو ساعت درونی انتخاب کن. بدون زمان‌گذاری از پیش، بررسی کن آیا ترتیب و نسبت مدت‌ها در بازهٔ مشترک سازگارند. بازسازی هم‌بستگی هنوز منشأ زمان را اثبات نمی‌کند. [29] [07]|Choose two internal clocks. Without preset timestamps, compare event order and duration ratios where both clocks work. Recovering correlations alone leaves emergence open. [29] [07]'],
 ['past','وضعیت فعلی جهان اطلاعاتی از گذشته را حمل می‌کند.|The present state of the universe carries information about the past.','در معنای محدود تأییدشده|Supported in a limited sense','از روی ردّ باقی‌مانده یک ویژگی رویداد را پیش‌بینی کن و با ثبت مستقلی بسنج. نور ستارگان و حافظه نمونه‌اند. کامل بودن ثبت نتیجه نمی‌شود. [41] [11]|Predict a feature of an event from its trace, then compare with an independent record. Starlight and memory are examples. Neither implies completeness. [41] [11]'],
 ['reverse','دسترسی به اطلاعات گذشته با سفر به گذشته متفاوت است.|Accessing past information differs from travelling to the past.','تمایز مفهومی معتبر|Valid conceptual distinction','دریافت پیام از گذشته را از امکان اثرگذاری علّی بر رویدادی در گذشته جدا کن. مسیر فوتون و منحنی زمان‌گونهٔ بسته را مقایسه کن. [20]|Distinguish receiving a signal from being able to influence a past event. Compare a photon’s path with a closed timelike curve. [20]'],
 ['graph','فضا از روابط بنیادی‌تر میان موجودیت‌ها پدیدار می‌شود.|Space emerges from more fundamental relations among entities.','فرضیهٔ پژوهشی باز|Open research hypothesis','بدون دادن مختصات، از یک شبکه فاصله استخراج کن. سپس بعد مؤثر و پایداری هندسه زیر تغییر نحوهٔ ترسیم را بسنج. بازیابی نسبیت گام جداگانه‌ای است. [06] [31]|Derive distances from a network without coordinates. Estimate effective dimension and test invariance under redrawing. Recovering relativity is a separate step. [06] [31]'],
 ['learning','هویت شناختی حاصل تعامل حافظه، تجربه و تصمیم‌گیری است.|Cognitive identity arises from interactions among memory, experience and decision-making.','قابل بررسی در علوم شناختی|Investigable in cognitive science','در ACSR دسترسی به حافظهٔ رویدادی و معنایی را جدا تغییر بده. ثبات ترجیح و انسجام خودگزارش را در شرایط یکسان مقایسه کن. این شاخص‌ها معادل این‌همانی شخص نیستند. [39]|In ACSR vary access to episodic and semantic memory separately. Compare preference stability and report consistency under matched conditions. These measures cannot establish numerical identity. [39]'],
 ['reset','بازگرداندن کامل وضعیت جهان مستلزم بازگرداندن حافظهٔ مشاهده‌گر نیز هست.|Restoring the entire universe requires restoring the observer’s memory as well.','نتیجهٔ منطقی تعریف بازگردانی کامل|Logical consequence of full restoration','حافظه را جزئی از وضعیت کل تعریف کن. تفاوت حتی یک ردّ تازهٔ حافظه با مقدار قبلی برای نقض برابری کامل کافی است. این استدلال امکان اجرای بازگردانی را نشان نمی‌دهد.|Include memory in the total state. Even one changed memory trace defeats exact equality. This argument leaves physical feasibility undecided.']
];

'use strict';
// Dated summaries, not quotations. Stable event IDs can be cited across languages.
// Times use Asia/Tehran. A linked reading contextualises a conversation, it does not date it.
const recordDays = {
 '2026-11-19':'۱۹ نوامبر|19 Nov',
 '2026-12-21':'۲۱ دسامبر|21 Dec',
 '2026-12-28':'۲۸ دسامبر|28 Dec',
 '2026-12-29':'۲۹ دسامبر|29 Dec'
};
const recordVoices = {p:'پویا|Pouya',a:'دستیار (ChatGPT)|Assistant (ChatGPT)',r:'سند و مخزن|Document & code'};
const recordSources = {
 note:['یادداشت اولیه، ۱۸ صفحه|Original 18-page note','Time-and-Identity.pdf'],
 bib:['کتاب‌نامهٔ اولیه|Original bibliography','Time-References.bib'],
 trsiStatus:['گزارش محاسباتی TRSI|TRSI computational report','https://github.com/MHBLabs/TRSI/blob/738c46102e7548ee2529c1795ce8931036b5ec8f2436a1bd02eba2df59bfe1c8/PROJECT_STATUS.md'],
 matrix:['جدول شواهد TRSI|TRSI evidence matrix','https://github.com/MHBLabs/TRSI/blob/v1.0.0/research/EVIDENCE_MATRIX.csv'],
 summary:['نتایج و محدودیت‌های TRSI|TRSI results and limits','https://github.com/MHBLabs/TRSI/blob/v1.0.0/reports/final/EXECUTIVE_SUMMARY.md'],
 trsiWeb:['فهرست مستقل TRSI|TRSI register','https://mhblabs.github.io/TRSI/'],
};
function chapterNote(n){return ['یادداشت، ص '+String(n).replace(/\d/g,k=>'۰۱۲۳۴۵۶۷۸۹'[k])+'|Note, p. '+n,'Time-and-Identity.html#p'+n]}
for(let n=1;n<=18;n++)recordSources['p'+n]=chapterNote(n);
const historyEntries = [];
function episode(id,date,title,parts,links='',sources=''){
 historyEntries.push({id,date,title,parts,links:links.split(' ').filter(Boolean),sources:sources.split(' ').filter(Boolean)})
}
const pre='2026-11-19', first='2026-12-21', tests='2026-12-28', launch='2026-12-29';
episode('T01',pre,'پیش‌زمینهٔ شناختی · با تغییر خاطرات چه چیزی از «من» می‌ماند؟|Earlier work on the self · What persists as memories change?',[
 ['p','01:05','پیش از شکل‌گیری FSR، پویا پرسید وقتی بدن، عواطف، باورها و روابط عوض می‌شوند، چه چیزی تداوم شخص را حفظ می‌کند؟|Before FSR, Pouya asked what sustains a person as their body, emotions, beliefs and relationships change.'],
 ['a','01:07','دستیار شباهت ویژگی‌ها را از یکی‌بودنِ شخص در طول زمان جدا کرد و پیشنهاد داد تداوم یک فرایند را بررسی کنیم.|The assistant distinguished resemblance from being one and the same person over time and proposed examining continuity of a process.'],
 ['p','01:17','پویا یک چرخه را شرح داد. خاطرات و عواطف بر تصمیم اثر می‌گذارند و پیامد عمل می‌تواند باورها و تصمیم‌های بعدی را عوض کند. این بحث پیش‌زمینهٔ شاخهٔ هویت است.|Pouya described a loop. Memories and emotions influence a decision, then its consequences can change beliefs and later choices. This conversation provides background for the identity strand.']
],'learning acsr H6');
episode('T02',first,'آغاز مسیر فیزیک با نظریهٔ ریسمان|The physics discussion starts with string theory',[
 ['p','00:56','پویا خواست نظریهٔ ریسمان را بشناسد. پرسش اولیه دربارهٔ اجزای بنیادی واقعیت بود و هنوز فرضیه‌ای دربارهٔ وارونگی مطرح نشده بود.|Pouya asked for an introduction to string theory. The starting point was the constituents of reality. Reversal had yet to enter the discussion.'],
 ['a','00:56','پاسخ، ریسمان‌ها و حالت‌های ارتعاشی را در چارچوب یک نظریهٔ پیشنهادی توضیح داد. این پیشینه بعدها به پرسش دربارهٔ ارتعاش پیوند خورد.|The reply explained strings and vibrational modes within a proposed theory. That background later connected with the question about vibration.']
],'er-epr vibration','p2');
episode('T03',first,'از راه رفتن تا مکعب جهان و اسنپ‌شات‌ها|From walking to a cube of world snapshots',[
 ['p','01:23','وقتی از A به B می‌رویم از چه چیزهایی می‌گذریم؟ آیا خود فضای سه‌بعدی هم حرکت می‌کند؟ پویا پرسید آیا بردار حرکت می‌تواند زمان باشد و پیشنهاد کرد تمام جهان را در مکعبی فرضی بگذاریم و وضعیت‌های متوالی آن را مقایسه کنیم.|What do we pass through from A to B? Can three-dimensional space itself move? Pouya asked whether a motion vector could be time and imagined putting the whole world in a cube to compare successive snapshots.'],
 ['a','01:24','بازگشت به A جابه‌جایی را صفر می‌کند، با وجود آنکه ساعتی می‌تواند مدت مسیر را ثبت کند. دستیار خط جهان، ساعت درونی و تفاوت ترتیب با مدت را مطرح کرد. یک برش هم‌زمانِ مشترک برای همهٔ ناظران نیز فرض اضافی می‌خواهد.|Returning to A cancels displacement while a clock can still record elapsed time. The assistant introduced worldlines, internal clocks and the distinction between order and duration. A simultaneous slice shared by every observer would require another assumption.']
],'walking vector snapshots simultaneity H2','p3');
episode('T04',first,'همان گفت‌وگو · مرگ، انتقال ماده و تداوم شخص|In the same exchange · Death, transport and personal continuity',[
 ['p','01:23','پویا سرنوشت انرژی و زمان فرد پس از مرگ، تجزیه و بازسازی جسم، تفاوت تله‌پورت و پورتال و پیوند کرم‌چاله با ریسمان را در همان پیام مطرح کرد.|In that same message, Pouya asked about energy and time after death, dismantling and rebuilding matter, teleportation versus portals, and the link between wormholes and strings.'],
 ['a','01:24','دستیار زمان فیزیکی، زیستی و ذهنی را تفکیک کرد و برای بررسی هویت، باقی‌ماندن نسخهٔ اصلی پس از بازسازی را پیش کشید. انتقال کوانتومی یک حالت و عبور فرضی از یک میان‌بُر هندسی دو سازوکار متفاوت‌اند.|The assistant separated physical, biological and subjective time, then asked what happens if the original survives reconstruction. Quantum state transfer and a hypothetical geometric shortcut describe different mechanisms.']
],'death transport two-pouyas portal','p4 p9');
episode('T05',first,'اگر خود مکعب هم بنیادی نباشد چه؟|What if even the cube is emergent?',[
 ['a','01:24','دستیار پیشنهاد کرد مختصات را کنار بگذاریم و از یک گراف با رأس‌ها و رابطه‌ها شروع کنیم. پرسش‌های ذرهٔ تنها، فیلم کامل جهان و جایگزینی تدریجی اتم‌ها برای سنجیدن این ایده مطرح شدند.|The assistant proposed starting with vertices and links, without assumed coordinates. A lone particle, a complete film of the universe and gradual atom replacement served as thought experiments.'],
 ['p','02:04','پویا ایدهٔ روابط میان موجودیت‌ها را مستقل از تعداد ابعاد پی گرفت. در چنین توصیفی، نزدیک و دور شدن را می‌توان از تغییر روابط پرسید.|Pouya pursued relations between entities independently of dimension count. In this picture a change in relations could describe approaching or receding.']
],'graph particle film atoms H5');
episode('T06',first,'از انبساط کیهان تا کتابی هزارساله|Cosmic expansion and a thousand-year-old book',[
 ['p','02:04','پویا به مثال انسان ساکن ایراد گرفت. زمین و کهکشان حرکت می‌کنند و کیهان منبسط می‌شود. آیا این تغییرات منشأ زمان‌اند؟ او با مثال کتابی که از گذشته مانده، دسترسی به اطلاعات را از بازگشت جدا کرد و پرسید چگونه می‌توان زمان را برگرداند.|Pouya challenged the seated observer example. Earth and the galaxy move and the cosmos expands. Could those changes produce time? An old book gives access to a past record. What would it take to go back?'],
 ['a','02:04','دستیار سه خوانش اسنپ‌شات را تفکیک کرد. یک حالت می‌تواند ردّ گذشته را نگه دارد، برشی از جهان بلوکی باشد، یا با رابطه‌هایش در تعریف زمان نقش داشته باشد. مدل ایستا هم ادعای ضرورت انبساط را به چالش می‌کشد.|The assistant distinguished three readings of snapshots. A state may carry records, represent a slice of a block universe, or help define time through relations. A static model challenges the claim that expansion is necessary.']
],'universes past models reverse H1 H3','p7 p8');
episode('T07',first,'آیا می‌توان ساختار مغز را بدون خاطره منتقل کرد؟|Can a brain be transferred without its memories?',[
 ['p','02:04','پویا هویت را به تجربه، تصمیم و پیامد آن پیوند داد. آیا می‌شود مادهٔ سازندهٔ مغز را منتقل کرد و اطلاعات آموخته‌شده را جا گذاشت؟|Pouya linked identity to experience, decisions and their consequences. Could we move the material of a brain while leaving its learned information behind?'],
 ['a','02:04','پاسخ، شباهت زیستی را از برابری تمام متغیرهای مؤثر بر حافظه جدا کرد. اگر خاطره در همان وضعیت فیزیکی بازنمایی شده باشد، حذفش خودِ وضعیت را عوض می‌کند. همین نکته در بازنشانی کل جهان هم مطرح شد.|The reply separated biological similarity from matching all memory-relevant variables. If a memory is encoded in the physical state, deleting it changes that state. The same issue arises in a whole-world reset.']
],'copy reset H6 H7','p10 p11');
episode('T08',first,'هفت گزارهٔ اول و سه آزمایش ذهنی|Seven initial propositions and three thought experiments',[
 ['a','','دستیار بحث را در هفت گزارهٔ نخست سامان داد و سه حالت پیشنهاد کرد. اگر کیهان منقبض شود، اگر ذهن ده‌سالگی در بدن امروز قرار گیرد، یا اگر حافظهٔ امروز در جهان ده سال پیش بماند، چه چیزی واقعاً به عقب برگشته است؟|The assistant organised the discussion into seven propositions and posed three cases. If the cosmos contracts, a childhood mind occupies today’s body, or today’s memory survives in the world of ten years ago, what has actually gone back?']
],'experiments contraction childhood future-memory','p12');
episode('T09',first,'پاسخ پویا · موج معکوس، رشد مغز و آینده‌ای دیگر|Pouya’s reply · Reversed waves, development and another future',[
 ['p','02:37','پویا برای بررسی وارونگی، حرکت معکوس روی موج سینوسی را پیشنهاد کرد. از نظر او در کیهان منقبض هم می‌توان به آینده رفت. او با بازسازی ذهن کودک از روی خاطره به‌تنهایی مخالفت کرد و پرسید حفظ حافظهٔ آینده چه تغییری در تاریخ بعدی می‌دهد.|Pouya proposed retracing a sinusoid. In his view the future could still lie ahead in a contracting universe. He challenged a memory-only childhood reset and asked how retaining future information might change the subsequent history.'],
 ['a','02:46','دستیار بازگشت به گذشته، بازسازی گذشته، وارونگی تحول و وارونگی خود زمان را از هم جدا کرد. تغییر شرایط اولیه امکان تصمیم متفاوت را فراهم می‌کند، اما رخ دادن آن را تضمین نمی‌کند.|The assistant distinguished returning to the past, reconstructing it, reversing evolution and reversing time itself. Changed initial conditions allow a different decision without guaranteeing it.']
],'distinctions wave H9 H10 H11 H12','p5 p8 p10 p11');
episode('T10',first,'یادداشت «اگر موج برگردد، زمان چه می‌شود؟»|The note “If the wave returns, what happens to time?”',[
 ['p','02:37','پویا خواست مسیر بحث و منابع در یک سند پژوهشی گردآوری شود.|Pouya asked for a research document bringing the discussion and sources together.'],
 ['a','02:46','دستیار آزمایش عددی موج را تنظیم کرد و چهار طرح برای بررسی سیگنال، ساعت درونی، بازگشت ذرات و حافظهٔ عامل پیشنهاد داد.|The assistant set up a numerical wave comparison and proposed four studies on signals, internal clocks, particle reversal and agent memory.'],
 ['r','02:46','صفحهٔ ۱۲ یادداشت فارسی، هفت گزارهٔ قبلی و پنج گزارهٔ تکمیلی را ثبت کرد. در نمونهٔ دو هارمونیکی صفحهٔ ۶، خطای نسبی میان وارونگی و تغییر علامت حدود ۰٫۶۳۲۵ بود.|Page 12 of the Persian note recorded the seven earlier propositions plus five additions. The two-harmonic example on page 6 gave about 0.6325 relative error between reversal and negation.']
],'research-note wave-method hypotheses','p6 p12 p14 bib');
episode('T11',first,'نام پروژه از کجا آمد؟|Where did the project name come from?',[
 ['p','11:24','پویا خواست زمینهٔ این پژوهش و پیشنهادهای بعدی را بتوان به گفت‌وگویی دیگر منتقل کرد.|Pouya asked to preserve the context and possible next steps across conversations.'],
 ['a','11:25','دستیار «Fundamental Structures of Reality» را در میان نام‌های پیشنهادی آورد. استفادهٔ بعدی پویا از نام FSR در مخزن، کاربرد آن را نشان می‌دهد. زمان دقیق انتخاب نهایی مشخص نیست.|The assistant offered Fundamental Structures of Reality among several names. Pouya’s later use of FSR for the repository documents its adoption. The exact decision time is unknown.']
],'directions');
episode('T12',first,'مرز دوازده گزاره و سه پیشنهاد تازه|The boundary between twelve entries and three proposals',[
 ['p','18:07','پویا فهرست فرضیه‌های پژوهش را خواست.|Pouya asked which hypotheses the project contained.'],
 ['a','18:08','دستیار دوازده گزاره را در پنج گروه توضیح داد و سه پیشنهاد جدا افزود. بنیادی بودن اطلاعات، زمان ذهنی از حافظه، و تداوم هویت از راه حفظ سازمان اطلاعات و فرایندها. پرسش چارچوب ریاضی و محاسباتی هم در همین جمع‌بندی پیشنهاد شد.|The assistant grouped twelve entries into five families and separately suggested fundamental information, subjective time from memory, and identity through continuity of information and process. The computational framework question was also proposed here.']
],'hypotheses H13 H14 H15 directions','p12');

recordSources.site3=['FSR · bc195b8d','https://github.com/MHBLabs/FSR/commit/bc195b8d301118141f8f2b38eff9e02ccd7032c1'];
recordSources.site2=['FSR · 22f4be8f','https://github.com/MHBLabs/FSR/commit/22f4be8f0ce99d641b33c584ec2b9bc7c0a6cfe8'];
recordSources.site1=['FSR · d56ee781','https://github.com/MHBLabs/FSR/commit/d56ee7811d76f7c638ea7b8cd1f46fe6ccd34256'];
recordSources.files=['FSR · 46a633ca','https://github.com/MHBLabs/FSR/commit/46a633cafe172ae8c768e55aab6bbe1346e3b9c5'];
recordSources.trsi0=['TRSI · dfacd8eb','https://github.com/MHBLabs/TRSI/commit/dfacd8eb74e124b87d5ab937e1e6dfc1ecf33d196e260dc00acf84e15c8fea12'];
recordSources.trsi1=['TRSI · 75c1f438','https://github.com/MHBLabs/TRSI/commit/75c1f43882d0dedd2ffcfe399fa675b2e4ab0715b23bd8a70963419188f44c71'];
recordSources.trsi2=['TRSI · e11b40ad','https://github.com/MHBLabs/TRSI/commit/e11b40ad53916e1c56109e1b103766ad2bc8a68b35a7fef56b0c19bee7186d7f'];

episode('T13',tests,'آیا هر حرکتی ارتعاش است؟|Is every motion a vibration?',[
 ['p','04:02','پویا پرسید آیا همه‌چیز در اطراف ما در حال ارتعاش است؟|Pouya asked whether everything around us vibrates.'],
 ['p','04:05','بعد مسئلهٔ تقدم را مطرح کرد. زمان امکان نوسان را می‌دهد یا خود زمان از تغییر پدید می‌آید؟|He then raised the priority question. Does time enable oscillations, or could change give rise to time?'],
 ['a','04:05','دستیار پس از تفکیک حرکت، نوسان و ارتعاش، چهار امکان را مقایسه کرد. تقدم زمان، تقدم تغییر، وابستگی متقابل و منشأ مشترک. سایت بعداً این چهار گزینه را با پیشوند V-H از فهرست اصلی جدا کرد.|After distinguishing motion, oscillation and vibration, the assistant compared four possibilities. Time first, change first, mutual dependence, or a common source. The website later labelled these alternatives V-H.']
],'vibration priority');
episode('T14',tests,'وقتی فضا هم وارد سؤال می‌شود|Adding space to the question',[
 ['p','04:06','پویا خواست نقش فضازمان و درهم‌تنیدگی هم بررسی شود.|Pouya asked to bring spacetime and quantum entanglement into the discussion.'],
 ['a','04:06','دستیار پنج سناریو برای جایگاه فضا، زمان و تغییر پیشنهاد کرد و پرسید آیا بدون فضا و زمان می‌توان دو حالت متمایز داشت. در همین بحث، وابستگی برش‌های جهان به ناظر هم دوباره مطرح شد.|The assistant compared five scenarios for space, time and change and asked whether two states could be distinguished without space or time. The discussion revisited how observers slice spacetime.']
],'spacetime spacetime-models snapshot-frames distinction');
episode('T15',tests,'ساعت نوسانی چه چیزی را فراموش می‌کند؟|What does a periodic clock forget?',[
 ['p','04:13','پویا خواست مبنای پژوهشیِ ایده‌ها بررسی شود.|Pouya asked for research bearing on these ideas.'],
 ['a','04:14','جمع‌بندی شش مطالعه، ساعت درونی، آزمایش فوتونی، هندسه، ترتیب علّی و شمارش چرخه‌ها را کنار هم گذاشت. فازِ تکراری به‌تنهایی تعداد دورها را نشان نمی‌دهد. دستیار تمایز حالت‌ها و رابطه‌ها را به‌عنوان گزینهٔ اکتشافی ششم پیشنهاد کرد. این نتیجهٔ مشترک شش مقاله نیست.|The assistant connected six studies on internal clocks, photons, geometry, causal order and counting cycles. A recurring phase alone cannot count cycles. The sixth alternative based on distinguishable states and relations is the assistant’s exploratory synthesis, beyond the claims of the papers.']
],'research periodic-clocks cycle-memory assessment');
episode('T16',tests,'برگشت روی سینوس، همان حالت یا رخدادی تازه؟|Retracing a sine curve · Same state or new event?',[
 ['p','04:23','پویا بین تکرار مقدار موج و پیمودن گام‌های قبلی در جهت عکس فرق گذاشت. آیا با برداشتن یک گام معکوس واقعاً به همان حالت قبلی می‌رسیم؟|Pouya distinguished repeating wave values from retracing the steps in the opposite direction. Does one backward step really restore the previous state?'],
 ['a','04:24','دستیار تکرار الگو، بازگشت حالت و وارونگی مسیر را تفکیک کرد. روی یک منحنی، مختصات می‌توانند برابر و جهت پیمایش مخالف باشد. حتی در فرض برابری کامل، دو خوانش باقی می‌ماند. بازگشت به همان رخداد، یا رخدادی تازه با همان وضعیت.|The assistant distinguished repetition, recurrence and reversal. Equal coordinates on a curve can have opposite traversal directions. Even a complete state match leaves two readings open. The same event again, or another event with the same state.']
],'wave distinctions H9','trsiWeb');
episode('T17',tests,'از سؤال پویا تا طرح محاسباتی TRSI|From Pouya’s question to the TRSI study design',[
 ['p','04:29','پویا پرسید این تفاوت‌ها را چگونه می‌شود مدل‌سازی و امتحان کرد.|Pouya asked how these distinctions could be modelled and tested.'],
 ['a','04:29','دستیار طرح «زمان، برگشت‌پذیری و هویت حالت» را با چهار فرض اولیه پیشنهاد داد. موضوع‌ها عبارت بودند از کفایت تکرار مقدار، بازسازی مسیر، اثر خاطرهٔ باقی‌مانده و تمایزناپذیری در بازنشانی کامل. این چهار شماره به شاخهٔ TRSI تعلق داشتند.|The assistant proposed Time, Reversibility and State Identity with four initial claims about repeated readings, path reconstruction, retained memory and indistinguishability after a full reset. These four numbers belonged to TRSI.'],
 ['p','04:36','پویا اجرای مراحل محاسباتی و گزارش هر مرحله و جمع‌بندی نهایی را خواست. درخواست اجرای آزمون، نتیجهٔ آن را از پیش تعیین نمی‌کرد.|Pouya requested execution of the computational stages, a report for each and a synthesis. That request left the outcomes open.']
],'snapshots reset source-of-truth','trsiWeb');
episode('T18',tests,'آزمون‌ها چه چیزی را نشان دادند؟|What did the computations show?',[
 ['r','05:50','گزارش مرحلهٔ ۹ از ۸۷ مورد محاسباتی و یک ممیزی خبر می‌دهد. در نمونهٔ نوسانگر، مسیر مکان به‌خوبی بازسازی شد ولی تکانه معمولاً جهت مخالف داشت. در آزمون دو حالت هم‌احتمال و بدون ردّ متمایزکننده، دقت ناظر ۵۰٪ بود. پنج پروتکل فیزیکی هنوز دادهٔ اندازه‌گیری نداشتند.|The phase 9 report covers 87 computational cases and one audit. In the oscillator example, positions retraced closely while momentum generally had the opposite sign. With two equally probable alternatives and no distinguishing record, observer accuracy was 50%. Five physical protocols still lacked measurements.']
],'reset wave-method','trsi0 trsiStatus matrix summary');
episode('T19',tests,'بازگشت داستان TRSI به مکعب جهان|Restoring the cube to the TRSI introduction',[
 ['p','17:57','پویا خواست توضیح TRSI مسیر شکل‌گیری ایده را با تمایز تکرار، بازگشت و وارونگی، دو تفسیر A و B، فرضیه‌های اولیه و معیارهای آزمایش نشان دهد.|Pouya asked for an account of the original idea, including repetition, recurrence and reversal, readings A and B, the initial hypotheses and the experimental metrics.'],
 ['a','17:57','دستیار پیشنهاد کرد ابتدا مسئلهٔ بازگشت به گذشته بیاید و سپس مثال عددی موج. طرح آزمایش‌ها هم جدا از اجراهای گزارش‌شده معرفی شود.|The assistant suggested leading with the return to the past and then the numerical wave example, keeping proposed tests separate from reported runs.'],
 ['r','18:00','پس از معرفی موج، روایت وب TRSI بازنویسی شد تا از مکعب و اسنپ‌شات‌های جهان آغاز شود و به هویت حالت و شبیه‌سازی برسد. موج مثال آزمون است و ایدهٔ مکعب پیش از آن مطرح شده بود.|After the wave introduction, the TRSI site was revised to start with the cube and world snapshots, then move to state identity and simulations. The wave serves as a test case. The cube came earlier.']
],'snapshots wave','trsi1 trsi2');
episode('T20',tests,'اعتراض پویا به تغییر شماره‌ها و صورت سؤال|Pouya flags drift in the question and identifiers',[
 ['p','18:22','پویا متوجه شد چهار فرضیهٔ اولیهٔ TRSI با همان شماره‌ها در فهرست شانزده‌تایی معنای یکسانی ندارند. او پرسید در گسترش پژوهش چه بر سر پرسش آغازین آمده است.|Pouya noticed that the original four TRSI hypotheses no longer lined up by number with the sixteen entries. What had happened to the opening question as the study grew?'],
 ['a','18:23','دستیار بازسازی منشأ و تطبیق بر اساس معنا را پیشنهاد داد. ارتباط هر فرض اولیه با موارد محاسباتی در سند مرجع به‌صورت پیشنهادی ثبت شده است. برای این تطبیق، تأیید صریحی پیدا نشد.|The assistant proposed reconstructing the origin and comparing by meaning. The reference document records a tentative correspondence with the computational entries. Explicit approval of that mapping was not found.']
],'source-of-truth','matrix trsiWeb');
episode('T21',launch,'ثبت سه فایل پژوهش در مخزن FSR|Three research files enter the FSR repository',[
 ['r','01:08','نسخهٔ فارسی PDF، نسخهٔ تعاملی HTML و کتاب‌نامهٔ BibTeX وارد مخزن شدند. تاریخ ثبت فایل با تاریخ شکل‌گیری اسنپ‌شات‌ها و فرضیه‌ها متفاوت است.|The Persian PDF, interactive HTML and BibTeX bibliography entered the repository. This dates the upload. The snapshots and hypotheses had already been discussed.']
],'research-note sources','files note bib');
episode('T22',launch,'هشت پرسش برای ورود به بحث|Eight starting questions for readers',[
 ['p','01:51','پویا خواست سایت دوزبانه با هشت پرسش و حوزه‌های علمی آغاز شود. پس از آن نوبت پرسش بنیادی، مثال راه رفتن، اسنپ‌شات‌ها، ارتباط با شناخت و هفت گزارهٔ آغازین بود.|Pouya asked for a bilingual site opening with eight questions and their fields, followed by the fundamental question, walking example, snapshots, cognition and the initial seven propositions.'],
 ['r','02:11','نخستین نسخهٔ وب با پیمایش موضوعی، حالت روشن و تاریک و پیوندهای مستقیم ساخته شد.|The first site revision implemented topic navigation, light and dark modes and direct links.']
],'question walking snapshots','site1');
episode('T23',launch,'انتشار دفتر فرضیه‌ها و آزمایش موج|The hypothesis register and wave lab go online',[
 ['p','02:59','پویا خواست سه آزمایش ذهنی، وارونگی موج، بحث هاوکینگ، رشد مغز و پرسش محاسباتی به سایت افزوده شوند. او برای دوازده گزاره و سه پیشنهاد جداگانه صفحه‌ای مستقل خواست.|Pouya requested the three thought experiments, wave reversal, Hawking discussion, brain development and the computational question. He asked for a dedicated page separating twelve entries from three proposals.'],
 ['r','03:11','صفحهٔ فرضیه‌ها و آزمایش تعاملی موج به سایت پیوستند. در دفتر جدید، ادعای قوی ساختن جهانی دیگر در H9 به پرسشی دربارهٔ مسیر تحول و تاریخچه محدود شد.|The hypothesis page and interactive wave lab were added. In the register the strong “new universe” reading of H9 was narrowed to a question about evolution and possible histories.']
],'hypotheses wave arrows development directions H9','site2 p12');
episode('T24',launch,'دو پرسش تازه و فهرست شواهد|Two new starting questions and the evidence guide',[
 ['p','03:22','پویا خواست گفت‌وگوی ارتعاش، فضازمان و درهم‌تنیدگی، بررسی مقاله‌ها و فهرست پرسش‌ها در کنار مسیر قبلی در دسترس باشند.|Pouya asked to integrate the vibration, spacetime and entanglement discussion, the literature review and a question index with the earlier material.'],
 ['a','03:23','دستیار پیشوندهای V-H و ST-H را برای جلوگیری از تکرار شماره‌های اصلی پیشنهاد داد.|The assistant suggested the V-H and ST-H prefixes to avoid collisions with the core identifiers.'],
 ['r','03:33','سایت با ده پرسش آغازین، مرور شش مطالعه و دو مجموعهٔ مقایسه‌ای به‌روزرسانی شد. دوازده گزارهٔ اصلی شماره‌هایشان را حفظ کردند.|The site now opened with ten questions, a six-study review and two comparison sets. The twelve core entries retained their identifiers.']
],'all-questions priority assessment research','site3');

episode('T25',launch,'درخواست ثبت منشأ ایده‌ها و سند مرجع|A request to document provenance',[
 ['p','','پویا خواست گفت‌وگوهای مرتبط به ترتیب زمانی مرور شوند، ایده‌های او از پیشنهادهای دستیار تفکیک شوند و یک سند مرجع برای FSR تهیه شود.|Pouya requested a chronological review of related discussions, separate attribution of his ideas and the assistant’s proposals, and a research source of truth for FSR.']
],'source-of-truth');

recordSources.trsiReview=['ارزیابی شواهد ۲۴ پرسش|Evidence review of 24 questions','https://github.com/MHBLabs/TRSI/blob/main/research/QUESTION_AUDIT.csv'];
recordSources.trsiLineage=['تاریخچهٔ فرضیه‌های TRSI|TRSI hypothesis lineage','https://github.com/MHBLabs/TRSI/blob/main/research/LINEAGE.md'];
episode('T26',launch,'بازخوانی وارونگی و هویت رخداد|Revisiting reversal and event identity',[
 ['p','','پویا خواست مثال حرکت روی سینوس، پرسش اصلی TRSI و تحول چهار فرض اولیه در FSR کنار هم خوانده شوند. او خواست برابری حالت از هویت وقوع و خطای آزمایش از فرض فلسفی تفکیک شود.|Pouya asked to connect the sine walk, the founding TRSI question and the four original hypotheses, separating state equality from occurrence identity and experimental error from philosophical assumptions.'],
 ['a','','دستیار صورت دقیق‌تر را در H9 نگه داشت و میان پرسش‌های مادر و آزمون‌های TRSI پیوند برقرار کرد.|The assistant retained the refined parent proposition under H9 and cross-linked the TRSI tests.'],
 ['r','','بازاجرای نوسانگر و آزمون‌های تکمیلی ناظر، ساعت و ورود دوباره در مخزن TRSI ثبت شده‌اند. مسئلهٔ هویت رخداد باز مانده است.|The TRSI repository records oscillator replication and new observer, clock and reentry controls. Event identity remains open.']
],'reversing trsi event-identity trsi-audit H9','trsiLineage trsiReview');

recordDays['2026-12-31']='۳۱ دسامبر|31 Dec';
episode('T27','2026-12-31','تفکیک ماهیت ذره از جهت زمان|Separating particle identity from time direction',[
 ['p','','پویا سؤال اصلی را به ماهیت خود ذره معطوف کرد، سه حاصل‌ضرب سینوسی را برای مقایسه مطرح کرد و دو شاخهٔ مستقل و مرتبط ماده و زمان را پذیرفت.|Pouya centred the inquiry on particle identity, posed the three sine products and approved two connected but independent paths for matter and time.'],
 ['a','','دستیار شش پرسش پژوهشی نخست، آزمایش سه ساعت و مقایسهٔ میدان مختلط را پیشنهاد کرد. V-RQ7 صورت پژوهشی پرسش اصلی پویاست. سه آزمون P1 تا P3 پیشنهادهای جداگانه‌اند.|The assistant proposed the first six questions, the three-clock experiment and the complex-field comparison. V-RQ7 formulates Pouya’s primary question. P1–P3 are separate test proposals.']
],'paths matter time lab v-questions v-proposals');

episode('T28','2026-12-31','مقایسهٔ دو جهت در میدان مختلط|Comparing orientations in a complex field',[
 ['p','','پویا خواست نتیجهٔ انرژی یکسان و بار مخالف با پرسش بنیادی دربارهٔ تمایز ماده و پادماده پیوند بخورد. او بر تفاوت تغییر طعم و تغییر محتوای ذره‌ای تأکید کرد.|Pouya asked to link the equal-energy, opposite-charge result to the matter–antimatter question. He highlighted changes of flavour and particle content.'],
 ['a','','دستیار برای آزمون عددی، مدل یک‌بعدی میدان اسکالر را انتخاب کرد. شبیه‌سازی پیشنهادی با تغییر پهنا، بار اولیه را حفظ می‌کند.|The assistant selected a one-dimensional scalar model for numerical study. The proposed width perturbation preserves initial charge.'],
 ['r','','پرسش‌های فرعی V-RQ7 و مسیر ده منبع در کنار آزمایش‌های میدان، اختلال، نوترینو، پژواک و ساعت‌های رابطه‌ای قرار گرفتند.|V-RQ7 subquestions and a ten-source reading path accompany field, perturbation, neutrino, echo and relational clock labs.']
],'matter-result identity-tests field-lab perturb-lab flavour-lab echo-lab clock-lab reading-path');

episode('T29','2026-12-31','مرور ادبیات فاز و بار|Review of phase and charge',[
 ['p','','پویا خواست هر مرور به مسیر، موضوع، پرسش و منبع اصلی متصل باشد و نتیجهٔ ساختگی وارد سایت نشود.|Pouya requested reviews tied to a path, topic, question and primary source with no invented results.'],
 ['a','','دستیار پرسش‌های ۸ تا ۱۴ و تفکیک وجود، هویت، پایداری و تبدیل‌پذیری را پیشنهاد کرد.|The assistant proposed questions 8–14 and a distinction between existence, identity, stability and conversion.']
],'literature transformation v-questions sources');

episode('T30','2026-12-31','فرکانس صفر و انرژی نقطهٔ صفر|Zero frequency and zero-point energy',[
 ['p','','پویا خواست هفت محور مرور دوم با استفاده از ScholarGPT بررسی شوند.|Pouya requested the seven review topics using ScholarGPT.'],
 ['a','','دستیار چهار پرسش ۱۵ تا ۱۸ و سه آزمایش ذهنی را به عنوان پیشنهاد پژوهشی ثبت کرد.|The assistant proposed questions 15–18 and three thought experiments.'],
 ['r','','مرور دوم میان کاهش بسامد و کاهش برانگیختگی تمایز می‌گذارد.|The second review distinguishes lowering frequency from removing excitations.']
],'literature lr-zero lr-ground stop-thought');

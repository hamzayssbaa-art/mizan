// النصوص بالعربية والإنجليزية: [عربي, English]
const L=(a,b)=>[a,b];
const WEDGE=[{n:L('قطاع الغذاء','Food sector'),c:'#d8f2a6',e:'#a9d860'},{n:L('قطاع الكفالة','Care sector'),c:'#ffd3e6',e:'#ff9cc7'},{n:L('قطاع السكن','Homes sector'),c:'#ffe3b3',e:'#ffc161'},{n:L('قطاع الثروة','Work sector'),c:'#bfecef',e:'#6fd0d8'},{n:L('قطاع التعليم','Learning sector'),c:'#dcd8ff',e:'#aca4ff'},{n:L('قطاع الصحة','Health sector'),c:'#ffd6cc',e:'#ff9f8a'}];
const CELLS=[['market',L('السوق الصغير','Little market'),L('خضر من مزارع الحي، وخبز، وما يصنعه الجيران.','Vegetables from nearby farms, bread, and things neighbours make.')],
['sport',L('الملاعب','Sports hall'),L('كرة وسباحة ولياقة. تهدأ وقت الأذان ثم تعود.','Ball games, swimming and fitness. It goes quiet at the call to prayer, then starts again.')],
['kitchen',L('المطعم المجاني','Free kitchen'),L('وجبة ساخنة لكل من يأتي. لا أحد يسأله لماذا.','A hot meal for whoever comes. Nobody asks why.')],
['library',L('المكتبة','Library'),L('كتب ومقاعد هادئة، وركن لقراءة القصص للأطفال.','Books, quiet seats, and a corner for reading to children.')],
['school',L('المدرسة','School'),L('للصغار صباحًا، وللكبار مساءً: لغة وحرفة وحساب.','Children in the morning, adults in the evening: language, craft and maths.')],
['clinic',L('العيادة','Clinic'),L('فحص وإسعاف أولي. والحالات الكبيرة إلى مستشفى قطاع الصحة.','Check-ups and first aid. Serious cases go to the hospital in the Health sector.')],
['help',L('مكتب المحتاجين','Help desk'),L('باب جانبي وغرفة مغلقة. يُحفظ الطلب دون اسم ظاهر، مهما كان دين صاحبه.','A side door and a private room. Requests carry no visible name, whatever the person’s faith.')]];
const T={
title:L('المدينة التي تتحرك','The city that moves'),lang:L('English','العربية'),pause:L('أوقف','Pause'),play:L('شغّل','Play'),hide:L('أخفِ اللوحة','Hide panel'),show:L('أظهر اللوحة','Show panel'),back:L('رجوع','Back'),enter:L('ادخل','Go inside'),out:L('اخرج إلى الساحة','Back out'),cv:L('خريطة تفاعلية: اسحب للتحرك، وقرّب إصبعيك للتكبير، والمس أي مكان لتعرف ما هو','Interactive map: drag to move, pinch to zoom, touch any place to learn about it'),
lv:[L('الاتحاد','Union'),L('الدولة','State'),L('المدينة','City'),L('الوسط','Centre'),L('الساحة','Plaza')],
h:[L('سبع دول، كل واحدة خلية','Seven states, each one a cell'),L('شبكة لا يوقفها عطل واحد','A network one failure cannot stop'),L('السيارات حول المدينة، والناس في وسطها','Cars go around, people stay in the middle'),L('الوسط للمشي والماء','The centre is for walking and water'),L('المسجد قلب الحي','The mosque is the heart of the neighbourhood')],
p:[L('السفن والطائرات تصل بين الدول. والشكل السداسي يملأ الأرض دون فراغ، كخلية النحل. المس دولة.','Ships and planes link the states. Hexagons cover the land with no gaps, like a honeycomb. Touch a state.'),
L('سبعة مراكز توريد. يضع مركز العاصمة القواعد، ويدير كل مركز أسطوله. عطّل مركزًا وشاهد الطرق تتحول.','Seven supply centres. The capital sets the rules and each centre runs its own fleet. Switch one off and watch the routes change.'),
L('سبعة قطاعات. في «مدينة القطاعات» تنتقل السيارة من قطاع إلى آخر بالطريق الدائري فقط. حرّك العدد وقارن.','Seven sectors. In the “sector city”, a car can only change sector by the ring road. Move the slider and compare.'),
L('لا سيارات هنا. قوارب خشبية في القناة، وترام على حافتها، وبيوت من طين مقوّى لكل منها مخرجان.','No cars here. Wooden boats on the canal, trams along its edge, and reinforced earth homes with two exits each.'),
L('نافورة في الوسط، والمسجد أمامها، وسبع خلايا تخدم الناس حولها. المس أي خلية وادخلها.','A fountain in the middle, the mosque facing it, and seven cells around it that serve people. Touch any cell and go inside.')],
day:L('وقت الساحة','Time of day'),days:[L('الفجر','Dawn'),L('الضحى','Morning'),L('المغرب','Sunset'),L('الليل','Night'),L('العيد','Eid')],
dayp:[L('صلاة: يتجه الناس إلى المسجد، والملاعب هادئة.','Prayer time: people walk to the mosque and the sports hall is quiet.'),L('الساحة مفتوحة للجميع، وحلقات العلم في الداخل.','The plaza is open to all, with study circles inside.'),L('صلاة: يتجه الناس إلى المسجد، والملاعب هادئة.','Prayer time: people walk to the mosque and the sports hall is quiet.'),L('مصابيح خافتة، وماء النافورة وحده يُسمع.','Soft lamps, and only the fountain to hear.'),L('زينة وبالونات، ومائدة طويلة للجميع.','Banners, balloons and one long table for everyone.')],
go:L('زر مكانًا','Visit a place'),tad:L('تدبّر ثلاث آيات','Reflect on three verses'),
trips:L('عدد الرحلات في الساعة','Trips per hour'),open:L('مدينة مفتوحة','Open city'),sect:L('مدينة القطاعات','Sector city'),onmap:L('المعروض على الخريطة','Shown on the map'),
m:[L('متوسط الرحلة من الباب إلى الباب','Average trip, door to door'),L('عبور السيارات بين القطاعات من الداخل','Car km crossing between sectors on inner streets'),L('كم تقطعه السيارات كلها','Total car km'),L('من يختار السيارة','People who choose the car')],min:L('د','min'),km:L('كم','km'),
how:L('كيف حسبنا؟','How is this calculated?'),
howc:L('نموذج مبسط وليس توقعًا. 18 تقاطعًا، و35% من الرحلات إلى الوسط. يبطئ الطريق كلما امتلأ (معادلة BPR)، ويختار الناس بين السيارة والترام والدراجة حسب الزمن. السرعات: الدائري 60 كم/س، والشوارع 25 إلى 30، والترام 18، والدراجة 14. كل نقطة على الخريطة عشر سيارات، والحركة أسرع من الواقع 20 مرة.','A simplified model, not a forecast. 18 junctions, with 35% of trips going to the centre. Roads slow as they fill (the BPR formula), and people choose car, tram or bike by time. Speeds: ring road 60 km/h, streets 25 to 30, tram 18, bike 14. Each dot on the map is ten cars, and movement runs 20 times faster than real life.'),
real:L('في الواقع: طبقت مدينة غنت البلجيكية قطاعات مشابهة سنة 2017. أعلنت بعد عام تراجع حركة الذروة 12% وزيادة راكبي الدراجات 25%.','In real life: Ghent in Belgium introduced similar sectors in 2017. A year later it reported 12% less rush-hour traffic and 25% more cyclists.'),src:L('المصدر','Source'),
ant:L('درس النمل','The ants’ lesson'),antp:L('طريقان متشابهان. في الأول يدخل الجميع. وفي الثاني بوابة تفعل ما يفعله النمل: من يجد الطريق ممتلئًا ينتظر قليلًا.','Two identical roads. On the first, everyone enters. On the second, a gate does what ants do: whoever finds the road full waits a little.'),
antn:L('عدد السيارات','Number of cars'),anta:L('يدخل الجميع','Everyone enters'),antb:L('بوابة النمل','The ants’ gate'),wait:L('تنتظر','waiting'),fl:L('سيارة تمر في الدقيقة','cars pass per minute'),antm:L('نموذج سير معروف (Nagel–Schreckenberg)، يُحسب الآن أمامك. وفي تجارب منشورة سنة 2019 لم يتوقف سير النمل حتى عندما امتلأ 80% من الجسر.','A well-known traffic model (Nagel–Schreckenberg), computed live. In experiments published in 2019, ant traffic kept flowing even with 80% of the bridge full.'),
web:L('شبكة عنكبوت','Spider web'),one:L('مركز واحد','Single centre'),shape:L('شكل الشبكة','Network shape'),off:L('المس مركزًا لتعطيله أو تشغيله','Touch a centre to switch it off or on'),arr:L('ما وصل بين المراكز العاملة','Delivered between working centres'),avg:L('متوسط الزمن','Average time'),reset:L('شغّل الكل','Switch all on'),safe:L('سلامة الطيران والملاحة عند جهات مستقلة، لا عند مركز التوريد.','Air and sea safety belong to independent authorities, not to the supply centre.'),
hubs:[L('العاصمة','Capital'),L('السهول','Plains'),L('الساحل الشرقي','East Coast'),L('الساحل الغربي','West Coast'),L('الغابة','Forest'),L('الجبال','Mountains'),L('الواحة','Oasis')],
states:[L('دولة القلب','Heart State'),L('دولة النخيل','Palm State'),L('دولة الجزر','Island State'),L('دولة الحقول','Fields State'),L('دولة الجبال','Mountain State'),L('دولة الثلج','Snow State'),L('دولة الرمال','Sand State')],
stated:[L('دولتنا على هذه اللوحة. المس «ادخل» لترى مراكزها السبعة.','Our state on this board. Touch “Go inside” to see its seven centres.'),L('تمر وظل وواحات.','Dates, shade and oases.'),L('سفن خشبية وصيد بحري.','Wooden ships and fishing.'),L('قمح وماشية.','Wheat and livestock.'),L('حجر ومعادن وماء عذب.','Stone, metal and fresh water.'),L('صوف وغابات وماء من الثلج.','Wool, forests and snowmelt.'),L('شمس تكفي للكهرباء.','Enough sun for electricity.')],
stnote:L('اسم وصورة من الخيال. كل دولة تنقسم من الداخل إلى سبعة مثل دولة القلب.','An invented name and picture. Inside, each state divides into seven like the Heart State.'),
tadn:L('الآيات من نص Tanzil. والتأمل رأي شخصي وليس تفسيرًا، ولا يعني أن الآية تصف نظام مرور.','Verse text from Tanzil. The reflections are personal, not exegesis, and do not claim that a verse describes a traffic system.')};
const AYAT=[
 {
  "t": "حَتَّىٰ إِذَا أَتَوْا عَلَىٰ وَادِ النَّمْلِ قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَانُ وَجُنُودُهُ وَهُمْ لَا يَشْعُرُونَ",
  "r": [
   "النمل 18",
   "An-Naml 27:18"
  ],
  "e": "An ant warns her people to go into their homes, so that Solomon and his soldiers do not crush them without noticing.",
  "m": [
   "نملة واحدة رأت الخطر فنبّهت الجميع. فمن يرى الخطر في الطريق أولًا عليه أن ينبّه، ومن يقود كبيرًا عليه أن ينتبه للصغير.",
   "One ant saw danger and warned everyone. Whoever sees danger on the road first should warn, and whoever drives something large should watch for the small."
  ]
 },
 {
  "t": "وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ ۝ ثُمَّ كُلِي مِن كُلِّ الثَّمَرَاتِ فَاسْلُكِي سُبُلَ رَبِّكِ ذُلُلًا يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ إِنَّ فِي ذَٰلِكَ لَآيَةً لِّقَوْمٍ يَتَفَكَّرُونَ",
  "r": [
   "النحل 68-69",
   "An-Nahl 16:68-69"
  ],
  "e": "Your Lord inspired the bees to take homes in mountains, trees and what people build, to eat of the fruits and follow their Lord’s paths made easy. From their bellies comes a drink of many colours with healing for people. In this is a sign for those who reflect.",
  "m": [
   "تجمع النحلة من أماكن كثيرة وتعود بما ينفع غيرها. هل تعود طرقنا بشيء ينفع الناس؟",
   "A bee gathers from many places and returns with something that helps others. Do our roads bring back something that helps people?"
  ]
 },
 {
  "t": "وَمَا مِن دَابَّةٍ فِي الْأَرْضِ وَلَا طَائِرٍ يَطِيرُ بِجَنَاحَيْهِ إِلَّا أُمَمٌ أَمْثَالُكُم مَّا فَرَّطْنَا فِي الْكِتَابِ مِن شَيْءٍ ثُمَّ إِلَىٰ رَبِّهِمْ يُحْشَرُونَ",
  "r": [
   "الأنعام 38",
   "Al-An‘am 6:38"
  ],
  "e": "Every creature on earth and every bird that flies with its wings is a community like you. Nothing was left out of the Book. Then they will be gathered to their Lord.",
  "m": [
   "للطير والحيوان جماعات مثلنا. فالمدينة تُخطط لهم أيضًا: ماء وظل وممر آمن.",
   "Birds and animals have communities like ours. So a city is planned for them too: water, shade and safe passage."
  ]
 }
];
const PL={
mosque:[L('المسجد','The mosque'),L('قاعتان متساويتان، للرجال وللنساء، تريان المحراب نفسه. والباب الأوسط بلا درج. بين الصلوات حلقات علم وتدبر.','Two equal halls, for men and for women, facing the same mihrab. The middle door is step-free. Between prayers there are study circles.')],
flowers:[L('بائع الأزهار','Flower seller'),L('عند مدخل النساء. ورد من حديقة الأعشاب في قطاع الصحة.','By the women’s entrance. Flowers from the herb garden in the Health sector.')],
ice:[L('شاحنة الآيس كريم','Ice cream van'),L('كهربائية وهادئة. تدخل الساحة قبل العصر وتخرج في المساء.','Electric and quiet. It arrives in the afternoon and leaves in the evening.')],
fountain:[L('النافورة','The fountain'),L('ماؤها يدور ويُنقّى، ثم يسقي الأشجار. وحولها ظل وكراسي.','Its water circulates, is filtered, then feeds the trees. Shade and chairs all around.')],
circle:[L('حلقة التدبر','Reflection circle'),L('مجلس مفتوح تحت الشجرة. يقرأ واحد، ويسأل الآخرون.','An open gathering under the tree. One reads, the others ask.')],
farm:[L('المزرعة','The farm'),L('أبقار ثم غنم ثم دجاج على المرعى نفسه، ثم ترتاح الأرض.','Cattle, then sheep, then chickens on the same pasture, then the land rests.')],
green:[L('البيوت الخضراء','Greenhouses'),L('خضر طوال السنة، تُسقى من ماء المطر المخزون.','Vegetables all year, watered from stored rain.')],
care:[L('بيت الكفالة','House of care'),L('للأيتام والأرامل: سكن ومدرسة وعائلة جوار، دون علامة تميزهم عن غيرهم.','For orphans and widows: a home, a school and a neighbour family, with nothing that marks them out.')],
birds:[L('نفق الطيور','Bird tunnel'),L('تمشي في الداخل وتطير الطيور فوقك. السقف يفتح نهارًا، وتبقى الشبكة العالية تحميها.','You walk inside while birds fly above. The roof opens by day and a high net still protects them.')],
homes:[L('حارة البيوت','Homes lane'),L('طين مقوّى ضد الزلازل، ومخرجان لكل بيت.','Earth walls reinforced against earthquakes, and two exits in every home.')],
rain:[L('بيت المطر','Rain house'),L('كل 1 مم على سقف مساحته 100 م² يعطي نحو 100 لتر. للري لا للشرب. ومشرب الطيور بعيد عن البرميل.','Each 1 mm on a 100 m² roof gives about 100 litres. For watering, not drinking. The bird bath stands away from the barrel.')],
work:[L('الورش','Workshops'),L('نجارة ونسيج وإصلاح. ما يُصلح هنا لا يُرمى.','Carpentry, weaving and repair. What is mended here is not thrown away.')],
wind:[L('حقل الطاقة','Energy field'),L('رياح وشمس تشغل الترام والقوارب.','Wind and sun run the trams and boats.')],
uni:[L('بيت الحكمة','House of wisdom'),L('علوم وشريعة وحرف تحت سقف واحد.','Science, religious study and crafts under one roof.')],
gym:[L('النادي الطبيعي','Outdoor gym'),L('مضمار وملعب وأجهزة من خشب وحبال.','A track, a pitch, and equipment made of wood and rope.')],
hospital:[L('المستشفى','Hospital'),L('الإسعاف يسير في مسار الترام، فلا يقف في زحام.','Ambulances use the tram lane, so they never sit in traffic.')],
herbs:[L('حديقة الأعشاب','Herb garden'),L('أزهار وأعشاب ونحل. طعام وشاي، وليست بديلًا عن الدواء.','Flowers, herbs and bees. Food and tea, not a replacement for medicine.')],
depot:[L('مركز التجميع','Consolidation centre'),L('تفرغ الشاحنات هنا، ثم تحمل عربات كهربائية صغيرة البضائع إلى الداخل.','Trucks unload here, then small electric carts carry the goods in.')],
ship:[L('سفينة القراصنة','Pirate ship'),L('شكل قديم للعب والتعليم، وفي داخلها محرك كهربائي وسترات نجاة ودرس في قراءة النجوم.','An old shape for play and learning. Inside: an electric motor, life jackets and a lesson in reading the stars.')],
port:[L('الميناء','The port'),L('قوارب عامة خشبية للجميع، من البحر إلى وسط المدينة، ومعها منحدر للكراسي المتحركة.','Wooden public boats for everyone, from the sea to the city centre, with a wheelchair ramp.')]};

const E = (de, fa) => ({ de, fa });
const Q = (q, options, correct, explanation) => ({ q, options, correct, explanation });
const L = (id, week, day, title, topic, explanation, examples, quiz) => ({
  id, week, day, title, topic, explanation,
  examples: examples.map(([de, fa]) => E(de, fa)),
  quiz: quiz.map(([q, options, correct, explanation]) => Q(q, options, correct, explanation))
});
const V = (id, word, fa, example, exampleFa) => ({ id, word, fa, example, exampleFa });
const R = (id, level, title, body, questions) => ({
  id, level, title, body,
  questions: questions.map(([q, options, correct, explanation]) => Q(q, options, correct, explanation))
});
const W = (id, level, title, task, requirements, modelAnswer, modelAnswerFa) => ({
  id, level, title, task, requirements, modelAnswer, modelAnswerFa
});

const COURSE = {
  lessons: [
    L("w1d1", 1, 1, "سلام و معرفی", "جملات ساده با sein و کلمات پرسشی", "برای معرفی از ich heiße... و برای پرسیدن از Wer/Was/Wo استفاده می‌شود.", [
      ["Hallo, ich heiße Lea.", "سلام، من لیا هستم."],
      ["Wer bist du?", "تو کی هستی؟"]
    ], [
      ["___ bist du?", ["Wer", "Was", "Wo"], 0, "برای پرسیدن از شخص از Wer استفاده می‌شود."],
      ["Ich ___ Lea.", ["heiße", "heißt", "heißen"], 0, "با فاعل ich فعل heißen به صورت heiße می‌آید."],
      ["Wo ___ du?", ["wohnst", "wohnt", "wohnen"], 0, "با فاعل du فعل wohnen به صورت wohnst می‌آید."]
    ]),
    L("w1d2", 1, 2, "حرف تعریف der، die و das", "جنسیت اسامی و nominative", "هر اسم در آلمانی جنسیت دارد: مذکر der، مونث die و خنثی das. در nominative برای فاعل همین شکل‌ها استفاده می‌شود.", [
      ["der Mann liest.", "مرد می‌خواند."],
      ["die Frau kommt.", "زن می‌آید."],
      ["das Haus ist groß.", "خانه بزرگ است."]
    ], [
      ["___ Haus ist groß.", ["der", "die", "das", "den"], 2, "Haus خنثی است؛ بنابراین das Haus."],
      ["___ Frau kommt.", ["der", "die", "das", "den"], 1, "Frau مونث است و die است."],
      ["___ Mann liest.", ["der", "die", "das", "den"], 0, "Mann مذکر است و der است."]
    ]),
    L("w1d3", 1, 3, "فعل sein", "صرف sein در زمان حال", "فعل sein برای هویت، حالت و مکان استفاده می‌شود. شکل آن با فاعل تغییر می‌کند.", [
      ["Ich bin Lea.", "من لیا هستم."],
      ["Du bist müde.", "تو خسته‌ای."],
      ["Wir sind in Berlin.", "ما در برلین هستیم."]
    ], [
      ["Ich ___ müde.", ["bin", "bist", "ist"], 0, "با ich از bin استفاده می‌شود."],
      ["Du ___ mein Freund.", ["bin", "bist", "ist"], 1, "با du از bist استفاده می‌شود."],
      ["Sie ___ Lehrerin.", ["bin", "bist", "ist"], 2, "اگر sie به معنی او باشد، از ist استفاده می‌شود."]
    ]),
    L("w1d4", 1, 4, "فعل haben", "داشتن و جملات ساده", "فعل haben برای داشتن چیزها و ساخت زمان Perfekt استفاده می‌شود.", [
      ["Ich habe ein Buch.", "من یک کتاب دارم."],
      ["Du hast Zeit.", "تو وقت داری."],
      ["Wir haben einen Kurs.", "ما یک دوره داریم."]
    ], [
      ["Ich ___ ein Buch.", ["habe", "hast", "hat"], 0, "با ich از habe استفاده می‌شود."],
      ["Du ___ Zeit.", ["habe", "hast", "hat"], 1, "با du از hast استفاده می‌شود."],
      ["Er ___ ein Auto.", ["habe", "hast", "hat"], 2, "با er از hat استفاده می‌شود."]
    ]),
    L("w1d5", 1, 5, "کلمات پرسشی", "Wer، Was، Wo، Wann و Wie", "Wer برای شخص، Was برای چیز، Wo برای مکان، Wann برای زمان و Wie برای چگونگی یا مقدار استفاده می‌شود.", [
      ["Wann beginnst du?", "چه زمانی شروع می‌کنی؟"],
      ["Wie alt bist du?", "چند ساله هستی؟"],
      ["Wie geht es dir?", "حالت چطور است؟"]
    ], [
      ["___ beginnst der Kurs?", ["Wer", "Wann", "Wo"], 1, "برای زمان از Wann استفاده می‌شود."],
      ["___ alt bist du?", ["Wie", "Wer", "Was"], 0, "برای سن و مقدار از Wie استفاده می‌شود."],
      ["___ wohnst du?", ["Wer", "Was", "Wo"], 2, "برای مکان از Wo استفاده می‌شود."]
    ]),
    L("w1d6", 1, 6, "اعداد و زمان", "اعداد ۰ تا ۲۰ و بیان ساعت", "برای بیان ساعت از Um ... Uhr استفاده می‌شود. اعداد از صفر تا بیست را تمرین کنید.", [
      ["Es ist neun Uhr.", "ساعت نه است."],
      ["Der Kurs beginnt um acht Uhr.", "دوره ساعت هشت شروع می‌شود."],
      ["Heute ist Montag.", "امروز دوشنبه است."]
    ], [
      ["Es ist ___ Uhr.", ["neun", "acht", "zehn"], 0, "در این جمله عدد نه مورد نظر است."],
      ["Der Kurs beginnt um ___ Uhr.", ["neun", "acht", "zehn"], 1, "در مثال دوره، ساعت هشت است."],
      ["Heute ist ___.", ["Montag", "Freitag", "Sonntag"], 0, "در این جمله روز دوشنبه مورد نظر است."]
    ]),
    L("w1d7", 1, 7, "مرور هفتهٔ اول", "مرور مقاله، sein و کلمات پرسشی", "هفتهٔ اول را با چند سؤال ترکیبی مرور کنید.", [
      ["Ich bin Lea und ich lerne Deutsch.", "من لیا هستم و آلمانی یاد می‌گیرم."]
    ], [
      ["___ Haus ist groß.", ["der", "die", "das"], 2, "Haus خنثی است و das می‌گیرد."],
      ["Wir ___ in Berlin.", ["bin", "sind", "ist"], 1, "با wir از sind استفاده می‌شود."],
      ["___ wohnst du?", ["Wer", "Was", "Wo"], 2, "برای مکان از Wo استفاده می‌شود."]
    ]),
    L("w2d8", 2, 8, "افعال منظم در زمان حال", "machen، lernen و sprechen", "افعال منظم با فاعل صرف می‌شوند. در جملهٔ آلمانی فعل صرف‌شده معمولاً در جای دوم قرار می‌گیرد.", [
      ["Ich mache die Hausaufgaben.", "من تکالیفم را انجام می‌دهم."],
      ["Du lernst Deutsch.", "تو آلمانی یاد می‌گیری."],
      ["Wir sprechen Deutsch.", "ما آلمانی صحبت می‌کنیم."]
    ], [
      ["Du ___ Deutsch.", ["lerne", "lernst", "lernen"], 1, "با du از lernst استفاده می‌شود."],
      ["Ich ___ die Hausaufgaben.", ["mache", "machst", "machen"], 0, "با ich از mache استفاده می‌شود."],
      ["Wir ___ Deutsch.", ["spreche", "sprecht", "sprechen"], 2, "با wir از sprechen استفاده می‌شود."]
    ]),
    L("w2d9", 2, 9, "فعل‌های کمکی", "können، müssen و wollen", "können برای توانایی، müssen برای ضرورت و wollen برای اراده استفاده می‌شوند. infinitive در آخر جمله می‌آید.", [
      ["Ich muss jetzt lernen.", "الان باید یاد بگیرم."],
      ["Du kannst gut schwimmen.", "تو می‌توانی خوب شنا کنی."],
      ["Wir wollen heute essen.", "ما امروز می‌خواهیم غذا بخوریم."]
    ], [
      ["Du ___ gut Deutsch sprechen.", ["muss", "kannst", "will"], 1, "برای توانایی از können استفاده می‌شود: du kannst."],
      ["Ich ___ jetzt gehen.", ["kann", "muss", "will"], 1, "برای ضرورت از müssen استفاده می‌شود: ich muss."],
      ["Sie ___ heute kommen.", ["muss", "kann", "will"], 2, "برای اراده از wollen استفاده می‌شود: sie will."]
    ]),
    L("w2d10", 2, 10, "Perfekt با haben", "گذشته با haben", "بیشتر افعال در Perfekt با haben و قسمت سوم فعل اصلی ساخته می‌شوند.", [
      ["Ich habe gegessen.", "من غذا خورده‌ام."],
      ["Du hast gespielt.", "تو بازی کرده‌ای."],
      ["Wir haben gelernt.", "ما یاد گرفته‌ایم."]
    ], [
      ["Ich ___ gegessen.", ["bin", "habe", "hat"], 1, "با ich از habe استفاده می‌شود."],
      ["Du ___ gespielt.", ["bin", "hast", "hat"], 1, "با du از hast استفاده می‌شود."],
      ["Er ___ gearbeitet.", ["bin", "hat", "sind"], 1, "با er از hat استفاده می‌شود."]
    ]),
    L("w2d11", 2, 11, "Perfekt با sein", "گذشته با sein", "افعال حرکت یا تغییر حالت معمولاً با sein و قسمت سوم ساخته می‌شوند.", [
      ["Ich bin nach Hause gegangen.", "من به خانه رفته‌ام."],
      ["Wir sind nach Berlin gefahren.", "ما به برلین رفته‌ایم."],
      ["Sie ist gekommen.", "او آمده است."]
    ], [
      ["Ich ___ nach Hause gegangen.", ["bin", "habe", "hat"], 0, "برای حرکت به خانه از sein استفاده می‌شود: ich bin."],
      ["Wir ___ nach Berlin gefahren.", ["haben", "sind", "ist"], 1, "با wir از sind استفاده می‌شود."],
      ["Er ___ gekommen.", ["bin", "hat", "ist"], 2, "با er از ist استفاده می‌شود."]
    ]),
    L("w2d12", 2, 12, "weil و dass", "جملات وابسته", "در جمله‌های وابسته با weil و dass فعل صرف‌شده به آخر جمله می‌رود.", [
      ["Ich lerne Deutsch, weil ich in Berlin studieren will.", "آلمانی یاد می‌گیرم چون می‌خواهم در برلین تحصیل کنم."],
      ["Sie kommt, weil sie Zeit hat.", "او می‌آید چون وقت دارد."]
    ], [
      ["Ich bleibe zu Hause, ___ es regnet.", ["dass", "weil", "wer"], 1, "برای بیان علت از weil استفاده می‌شود."],
      ["Er kommt, ___ er Zeit hat.", ["weil", "wo", "was"], 0, "برای بیان علت از weil استفاده می‌شود."],
      ["Ich weiß, ___ du kommst.", ["weil", "dass", "wer"], 1, "برای بیان محتوای دانسته از dass استفاده می‌شود."]
    ]),
    L("w2d13", 2, 13, "روزها و زمان", "ام، um و بیان برنامه", "برای روزهای هفته از am و برای ساعت از um استفاده می‌شود.", [
      ["Der Kurs ist am Montag.", "دوره روز دوشنبه است."],
      ["Ich habe am Freitag Zeit.", "روز جمعه وقت دارم."],
      ["Um acht Uhr beginne ich.", "ساعت هشت شروع می‌کنم."]
    ], [
      ["Der Kurs ist am ___.", ["Montag", "Montag um", "Montags"], 0, "برای روز مشخص از am Montag استفاده می‌شود."],
      ["Ich habe am ___ Zeit.", ["Freitag", "Freitag um", "Freitags"], 0, "برای روز جمعه از am Freitag استفاده می‌شود."],
      ["Um ___ Uhr beginne ich.", ["neun", "acht", "zehn"], 1, "در این جمله ساعت هشت مورد نظر است."]
    ]),
    L("w2d14", 2, 14, "مرور هفتهٔ دوم", "مرور افعال و Perfekt", "هفتهٔ دوم را با سؤال‌های ترکیبی مرور کنید.", [
      ["Ich habe Deutsch gelernt und bin nach Berlin gefahren.", "آلمانی یاد گرفته‌ام و به برلین رفته‌ام."]
    ], [
      ["Du ___ Deutsch.", ["lerne", "lernst", "lernen"], 1, "با du از lernst استفاده می‌شود."],
      ["Wir ___ nach Berlin gefahren.", ["haben", "sind", "ist"], 1, "برای حرکت از sind استفاده می‌شود."],
      ["Ich bleibe zu Hause, ___ es regnet.", ["dass", "weil", "wer"], 1, "برای علت از weil استفاده می‌شود."]
    ]),
    L("w3d15", 3, 15, "Konjunktiv II", "فرض و آرزو", "Konjunktiv II برای آرزو، فرض و درخواست مؤدبانه استفاده می‌شود. در جملهٔ شرطی از hätte/wäre و در نتیجه از würde + infinitive استفاده می‌شود.", [
      ["Wenn ich Zeit hätte, würde ich kommen.", "اگر وقت داشتم، می‌آمدم."],
      ["Ich würde gern nach Deutschland fahren.", "دوست دارم به آلمان بروم."]
    ], [
      ["Wenn ich Zeit ___ , würde ich kommen.", ["habe", "hätte", "hatte"], 1, "در قسمت فرض از hätte استفاده می‌شود."],
      ["Ich ___ gern nach Deutschland fahren.", ["fahre", "würde", "habe"], 1, "برای آرزو از würde + infinitive استفاده می‌شود."],
      ["___ du Zeit?", ["Hättest", "Hattest", "Habet"], 0, "برای سؤال مؤدبانه از Hättest استفاده می‌شود."]
    ]),
    L("w3d16", 3, 16, "جمله‌های وصفی", "der، die و das در جملهٔ وصفی", "جملهٔ وصفی با ضمیر وصفی شروع می‌شود و فعل در آخر آن می‌آید.", [
      ["Das ist der Mann, der Deutsch spricht.", "این مردی است که آلمانی صحبت می‌کند."],
      ["Die Frau, die ich kenne, ist Lehrerin.", "زنی که می‌شناسم معلم است."]
    ], [
      ["Das ist das Buch, ___ ich lese.", ["der", "die", "das", "den"], 2, "Buch خنثی و مفعول است؛ بنابراین das."],
      ["Der Mann, ___ hier steht, ist mein Onkel.", ["der", "die", "das", "den"], 0, "Mann مذکر و فاعل است؛ بنابراین der."],
      ["Die Frau, ___ ich kenne, ist Lehrerin.", ["der", "die", "das", "den"], 1, "Frau مونث و مفعول است؛ بنابراین die."]
    ]),
    L("w3d17", 3, 17, "گذشتهٔ مجهول", "Passiv با werden", "در مجهول از werden + Partizip II استفاده می‌شود. فاعل مهم نیست؛ عمل مهم است.", [
      ["Das Buch wird gelesen.", "کتاب خوانده می‌شود."],
      ["Die Aufgabe wird heute gemacht.", "تکلیف امروز انجام می‌شود."],
      ["Das Haus wurde gebaut.", "خانه ساخته شد."]
    ], [
      ["Das Buch ___ gelesen.", ["wird", "wurde", "sind"], 0, "برای حال مجهول از wird استفاده می‌شود."],
      ["Die Aufgabe ___ heute gemacht.", ["wird", "wurde", "sind"], 0, "برای حال مجهول از wird استفاده می‌شود."],
      ["Das Haus ___ gebaut.", ["wird", "wurde", "sind"], 1, "برای گذشتهٔ مجهول از wurde استفاده می‌شود."]
    ]),
    L("w3d18", 3, 18, "مقایسه", "مقایسه و برترین", "برای مقایسه از als و برای برترین از am + superlative یا شکل superlative با حرف تعریف استفاده می‌شود.", [
      ["Berlin ist größer als Hamburg.", "برلین از هامبورگ بزرگ‌تر است."],
      ["Das ist das beste Buch.", "این بهترین کتاب است."]
    ], [
      ["Berlin ist ___ als Hamburg.", ["groß", "größer", "am größten"], 1, "برای مقایسه از شکل comparative یعنی größer استفاده می‌شود."],
      ["Das ist das ___ Buch.", ["gut", "beste", "besser"], 1, "برای برترین از beste استفاده می‌شود."],
      ["Hamburg ist ___ als Berlin.", ["klein", "kleiner", "am kleinsten"], 1, "برای مقایسه از kleiner استفاده می‌شود."]
    ]),
    L("w3d19", 3, 19, "حروف اضافه", "mit، nach، zu و in", "mit برای همراهی وسیله، nach برای بعد از یا به سمت، zu برای رفتن به جایی و in برای مکان استفاده می‌شود.", [
      ["Ich fahre mit dem Zug.", "با قطار می‌روم."],
      ["Nach dem Kurs gehe ich nach Hause.", "بعد از دوره به خانه می‌روم."],
      ["Ich bin in Berlin.", "من در برلین هستم."]
    ], [
      ["Ich fahre ___ dem Zug.", ["mit", "nach", "zu"], 0, "برای وسیله از mit استفاده می‌شود."],
      ["Ich gehe ___ meiner Freundin.", ["mit", "zu", "in"], 1, "برای رفتن پیش کسی از zu استفاده می‌شود."],
      ["Ich bin ___ Berlin.", ["mit", "zu", "in"], 2, "برای مکان از in استفاده می‌شود."]
    ]),
    L("w3d20", 3, 20, "جمله‌های شرطی با wenn", "شرط و نتیجه", "در جملهٔ شرطی با wenn، فعل شرط در جای دوم و فعل نتیجه هم در جای دوم یا آخر جملهٔ وابسته می‌آید.", [
      ["Wenn ich Zeit habe, komme ich.", "اگر وقت داشته باشم، می‌آیم."],
      ["Wenn es regnet, bleibe ich zu Hause.", "اگر باران بیاید، در خانه می‌مانم."]
    ], [
      ["___ ich Zeit habe, komme ich.", ["Wenn", "Weil", "Wer"], 0, "برای شرط از Wenn استفاده می‌شود."],
      ["___ es regnet, bleibe ich zu Hause.", ["Wenn", "Weil", "Wo"], 0, "برای شرط از Wenn استفاده می‌شود."],
      ["Wenn du mir hilfst, ___ ich dir.", ["danke", "dankt", "danken"], 0, "با ich از danke استفاده می‌شود."]
    ]),
    L("w3d21", 3, 21, "مرور هفتهٔ سوم", "مرور گرامر A2", "هفتهٔ سوم را با سؤال‌های ترکیبی مرور کنید.", [
      ["Wenn ich Zeit hätte, würde ich das Buch lesen.", "اگر وقت داشتم، کتاب را می‌خواندم."]
    ], [
      ["Wenn ich Zeit ___ , würde ich kommen.", ["habe", "hätte", "hatte"], 1, "برای فرض از hätte استفاده می‌شود."],
      ["Ich fahre ___ dem Zug.", ["mit", "nach", "zu"], 0, "برای وسیله از mit استفاده می‌شود."],
      ["Das Buch ___ gelesen.", ["wird", "wurde", "sind"], 0, "برای حال مجهول از wird استفاده می‌شود."]
    ]),
    L("w4d22", 4, 22, "ایمیل رسمی و غیررسمی", "du و Sie", "در نوشتهٔ غیررسمی از du و در نوشتهٔ رسمی از Sie استفاده می‌شود.", [
      ["Hallo Anna, wie geht es dir?", "سلام آنا، حالت چطور است؟"],
      ["Sehr geehrte Frau Müller, ich schreibe Ihnen wegen...", "خانم مولر گرامی، من به خاطر... می‌نویسم."]
    ], [
      ["در ایمیل غیررسمی از ___ استفاده می‌شود.", ["du", "Sie", "Ihnen"], 0, "برای دوست از du استفاده می‌شود."],
      ["در ایمیل رسمی از ___ استفاده می‌شود.", ["du", "Sie", "dir"], 1, "برای رسمی از Sie استفاده می‌شود."],
      ["Hallo ___, wie geht es dir?", ["Anna", "Frau Müller", "Sehr geehrte"], 0, "برای دوست از نام کوچک استفاده می‌شود."]
    ]),
    L("w4d23", 4, 23, "بیان نظر", "Meiner Meinung nach و Ich denke", "برای بیان نظر از Meiner Meinung nach، Ich denke و Ich finde استفاده می‌شود.", [
      ["Meiner Meinung nach ist Lesen wichtig.", "به نظر من خواندن مهم است."],
      ["Ich denke, dass Deutsch leicht ist.", "فکر می‌کنم آلمانی آسان است."],
      ["Ich finde den Kurs hilfreich.", "دوره را مفید می‌دانم."]
    ], [
      ["___ Meinung nach ist Lesen wichtig.", ["Meiner", "Mein", "Meine"], 0, "در عبارت ثابت از Meiner Meinung nach استفاده می‌شود."],
      ["Ich ___, dass Deutsch leicht ist.", ["denke", "denkt", "denken"], 0, "با ich از denke استفاده می‌شود."],
      ["Ich ___ den Kurs hilfreich.", ["finde", "findet", "finden"], 0, "با ich از finde استفاده می‌شود."]
    ]),
    L("w4d24", 4, 24, "خلاصه‌نویسی", "کلمات ربط برای خلاصه", "برای خلاصه‌نویسی از Der Text handelt von و Zusammenfassend kann man sagen استفاده کنید.", [
      ["Der Text handelt von Lesen.", "متن دربارهٔ خواندن است."],
      ["Zusammenfassend kann man sagen, dass Lesen wichtig ist.", "به‌طور خلاصه می‌توان گفت خواندن مهم است."]
    ], [
      ["Der Text ___ von Lesen.", ["handelt", "handelt von", "handeln"], 0, "فعل صرف‌شده با der Text از handelt استفاده می‌شود."],
      ["___ kann man sagen, dass Lesen wichtig ist.", ["Zusammenfassend", "Wenn", "Weil"], 0, "برای خلاصه از Zusammenfassend استفاده می‌شود."],
      ["___ ist Lesen wichtig.", ["Insgesamt", "Wenn", "Wer"], 0, "برای جمع‌بندی از Insgesamt استفاده می‌شود."]
    ]),
    L("w4d25", 4, 25, "اشتباهات رایج", "der/die/das، haben/sein و جای فعل", "اشتباهات رایج را با چند جملهٔ کوتاه مرور کنید.", [
      ["Das Buch ist neu.", "کتاب نو است."],
      ["Ich habe gelernt.", "یاد گرفته‌ام."],
      ["Ich weiß, dass er kommt.", "می‌دانم که او می‌آید."]
    ], [
      ["___ Buch ist neu.", ["der", "die", "das"], 2, "Buch خنثی است و das می‌گیرد."],
      ["Ich ___ gelernt.", ["bin", "habe", "hat"], 1, "برای Perfekt با ich از habe استفاده می‌شود."],
      ["Ich weiß, ___ er kommt.", ["weil", "dass", "wer"], 1, "برای محتوای دانسته از dass استفاده می‌شود."]
    ]),
    L("w4d26", 4, 26, "آزمون جامع", "مرور A1 و A2", "این آزمون ترکیبی از درس‌های هفته‌های قبل است.", [
      ["Ich habe das Buch gelesen und bin nach Hause gegangen.", "کتاب را خوانده‌ام و به خانه رفته‌ام."]
    ], [
      ["___ Frau kommt.", ["der", "die", "das"], 1, "Frau مونث است و die می‌گیرد."],
      ["Wir ___ nach Berlin gefahren.", ["haben", "sind", "ist"], 1, "برای حرکت از sind استفاده می‌شود."],
      ["Du ___ gut Deutsch sprechen.", ["muss", "kannst", "will"], 1, "برای توانایی از kannst استفاده می‌شود."]
    ]),
    L("w4d27", 4, 27, "برنامهٔ مطالعه", "اهداف و تمرین منظم", "برای یک ماه، هر روز ۲۰ تا ۳۰ دقیقه تمرین کنید و هدف خود را مشخص کنید.", [
      ["Ich lerne jeden Tag Deutsch.", "هر روز آلمانی یاد می‌گیرم."],
      ["Mein Ziel ist B1.", "هدف من سطح B1 است."],
      ["Ich übe regelmäßig.", "من منظم تمرین می‌کنم."]
    ], [
      ["Ich ___ jeden Tag Deutsch.", ["lerne", "lernst", "lernen"], 0, "با ich از lerne استفاده می‌شود."],
      ["Mein Ziel ist ___.", ["A1", "B1", "Haus"], 1, "در این جمله هدف سطح B1 است."],
      ["Ich übe ___.", ["regelmäßig", "regelmäßig zu", "regelmäßig sein"], 0, "برای قید از regelmäßig استفاده می‌شود."]
    ]),
    L("w4d28", 4, 28, "آزمون نهایی و مرور", "مرور چهار هفته", "این آزمون نهایی همهٔ مباحث دوره را پوشش می‌دهد.", [
      ["Wenn ich Zeit hätte, würde ich Deutsch lernen.", "اگر وقت داشتم، آلمانی یاد می‌گرفتم."]
    ], [
      ["___ Haus ist groß.", ["der", "die", "das"], 2, "Haus خنثی است و das می‌گیرد."],
      ["Ich ___ Deutsch gelernt.", ["bin", "habe", "hat"], 1, "برای Perfekt با ich از habe استفاده می‌شود."],
      ["Wenn ich Zeit ___ , würde ich kommen.", ["habe", "hätte", "hatte"], 1, "برای فرض از hätte استفاده می‌شود."]
    ])
  ],

  vocabulary: [
    V("ich", "ich", "من", "Ich lerne Deutsch.", "من آلمانی یاد می‌گیرم."),
    V("du", "du", "تو", "Du sprichst Deutsch.", "تو آلمانی صحبت می‌کنی."),
    V("er", "er", "او (مذکر)", "Er kommt morgen.", "او فردا می‌آید."),
    V("sie", "sie", "او (مونث) / آنها", "Sie liest ein Buch.", "او کتاب می‌خواند."),
    V("es", "es", "آن", "Es ist kalt.", "هوا سرد است."),
    V("wir", "wir", "ما", "Wir gehen nach Hause.", "ما به خانه می‌رویم."),
    V("ihr", "ihr", "شما (جمع غیررسمی)", "Ihr habt Zeit.", "شما وقت دارید."),
    V("Sie", "Sie", "شما (رسمی)", "Sie sprechen Deutsch.", "شما آلمانی صحبت می‌کنید."),
    V("hallo", "hallo", "سلام", "Hallo, ich heiße Lea.", "سلام، من لیا هستم."),
    V("guten Tag", "guten Tag", "روز بخیر", "Guten Tag, Frau Müller.", "روز بخیر خانم مولر."),
    V("auf Wiedersehen", "auf Wiedersehen", "خداحافظ", "Auf Wiedersehen und bis bald.", "خداحافظ و تا زودی."),
    V("bitte", "bitte", "لطفاً / خواهش", "Kommst du bitte mit?", "لطفاً می‌آیی با من؟"),
    V("danke", "danke", "متشکرم", "Danke für deine Hilfe.", "ممنون از کمکت."),
    V("tschüss", "tschüss", "بای", "Tschüss und bis morgen.", "بای و تا فردا."),
    V("heute", "heute", "امروز", "Heute lerne ich Deutsch.", "امروز آلمانی یاد می‌گیرم."),
    V("morgen", "morgen", "فردا", "Morgen haben wir Kurs.", "فردا دوره داریم."),
    V("gestern", "gestern", "دیروز", "Gestern habe ich gelernt.", "دیروز یاد گرفته‌ام."),
    V("Montag", "Montag", "دوشنبه", "Der Kurs beginnt am Montag.", "دوره روز دوشنبه شروع می‌شود."),
    V("Dienstag", "Dienstag", "سه‌شنبه", "Dienstag habe ich Zeit.", "سه‌شنبه وقت دارم."),
    V("Mittwoch", "Mittwoch", "چهارشنبه", "Mittwoch fahren wir nach Berlin.", "چهارشنبه به برلین می‌رویم."),
    V("Donnerstag", "Donnerstag", "پنجشنبه", "Donnerstag habe ich eine Prüfung.", "پنجشنبه امتحان دارم."),
    V("Freitag", "Freitag", "جمعه", "Am Freitag gibt es eine Wiederholung.", "جمعه یک مرور کوتاه هست."),
    V("Samstag", "Samstag", "شنبه", "Am Samstag haben wir Zeit.", "شنبه وقت داریم."),
    V("Sonntag", "Sonntag", "یکشنبه", "Sonntag bleibe ich zu Hause.", "یکشنبه در خانه می‌مانم."),
    V("Uhr", "Uhr", "ساعت", "Es ist neun Uhr.", "ساعت نه است."),
    V("Minute", "Minute", "دقیقه", "Die Stunde dauert 60 Minuten.", "ساعت ۶۰ دقیقه طول می‌کشد."),
    V("Stunde", "Stunde", "ساعت / درس", "Die Stunde beginnt um neun Uhr.", "درس ساعت نه شروع می‌شود."),
    V("Woche", "Woche", "هفته", "Diese Woche lerne ich viel.", "این هفته زیاد یاد می‌گیرم."),
    V("Monat", "Monat", "ماه", "Der Kurs dauert einen Monat.", "دوره یک ماه طول می‌کشد."),
    V("Jahr", "Jahr", "سال", "Ich lerne seit einem Jahr Deutsch.", "یک سال است که آلمانی یاد می‌گیرم."),
    V("Familie", "die Familie", "خانواده", "Meine Familie ist klein.", "خانوادهٔ من کوچک است."),
    V("Freund", "der Freund", "دوست", "Mein Freund wohnt in Hamburg.", "دوستم در هامبورگ زندگی می‌کند."),
    V("Mutter", "die Mutter", "مادر", "Meine Mutter kocht gut.", "مادرم خوب غذا می‌پزد."),
    V("Vater", "der Vater", "پدر", "Mein Vater arbeitet in Berlin.", "پدرم در برلین کار می‌کند."),
    V("Bruder", "der Bruder", "برادر", "Mein Bruder studiert in München.", "برادرم در مونیخ تحصیل می‌کند."),
    V("Schwester", "die Schwester", "خواهر", "Meine Schwester ist Lehrerin.", "خواهرم معلم است."),
    V("Kind", "das Kind", "کودک", "Das Kind spielt im Garten.", "کودک در باغ بازی می‌کند."),
    V("Schule", "die Schule", "مدرسه", "Die Kinder gehen zur Schule.", "بچه‌ها به مدرسه می‌روند."),
    V("Kurs", "der Kurs", "دوره", "Der Kurs beginnt Montag.", "دوره روز دوشنبه شروع می‌شود."),
    V("Lehrerin", "die Lehrerin", "معلم زن", "Die Lehrerin erklärt die Grammatik.", "معلم گرامر را توضیح می‌دهد."),
    V("Schüler", "der Schüler", "دانش‌آموز", "Der Schüler liest den Text.", "دانش‌آموز متن را می‌خواند."),
    V("Buch", "das Buch", "کتاب", "Ich lese ein Buch.", "کتاب می‌خوانم."),
    V("Prüfung", "die Prüfung", "امتحان", "Ich habe eine Prüfung.", "امتحان دارم."),
    V("Haus", "das Haus", "خانه", "Das Haus ist neu.", "خانه نو است."),
    V("Stadt", "die Stadt", "شهر", "Berlin ist eine große Stadt.", "برلین شهر بزرگی است."),
    V("Arbeit", "die Arbeit", "کار", "Ich habe viel Arbeit.", "کار زیادی دارم."),
    V("Wasser", "das Wasser", "آب", "Ich trinke Wasser.", "آب می‌نوشم."),
    V("Brot", "das Brot", "نان", "Ich esse Brot zum Frühstück.", "برای صبحانه نان می‌خورم."),
    V("Kaffee", "der Kaffee", "قهوه", "Wir trinken einen Kaffee.", "یک قهوه می‌نوشیم."),
    V("Essen", "das Essen", "غذا", "Das Essen ist lecker.", "غذا خوشمزه است."),
    V("trinken", "trinken", "نوشیدن", "Ich trinke einen Kaffee.", "یک قهوه می‌نوشم."),
    V("essen", "essen", "خوردن", "Wir essen zu Hause.", "ما در خانه غذا می‌خوریم."),
    V("gehen", "gehen", "رفتن", "Wir gehen nach Hause.", "ما به خانه می‌رویم."),
    V("kommen", "kommen", "آمدن", "Er kommt morgen.", "او فردا می‌آید."),
    V("fahren", "fahren", "رانندگی کردن / رفتن با وسیله", "Wir fahren nach Hamburg.", "ما به هامبورگ می‌رویم."),
    V("fliegen", "fliegen", "پرواز کردن", "Wir fliegen nach Berlin.", "ما به برلین پرواز می‌کنیم."),
    V("Bahnhof", "der Bahnhof", "ایستگاه قطار", "Der Bahnhof ist groß.", "ایستگاه قطار بزرگ است."),
    V("Hotel", "das Hotel", "هتل", "Das Hotel ist in der Stadt.", "هتل در شهر است."),
    V("Straße", "die Straße", "خیابان", "Das Hotel ist in dieser Straße.", "هتل در این خیابان است."),
    V("Apotheke", "die Apotheke", "داروخانه", "Die Apotheke ist neben der Schule.", "داروخانه کنار مدرسه است."),
    V("lernen", "lernen", "یاد گرفتن", "Ich lerne Deutsch.", "آلمانی یاد می‌گیرم."),
    V("sprechen", "sprechen", "صحبت کردن", "Wir sprechen Deutsch.", "ما آلمانی صحبت می‌کنیم."),
    V("lesen", "lesen", "خواندن", "Sie liest ein Buch.", "او کتاب می‌خواند."),
    V("schreiben", "schreiben", "نوشتن", "Ich schreibe eine E-Mail.", "یک ایمیل می‌نویسم."),
    V("hören", "hören", "شنیدن", "Ich höre Musik.", "موسیقی گوش می‌دهم."),
    V("machen", "machen", "انجام دادن", "Was machst du heute?", "امروز چه کار می‌کنی؟"),
    V("haben", "haben", "داشتن", "Ich habe ein Buch.", "کتاب دارم."),
    V("sein", "sein", "بودن", "Ich bin müde.", "خسته هستم."),
    V("gut", "gut", "خوب", "Das Essen ist gut.", "غذا خوب است."),
    V("schlecht", "schlecht", "بد", "Das Wetter ist schlecht.", "هوا بد است.")
  ],

  readings: [
    R("r1", "A1", "یک پیام کوتاه", "Hallo Anna, ich heiße Lea. Ich komme aus Iran und wohne seit zwei Monaten in Berlin. Ich mache einen Deutschkurs. Am Samstag habe ich Zeit und wir können zusammen ein Café besuchen. Bis bald, Lea", [
      ["نویسندهٔ پیام کیست؟", ["Anna", "Lea", "Frau Müller", "Berlin"], 1, "در ابتدای پیام می‌خوانیم: ich heiße Lea."],
      ["Lea در کجا زندگی می‌کند؟", ["Iran", "Hamburg", "Berlin", "München"], 2, "در متن آمده است: wohne seit zwei Monaten in Berlin."],
      ["آن‌ها چه زمانی می‌توانند با هم باشند؟", ["امروز", "فردا", "شنبه", "یکشنبه"], 2, "Am Samstag habe ich Zeit."]
    ]),
    R("r2", "A1", "معرفی کوتاه", "Hallo, ich heiße Max. Ich bin 20 Jahre alt. Ich komme aus Teheran. Ich lerne seit drei Monaten Deutsch. Mein Hobby ist Fußball spielen.", [
      ["نام نویسنده چیست؟", ["Anna", "Max", "Lea", "Teheran"], 1, "در ابتدای متن: ich heiße Max."],
      ["او چند ساله است؟", ["18", "20", "25", "30"], 1, "Ich bin 20 Jahre alt."],
      ["علاقهٔ او چیست؟", ["خواندن", "فوتبال", "موسیقی", "سفر"], 1, "Mein Hobby ist Fußball spielen."]
    ]),
    R("r3", "A2", "اطلاعیهٔ دوره", "Der Deutschkurs beginnt am Montag um 9 Uhr. Die Klasse ist im Gebäude B, Raum 204. Bitte bringen Sie ein Buch und einen Stift mit. Der Kurs dauert drei Monate. Am Freitag gibt es eine kurze Wiederholung.", [
      ["دوره چه زمانی شروع می‌شود؟", ["دوشنبه ساعت ۹", "سه‌شنبه ساعت ۹", "جمعه ساعت ۹", "اول ماه"], 0, "Der Deutschkurs beginnt am Montag um 9 Uhr."],
      ["کلاس در کجا برگزار می‌شود؟", ["ساختمان A، اتاق ۲۰۴", "ساختمان B، اتاق ۲۰۴", "ساختمان B، اتاق ۴۰۲", "ساختمان C، اتاق ۲۰۴"], 1, "Die Klasse ist im Gebäude B, Raum 204."],
      ["چه چیزی باید همراه آورد؟", ["کتاب و خودکار", "فقط کتاب", "فقط خودکار", "هیچ‌چیز"], 0, "Bitte bringen Sie ein Buch und einen Stift mit."]
    ]),
    R("r4", "A2", "برنامهٔ آخر هفته", "Am Samstag fahre ich mit meinem Freund nach Hamburg. Wir besuchen den Bahnhof und trinken einen Kaffee. Am Sonntag bleiben wir zu Hause und lesen Bücher.", [
      ["شنبه با چه کسی به هامبورگ می‌رود؟", ["با دوستش", "با خانواده‌اش", "با معلمش", "تنها"], 0, "mit meinem Freund."],
      ["چه کاری در هامبورگ انجام می‌دهند؟", ["ایستگاه را بازدید می‌کنند و قهوه می‌نوشند", "به داروخانه می‌روند", "کتاب می‌خرند", "به هتل می‌روند"], 0, "Wir besuchen den Bahnhof und trinken einen Kaffee."],
      ["یکشنبه چه کار می‌کنند؟", ["به خانه می‌روند", "کتاب می‌خوانند در خانه", "به هامبورگ می‌روند", "به ایستگاه می‌روند"], 1, "Am Sonntag bleiben wir zu Hause und lesen Bücher."]
    ]),
    R("r5", "A2", "دعوت به کافه", "Hallo Ben, am Samstag um 15 Uhr können wir zusammen ein Café in der Altstadt besuchen. Hast du Zeit? Bis bald, Lea", [
      ["دعوت کی است؟", ["شنبه ساعت ۱۵", "یکشنبه ساعت ۱۵", "جمعه ساعت ۹", "دوشنبه ساعت ۱۵"], 0, "am Samstag um 15 Uhr."],
      ["کجا قرار است بروند؟", ["یک کافه در شهر قدیمی", "ایستگاه قطار", "داروخانه", "هتل"], 0, "ein Café in der Altstadt."],
      ["نویسنده کیست؟", ["Ben", "Lea", "Frau Müller", "Max"], 1, "پیام با Bis bald, Lea تمام می‌شود."]
    ]),
    R("r6", "B1", "چرا خواندن مهم است؟", "Viele Lernende lernen neue Wörter, aber sie lesen kaum Texte. Dabei hilft Lesen, Grammatik und Wortschatz gleichzeitig zu verbessern. Wenn Sie jeden Tag zehn Minuten einen kurzen Text lesen, erkennen Sie neue Wörter im Zusammenhang. Nach einer Weile werden Sie auch bei Hörübungen sicherer, weil Sie vertraute Strukturen öfter hören.", [
      ["خواندن چگونه به یادگیری کمک می‌کند؟", ["فقط تلفظ را بهتر می‌کند", "گرامر و واژگان را هم‌زمان در متن تقویت می‌کند", "فقط نوشتن را یاد می‌دهد", "هیچ کمکی نمی‌کند"], 1, "Lesen hilft, Grammatik und Wortschatz gleichzeitig zu verbessern."],
      ["هر روز چند دقیقه خواندن پیشنهاد می‌شود؟", ["پنج دقیقه", "ده دقیقه", "یک ساعت", "هیچ‌وقت"], 1, "jeden Tag zehn Minuten."],
      ["با تکرار ساختارها در چه بخش دیگری امن‌تر می‌شوید؟", ["شنیدن", "فقط نوشتن", "فقط گرامر", "هیچ‌کدام"], 0, "Nach einer Weile werden Sie auch bei Hörübungen sicherer."]
    ]),
    R("r7", "B1", "یادگیری مؤثر", "Deutsch zu lernen bedeutet nicht nur Wörter zu lernen. Man muss auch hören, sprechen und schreiben üben. Ein guter Lernplan enthält jeden Tag einen kleinen Teil von jeder Fähigkeit. Wer regelmäßig übt, macht schneller Fortschritt.", [
      ["یادگیری آلمانی فقط به چه معنا نیست؟", ["فقط حفظ واژگان", "فقط خواندن", "فقط گرامر", "فقط نوشتن"], 0, "Deutsch zu lernen bedeutet nicht nur Wörter zu lernen."],
      ["یک برنامهٔ خوب باید هر روز چه داشته باشد؟", ["فقط واژگان", "قسمتی از هر مهارت", "فقط آزمون", "فقط گرامر"], 1, "Ein guter Lernplan enthält jeden Tag einen kleinen Teil von jeder Fähigkeit."],
      ["چه کسی سریع‌تر پیشرفت می‌کند؟", ["کسی که منظم تمرین می‌کند", "کسی که فقط می‌خواند", "کسی که فقط حفظ می‌کند", "کسی که فقط گوش می‌دهد"], 0, "Wer regelmäßig übt, macht schneller Fortschritt."]
    ])
  ],

  writing: [
    W("w1", "A1", "یک ایمیل کوتاه", "به یک دوست جدید ایمیل بزنید، خودتان را معرفی کنید و دربارهٔ آخر هفته سؤال بپرسید.", ["سلام و معرفی کوتاه", "یک سؤال دربارهٔ آخر هفته", "خداحافظی"], "Hallo Anna, ich heiße Lea. Wie war dein Wochenende? Ich habe viel gelernt. Bis bald, Lea", "سلام آنا، من لیا هستم. آخر هفته‌ات چطور بود؟ خیلی یاد گرفتم. تا زودی، لیا"),
    W("w2", "A1", "پیام به دوست", "به دوستی پیام بدهید و بگویید امروز چه کار می‌کنید.", ["سلام", "برنامهٔ امروز", "خداحافظی"], "Hallo Ben, heute lerne ich Deutsch und danach gehe ich ins Café. Hast du Zeit? Bis bald, Lea", "سلام بن، امروز آلمانی یاد می‌گیرم و بعد به کافه می‌روم. وقت داری؟ تا زودی، لیا"),
    W("w3", "A2", "دعوت‌نامه", "دوستی را برای بازدید از یک کافه در شنبه دعوت کنید.", ["تاریخ و زمان", "مکان", "لحن دوستانه"], "Hallo Ben, am Samstag um 15 Uhr können wir zusammen ein Café in der Altstadt besuchen. Hast du Zeit? Bis bald, Lea", "سلام بن، شنبه ساعت ۳ می‌توانیم با هم از یک کافه در شهر قدیمی بازدید کنیم. وقت داری؟ تا زودی، لیا"),
    W("w4", "A2", "درخواست مؤدبانه", "از یک دوست بخواهید به شما در فهم یک تمرین گرامر کمک کند.", ["درخواست روشن", "لحن مؤدبانه", "تشکر"], "Hallo Anna, kannst du mir bitte bei der Grammatikübung helfen? Ich verstehe den Satz nicht. Danke vielmals, Lea", "سلام آنا، لطفاً می‌توانی در تمرین گرامر به من کمک کنی؟ جمله را نمی‌فهمم. خیلی متشکرم، لیا"),
    W("w5", "A2", "پارگراف دربارهٔ روال روزانه", "دربارهٔ روال روزانهٔ خود در ۴ تا ۵ جمله بنویسید.", ["زمان‌ها", "کلمات ربط", "فعالیت‌های روزمره"], "Ich stehe um sieben Uhr auf. Danach frühstücke ich und fahre mit dem Zug zur Schule. Nach dem Kurs lerne ich Deutsch und am Abend lese ich ein Buch.", "ساعت هفت بیدار می‌شوم. بعد صبحانه می‌خورم و با قطار به مدرسه می‌روم. بعد از دوره آلمانی یاد می‌گیرم و عصر کتاب می‌خوانم."),
    W("w6", "B1", "نامه به روزنامه", "دربارهٔ اهمیت خواندن روزانه برای یادگیری زبان بنویسید.", ["پاسخ کامل به سؤال", "انسجام متن", "واژگان و گرامر مناسب B1"], "Lesen ist für viele Lernende ein wichtiger Teil des Deutschlernens. Wer jeden Tag einen kurzen Text liest, erkennt neue Wörter im Zusammenhang und übt gleichzeitig Grammatik. Auch beim Hören hilft das, weil vertraute Strukturen wiedererkannt werden.", "خواندن برای بسیاری از زبان‌آموزان بخش مهمی از یادگیری آلمانی است. کسی که هر روز متن کوتاهی می‌خواند، واژگان جدید را در متن می‌شناسد و هم‌زمان گرامر را تمرین می‌کند. در شنیدن هم به دلیل آشنایی با ساختارها کمک می‌کند."),
    W("w7", "B1", "مقالهٔ کوتاه دربارهٔ برنامهٔ مطالعه", "دربارهٔ اینکه چرا برنامهٔ مطالعهٔ منظم مهم است بنویسید.", ["مقدمه", "دو دلیل", "نتیجه‌گیری"], "Ein regelmäßiger Lernplan ist wichtig, weil man so jeden Tag etwas lernt. Wer nur gelegentlich übt, vergisst schnell. Mit einem festen Plan kann man Grammatik, Wortschatz und Sprechen gleichzeitig trainieren. Deshalb sollte man jeden Tag einen kleinen Teil der eigenen Ziele üben.", "برنامهٔ مطالعهٔ منظم مهم است چون هر روز چیزی یاد می‌گیرید. کسی که گاهی تمرین می‌کند سریع فراموش می‌کند. با یک برنامهٔ ثابت می‌توان گرامر، واژگان و اسپیکینگ را هم‌زمان تمرین کرد. بنابراین باید هر روز بخشی از اهداف خود را تمرین کنید.")
  ]
};

window.COURSE = COURSE;

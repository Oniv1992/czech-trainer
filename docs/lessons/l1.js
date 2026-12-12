/* Урок 1 — Dobrý den! (Czech it up! A1, 1. lekce)
   Формат описано в README у розділі «Як додати урок». */
CZUK.add({
  id: "L1",
  num: 1,
  title: "Dobrý den!",
  titleUk: "Знайомство, привітання, бути, дієслова -ím / -ám, рід іменників",
  topics: [
    { id: "byt", title: "Дієслово BÝT — бути", html: `
<p>В українській у теперішньому часі «є» зазвичай пропускаємо: <i>Я студент.</i> У чеській дієслово <b>být</b> обов'язкове: <b>Já jsem student.</b> Займенник часто випадає, бо форма і так показує особу: <b>Jsem student.</b></p>
<table><tr><th></th><th>být</th><th>nebýt</th><th>укр.</th></tr>
<tr><td>já</td><td><b>jsem</b></td><td>nejsem</td><td>я (є)</td></tr>
<tr><td>ty</td><td><b>jsi</b></td><td>nejsi</td><td>ти (є)</td></tr>
<tr><td>on / ona / ono</td><td><b>je</b></td><td><b>není</b> ❗</td><td>він / вона / воно</td></tr>
<tr><td>my</td><td><b>jsme</b></td><td>nejsme</td><td>ми</td></tr>
<tr><td>vy</td><td><b>jste</b></td><td>nejste</td><td>ви</td></tr>
<tr><td>oni / ony</td><td><b>jsou</b></td><td>nejsou</td><td>вони</td></tr></table>
<p>❗ Заперечення пишемо разом: <b>nejsem</b>. Третя особа: <b>není</b> (а не «neje»).</p>
<p>Запам'ятай ланцюжок: <b>jsem – jsi – je – jsme – jste – jsou</b>. Літера <b>j</b> на початку майже не чути: [сем], [сі], [сме].</p>` },
    { id: "im", title: "Дієслова типу -ÍM (mluvit, rozumět, umět)", html: `
<p>Дієслова на <b>-it, -et, -ět</b> (mluvit, rozumět, umět, fotit, kreslit, vařit) відмінюються однаково:</p>
<table><tr><th>já</th><td>mluv<b>ím</b></td><th>my</th><td>mluv<b>íme</b></td></tr>
<tr><th>ty</th><td>mluv<b>íš</b></td><th>vy</th><td>mluv<b>íte</b></td></tr>
<tr><th>on/ona</th><td>mluv<b>í</b></td><th>oni</th><td>mluv<b>í</b></td></tr></table>
<p><b>Заперечення:</b> ne- разом: <b>nemluvím, nerozumíš, neumí</b>.</p>
<ul><li><b>mluvit / rozumět + мова:</b> mluvím <b>česky</b>, rozumím <b>anglicky</b> (прислівник, без прийменника: «розмовляю чеською» → <i>mluvím česky</i>).</li>
<li><b>umět + мова:</b> umím česky = я знаю чеську.</li>
<li><b>umět + інфінітив:</b> umím vařit = я вмію готувати.</li></ul>
<p>⚠️ <b>vařit</b> = варити й готувати їжу взагалі. <b>kreslit</b> = малювати (олівцем). <b>fotit</b> = фотографувати.</p>` },
    { id: "se", title: "Зворотні дієслова: UČIT SE", html: `
<p>Українське <i>-ся</i> в чеській — окреме слово <b>se</b>: учити<b>ся</b> → <b>učit se</b>.</p>
<table><tr><th>já</th><td>učím se</td><th>my</th><td>učíme se</td></tr>
<tr><th>ty</th><td>učíš se</td><th>vy</th><td>učíte se</td></tr>
<tr><th>on/ona</th><td>učí se</td><th>oni</th><td>učí se</td></tr></table>
<p>❗ <b>se</b> стоїть на <b>другому місці</b> в реченні: <b>Učím se česky.</b> але <b>Já se učím česky.</b> / <b>Dnes se učím.</b></p>
<p>učit se + мова: <i>učím se česky</i>; učit se + дієслово: <i>učím se vařit</i>.</p>` },
    { id: "am", title: "Дієслова типу -ÁM (dělat, zpívat)", html: `
<p>Дієслова на <b>-at, -át</b>:</p>
<table><tr><th>já</th><td>děl<b>ám</b></td><th>my</th><td>děl<b>áme</b></td></tr>
<tr><th>ty</th><td>děl<b>áš</b></td><th>vy</th><td>děl<b>áte</b></td></tr>
<tr><th>on/ona</th><td>děl<b>á</b></td><th>oni</th><td>děl<b>ají</b></td></tr></table>
<p>Так само: <b>zpívat</b> (співати), <b>ptát se</b> (питати), <b>odpovídat</b> (відповідати), <b>poslouchat</b> (слухати), <b>říkat</b> (казати), <b>znamenat</b> (означати).</p>
<p>⚠️ <b>Co děláš?</b> = Що робиш? / Чим займаєшся? &nbsp; <b>Co to znamená?</b> = Що це означає?</p>` },
    { id: "rod", title: "Рід іменників (maskulinum, femininum, neutrum)", html: `
<p>Рід переважно видно із закінчення:</p>
<table><tr><th>Закінчення</th><th>Рід</th><th>Приклади</th></tr>
<tr><td>приголосний</td><td>чол. (m)</td><td>čaj, banán, počítač, telefon, večer</td></tr>
<tr><td>-a</td><td>жін. (f)</td><td>kočka, čokoláda, škola, adresa</td></tr>
<tr><td>-e / -ě</td><td>переважно жін.</td><td>rýže, učebnice, lekce</td></tr>
<tr><td>-o</td><td>сер. (n)</td><td>pivo, Česko, ráno, jméno</td></tr>
<tr><td>-í</td><td>сер. (n)</td><td>čtení, příjmení, zelí</td></tr>
<tr><td>-e (окремі слова)</td><td>сер. (n)</td><td>kafe, kuře</td></tr></table>
<p>❗ Винятки (жін. на приголосний): <b>broskev, noc, věc</b>. <b>paní</b> — жін.</p>
<p>Люди: student → student<b>ka</b>, učitel → učitel<b>ka</b>, Čech → Češ<b>ka</b>, cizinec → cizin<b>ka</b>, kamarád → kamarád<b>ka</b>, spolužák → spoluža<b>čka</b>, Ukrajinec → Ukrajin<b>ka</b>, pán → paní, muž → žena.</p>
<p>Множина (огляд): banán → banán<b>y</b>, čokoláda → čokolád<b>y</b>, kočka → kočk<b>y</b>.</p>` },
    { id: "ukaz", title: "TEN / TA / TO, TENHLE, JEDEN", html: `
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>мн.</th></tr>
<tr><td>той / та / те</td><td>ten</td><td>ta</td><td>to</td><td>ty</td></tr>
<tr><td>цей (ось цей)</td><td>tenhle</td><td>tahle</td><td>tohle</td><td>tyhle</td></tr>
<tr><td>один</td><td>jeden</td><td>jedna</td><td>jedno</td><td>—</td></tr></table>
<p><b>Co je to?</b> — Що це? &nbsp; <b>Kdo je to?</b> — Хто це?<br>
<b>To je čaj.</b> — Це чай. &nbsp; <b>To jsou banány.</b> — Це банани.<br>
<b>To jsem já. To jsi ty. To jsme my. To jste vy. To je on. To jsou oni.</b></p>
<p>❗ <b>To je ten pán.</b> = Це той пан. &nbsp; <b>To je pan Čermák.</b> = Це пан Чермак (з прізвищем — <b>pan</b> без ´).</p>
<p>Вказуємо на річ поруч: <b>Tohle je čaj.</b> — Ось це чай.</p>` },
    { id: "pozdrav", title: "Привітання, TY і VY", html: `
<p><b>Tykat</b> = звертатися на «ти» (друзі, сім'я, однолітки). <b>Vykat</b> = на «ви» (установи, магазин, ресторан, незнайомі, викладач).</p>
<table><tr><th>Формально (vy)</th><th>Неформально (ty)</th></tr>
<tr><td>Dobré ráno. Dobrý den. Dobrý večer.</td><td>Ahoj! Čau!</td></tr>
<tr><td>Jak se máte? — Dobře, děkuju.</td><td>Jak se máš? Jak to jde? — Fajn. / Jde to.</td></tr>
<tr><td>Na shledanou. Dobrou noc.</td><td>Ahoj! Čau! Dobrou!</td></tr>
<tr><td>Promiňte.</td><td>Promiň.</td></tr></table>
<p>⚠️ <b>Dobrý den</b> кажуть і вдень, і як «здрастуйте» взагалі. <b>Ahoj / Čau</b> — і «привіт», і «бувай».</p>
<p><b>Můžeme si tykat?</b> — Можемо перейти на «ти»? <b>Těší mě.</b> — Приємно познайомитися. <b>Mě taky / Mě také.</b> — Мені теж.</p>` },
    { id: "vyslov", title: "Вимова та абетка", html: `
<ul><li><b>Наголос</b> завжди на першому складі: <i>U</i>krajina, <i>stu</i>dent.</li>
<li><b>Довгі голосні</b> (á, é, í/ý, ó, ú/ů) тягнемо довше, це змінює значення.</li>
<li><b>č</b> = ч, <b>š</b> = ш, <b>ž</b> = ж, <b>c</b> = ц, <b>ch</b> = х, <b>h</b> = українське г.</li>
<li><b>ř</b> — особливий звук: «р» і «ж» одночасно (řeka, tři).</li>
<li><b>ě</b>: bě, pě, vě = бьє, пьє, вьє; <b>mě</b> = [мнє]; dě, tě, ně = дє, тє, нє.</li>
<li><b>di, ti, ni</b> = ді, ті, ні (м'яко); <b>dy, ty, ny</b> = ди, ти, ни (твердо).</li>
<li><b>ď, ť, ň</b> = м'які д, т, н: ďábel, ťuk, laň.</li>
<li><b>y</b> і <b>i</b> вимовляються однаково, різниця лише на письмі й у ď/ť/ň.</li></ul>` }
  ],
  vocab: [
    { g: "Привітання і фрази", w: [
      ["Dobrý den", "Добрий день / Здрастуйте"], ["Dobré ráno", "Доброго ранку"], ["Dobrý večer", "Добрий вечір"],
      ["Dobrou noc", "На добраніч"], ["Na shledanou", "До побачення"], ["Ahoj", "Привіт / Бувай"], ["Čau", "Привіт / Бувай (розм.)"],
      ["Jak se máte?", "Як ваші справи?"], ["Jak se máš?", "Як твої справи?"], ["Jak to jde?", "Як справи? (розм.)"],
      ["Mám se dobře, děkuju.", "У мене все добре, дякую."], ["Mám se fajn.", "У мене все класно."], ["Jde to.", "Нормально. / Потрохи."],
      ["děkuju / děkuji", "дякую"], ["Promiňte", "Перепрошую (ви)"], ["Promiň", "Вибач (ти)"], ["Těší mě.", "Приємно познайомитися."],
      ["Mě taky / Mě také", "Мені теж"], ["Můžeme si tykat?", "Можемо перейти на «ти»?"], ["Jak se jmenujete?", "Як вас звати?"],
      ["Jmenuji se …", "Мене звати …"], ["Odkud jste?", "Звідки ви?"], ["Odkud jsi?", "Звідки ти?"], ["Jsem z Ukrajiny.", "Я з України."],
      ["Jsem z Česka.", "Я з Чехії."], ["Co to znamená?", "Що це означає?"], ["Tak to je super!", "Ну це супер!"], ["Rozumíte?", "Ви розумієте?"]
    ]},
    { g: "Люди", w: [
      ["student", "студент", "m"], ["studentka", "студентка", "f"], ["učitel", "учитель", "m"], ["učitelka", "учителька", "f"],
      ["Čech", "чех", "m"], ["Češka", "чешка", "f"], ["Ukrajinec", "українець", "m"], ["Ukrajinka", "українка", "f"],
      ["cizinec", "іноземець", "m"], ["cizinka", "іноземка", "f"], ["kamarád", "друг, товариш", "m"], ["kamarádka", "подруга", "f"],
      ["spolužák", "однокласник, одногрупник", "m"], ["spolužačka", "однокласниця, одногрупниця", "f"], ["pán", "пан", "m"], ["paní", "пані", "f"],
      ["muž", "чоловік", "m"], ["žena", "жінка", "f"]
    ]},
    { g: "Речі та поняття", w: [
      ["čaj", "чай", "m"], ["pivo", "пиво", "n"], ["čokoláda", "шоколад", "f"], ["banán", "банан", "m"], ["kuře", "курка, курча", "n"],
      ["rýže", "рис", "f"], ["zelí", "капуста", "n"], ["broskev", "персик", "f"], ["kafe", "кава (розм.)", "n"], ["kočka", "кішка", "f"],
      ["večer", "вечір; увечері", "m"], ["Česko", "Чехія", "n"], ["univerzita", "університет", "f"], ["počítač", "комп'ютер", "m"], ["noc", "ніч", "f"],
      ["čtení", "читання", "n"], ["adresa", "адреса", "f"], ["mobil", "мобільний телефон", "m"], ["příjmení", "прізвище", "n"],
      ["jméno", "ім'я", "n"], ["ráno", "ранок; вранці", "n"], ["učebnice", "підручник", "f"], ["věc", "річ", "f"], ["gramatika", "граматика", "f"],
      ["lekce", "урок", "f"], ["škola", "школа", "f"], ["telefon", "телефон", "m"], ["internet", "інтернет", "m"], ["problém", "проблема", "m"],
      ["papír", "папір", "m"], ["pravda", "правда", "f"], ["jazyk", "мова; язик", "m"], ["den", "день", "m"], ["moment", "момент", "m"]
    ]},
    { g: "Дієслова", w: [
      ["být", "бути"], ["mluvit", "говорити, розмовляти"], ["rozumět", "розуміти"], ["umět", "вміти; знати (мову)"],
      ["učit se", "вчитися, вчити"], ["fotit", "фотографувати"], ["kreslit", "малювати"], ["vařit", "готувати їжу, варити"],
      ["dělat", "робити"], ["zpívat", "співати"], ["ptát se", "питати"], ["odpovídat", "відповідати"], ["poslouchat", "слухати"],
      ["říkat", "казати"], ["znamenat", "означати"], ["řídit auto", "водити авто"]
    ]},
    { g: "Прислівники, мови, місце", w: [
      ["česky", "чеською"], ["anglicky", "англійською"], ["ukrajinsky", "українською"], ["rusky", "російською"],
      ["německy", "німецькою"], ["trochu", "трохи"], ["dobře", "добре"], ["ne moc dobře", "не дуже добре"], ["dnes", "сьогодні"],
      ["taky / také", "теж, також"], ["ještě", "ще"], ["už", "вже"], ["spolu", "разом"], ["jen", "тільки"],
      ["nahoře", "нагорі"], ["dole", "внизу"], ["vlevo", "ліворуч"], ["vpravo", "праворуч"], ["tady", "тут"], ["tam", "там"],
      ["doma", "вдома"], ["venku", "надворі, на вулиці"], ["a", "і, а"], ["ale", "але"], ["kde", "де"], ["kdo", "хто"], ["co", "що"]
    ]},
    { g: "Quizlet · Lekce 1", src: "quizlet", w: [
      ["nebýt", "не бути"], ["učit se česky", "вчити чеську мову"], ["papíry", "папери, документи"], ["ten", "той, цей"], ["ta", "та, ця"], ["to", "те, це"], ["ty", "ті, ці"], ["tenhle", "цей"], ["tahle", "ця"], ["tohle", "це"], ["tyhle", "ці"], ["jeden", "один"], ["jedna", "одна"], ["jedno", "одне"], ["Kdo je to?", "Хто це?"], ["Co je to?", "Що це?"], ["Kde to je?", "Де це?"], ["To je…", "Це…"], ["To jsou…", "Це… (множина)"], ["Tohle je…", "Ось це…"], ["Tohle jsou…", "Ось це… (множина)"], ["Fajn. A ty?", "Добре. А ти?"], ["Co dnes děláš?", "Що ти сьогодні робиш?"], ["Dnes jsem doma.", "Сьогодні я вдома."], ["Mluvíte anglicky?", "Ви розмовляєте англійською?"], ["nerozumím.", "Я не розумію."], ["Neumím moc dobře česky.", "Я не дуже добре володію чеською."], ["Tady mluvíme jen česky.", "Тут ми говоримо лише чеською."], ["Tak to je problém.", "Тоді це проблема."], ["Říkám to dobře?", "Я правильно це кажу?"]
    ]},
    { g: "Quizlet · Знайомство", src: "quizlet", w: [
      ["Mějte se hezky", "Гарного дня! / Всього доброго!"], ["Ještě jednou, prosím", "Ще раз, будь ласка"], ["Jak se to řekne česky?", "Як це сказати чеською?"], ["Jak se to píše?", "Як це пишеться?"], ["Mluvíte česky?", "Ви говорите чеською?"], ["díky", "Дякую (неформально)"], ["Ujde to", "Так собі"], ["špatně", "Погано"], ["ano", "Так"], ["ne", "Ні"], ["Jak se jmenuješ?", "Як тебе звати?"], ["Já jsem…", "Я…"]
    ]}
  ],
  verbs: [
    { v: "být", uk: "бути", t: "byt", f: "jsem,jsi,je,jsme,jste,jsou", n: "nejsem,nejsi,není,nejsme,nejste,nejsou" },
    { v: "mluvit", uk: "говорити", t: "im", f: "mluvím,mluvíš,mluví,mluvíme,mluvíte,mluví" },
    { v: "rozumět", uk: "розуміти", t: "im", f: "rozumím,rozumíš,rozumí,rozumíme,rozumíte,rozumí/rozumějí" },
    { v: "umět", uk: "вміти", t: "im", f: "umím,umíš,umí,umíme,umíte,umí/umějí" },
    { v: "fotit", uk: "фотографувати", t: "im", f: "fotím,fotíš,fotí,fotíme,fotíte,fotí" },
    { v: "kreslit", uk: "малювати", t: "im", f: "kreslím,kreslíš,kreslí,kreslíme,kreslíte,kreslí" },
    { v: "vařit", uk: "готувати", t: "im", f: "vařím,vaříš,vaří,vaříme,vaříte,vaří" },
    { v: "učit se", uk: "вчитися", t: "se", f: "učím se,učíš se,učí se,učíme se,učíte se,učí se" },
    { v: "dělat", uk: "робити", t: "am", f: "dělám,děláš,dělá,děláme,děláte,dělají" },
    { v: "zpívat", uk: "співати", t: "am", f: "zpívám,zpíváš,zpívá,zpíváme,zpíváte,zpívají" },
    { v: "ptát se", uk: "питати", t: "am", f: "ptám se,ptáš se,ptá se,ptáme se,ptáte se,ptají se" },
    { v: "odpovídat", uk: "відповідати", t: "am", f: "odpovídám,odpovídáš,odpovídá,odpovídáme,odpovídáte,odpovídají" },
    { v: "poslouchat", uk: "слухати", t: "am", f: "poslouchám,posloucháš,poslouchá,posloucháme,posloucháte,poslouchají" },
    { v: "říkat", uk: "казати", t: "am", f: "říkám,říkáš,říká,říkáme,říkáte,říkají" }
  ],
  drills: [
    ["byt", "___ Češi. (oni)", "Jsou", "Вони чехи."], ["byt", "___ z Česka? (vy)", "Jste", "Ви з Чехії?"], ["byt", "Kočka ___ nahoře.", "je", "Кішка нагорі."],
    ["byt", "My ___ tady.", "jsme", "Ми тут."], ["byt", "___ doma. (já)", "Jsem", "Я вдома."], ["byt", "Kde ___? (ty)", "jsi", "Де ти?"],
    ["byt", "Ty ___ Čech? (ne)", "nejsi", "Ти не чех?"], ["byt", "On ___ cizinec. (ne)", "není", "Він не іноземець."], ["byt", "Dnes ___ doma. (my, ne)", "nejsme", "Сьогодні ми не вдома."],
    ["byt", "___ tam. (já, ne)", "Nejsem", "Мене там немає."], ["byt", "Vy ___ Češi? (ne)", "nejste", "Ви не чехи?"], ["byt", "___ tady. (oni, ne)", "Nejsou", "Їх тут немає."],
    ["byt", "Ty papíry ___ vlevo.", "jsou", "Ті папери ліворуч."], ["byt", "To ___ spolužák. (ne)", "není", "Це не однокласник."], ["byt", "Ta učitelka ___ cizinka?", "je", "Та вчителька — іноземка?"],
    ["byt", "Kočky tady ___! (ne)", "nejsou", "Кішок тут немає!"], ["byt", "Ty ___ taky učitel?", "jsi", "Ти теж учитель?"], ["byt", "Ony ___ doma.", "jsou", "Вони вдома."],
    ["im", "___ česky? (vy – mluvit)", "Mluvíte", "Ви розмовляєте чеською?"], ["im", "___ kreslit? (ty – umět)", "Umíš", "Ти вмієш малювати?"], ["im", "___ anglicky. (ona – nerozumět)", "Nerozumí", "Вона не розуміє англійської."],
    ["im", "Oni dobře ___. (kreslit)", "kreslí", "Вони добре малюють."], ["im", "___ dobře? (on – vařit)", "Vaří", "Він добре готує?"], ["im", "My ___ mluvit česky. (umět)", "umíme", "Ми вміємо говорити чеською."],
    ["im", "Promiňte, ___. (já – nerozumět)", "nerozumím", "Перепрошую, я не розумію."], ["im", "Dnes ___. (my – nevařit)", "nevaříme", "Сьогодні ми не готуємо."], ["im", "Už ___ česky? (vy – umět)", "umíte", "Ви вже знаєте чеську?"],
    ["im", "Oni taky dobře ___. (fotit)", "fotí", "Вони теж добре фотографують."], ["im", "___ moc dobře. (já – nekreslit)", "Nekreslím", "Я малюю не дуже добре."], ["im", "___ česky? (ty – rozumět)", "Rozumíš", "Ти розумієш чеською?"],
    ["im", "Ona ještě ___ anglicky. (neumět)", "neumí", "Вона ще не знає англійської."], ["im", "Já ___ ukrajinsky a rusky. (mluvit)", "mluvím", "Я розмовляю українською і російською."], ["im", "Kdo dnes ___? (vařit)", "vaří", "Хто сьогодні готує?"],
    ["se", "Já ___ česky. (učit se)", "se učím", "Я вчу чеську."], ["se", "___ vařit. (my – učit se)", "Učíme se", "Ми вчимося готувати."], ["se", "Oni taky ___ česky.", "se učí", "Вони теж вчать чеську."],
    ["se", "___ kreslit. (on – učit se)", "Učí se", "Він вчиться малювати."], ["se", "Vy ___ anglicky? (učit se)", "se učíte", "Ви вчите англійську?"], ["se", "___ taky česky? (ty – učit se)", "Učíš se", "Ти теж вчиш чеську?"],
    ["se", "Oni ___ fotit. (učit se)", "se učí", "Вони вчаться фотографувати."], ["se", "Dnes ___. (já – učit se)", "se učím", "Сьогодні я вчуся."],
    ["am", "Co dnes ___? (ty – dělat)", "děláš", "Що ти сьогодні робиш?"], ["am", "Co to ___? (znamenat)", "znamená", "Що це означає?"], ["am", "Já ___. (ptát se)", "se ptám", "Я питаю."],
    ["am", "Vy ___. (odpovídat)", "odpovídáte", "Ви відповідаєте."], ["am", "___ dobře. (ona – nezpívat)", "Nezpívá", "Вона співає не дуже добре."], ["am", "Co ___ anglicky „kočka“? (znamenat)", "znamená", "Як буде англійською «kočka»?"],
    ["am", "___ to dobře? (já – říkat)", "Říkám", "Я правильно це кажу?"], ["am", "Ty ___? (neposlouchat)", "neposloucháš", "Ти не слухаєш?"], ["am", "Co ___? (oni – dělat)", "dělají", "Що вони роблять?"],
    ["am", "___ spolu. (my – poslouchat)", "Posloucháme", "Ми слухаємо разом."], ["am", "Oni ___. (ptát se)", "se ptají", "Вони питають."], ["am", "My ___. (odpovídat)", "odpovídáme", "Ми відповідаємо."],
    { t: "ukaz", q: "___ Česko", o: ["ten", "ta", "to", "ty"], a: "to", uk: "та Чехія" }, { t: "ukaz", q: "___ internet", o: ["ten", "ta", "to", "ty"], a: "ten", uk: "той інтернет" },
    { t: "ukaz", q: "___ univerzity", o: ["ten", "ta", "to", "ty"], a: "ty", uk: "ті університети" }, { t: "ukaz", q: "___ ráno", o: ["ten", "ta", "to", "ty"], a: "to", uk: "той ранок" },
    { t: "ukaz", q: "___ kočka", o: ["ten", "ta", "to", "ty"], a: "ta", uk: "та кішка" }, { t: "ukaz", q: "___ papíry", o: ["ten", "ta", "to", "ty"], a: "ty", uk: "ті папери" },
    { t: "ukaz", q: "___ příjmení", o: ["ten", "ta", "to", "ty"], a: "to", uk: "те прізвище" }, { t: "ukaz", q: "___ pravda", o: ["ten", "ta", "to", "ty"], a: "ta", uk: "та правда" },
    { t: "ukaz", q: "___ jazyky", o: ["ten", "ta", "to", "ty"], a: "ty", uk: "ті мови" }, { t: "ukaz", q: "___ noc", o: ["ten", "ta", "to", "ty"], a: "ta", uk: "та ніч" },
    { t: "ukaz", q: "___ adresa", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tahle", uk: "ця адреса" }, { t: "ukaz", q: "___ čtení", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tohle", uk: "це читання" },
    { t: "ukaz", q: "___ problémy", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tyhle", uk: "ці проблеми" }, { t: "ukaz", q: "___ papír", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tenhle", uk: "цей папір" },
    { t: "ukaz", q: "___ kafe", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tohle", uk: "ця кава" }, { t: "ukaz", q: "___ lekce", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tahle", uk: "цей урок" },
    { t: "ukaz", q: "___ spolužák", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tenhle", uk: "цей однокласник" }, { t: "ukaz", q: "___ jméno", o: ["tenhle", "tahle", "tohle", "tyhle"], a: "tohle", uk: "це ім'я" },
    { t: "ukaz", q: "___ jazyk", o: ["jeden", "jedna", "jedno"], a: "jeden", uk: "одна мова" }, { t: "ukaz", q: "___ učebnice", o: ["jeden", "jedna", "jedno"], a: "jedna", uk: "один підручник" },
    { t: "ukaz", q: "___ den", o: ["jeden", "jedna", "jedno"], a: "jeden", uk: "один день" }, { t: "ukaz", q: "___ paní", o: ["jeden", "jedna", "jedno"], a: "jedna", uk: "одна пані" },
    { t: "ukaz", q: "___ škola", o: ["jeden", "jedna", "jedno"], a: "jedna", uk: "одна школа" }, { t: "ukaz", q: "___ jméno", o: ["jeden", "jedna", "jedno"], a: "jedno", uk: "одне ім'я" },
    { t: "ukaz", q: "___ večer", o: ["jeden", "jedna", "jedno"], a: "jeden", uk: "один вечір" }, { t: "ukaz", q: "___ pivo", o: ["jeden", "jedna", "jedno"], a: "jedno", uk: "одне пиво" },
    { t: "ukaz", q: "___ je to? — To je mobil.", o: ["Kdo", "Co"], a: "Co", uk: "Що це? — Це мобільний." }, { t: "ukaz", q: "___ je to? — To je učitel.", o: ["Kdo", "Co"], a: "Kdo", uk: "Хто це? — Це вчитель." },
    ["ukaz", "Kdo je to? — To ___ já.", "jsem", "Хто це? — Це я."], ["ukaz", "To ___ my.", "jsme", "Це ми."], ["ukaz", "To ___ ty.", "jsi", "Це ти."],
    ["ukaz", "To ___ oni.", "jsou", "Це вони."], ["ukaz", "Co je to? — To ___ kočky.", "jsou", "Що це? — Це кішки."], ["ukaz", "Co je to? — To ___ počítač.", "je", "Що це? — Це комп'ютер."],
    { t: "pozdrav", q: "Ráno, formálně: ___", o: ["Dobré ráno", "Dobrou noc", "Čau"], a: "Dobré ráno", uk: "Вранці, офіційно: «Доброго ранку»." },
    { t: "pozdrav", q: "Kamarádovi: Jak se ___?", o: ["máš", "máte"], a: "máš", uk: "Другові: «Як справи?»" },
    { t: "pozdrav", q: "Paní učitelce: Jak se ___?", o: ["máš", "máte"], a: "máte", uk: "Пані вчительці: «Як ваші справи?»" },
    { t: "pozdrav", q: "Panu v obchodě, když odcházíte: ___", o: ["Na shledanou", "Čau", "Ahoj"], a: "Na shledanou", uk: "Панові в магазині, коли йдете: «До побачення»." },
    { t: "pozdrav", q: "Mluvíte s neznámým člověkem: ___, mluvíte anglicky?", o: ["Promiňte", "Promiň"], a: "Promiňte", uk: "Незнайомій людині: «Перепрошую, ви розмовляєте англійською?»" },
    { t: "pozdrav", q: "Spolužákovi: ___, jak to jde?", o: ["Ahoj", "Dobrý večer", "Na shledanou"], a: "Ahoj", uk: "Однокласникові: «Привіт, як справи?»" },
    { t: "pozdrav", q: "Večer před spaním: ___", o: ["Dobrou noc", "Dobrý den", "Dobré ráno"], a: "Dobrou noc", uk: "Увечері перед сном: «На добраніч»." },
    { t: "pozdrav", q: "„Těší mě.“ — „Mě ___.“", o: ["taky", "ano", "ne"], a: "taky", uk: "«Приємно познайомитися». — «Мені теж»." }
  ],
  sentences: [
    ["Já jsem student.", "Я студент."], ["Ty jsi učitel.", "Ти вчитель."], ["On je Ukrajinec.", "Він українець."],
    ["My jsme doma.", "Ми вдома."], ["Vy jste v Praze.", "Ви в Празі."], ["Oni jsou studenti.", "Вони студенти."],
    ["Jsem z Ukrajiny.", "Я з України."], ["Nejsem učitel, jsem student.", "Я не вчитель, я студент."],
    ["Mluvím ukrajinsky, rusky, trochu anglicky a česky.", "Я розмовляю українською, російською, трохи англійською і чеською."],
    ["Umím dobře řídit auto.", "Я добре вмію водити авто."], ["Neumím moc dobře vařit.", "Я не дуже добре вмію готувати."],
    ["Ne, neumím zpívat.", "Ні, я не вмію співати."], ["Vy mluvíte česky?", "Ви розмовляєте чеською?"],
    ["On už trochu rozumí česky.", "Він уже трохи розуміє чеську."], ["My neumíme anglicky, ale učíme se.", "Ми не знаємо англійської, але вчимося."],
    ["Ty jsi cizinec?", "Ти іноземець?"], ["Oni se učí fotit.", "Вони вчаться фотографувати."],
    ["Ona ještě neumí anglicky.", "Вона ще не знає англійської."], ["Neumím zpívat, ale umím kreslit.", "Я не вмію співати, але вмію малювати."],
    ["Promiňte, vy jste Čech?", "Перепрошую, ви чех?"], ["Umíte anglicky?", "Ви знаєте англійську?"], ["Co dnes děláte?", "Що ви сьогодні робите?"],
    ["Vy nejste z Česka?", "Ви не з Чехії?"], ["Kočka je nahoře.", "Кішка нагорі."], ["Kde je rýže? Rýže je vlevo.", "Де рис? Рис ліворуч."],
    ["Můžeme si tykat?", "Можемо перейти на «ти»?"], ["Tady mluvíme jen česky!", "Тут ми говоримо тільки чеською!"],
    ["Učím se česky.", "Я вчу чеську."], ["Co to znamená?", "Що це означає?"], ["Co je to? To je čaj.", "Що це? Це чай."],
    ["Kdo je to? To je paní Svobodová.", "Хто це? Це пані Свободова."], ["Jak se jmenujete?", "Як вас звати?"],
    ["Jmenuji se Eldar.", "Мене звати Ельдар."], ["Dnes jsem doma.", "Сьогодні я вдома."], ["Už trochu rozumím česky.", "Я вже трохи розумію чеською."],
    ["Daniela je studentka a dobře se učí.", "Даніела студентка і добре вчиться."], ["Mluví dobře anglicky, je učitelka.", "Вона добре розмовляє англійською, вона вчителька."],
    ["Jsme venku.", "Ми надворі."], ["To je ten pán.", "Це той пан."], ["Tohle je moje učebnice.", "Ось це мій підручник."]
  ],
  dialogs: [
    { title: "Formální seznámení", uk: "Офіційне знайомство", lines: [
      ["Anna", "Dobrý den, já jsem Anna. Jak se jmenujete?", "Добрий день, я Анна. Як вас звати?"],
      ["Oksana", "Dobrý den, jmenuji se Oksana. Těší mě.", "Добрий день, мене звати Оксана. Приємно познайомитися."],
      ["Anna", "Mě také. Odkud jste?", "Мені теж. Звідки ви?"],
      ["Oksana", "Jsem z Ukrajiny. A vy?", "Я з України. А ви?"],
      ["Anna", "Já jsem z Česka. Co děláte?", "Я з Чехії. Чим ви займаєтеся?"],
      ["Oksana", "Jsem učitelka. A vy?", "Я вчителька. А ви?"],
      ["Anna", "Pracuji jako kuchařka.", "Я працюю кухаркою."]
    ]},
    { title: "Neformální seznámení", uk: "Неформальне знайомство", lines: [
      ["Tomáš", "Ahoj, já jsem Tomáš. A ty?", "Привіт, я Томаш. А ти?"],
      ["Olena", "Ahoj, já jsem Olena. Těší mě.", "Привіт, я Олена. Приємно познайомитися."],
      ["Tomáš", "Mě taky. Mluvíš česky?", "Мені теж. Ти розмовляєш чеською?"],
      ["Olena", "Trochu. Učím se česky.", "Трохи. Я вчу чеську."],
      ["Tomáš", "Tak to je super!", "Ну це супер!"]
    ]},
    { title: "Jak se máš?", uk: "Як справи?", lines: [
      ["Petr", "Ahoj, jak se máš?", "Привіт, як справи?"],
      ["Eldar", "Jde to. A co ty?", "Нормально. А ти?"],
      ["Petr", "Fajn! Už trochu rozumím česky.", "Чудово! Я вже трохи розумію чеською."],
      ["Eldar", "Tak to je super! A já se učím anglicky.", "Це супер! А я вчу англійську."],
      ["Petr", "A už rozumíš?", "І вже розумієш?"],
      ["Eldar", "Jo, už taky trochu rozumím.", "Так, я теж уже трохи розумію."],
      ["Petr", "A co dnes děláš?", "А що ти сьогодні робиш?"],
      ["Eldar", "Dnes jsem doma. Učím se.", "Сьогодні я вдома. Вчуся."]
    ]}
  ]
});

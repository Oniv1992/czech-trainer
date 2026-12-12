/* Урок 3 — Co si dáte? (Czech it up! A1, 3. lekce) */
CZUK.add({
  id: "L3",
  num: 3,
  title: "Co si dáte?",
  titleUk: "Їжа і ресторан, знахідний відмінок, прикметники, mít / jíst / pít / chtít, числа до 999",
  topics: [
    { id: "akuz", title: "Знахідний відмінок (akuzativ) однини", html: `
<p>Відповідає на питання <b>koho? co?</b> (кого? що?) — як український знахідний: <i>п'ю каву</i> → <b>piju kávu</b>.</p>
<p><b>Коли:</b> після дієслів mít, mít rád, milovat, dát si, jíst, pít, chtít, hledat, objednat si, vařit, snídat, obědvat, večeřet…; після <b>jít na</b> (jdeme na oběd), <b>mít chuť na</b> (mám chuť na čokoládu), <b>mít čas na</b>.</p>
<table><tr><th>Рід</th><th>Називний</th><th>Знахідний</th></tr>
<tr><td>жін. на <b>-a</b></td><td>káv<b>a</b>, čokolád<b>a</b></td><td>káv<b>u</b>, čokolád<b>u</b></td></tr>
<tr><td>жін. на <b>-e / -ě</b></td><td>rýž<b>e</b>, cibul<b>e</b></td><td>rýž<b>i</b>, cibul<b>i</b></td></tr>
<tr><td>жін. на приголосний</td><td>broskev, věc</td><td>broskev, věc (без змін)</td></tr>
<tr><td>сер. рід</td><td>pivo, kuře, zelí</td><td>без змін</td></tr>
<tr><td>чол. неживий</td><td>čaj, banán, řízek</td><td>без змін</td></tr></table>
<p>Вказівні й числівник: <b>ten → ten, ta → tu, to → to</b>; <b>jeden → jeden, jedna → jednu, jedno → jedno</b>.<br>
<i>Dám si tu polévku a jednu kávu.</i></p>
<p>Множина: знахідний = називний: <b>Dám si knedlíky.</b></p>` },
    { id: "adj", title: "Прикметники: тверді -Ý і м'які -Í", html: `
<table><tr><th></th><th>тверді (ovocný)</th><th>м'які (domácí)</th></tr>
<tr><td>чол. (jogurt)</td><td>ovocn<b>ý</b> jogurt</td><td>domác<b>í</b> jogurt</td></tr>
<tr><td>жін. (limonáda)</td><td>ovocn<b>á</b> limonáda</td><td>domác<b>í</b> limonáda</td></tr>
<tr><td>сер. (víno)</td><td>ovocn<b>é</b> víno</td><td>domác<b>í</b> víno</td></tr>
<tr><td>мн. (knedlíky)</td><td>ovocn<b>é</b> knedlíky</td><td>domác<b>í</b> knedlíky</td></tr></table>
<p><b>Знахідний:</b> змінюється лише жін. рід твердих: <b>-á → -ou</b>: černá káva → <b>černou kávu</b>. Тверді чол./сер. і всі м'які — без змін.</p>
<p>Так само займенники: <b>jaký / který / nějaký</b> → <b>jakou / kterou / nějakou</b> polévku.</p>
<p>М'які прикметники часто на <b>-í</b>: domácí, hovězí, kuřecí, hlavní, jídelní, pikantní.</p>` },
    { id: "mit", title: "MÍT і вирази з ним", html: `
<table><tr><th>já</th><td>mám</td><th>my</th><td>máme</td></tr>
<tr><th>ty</th><td>máš</td><th>vy</th><td>máte</td></tr>
<tr><th>on/ona</th><td>má</td><th>oni</th><td>mají</td></tr></table>
<p>Заперечення: <b>nemám, nemáš…</b> Вирази (мати + знахідний):</p>
<ul><li><b>mít hlad</b> — бути голодним (Mám hlad. — Я голодний.)</li>
<li><b>mít žízeň</b> — хотіти пити</li>
<li><b>mít chuť na</b> + знах. — хотіти (з'їсти) щось: Mám chuť na pizzu.</li>
<li><b>mít čas</b> — мати час; <b>mít štěstí</b> — мати щастя, пощастило; <b>mít problém</b>; <b>mít pravdu</b> — мати рацію.</li></ul>` },
    { id: "mitrad", title: "MÍT RÁD (+ іменник) і RÁD (+ дієслово)", html: `
<p><b>mít rád + іменник</b> = любити щось / когось: <b>Mám rád guláš.</b> <b>Nemám ráda smažený sýr.</b></p>
<p><b>rád + дієслово</b> = любити щось робити: <b>Rád vařím.</b> <b>Neradi uklízíme.</b></p>
<table><tr><th></th><th>чол.</th><th>жін.</th></tr>
<tr><td>já</td><td>mám rád</td><td>mám ráda</td></tr>
<tr><td>ty</td><td>máš rád</td><td>máš ráda</td></tr>
<tr><td>on / ona</td><td>má rád</td><td>má ráda</td></tr>
<tr><td>my / vy / oni</td><td>máme / máte / mají rádi</td><td>máme / máte / mají rády</td></tr></table>
<p><b>milovat</b> = обожнювати (сильніше): <i>Miluju pizzu.</i> (miluju, miluješ, miluje…)</p>` },
    { id: "jist", title: "Неправильні: JÍST, PÍT, CHTÍT, STÁT", html: `
<table><tr><th></th><th>jíst (їсти)</th><th>pít (пити)</th><th>chtít (хотіти)</th></tr>
<tr><td>já</td><td>jím</td><td>piju</td><td>chci ❗</td></tr>
<tr><td>ty</td><td>jíš</td><td>piješ</td><td>chceš</td></tr>
<tr><td>on/ona</td><td>jí</td><td>pije</td><td>chce</td></tr>
<tr><td>my</td><td>jíme</td><td>pijeme</td><td>chceme</td></tr>
<tr><td>vy</td><td>jíte</td><td>pijete</td><td>chcete</td></tr>
<tr><td>oni</td><td>jedí ❗</td><td>pijou</td><td>chtějí ❗</td></tr></table>
<p><b>chtít</b> + знахідний (chci večeři) або + інфінітив (chci večeřet).</p>
<p><b>stát</b> = коштувати: <b>Kolik to stojí?</b> — Скільки це коштує? <b>Pivo stojí 40 korun.</b><br>
Крона: <b>jedna koruna</b> (стоїть <b>jednu korunu</b>), <b>dvě / tři / čtyři koruny</b>, <b>pět і більше korun</b> (також 21, 22… → korun).</p>` },
    { id: "dat", title: "У ресторані: DÁT SI, PROČ – PROTOŽE", html: `
<p><b>dát si</b> = взяти собі, замовити (їжу, напій): <b>dám si, dáš si, dá si, dáme si, dáte si, dají si</b>.<br>
<b>Co si dáte?</b> — Що будете? <b>Dám si guláš.</b> — Я візьму гуляш.</p>
<p>❗ <b>si</b>, як і <b>se</b>, стоїть на <b>другому місці</b>: <b>Dám si čaj.</b> / <b>Já si dám čaj.</b> / <b>Ráno si dám kávu.</b></p>
<p><b>Proč?</b> — Чому? <b>Protože…</b> — Тому що…: <i>Proč nejíš maso? — Protože jsem vegetarián.</i></p>
<p><b>jaký?</b> — який (яка якість): Jaká je ta polévka? — Dobrá. &nbsp; <b>který?</b> — котрий (вибір): Která polévka je dobrá? — Ta zeleninová.<br>
<b>nějaký</b> — якийсь; <b>každý</b> — кожен (každý den — щодня).</p>` },
    { id: "cisla", title: "Числа 0–999", html: `
<p>0 nula, 1 jedna (jeden), 2 dva (dvě), 3 tři, 4 čtyři, 5 pět, 6 šest, 7 sedm, 8 osm, 9 devět, 10 deset,<br>
11 jedenáct, 12 dvanáct, 13 třináct, 14 čtrnáct, 15 patnáct, 16 šestnáct, 17 sedmnáct, 18 osmnáct, 19 devatenáct,<br>
20 dvacet, 30 třicet, 40 čtyřicet, 50 padesát, 60 šedesát, 70 sedmdesát, 80 osmdesát, 90 devadesát,<br>
100 sto, 200 dvě stě, 300 tři sta, 400 čtyři sta, 500 pět set, 600 šest set, 700 sedm set, 800 osm set, 900 devět set.</p>
<p>Складені: <b>423 = čtyři sta dvacet tři</b>, <b>751 = sedm set padesát jedna</b>. Розмовно також «jednadvacet» (21) — тренажер приймає обидва.</p>
<p>Пастка: <b>sedm</b> [седум], <b>osm</b> [осум]; <b>pět</b> = п'ять, <b>padesát</b> = п'ятдесят.</p>` },
    { id: "pasti", title: "Пастки для україномовних", html: `
<table><tr><th>Чеською</th><th>Означає</th><th>Не плутати з</th></tr>
<tr><td>zelí</td><td>капуста</td><td>зелень (= zelenina — овочі)</td></tr>
<tr><td>ovoce</td><td>фрукти</td><td>овочі (= zelenina)</td></tr>
<tr><td>jídlo</td><td>їжа, страва</td><td>«їдло» (грубе)</td></tr>
<tr><td>čerstvý</td><td>свіжий</td><td>черствий</td></tr>
<tr><td>pozor</td><td>увага!</td><td>позор (= ostuda)</td></tr>
<tr><td>stát</td><td>коштувати; стояти</td><td>ставати</td></tr>
<tr><td>dát si</td><td>замовити, взяти собі</td><td>дати собі</td></tr>
<tr><td>hledat</td><td>шукати</td><td>глядіти</td></tr>
<tr><td>rád</td><td>люблю (робити)</td><td>радий</td></tr>
<tr><td>brzo</td><td>рано, скоро</td><td>—</td></tr>
<tr><td>večeře</td><td>вечеря</td><td>вечір (= večer)</td></tr>
<tr><td>chuť</td><td>смак; бажання (chuť na…)</td><td>чуття</td></tr></table>` }
  ],
  vocab: [
    { g: "Напої", w: [
      ["pivo", "пиво", "n"], ["desítka", "«десятка» (пиво 10°)", "f"], ["dvanáctka", "«дванадцятка» (пиво 12°)", "f"], ["malé pivo", "мале пиво"],
      ["velké pivo", "велике пиво"], ["víno", "вино", "n"], ["bílé víno", "біле вино"], ["červené víno", "червоне вино"], ["káva", "кава", "f"],
      ["čaj", "чай", "m"], ["černý čaj", "чорний чай"], ["zelený čaj", "зелений чай"], ["voda", "вода", "f"], ["mléko", "молоко", "n"],
      ["džus", "сік", "m"], ["pomerančový džus", "апельсиновий сік"], ["limonáda", "лимонад", "f"], ["nealko", "безалкогольний напій", "n"],
      ["alkohol", "алкоголь", "m"], ["pití", "напої, пиття", "n"]
    ]},
    { g: "Їжа", w: [
      ["polévka", "суп", "f"], ["guláš", "гуляш", "m"], ["knedlík", "кнедлик", "m"], ["svíčková", "свічкова (яловичина у вершковому соусі)", "f"],
      ["řízek", "шніцель, відбивна", "m"], ["smažený sýr", "смажений сир"], ["hranolky", "картопля фрі"], ["brambory", "картопля"],
      ["bramborový salát", "картопляний салат"], ["salát", "салат", "m"], ["kuře", "курка", "n"], ["kachna", "качка", "f"], ["zelí", "капуста", "n"],
      ["ryba", "риба", "f"], ["maso", "м'ясо", "n"], ["vepřové maso", "свинина"], ["hovězí maso", "яловичина"], ["koleno", "свиняча рулька", "n"],
      ["zelenina", "овочі", "f"], ["ovoce", "фрукти", "n"], ["jogurt", "йогурт", "m"], ["sýr", "сир", "m"], ["cukr", "цукор", "m"],
      ["cibule", "цибуля", "f"], ["chleba", "хліб", "m"], ["rýže", "рис", "f"], ["dort", "торт", "m"], ["dezert", "десерт", "m"],
      ["zmrzlina", "морозиво", "f"], ["omáčka", "соус", "f"], ["květák", "цвітна капуста", "m"], ["pomeranč", "апельсин", "m"], ["pizza", "піца", "f"]
    ]},
    { g: "Ресторан і місця", w: [
      ["restaurace", "ресторан", "f"], ["hospoda", "пивна, паб", "f"], ["kavárna", "кав'ярня", "f"], ["pizzerie", "піцерія", "f"],
      ["obchod", "магазин", "m"], ["jídelní lístek", "меню"], ["snídaně", "сніданок", "f"], ["oběd", "обід", "m"], ["večeře", "вечеря", "f"],
      ["jídlo", "їжа, страва", "n"], ["koruna", "крона", "f"], ["Co si dáte?", "Що будете (замовляти)?"], ["Dám si …", "Я візьму …"],
      ["Co si dáte k pití?", "Що будете пити?"], ["Máte nějaké nealko?", "У вас є щось безалкогольне?"], ["Ještě něco?", "Ще щось?"],
      ["Dobrou chuť!", "Смачного!"], ["Na zdraví!", "На здоров'я! (тост)"], ["Zaplatíme.", "Ми хочемо розрахуватися."],
      ["Dohromady, nebo zvlášť?", "Разом чи окремо?"], ["Hotově, nebo kartou?", "Готівкою чи карткою?"], ["Kolik to stojí?", "Скільки це коштує?"],
      ["To je … korun.", "З вас … крон."], ["Hned jsem tady.", "Зараз буду."], ["Tady to máte.", "Ось, будь ласка."]
    ]},
    { g: "Дієслова і вирази", w: [
      ["mít", "мати"], ["mít rád", "любити (щось)"], ["nemít rád", "не любити (щось)"], ["milovat", "обожнювати, кохати"], ["jíst", "їсти"],
      ["pít", "пити"], ["chtít", "хотіти"], ["dát si", "взяти собі, замовити"], ["stát", "коштувати"], ["zaplatit", "заплатити"],
      ["objednat si", "замовити"], ["hledat", "шукати"], ["mít hlad", "бути голодним"], ["mít žízeň", "хотіти пити"], ["mít chuť na", "хотіти (з'їсти) щось"],
      ["mít čas", "мати час"], ["mít štěstí", "мати щастя, пощастило"], ["mít pravdu", "мати рацію"], ["proč", "чому"], ["protože", "тому що, бо"]
    ]},
    { g: "Прикметники і займенники", w: [
      ["dobrý", "добрий, смачний"], ["výborný", "чудовий, дуже смачний"], ["skvělý", "чудовий, класний"], ["drahý", "дорогий"], ["levný", "дешевий"],
      ["velký", "великий"], ["malý", "малий"], ["český", "чеський"], ["oblíbený", "улюблений"], ["domácí", "домашній"], ["hlavní", "головний"],
      ["jiný", "інший"], ["bílý", "білий"], ["červený", "червоний"], ["černý", "чорний"], ["zelený", "зелений"], ["smažený", "смажений"],
      ["pečený", "печений"], ["grilovaný", "на грилі"], ["sladký", "солодкий"], ["pikantní", "гострий"], ["vegetariánský", "вегетаріанський"],
      ["hovězí", "яловичий"], ["vepřový", "свинячий"], ["kuřecí", "курячий"], ["zeleninový", "овочевий"], ["ovocný", "фруктовий"],
      ["čokoládový", "шоколадний"], ["jaký", "який (якість)"], ["který", "котрий, який (вибір)"], ["nějaký", "якийсь"], ["každý", "кожен"]
    ]}
  ],
  verbs: [
    { v: "mít", uk: "мати", t: "mit", f: "mám,máš,má,máme,máte,mají" },
    { v: "jíst", uk: "їсти", t: "jist", f: "jím,jíš,jí,jíme,jíte,jedí" },
    { v: "pít", uk: "пити", t: "jist", f: "piju/piji,piješ,pije,pijeme,pijete,pijou/pijí" },
    { v: "chtít", uk: "хотіти", t: "jist", f: "chci,chceš,chce,chceme,chcete,chtějí" },
    { v: "dát si", uk: "взяти собі", t: "dat", f: "dám si,dáš si,dá si,dáme si,dáte si,dají si" },
    { v: "milovat", uk: "обожнювати", t: "mitrad", f: "miluju/miluji,miluješ,miluje,milujeme,milujete,milujou/milují" },
    { v: "hledat", uk: "шукати", t: "akuz", f: "hledám,hledáš,hledá,hledáme,hledáte,hledají" },
    { v: "zaplatit", uk: "заплатити", t: "dat", f: "zaplatím,zaplatíš,zaplatí,zaplatíme,zaplatíte,zaplatí" }
  ],
  drills: [
    ["akuz", "Vařím ___. (maso)", "maso", "Я готую м'ясо."], ["akuz", "Nechci ___. (cukr)", "cukr", "Я не хочу цукру."], ["akuz", "Miluju ___. (zelenina)", "zeleninu", "Я обожнюю овочі."],
    ["akuz", "Jdu na ___. (pivo)", "pivo", "Я йду на пиво."], ["akuz", "Hledám ___. (cibule)", "cibuli", "Я шукаю цибулю."], ["akuz", "Dám si ___. (voda)", "vodu", "Я візьму воду."],
    ["akuz", "Dělám ___. (čaj)", "čaj", "Я роблю чай."], ["akuz", "Objednám si ___. (polévka)", "polévku", "Я замовлю суп."], ["akuz", "Večeřím ___. (guláš)", "guláš", "На вечерю я їм гуляш."],
    ["akuz", "Mám chuť na ___. (mléko)", "mléko", "Мені хочеться молока."], ["akuz", "Snídám ___. (ovoce)", "ovoce", "На сніданок я їм фрукти."], ["akuz", "Dám si ___. (jogurt)", "jogurt", "Я візьму йогурт."],
    ["akuz", "Dám si ___. (káva)", "kávu", "Я візьму каву."], ["akuz", "Prosím ___. (čokoláda)", "čokoládu", "Шоколад, будь ласка."], ["akuz", "Vařím ___. (rýže)", "rýži", "Я варю рис."],
    ["akuz", "Mám rád ___. (ryba)", "rybu", "Я люблю рибу."], ["akuz", "Chci ___. (pizza)", "pizzu", "Я хочу піцу."], ["akuz", "Jím ___. (broskev)", "broskev", "Я їм персик."],
    ["akuz", "Mám hlad, chci ___. (kuře)", "kuře", "Я голодний, хочу курку."], ["akuz", "Piju ___. (limonáda)", "limonádu", "Я п'ю лимонад."], ["akuz", "Mám chuť na ___. (zmrzlina)", "zmrzlinu", "Мені хочеться морозива."],
    ["akuz", "Dáš si ___? (svíčková)", "svíčkovou", "Ти будеш свічкову?"], ["akuz", "Nemám čas na ___. (snídaně)", "snídani", "У мене немає часу на сніданок."], ["akuz", "Jdeme na ___. (oběd)", "oběd", "Ми йдемо на обід."],
    { t: "akuz", q: "Dám si ___ rybu.", o: ["ten", "tu", "to"], a: "tu", uk: "Я візьму ту рибу." }, { t: "akuz", q: "Vařím ___ maso.", o: ["ten", "tu", "to"], a: "to", uk: "Я готую те м'ясо." },
    { t: "akuz", q: "Hledám ___ věc.", o: ["ten", "tu", "to"], a: "tu", uk: "Я шукаю ту річ." }, { t: "akuz", q: "Objednám si ___ řízek.", o: ["ten", "tu", "to"], a: "ten", uk: "Я замовлю той шніцель." },
    { t: "akuz", q: "Dám si ___ limonádu.", o: ["ten", "tu", "to"], a: "tu", uk: "Я візьму той лимонад." }, { t: "akuz", q: "Máš ___ cibuli?", o: ["ten", "tu", "to"], a: "tu", uk: "У тебе є та цибуля?" },
    { t: "akuz", q: "Prosím ___ jogurt.", o: ["jeden", "jednu", "jedno"], a: "jeden", uk: "Один йогурт, будь ласка." }, { t: "akuz", q: "Dáme si ___ pizzu.", o: ["jeden", "jednu", "jedno"], a: "jednu", uk: "Ми візьмемо одну піцу." },
    { t: "akuz", q: "Ty si dáš jen ___ knedlík?", o: ["jeden", "jednu", "jedno"], a: "jeden", uk: "Ти візьмеш тільки один кнедлик?" }, { t: "akuz", q: "Ještě ___ pivo, prosím.", o: ["jeden", "jednu", "jedno"], a: "jedno", uk: "Ще одне пиво, будь ласка." },
    { t: "akuz", q: "Prosím ___ polévku.", o: ["jeden", "jednu", "jedno"], a: "jednu", uk: "Один суп, будь ласка." }, { t: "akuz", q: "Objednáme si ___ kuře.", o: ["jeden", "jednu", "jedno"], a: "jedno", uk: "Ми замовимо одну курку." },
    ["adj", "(bílý) ___ víno", "bílé", "біле вино"], ["adj", "(hovězí) ___ polévka", "hovězí", "яловичий суп"], ["adj", "(černý) ___ káva", "černá", "чорна кава"],
    ["adj", "(velký) ___ pivo", "velké", "велике пиво"], ["adj", "(zelený) ___ čaj", "zelený", "зелений чай"], ["adj", "(vegetariánský) ___ jídlo", "vegetariánské", "вегетаріанська страва"],
    ["adj", "(jídelní) ___ lístek", "jídelní", "меню"], ["adj", "(červený) ___ víno", "červené", "червоне вино"], ["adj", "(grilovaný) ___ kuře", "grilované", "курка гриль"],
    ["adj", "(zeleninový) ___ salát", "zeleninový", "овочевий салат"], ["adj", "(český) ___ pivo", "české", "чеське пиво"], ["adj", "(drahý) ___ restaurace", "drahá", "дорогий ресторан"],
    ["adj", "(levný) ___ hospoda", "levná", "дешева пивна"], ["adj", "(domácí) ___ limonáda", "domácí", "домашній лимонад"], ["adj", "(sladký) ___ dezert", "sladký", "солодкий десерт"],
    ["adj", "Dáte si jedno mal___ pivo? (закінчення)", "é", "Будете одне мале пиво?"], ["adj", "Dám si kuřec___ salát. (закінчення)", "í", "Я візьму курячий салат."], ["adj", "Kter___ pizzu si objednáš? (закінчення)", "ou", "Яку піцу ти замовиш?"],
    ["adj", "Dáte si pečen___ brambory? (закінчення)", "é", "Будете печену картоплю?"], ["adj", "Ráno si dám čern___ kávu. (закінчення)", "ou", "Вранці я вип'ю чорну каву."], ["adj", "Dáme si domác___ limonádu. (закінчення)", "í", "Ми візьмемо домашній лимонад."],
    ["adj", "Snídám čokoládov___ dort. (закінчення)", "ý", "На сніданок я їм шоколадний торт."], ["adj", "Mám rád cibulov___ polévku. (закінчення)", "ou", "Я люблю цибулевий суп."], ["adj", "Dám si vepřov___ řízek. (закінчення)", "ý", "Я візьму свинячий шніцель."],
    ["adj", "Nemám rád smažen___ hranolky. (закінчення)", "é", "Я не люблю смажену картоплю фрі."], ["adj", "Prosím jeden pomerančov___ džus. (закінчення)", "ý", "Один апельсиновий сік, будь ласка."], ["adj", "Jak___ české jídlo máš rád? (закінчення)", "é", "Яку чеську страву ти любиш?"],
    ["adj", "Miluju hověz___ guláš. (закінчення)", "í", "Я обожнюю яловичий гуляш."], ["adj", "Hledáme nějakou levn___ hospodu. (закінчення)", "ou", "Ми шукаємо якусь дешеву пивну."], ["adj", "Chci studen___ vodu. (закінчення)", "ou", "Я хочу холодної води."],
    ["mit", "Ona ___ velkou žízeň. (mít)", "má", "Вона дуже хоче пити."], ["mit", "My dnes ___ štěstí. (ne – mít)", "nemáme", "Нам сьогодні не щастить."], ["mit", "Oni ___ jiný problém. (mít)", "mají", "У них інша проблема."],
    ["mit", "Ty ___ hlad? (mít)", "máš", "Ти голодний?"], ["mit", "Já dnes ___ čas, protože se učím. (ne – mít)", "nemám", "Сьогодні в мене немає часу, бо я вчуся."], ["mit", "Vy ___ pravdu, je to tak. (mít)", "máte", "Ви маєте рацію, це так."],
    ["mit", "On ___ chuť na zmrzlinu. (mít)", "má", "Йому хочеться морозива."], ["mit", "My ___ moc velký hlad. (ne – mít)", "nemáme", "Ми не дуже голодні."],
    ["mitrad", "Já (♂) ___ rýži. (mít rád)", "mám rád", "Я люблю рис."], ["mitrad", "Ona ___ kávu. (ne – mít ráda)", "nemá ráda", "Вона не любить каву."], ["mitrad", "My (♂♀) ___ zeleninu. (mít rádi)", "máme rádi", "Ми любимо овочі."],
    ["mitrad", "Oni ___ čokoládu. (ne – mít rádi)", "nemají rádi", "Вони не люблять шоколад."], ["mitrad", "Ty (♂) ___ mléko? (ne – mít rád)", "nemáš rád", "Ти не любиш молоко?"], ["mitrad", "Ony ___ víno. (mít rády)", "mají rády", "Вони люблять вино."],
    { t: "mitrad", q: "Já (♂) ___ spím.", o: ["rád", "mám rád"], a: "rád", uk: "Я люблю спати." }, { t: "mitrad", q: "Ty (♀) ___ květák?", o: ["ráda", "máš ráda"], a: "máš ráda", uk: "Ти любиш цвітну капусту?" },
    { t: "mitrad", q: "Vy (♂♂) ___ vaříte?", o: ["rádi", "máte rádi"], a: "rádi", uk: "Ви любите готувати?" }, { t: "mitrad", q: "My (♀♀) ___ sportujeme.", o: ["rády", "máme rády"], a: "rády", uk: "Ми любимо займатися спортом." },
    { t: "mitrad", q: "On ___ zelený čaj.", o: ["rád", "má rád"], a: "má rád", uk: "Він любить зелений чай." }, { t: "mitrad", q: "Oni ___ české pivo.", o: ["rádi", "mají rádi"], a: "mají rádi", uk: "Вони люблять чеське пиво." },
    ["jist", "Kdy (ty) ___ většinou snídani? (jíst)", "jíš", "Коли ти зазвичай снідаєш?"], ["jist", "Promiňte, já ___ vepřové maso. (ne – jíst)", "nejím", "Вибачте, я не їм свинину."], ["jist", "Oni už ___ oběd. (jíst)", "jedí", "Вони вже обідають."],
    ["jist", "Vy ___ guláš? (ne – jíst)", "nejíte", "Ви не їсте гуляш?"], ["jist", "My rádi ___ ovoce. (jíst)", "jíme", "Ми любимо їсти фрукти."], ["jist", "Ona nikdy ___ maso. (ne – jíst)", "nejí", "Вона ніколи не їсть м'яса."],
    ["jist", "Oni ___ zelený čaj. (pít)", "pijou/pijí", "Вони п'ють зелений чай."], ["jist", "Ona ___ černou kávu. (pít)", "pije", "Вона п'є чорну каву."], ["jist", "Co rád ___? (ty – pít)", "piješ", "Що ти любиш пити?"],
    ["jist", "Já ___ alkohol. (ne – pít)", "nepiju/nepiji", "Я не п'ю алкоголь."], ["jist", "Co ___? (vy – pít)", "pijete", "Що ви п'єте?"], ["jist", "My ___ limonádu. (pít)", "pijeme", "Ми п'ємо лимонад."],
    ["jist", "Ona ___ dezert. (chtít)", "chce", "Вона хоче десерт."], ["jist", "Já ___ zaplatit. (chtít)", "chci", "Я хочу заплатити."], ["jist", "Který čaj ___? (ty – chtít)", "chceš", "Який чай ти хочеш?"],
    ["jist", "Máme hlad, ___ jíst. (my – chtít)", "chceme", "Ми голодні, хочемо їсти."], ["jist", "Oni už ___ jít. (chtít)", "chtějí", "Вони вже хочуть іти."], ["jist", "___ jít taky? (vy – chtít)", "Chcete", "Ви теж хочете піти?"],
    ["jist", "Kolik to ___? (stát)", "stojí", "Скільки це коштує?"],
    { t: "jist", q: "Pivo stojí 1 ___.", o: ["korunu", "koruny", "korun"], a: "korunu", uk: "Пиво коштує 1 крону." }, { t: "jist", q: "Rohlík stojí 3 ___.", o: ["korunu", "koruny", "korun"], a: "koruny", uk: "Рогалик коштує 3 крони." },
    { t: "jist", q: "Káva stojí 65 ___.", o: ["korunu", "koruny", "korun"], a: "korun", uk: "Кава коштує 65 крон." }, { t: "jist", q: "Řízek stojí 22 ___.", o: ["korunu", "koruny", "korun"], a: "korun", uk: "Шніцель коштує 22 крони." },
    ["dat", "___ nemůžeš jít ven? (чому)", "Proč", "Чому ти не можеш вийти?"], ["dat", "Nemám čas, ___ se učím. (тому що)", "protože", "У мене немає часу, бо я вчуся."], ["dat", "Co ___ dáte? (зворотна частка)", "si", "Що ви будете?"],
    ["dat", "Já ___ dám čaj. (зворотна частка)", "si", "Я візьму чай."], ["dat", "Co si ___ k pití? (vy – dát si)", "dáte", "Що ви будете пити?"], ["dat", "Já si ___ guláš. (dát si)", "dám", "Я візьму гуляш."],
    ["dat", "My si ___ dvě piva. (dát si)", "dáme", "Ми візьмемо два пива."], ["dat", "Co si ___? (ty – dát si)", "dáš", "Що ти будеш?"],
    { t: "dat", q: "___ je ta polévka? — Ta polévka je dobrá.", o: ["Jaká", "Která"], a: "Jaká", uk: "Який той суп? — Той суп смачний." }, { t: "dat", q: "___ polévka je dobrá? — Ta zeleninová.", o: ["Jaká", "Která"], a: "Která", uk: "Котрий суп смачний? — Овочевий." },
    { t: "dat", q: "Je to ___ polévka, ale nevím jaká.", o: ["nějaká", "každá", "která"], a: "nějaká", uk: "Це якийсь суп, але не знаю який." }, { t: "dat", q: "Snídám ___ den.", o: ["každý", "nějaký", "jaký"], a: "každý", uk: "Я снідаю щодня." },
    { t: "pasti", q: "„zelí“ — це…", o: ["капуста", "зелень", "овочі"], a: "капуста" }, { t: "pasti", q: "„ovoce“ — це…", o: ["фрукти", "овочі"], a: "фрукти" },
    { t: "pasti", q: "„zelenina“ — це…", o: ["овочі", "зелень", "капуста"], a: "овочі" }, { t: "pasti", q: "„čerstvý chleba“ — це…", o: ["свіжий хліб", "черствий хліб"], a: "свіжий хліб" },
    { t: "pasti", q: "„Kolik to stojí?“ — це…", o: ["Скільки це коштує?", "Скільки це стоїть (часу)?"], a: "Скільки це коштує?" },
    { t: "pasti", q: "„Hledám kavárnu.“ — це…", o: ["Я шукаю кав'ярню.", "Я дивлюся на кав'ярню."], a: "Я шукаю кав'ярню." },
    { t: "pasti", q: "„Rád vařím.“ — це…", o: ["Я люблю готувати.", "Я радий, що готую."], a: "Я люблю готувати." },
    { t: "pasti", q: "„večeře“ — це…", o: ["вечеря", "вечір"], a: "вечеря" }
  ],
  sentences: [
    ["Co si dáte?", "Що будете замовляти?"], ["Dám si jedno pivo, prosím.", "Мені одне пиво, будь ласка."],
    ["Dám si hovězí guláš a knedlíky.", "Я візьму яловичий гуляш і кнедлики."], ["Máte nějaké nealko?", "У вас є щось безалкогольне?"],
    ["Dám si pomerančový džus.", "Я візьму апельсиновий сік."], ["Zaplatíme dohromady.", "Ми заплатимо разом."], ["Zaplatím kartou.", "Я заплачу карткою."],
    ["Kolik to stojí?", "Скільки це коштує?"], ["Pivo stojí třicet korun.", "Пиво коштує тридцять крон."], ["Mám hlad jako vlk.", "Я голодний як вовк."],
    ["Nemám čas, protože se učím.", "У мене немає часу, бо я вчуся."], ["Nedám si pivo, protože nepiju alkohol.", "Я не буду пиво, бо не п'ю алкоголь."],
    ["Mám rád české jídlo.", "Я люблю чеську їжу."], ["Nemám rád smažený sýr.", "Я не люблю смажений сир."], ["Miluju pizzu.", "Я обожнюю піцу."],
    ["Nejím maso, jsem vegetarián.", "Я не їм м'яса, я вегетаріанець."], ["Piju kávu, ale nepiju alkohol.", "Я п'ю каву, але не п'ю алкоголь."],
    ["Chci si dát polévku.", "Я хочу взяти суп."], ["Ráno si dám černou kávu.", "Вранці я вип'ю чорну каву."], ["Mám chuť na zmrzlinu.", "Мені хочеться морозива."],
    ["Tahle restaurace je drahá.", "Цей ресторан дорогий."], ["To je levná hospoda.", "Це дешева пивна."], ["Jaká je ta polévka?", "Який той суп?"],
    ["Která polévka je dobrá?", "Котрий суп смачний?"], ["Moje oblíbené jídlo je svíčková.", "Моя улюблена страва — свічкова."],
    ["Hledáme nějakou levnou hospodu.", "Ми шукаємо якусь дешеву пивну."], ["Každý den piju čaj.", "Я щодня п'ю чай."], ["Máš pravdu.", "Ти маєш рацію."],
    ["Dobrou chuť!", "Смачного!"], ["Dohromady, nebo zvlášť?", "Разом чи окремо?"], ["Hotově, nebo kartou?", "Готівкою чи карткою?"],
    ["Chcete jiné jídlo?", "Хочете іншу страву?"], ["Dáte si malé, nebo velké pivo?", "Вам мале чи велике пиво?"], ["Máme žízeň.", "Ми хочемо пити."],
    ["Smažený květák stojí sto pět korun.", "Смажена цвітна капуста коштує сто п'ять крон."], ["Dáš si kávu, nebo čaj?", "Ти будеш каву чи чай?"],
    ["Mám chuť na něco sladkého.", "Мені хочеться чогось солодкого."], ["Jdeme na oběd?", "Підемо на обід?"], ["Oni jedí doma, ale pijou v hospodě.", "Вони їдять удома, а п'ють у пивній."]
  ],
  dialogs: [
    { title: "V restauraci", uk: "У ресторані", lines: [
      ["Číšník", "Dobrý den, co si dáte?", "Добрий день, що будете?"],
      ["Host", "Dobrý den. Dám si polévku a hovězí guláš.", "Добрий день. Я візьму суп і яловичий гуляш."],
      ["Číšník", "A co si dáte k pití?", "А що будете пити?"],
      ["Host", "Máte nějaké nealko?", "У вас є щось безалкогольне?"],
      ["Číšník", "Máme pomerančový džus, domácí limonádu a vodu.", "Є апельсиновий сік, домашній лимонад і вода."],
      ["Host", "Dám si domácí limonádu, prosím.", "Я візьму домашній лимонад, будь ласка."],
      ["Číšník", "Dobrou chuť! … Dáte si ještě něco?", "Смачного! … Будете ще щось?"],
      ["Host", "Ne, děkuju. Zaplatím, prosím.", "Ні, дякую. Розрахуйте мене, будь ласка."],
      ["Číšník", "Hotově, nebo kartou?", "Готівкою чи карткою?"],
      ["Host", "Kartou.", "Карткою."],
      ["Číšník", "Je to dvě stě devadesát korun.", "З вас двісті дев'яносто крон."]
    ]},
    { title: "V hospodě", uk: "У пивній", lines: [
      ["Číšník", "Dobrý večer, co si dáte?", "Добрий вечір, що будете?"],
      ["Petr", "Dvě piva, prosím. Jednu desítku a jednu dvanáctku.", "Два пива, будь ласка. Одну десятку й одну дванадцятку."],
      ["Číšník", "Malé, nebo velké?", "Мале чи велике?"],
      ["Petr", "Velké. A máte nějaké jídlo?", "Велике. А у вас є якась їжа?"],
      ["Číšník", "Máme smažený sýr, řízek nebo koleno.", "Є смажений сир, шніцель або рулька."],
      ["Lucie", "Já nejím maso. Dám si smažený sýr a hranolky.", "Я не їм м'яса. Візьму смажений сир і картоплю фрі."],
      ["Petr", "Já mám hlad jako vlk. Dám si koleno.", "Я голодний як вовк. Візьму рульку."],
      ["Číšník", "Zaplatíte dohromady, nebo zvlášť?", "Платитимете разом чи окремо?"],
      ["Petr", "Dohromady.", "Разом."]
    ]}
  ]
});

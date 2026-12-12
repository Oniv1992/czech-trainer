/* Урок 2 — Co rádi děláte? (Czech it up! A1, 2. lekce) */
CZUK.add({
  id: "L2",
  num: 2,
  title: "Co rádi děláte?",
  titleUk: "Мій день, дієслова -uju, jít / moct / spát, rád, час і частота",
  topics: [
    { id: "uju", title: "Дієслова на -OVAT → -UJU", html: `
<p>Майже всі дієслова на <b>-ovat</b> відмінюються однаково: <b>-ovat</b> відпадає, додається <b>-uj-</b>.</p>
<table><tr><th>já</th><td>stud<b>uju</b></td><th>my</th><td>stud<b>ujeme</b></td></tr>
<tr><th>ty</th><td>stud<b>uješ</b></td><th>vy</th><td>stud<b>ujete</b></td></tr>
<tr><th>on/ona</th><td>stud<b>uje</b></td><th>oni</th><td>stud<b>ujou</b></td></tr></table>
<p>У книжній мові: <b>studuji, studují</b>. Тренажер приймає обидва варіанти.</p>
<p>Так само: <b>pracovat, cestovat, nakupovat, sportovat, tancovat, telefonovat</b>.</p>
<p>⚠️ <b>studovat</b> = навчатися у вузі / вивчати предмет; <b>učit se</b> = вчити, готуватися (Učím se slovíčka).</p>` },
    { id: "nepr", title: "Неправильні: JÍT, MOCT, MÝT SE, SPÁT", html: `
<table><tr><th></th><th>jít (йти)</th><th>moct (могти)</th><th>mýt se (митися)</th><th>spát (спати)</th></tr>
<tr><td>já</td><td>jdu</td><td>můžu</td><td>myju se</td><td>spím</td></tr>
<tr><td>ty</td><td>jdeš</td><td>můžeš</td><td>myješ se</td><td>spíš</td></tr>
<tr><td>on/ona</td><td>jde</td><td>může</td><td>myje se</td><td>spí</td></tr>
<tr><td>my</td><td>jdeme</td><td>můžeme</td><td>myjeme se</td><td>spíme</td></tr>
<tr><td>vy</td><td>jdete</td><td>můžete</td><td>myjete se</td><td>spíte</td></tr>
<tr><td>oni</td><td>jdou</td><td>můžou</td><td>myjou se</td><td>spí</td></tr></table>
<p><b>jít + куди:</b> jdu <b>domů</b> (додому), <b>ven</b> (на вулицю), <b>do práce</b> (на роботу), <b>do školy</b> (до школи).<br>
<b>jít + інфінітив:</b> jdu <b>nakupovat / spát / sportovat</b> — йду по покупки / спати / займатися спортом.</p>
<p><b>moct + інфінітив:</b> Můžeme si tykat? Dnes nemůžu jít ven. (Книжно: mohu, mohou.)</p>` },
    { id: "rad", title: "RÁD / RÁDA / RÁDI / RÁDY", html: `
<p>«Люблю щось робити» по-чеськи: <b>rád + дієслово</b>. Форма <b>rád</b> узгоджується з тим, хто говорить:</p>
<table><tr><th></th><th>однина</th><th>множина</th></tr>
<tr><td>чоловік</td><td><b>rád</b> pracuju</td><td><b>rádi</b> pracujeme (чоловіки або змішана група)</td></tr>
<tr><td>жінка</td><td><b>ráda</b> pracuju</td><td><b>rády</b> pracujeme (тільки жінки)</td></tr></table>
<p>Заперечення: <b>nerad, nerada, neradi, nerady</b> (саме дієслово без ne-): <b>Nerad uklízím.</b> — Не люблю прибирати.</p>
<p>❗ <b>se</b> на другому місці: <b>Rád se učím.</b> / <b>Já se rád učím.</b> / <b>Oni se neradi myjou.</b></p>
<p>⚠️ Пастка: укр. «радий» ≠ rád + дієслово. <i>Rád tancuju</i> = я люблю танцювати.</p>` },
    { id: "hodiny", title: "Котра година? KOLIK JE HODIN?", html: `
<table><tr><th>Число</th><th>Як сказати</th></tr>
<tr><td>1</td><td><b>Je</b> jedna (hodina).</td></tr>
<tr><td>2, 3, 4</td><td><b>Jsou</b> dvě / tři / čtyři (hodiny).</td></tr>
<tr><td>5 – 12</td><td><b>Je</b> pět … dvanáct (hodin).</td></tr>
<tr><td>13 – 23</td><td><b>Je</b> třináct … dvacet tři hodin.</td></tr>
<tr><td>0:00</td><td><b>Je</b> půlnoc.</td></tr></table>
<p>З хвилинами: 7:30 → <b>Je sedm třicet.</b> 7:05 → <b>sedm nula pět</b>. 19:00 → <b>Je sedm</b> або <b>Je devatenáct hodin</b>.</p>
<p>Числа 1–23: jedna, dvě, tři, čtyři, pět, šest, sedm, osm, devět, deset, jedenáct, dvanáct, třináct, čtrnáct, patnáct, šestnáct, sedmnáct, osmnáct, devatenáct, dvacet, dvacet jedna, dvacet dva, dvacet tři. Хвилини: třicet, čtyřicet, padesát.</p>` },
    { id: "vkolik", title: "О котрій? V KOLIK HODIN?", html: `
<p>«О котрій годині?» = <b>V kolik hodin?</b> Відповідь: прийменник <b>v / ve</b> + число.</p>
<p><b>ve</b> — перед числами, що починаються зі збігу приголосних: <b>ve dvě, ve tři, ve čtyři, ve dvanáct, ve třináct, ve čtrnáct, ve dvacet</b>.<br>
<b>v</b> — в інших випадках: <b>v jednu</b> ❗, <b>v pět, v šest, v sedm, v osm, v devět, v deset, v jedenáct, v patnáct</b>…</p>
<p>❗ Година 1: <b>v jednu</b> (не «v jedna»). Опівночі: <b>o půlnoci</b>.</p>
<p>Частини дня: <b>ráno</b> (вранці), <b>dopoledne</b> (до обіду), <b>odpoledne</b> (після обіду), <b>večer</b> (увечері), <b>v noci</b> (уночі), <b>o víkendu</b> (на вихідних).</p>` },
    { id: "casto", title: "Як часто? Подвійне заперечення", html: `
<table><tr><td><b>pořád</b></td><td>постійно, весь час</td><td>Pořád se učí.</td></tr>
<tr><td><b>většinou</b></td><td>здебільшого, зазвичай</td><td>Většinou vstávám v sedm.</td></tr>
<tr><td><b>často</b></td><td>часто</td><td>Často vstávám brzo.</td></tr>
<tr><td><b>někdy</b></td><td>іноді</td><td>Někdy jdu spát už v osm.</td></tr>
<tr><td><b>moc ne-</b></td><td>не дуже часто</td><td>Moc se neučím.</td></tr>
<tr><td><b>nikdy ne-</b></td><td>ніколи</td><td>Nikdy nevařím.</td></tr></table>
<p>❗ Як і в українській, заперечення подвійне: <b>Nikdy nevařím</b> = Ніколи не готую.</p>
<p><b>Kolikrát za týden?</b> — Скільки разів на тиждень? <b>jednou, dvakrát, třikrát, čtyřikrát za den / týden / měsíc</b>.</p>
<p><b>už</b> = вже (Už pracuju. Už nestuduju = вже не навчаюся), <b>ještě</b> = ще (Ještě studuju. Ještě nespím = ще не сплю).<br>
<b>když</b> = коли (Když jsem doma, učím se.), <b>nebo</b> = або (Studuješ, nebo pracuješ?).</p>` },
    { id: "vyslov2", title: "Вимова: DI/TI/NI — DY/TY/NY, BĚ/PĚ/VĚ/MĚ", html: `
<ul><li><b>di, ti, ni, dí, tí, ní</b> — м'яко: rádi [ráďі], tikat, oni.</li>
<li><b>dy, ty, ny</b> — твердо: rády, tykat, ony.</li>
<li>Отже <b>rádi</b> (чоловіки) і <b>rády</b> (жінки) звучать по-різному!</li>
<li><b>bě, pě, vě</b> = [бьє, пьє, вьє]: běhat, pět, věc.</li>
<li><b>dě, tě, ně</b> = [дє, тє, нє]: dělat, děkuju, tělo.</li>
<li><b>mě</b> = [мнє]: měsíc, město.</li></ul>` }
  ],
  vocab: [
    { g: "Мій день", w: [
      ["vstávat", "вставати"], ["mýt se", "митися, вмиватися"], ["snídat", "снідати"], ["obědvat", "обідати"], ["večeřet", "вечеряти"],
      ["pracovat", "працювати"], ["studovat", "навчатися (у вузі)"], ["nakupovat", "робити покупки"], ["uklízet", "прибирати"],
      ["odpočívat", "відпочивати"], ["sportovat", "займатися спортом"], ["tancovat", "танцювати"], ["cestovat", "подорожувати"],
      ["telefonovat", "телефонувати"], ["spát", "спати"], ["jít", "йти"], ["moct", "могти"], ["číst", "читати"],
      ["jít do práce", "йти на роботу"], ["jít do školy", "йти до школи"], ["jít domů", "йти додому"], ["jít ven", "вийти на вулицю, піти гуляти"],
      ["jít spát", "йти спати"], ["jít nakupovat", "йти по покупки"], ["jít na drink", "піти випити"], ["pracovat jako …", "працювати ким …"],
      ["stříhat videa", "монтувати відео"], ["opravovat telefony", "ремонтувати телефони"], ["sklad", "склад", "m"], ["práce", "робота", "f"], ["pes", "пес, собака", "m"]
    ]},
    { g: "Час", w: [
      ["Kolik je hodin?", "Котра година?"], ["V kolik hodin?", "О котрій годині?"], ["hodina", "година", "f"], ["minuta", "хвилина", "f"],
      ["týden", "тиждень", "m"], ["měsíc", "місяць", "m"], ["víkend", "вихідні", "m"], ["o víkendu", "на вихідних"],
      ["ráno", "вранці"], ["dopoledne", "до обіду, в першій половині дня"], ["odpoledne", "після обіду"], ["večer", "увечері"],
      ["v noci", "уночі"], ["půlnoc", "північ", "f"], ["o půlnoci", "опівночі"], ["brzo", "рано"], ["pozdě", "пізно"], ["přes den", "протягом дня"],
      ["potom / pak", "потім"], ["nula", "нуль"], ["jedenáct", "одинадцять"], ["dvanáct", "дванадцять"], ["patnáct", "п'ятнадцять"],
      ["dvacet", "двадцять"], ["třicet", "тридцять"], ["čtyřicet", "сорок"], ["padesát", "п'ятдесят"]
    ]},
    { g: "Частота і сполучники", w: [
      ["pořád", "постійно, весь час"], ["většinou", "здебільшого, зазвичай"], ["často", "часто"], ["někdy", "іноді"],
      ["moc ne", "не дуже (часто)"], ["nikdy", "ніколи"], ["jednou", "один раз"], ["dvakrát", "двічі"], ["třikrát", "тричі"],
      ["čtyřikrát", "чотири рази"], ["za týden", "на тиждень"], ["Kolikrát?", "Скільки разів?"], ["když", "коли, якщо"], ["nebo", "або"],
      ["rád / ráda", "люблю (робити) — чол./жін."], ["nerad / nerada", "не люблю (робити)"], ["rádi / rády", "любимо, люблять — чол.(змішані)/жін."]
    ]},
    { g: "Quizlet · Lekce 2", src: "quizlet", w: [
      ["moci", "могти"], ["hodiny", "годинник"], ["za den", "за день"], ["za měsíc", "за місяць"], ["v jednu hodinu", "о першій годині"], ["ve dvě hodiny", "о другій годині"], ["ve tři hodiny", "о третій годині"], ["ve čtyři hodiny", "о четвертій годині"], ["v pět hodin", "о п'ятій годині"], ["ven", "надвір"], ["do práce", "на роботу"], ["do školy", "до школи"], ["jít na pivo", "піти на пиво"], ["neradi / nerady", "не люблять"], ["moc", "багато / дуже"], ["zase", "знову"], ["asi", "приблизно / мабуть"], ["jako", "як, наприклад"], ["přes", "через, попри"], ["a potom", "а потім"], ["a co ty?", "а ти?"], ["tak pozdě?", "так пізно?"], ["pětkrát", "п'ять разів"], ["šestkrát", "шість разів"], ["jednou za týden", "один раз на тиждень"], ["dvakrát za týden", "двічі на тиждень"], ["online", "онлайн"], ["nepravda", "неправда", "f"], ["Jak často?", "Як часто?"], ["Můžu jít taky?", "Я теж можу піти?"]
    ]},
    { g: "Quizlet · Slovesa (дієслова)", src: "quizlet", w: [
      ["skladovat", "зберігати (речі на складі)"], ["malovat", "малювати (фарбами)"], ["stravovat se", "харчуватися"], ["produkovat / vyrábět", "виробляти"], ["opravovat / opravit", "ремонтувати / відремонтувати"], ["fungovat", "функціонувати, працювати"], ["doplňovat", "доповнювати"], ["opisovat", "списувати, переписувати"], ["jmenovat", "називати"], ["potřebovat", "потребувати"], ["sprchovat se", "приймати душ"], ["úkolovat", "давати завдання"], ["opakovat", "повторювати"], ["fotografovat", "фотографувати"], ["spěchat", "поспішати"], ["škrábat", "дряпати"], ["škrábanec", "подряпина", "m"], ["prodávat", "продавати"], ["čekat", "чекати"], ["chytat", "ловити"], ["červenat se", "червоніти"], ["chutnat", "смакувати, бути смачним"], ["dávat / dát", "давати / дати"], ["tleskat", "аплодувати"], ["naslouchat", "уважно слухати"], ["řezat / krájet", "різати / нарізати"], ["dívat se", "дивитися"], ["běhat", "бігати"], ["stříhat", "стригти, різати ножицями"], ["skákat", "стрибати"], ["loupat / oloupat", "чистити (від шкірки)"], ["chovat", "розводити, тримати (тварин)"], ["chovat se", "поводитися"], ["plavat", "плавати"], ["cítit", "відчувати"], ["myslet", "думати"], ["chodit", "ходити"], ["platit", "платити"], ["vědět", "знати"], ["letět", "летіти"], ["ležet", "лежати"], ["slavit / oslavovat", "святкувати"], ["nosit", "носити"], ["řídit", "керувати, водити (авто)"]
    ]}
  ],
  verbs: [
    { v: "studovat", uk: "навчатися", t: "uju", f: "studuju/studuji,studuješ,studuje,studujeme,studujete,studujou/studují" },
    { v: "pracovat", uk: "працювати", t: "uju", f: "pracuju/pracuji,pracuješ,pracuje,pracujeme,pracujete,pracujou/pracují" },
    { v: "cestovat", uk: "подорожувати", t: "uju", f: "cestuju/cestuji,cestuješ,cestuje,cestujeme,cestujete,cestujou/cestují" },
    { v: "nakupovat", uk: "робити покупки", t: "uju", f: "nakupuju/nakupuji,nakupuješ,nakupuje,nakupujeme,nakupujete,nakupujou/nakupují" },
    { v: "sportovat", uk: "займатися спортом", t: "uju", f: "sportuju/sportuji,sportuješ,sportuje,sportujeme,sportujete,sportujou/sportují" },
    { v: "tancovat", uk: "танцювати", t: "uju", f: "tancuju/tancuji,tancuješ,tancuje,tancujeme,tancujete,tancujou/tancují" },
    { v: "telefonovat", uk: "телефонувати", t: "uju", f: "telefonuju/telefonuji,telefonuješ,telefonuje,telefonujeme,telefonujete,telefonujou/telefonují" },
    { v: "jít", uk: "йти", t: "nepr", f: "jdu,jdeš,jde,jdeme,jdete,jdou" },
    { v: "moct", uk: "могти", t: "nepr", f: "můžu/mohu,můžeš,může,můžeme,můžete,můžou/mohou" },
    { v: "mýt se", uk: "митися", t: "nepr", f: "myju se/myji se,myješ se,myje se,myjeme se,myjete se,myjou se/myjí se" },
    { v: "spát", uk: "спати", t: "nepr", f: "spím,spíš,spí,spíme,spíte,spí" },
    { v: "snídat", uk: "снідати", t: "den", f: "snídám,snídáš,snídá,snídáme,snídáte,snídají" },
    { v: "vstávat", uk: "вставати", t: "den", f: "vstávám,vstáváš,vstává,vstáváme,vstáváte,vstávají" },
    { v: "odpočívat", uk: "відпочивати", t: "den", f: "odpočívám,odpočíváš,odpočívá,odpočíváme,odpočíváte,odpočívají" },
    { v: "večeřet", uk: "вечеряти", t: "den", f: "večeřím,večeříš,večeří,večeříme,večeříte,večeří" },
    { v: "uklízet", uk: "прибирати", t: "den", f: "uklízím,uklízíš,uklízí,uklízíme,uklízíte,uklízejí/uklízí" },
    { v: "číst", uk: "читати", t: "nepr", f: "čtu,čteš,čte,čteme,čtete,čtou" }
,
    // дієслова з набору Quizlet «Slovesa»
    { v: "skladovat", uk: "зберігати", t: "qv", f: "skladuju/skladuji,skladuješ,skladuje,skladujeme,skladujete,skladujou/skladují" },
    { v: "malovat", uk: "малювати фарбами", t: "qv", f: "maluju/maluji,maluješ,maluje,malujeme,malujete,malujou/malují" },
    { v: "stravovat se", uk: "харчуватися", t: "qv", f: "stravuju se/stravuji se,stravuješ se,stravuje se,stravujeme se,stravujete se,stravujou se/stravují se" },
    { v: "fungovat", uk: "функціонувати", t: "qv", f: "funguju/funguji,funguješ,funguje,fungujeme,fungujete,fungujou/fungují" },
    { v: "doplňovat", uk: "доповнювати", t: "qv", f: "doplňuju/doplňuji,doplňuješ,doplňuje,doplňujeme,doplňujete,doplňujou/doplňují" },
    { v: "opisovat", uk: "списувати", t: "qv", f: "opisuju/opisuji,opisuješ,opisuje,opisujeme,opisujete,opisujou/opisují" },
    { v: "jmenovat", uk: "називати", t: "qv", f: "jmenuju/jmenuji,jmenuješ,jmenuje,jmenujeme,jmenujete,jmenujou/jmenují" },
    { v: "potřebovat", uk: "потребувати", t: "qv", f: "potřebuju/potřebuji,potřebuješ,potřebuje,potřebujeme,potřebujete,potřebujou/potřebují" },
    { v: "sprchovat se", uk: "приймати душ", t: "qv", f: "sprchuju se/sprchuji se,sprchuješ se,sprchuje se,sprchujeme se,sprchujete se,sprchujou se/sprchují se" },
    { v: "opakovat", uk: "повторювати", t: "qv", f: "opakuju/opakuji,opakuješ,opakuje,opakujeme,opakujete,opakujou/opakují" },
    { v: "fotografovat", uk: "фотографувати", t: "qv", f: "fotografuju/fotografuji,fotografuješ,fotografuje,fotografujeme,fotografujete,fotografujou/fotografují" },
    { v: "spěchat", uk: "поспішати", t: "qv", f: "spěchám,spěcháš,spěchá,spěcháme,spěcháte,spěchají" },
    { v: "čekat", uk: "чекати", t: "qv", f: "čekám,čekáš,čeká,čekáme,čekáte,čekají" },
    { v: "chytat", uk: "ловити", t: "qv", f: "chytám,chytáš,chytá,chytáme,chytáte,chytají" },
    { v: "prodávat", uk: "продавати", t: "qv", f: "prodávám,prodáváš,prodává,prodáváme,prodáváte,prodávají" },
    { v: "tleskat", uk: "аплодувати", t: "qv", f: "tleskám,tleskáš,tleská,tleskáme,tleskáte,tleskají" },
    { v: "naslouchat", uk: "уважно слухати", t: "qv", f: "naslouchám,nasloucháš,naslouchá,nasloucháme,nasloucháte,naslouchají" },
    { v: "běhat", uk: "бігати", t: "qv", f: "běhám,běháš,běhá,běháme,běháte,běhají" },
    { v: "dívat se", uk: "дивитися", t: "qv", f: "dívám se,díváš se,dívá se,díváme se,díváte se,dívají se" },
    { v: "stříhat", uk: "стригти", t: "qv", f: "stříhám,stříháš,stříhá,stříháme,stříháte,stříhají" },
    { v: "cítit", uk: "відчувати", t: "qv", f: "cítím,cítíš,cítí,cítíme,cítíte,cítí" },
    { v: "myslet", uk: "думати", t: "qv", f: "myslím,myslíš,myslí,myslíme,myslíte,myslí" },
    { v: "chodit", uk: "ходити", t: "qv", f: "chodím,chodíš,chodí,chodíme,chodíte,chodí" },
    { v: "platit", uk: "платити", t: "qv", f: "platím,platíš,platí,platíme,platíte,platí" },
    { v: "letět", uk: "летіти", t: "qv", f: "letím,letíš,letí,letíme,letíte,letí" },
    { v: "ležet", uk: "лежати", t: "qv", f: "ležím,ležíš,leží,ležíme,ležíte,leží" },
    { v: "nosit", uk: "носити", t: "qv", f: "nosím,nosíš,nosí,nosíme,nosíte,nosí" },
    { v: "řídit", uk: "керувати, водити", t: "qv", f: "řídím,řídíš,řídí,řídíme,řídíte,řídí" },
    { v: "slavit", uk: "святкувати", t: "qv", f: "slavím,slavíš,slaví,slavíme,slavíte,slaví" },
    { v: "vědět", uk: "знати", t: "qv", f: "vím,víš,ví,víme,víte,vědí" }
  ],
  drills: [
    ["uju", "Vy ___? (sportovat)", "sportujete", "Ви займаєтеся спортом?"], ["uju", "My ___. (cestovat)", "cestujeme", "Ми подорожуємо."], ["uju", "Já ___. (ne – tancovat)", "netancuju/netancuji", "Я не танцюю."],
    ["uju", "Ty taky ___? (telefonovat)", "telefonuješ", "Ти теж телефонуєш?"], ["uju", "On taky ___. (nakupovat)", "nakupuje", "Він теж робить покупки."], ["uju", "Oni ___ spolu. (pracovat)", "pracujou/pracují", "Вони працюють разом."],
    ["uju", "___ často? (ty – cestovat)", "Cestuješ", "Ти часто подорожуєш?"], ["uju", "___ online? (vy – ne – nakupovat)", "Nenakupujete", "Ви не купуєте онлайн?"], ["uju", "Co ___? (ty – pracovat)", "pracuješ", "Що ти робиш на роботі?"],
    ["uju", "My rádi ___. (tancovat)", "tancujeme", "Ми любимо танцювати."], ["uju", "Já ___ jako učitel. (pracovat)", "pracuju/pracuji", "Я працюю вчителем."], ["uju", "Mia pořád ___. (telefonovat)", "telefonuje", "Міа постійно телефонує."],
    ["uju", "My ještě ___. (studovat)", "studujeme", "Ми ще навчаємося."], ["uju", "Vy často ___? (cestovat)", "cestujete", "Ви часто подорожуєте?"], ["uju", "Marek ___ dvakrát za týden. (sportovat)", "sportuje", "Марек займається спортом двічі на тиждень."],
    ["nepr", "Já ___ domů. (jít)", "jdu", "Я йду додому."], ["nepr", "Ty ___ nakupovat? (jít)", "jdeš", "Ти йдеш по покупки?"], ["nepr", "On ještě ___ spát. (ne – jít)", "nejde", "Він ще не йде спати."],
    ["nepr", "My dnes ___ ven. (ne – jít)", "nejdeme", "Сьогодні ми не йдемо гуляти."], ["nepr", "Vy už ___ do práce? (jít)", "jdete", "Ви вже йдете на роботу?"], ["nepr", "Ty ___ do školy? (ne – jít)", "nejdeš", "Ти не йдеш до школи?"],
    ["nepr", "Oni dnes ___ sportovat. (jít)", "jdou", "Сьогодні вони йдуть займатися спортом."], ["nepr", "Já ___ vařit. (jít)", "jdu", "Я йду готувати."],
    ["nepr", "O víkendu ___ spát 12 hodin. (oni – moct)", "můžou/mohou", "На вихідних вони можуть спати 12 годин."], ["nepr", "___ si tykat? (my – moct)", "Můžeme", "Можемо перейти на «ти»?"], ["nepr", "Už ___ jít taky? (já – moct)", "můžu/mohu", "Я вже теж можу йти?"],
    ["nepr", "Ne, dnes ___ jít. (ty – ne – moct)", "nemůžeš", "Ні, сьогодні ти не можеш піти."], ["nepr", "O víkendu ___ vstávat pozdě. (ona – moct)", "může", "На вихідних вона може вставати пізно."], ["nepr", "Promiňte, tady ___ zpívat. (vy – ne – moct)", "nemůžete", "Вибачте, тут ви не можете співати."],
    ["nepr", "Jdeme ven, ___ jít taky. (vy – moct)", "můžete", "Ми йдемо гуляти, ви теж можете піти."], ["nepr", "Dnes ___ jít ven, učím se. (já – ne – moct)", "nemůžu/nemohu", "Сьогодні я не можу вийти, я вчуся."],
    ["nepr", "Ty se ___ ráno? (mýt se)", "myješ", "Ти вмиваєшся вранці?"], ["nepr", "My snídáme a potom se ___. (mýt se)", "myjeme", "Ми снідаємо, а потім вмиваємося."], ["nepr", "On se ___ jen večer. (mýt se)", "myje", "Він миється тільки ввечері."],
    ["nepr", "Vy se ___ večer? (mýt se)", "myjete", "Ви миєтеся ввечері?"], ["nepr", "Já se ___ ráno. (mýt se)", "myju/myji", "Я вмиваюся вранці."],
    ["nepr", "Ona odpoledne ___. (spát)", "spí", "Вона після обіду спить."], ["nepr", "Já ___. (ne – spát)", "nespím", "Я не сплю."], ["nepr", "Ty už ___? (spát)", "spíš", "Ти вже спиш?"],
    ["nepr", "Oni ___ moc dobře. (ne – spát)", "nespí", "Вони сплять не дуже добре."], ["nepr", "My většinou ___ osm hodin. (spát)", "spíme", "Ми зазвичай спимо вісім годин."], ["nepr", "Vy ještě ___? (ne – spát)", "nespíte", "Ви ще не спите?"],
    ["nepr", "Rád ___. (já – číst)", "čtu", "Я люблю читати."],
    { t: "rad", q: "On ___ tancuje. (не любить)", o: ["nerad", "nerada", "neradi", "nerady"], a: "nerad", uk: "Він не любить танцювати." },
    { t: "rad", q: "Ta studentka se ___ učí česky. (любить)", o: ["rád", "ráda", "rádi", "rády"], a: "ráda", uk: "Та студентка любить вчити чеську." },
    { t: "rad", q: "Ten učitel ___ pracuje. (любить)", o: ["rád", "ráda", "rádi", "rády"], a: "rád", uk: "Той учитель любить працювати." },
    { t: "rad", q: "Ten učitel a ta studentka ___ mluví česky. (люблять)", o: ["rád", "ráda", "rádi", "rády"], a: "rádi", uk: "Той учитель і та студентка люблять говорити чеською." },
    { t: "rad", q: "Petr a Pavel ___ vstávají brzo. (не люблять)", o: ["nerad", "nerada", "neradi", "nerady"], a: "neradi", uk: "Петр і Павел не люблять рано вставати." },
    { t: "rad", q: "Petra a Mia ___ nakupujou. (люблять)", o: ["rád", "ráda", "rádi", "rády"], a: "rády", uk: "Петра і Міа люблять робити покупки." },
    { t: "rad", q: "Kočka ___ spí. (любить)", o: ["rád", "ráda", "rádi", "rády"], a: "ráda", uk: "Кішка любить спати." },
    { t: "rad", q: "Petra a Pavla: „My ___ sportujeme.“ (не любимо)", o: ["nerad", "nerada", "neradi", "nerady"], a: "nerady", uk: "Петра і Павла: «Ми не любимо займатися спортом»." },
    { t: "rad", q: "Já jsem Petra. ___ mluvím anglicky. (люблю)", o: ["Rád", "Ráda", "Rádi", "Rády"], a: "Ráda", uk: "Я Петра. Я люблю говорити англійською." },
    { t: "rad", q: "Jsem učitel. ___ mluvím anglicky. (не люблю)", o: ["Nerad", "Nerada", "Neradi", "Nerady"], a: "Nerad", uk: "Я вчитель. Я не люблю говорити англійською." },
    { t: "rad", q: "Eldar: „___ čtu a taky se rád učím.“", o: ["Rád", "Ráda", "Rádi"], a: "Rád", uk: "Ельдар: «Я люблю читати і також люблю вчитися»." },
    { t: "rad", q: "Rád ___ učím. (порядок слів)", o: ["se", "si", "—"], a: "se", uk: "Я люблю вчитися." },
    { t: "vkolik", q: "V kolik? (2:00) → ___ dvě", o: ["v", "ve"], a: "ve", uk: "О другій." }, { t: "vkolik", q: "V kolik? (5:00) → ___ pět", o: ["v", "ve"], a: "v", uk: "О п'ятій." },
    { t: "vkolik", q: "V kolik? (13:00) → ___ třináct", o: ["v", "ve"], a: "ve", uk: "О тринадцятій." }, { t: "vkolik", q: "V kolik? (10:00) → ___ deset", o: ["v", "ve"], a: "v", uk: "О десятій." },
    { t: "vkolik", q: "V kolik? (15:00) → ___ patnáct", o: ["v", "ve"], a: "v", uk: "О п'ятнадцятій." }, { t: "vkolik", q: "V kolik? (11:00) → ___ jedenáct", o: ["v", "ve"], a: "v", uk: "Об одинадцятій." },
    { t: "vkolik", q: "V kolik? (12:00) → ___ dvanáct", o: ["v", "ve"], a: "ve", uk: "О дванадцятій." }, { t: "vkolik", q: "V kolik? (14:00) → ___ čtrnáct", o: ["v", "ve"], a: "ve", uk: "О чотирнадцятій." },
    { t: "vkolik", q: "V kolik? (3:00) → ___ tři", o: ["v", "ve"], a: "ve", uk: "О третій." }, { t: "vkolik", q: "V kolik? (1:00) → v ___", o: ["jedna", "jednu", "jeden"], a: "jednu", uk: "О першій." },
    { t: "hodiny", q: "3:00 → ___ tři hodiny.", o: ["Je", "Jsou"], a: "Jsou", uk: "Третя година." }, { t: "hodiny", q: "1:00 → Je jedna ___.", o: ["hodina", "hodiny", "hodin"], a: "hodina", uk: "Перша година." },
    { t: "hodiny", q: "8:00 → Je osm ___.", o: ["hodina", "hodiny", "hodin"], a: "hodin", uk: "Восьма година." }, { t: "hodiny", q: "4:00 → Jsou čtyři ___.", o: ["hodina", "hodiny", "hodin"], a: "hodiny", uk: "Четверта година." },
    { t: "hodiny", q: "22:00 → ___ dvacet dva hodin.", o: ["Je", "Jsou"], a: "Je", uk: "Двадцять друга година." }, { t: "hodiny", q: "0:00 → Je ___.", o: ["půlnoc", "noc", "večer"], a: "půlnoc", uk: "Північ." },
    ["casto", "___ jsem doma, učím se. (коли)", "Když", "Коли я вдома, я вчуся."], ["casto", "Studuješ, ___ pracuješ? (або)", "nebo", "Ти навчаєшся чи працюєш?"], ["casto", "___ nevařím. (ніколи)", "Nikdy", "Я ніколи не готую."],
    ["casto", "___ mluvím trochu česky. (вже)", "Už", "Я вже трохи говорю чеською."], ["casto", "___ studuju. (ще)", "Ještě", "Я ще навчаюся."], ["casto", "___ vstávám v sedm. (зазвичай)", "Většinou", "Зазвичай я встаю о сьомій."],
    ["casto", "___ sportuju. (постійно)", "Pořád", "Я постійно займаюся спортом."], ["casto", "___ jdu spát už v osm. (іноді)", "Někdy", "Іноді я лягаю спати вже о восьмій."], ["casto", "___ vstávám brzo. (часто)", "Často", "Я часто встаю рано."],
    ["casto", "Nikdy ___. (vařit)", "nevařím", "Я ніколи не готую."], ["casto", "Sportuju ___ za týden. (двічі)", "dvakrát", "Я займаюся спортом двічі на тиждень."], ["casto", "Už ___. (studovat, вже не)", "nestuduju/nestuduji", "Я вже не навчаюся."]
  ],
  sentences: [
    ["Pracuju na skladě DHL jako skladový operátor.", "Я працюю на складі DHL складським оператором."],
    ["Umím stříhat videa a řídit auto, ale neumím tancovat a zpívat.", "Я вмію монтувати відео і водити авто, але не вмію танцювати і співати."],
    ["Rád čtu a taky se rád učím, ale nerad pracuju a cestuju.", "Я люблю читати і вчитися, але не люблю працювати й подорожувати."],
    ["Marek vstává v šest třicet.", "Марек встає о шостій тридцять."], ["Myje se v šest čtyřicet pět.", "Він вмивається о шостій сорок п'ять."],
    ["Snídá v sedm hodin.", "Він снідає о сьомій годині."], ["V sedm třicet jde do práce.", "О сьомій тридцять він іде на роботу."],
    ["V osm už pracuje.", "О восьмій він уже працює."], ["V osmnáct jde nakupovat.", "О вісімнадцятій він іде по покупки."],
    ["Ve dvacet třicet odpočívá.", "О двадцятій тридцять він відпочиває."], ["Ve dvacet dva třicet už spí.", "О двадцять другій тридцять він уже спить."],
    ["Večer spolu sportujou.", "Увечері вони разом займаються спортом."], ["Večer jdou často ještě ven na drink.", "Увечері вони часто ще йдуть кудись випити."],
    ["Mirka ráno vaří.", "Мірка вранці готує."], ["Nakupuje a pak jde domů.", "Вона робить покупки, а потім іде додому."],
    ["Kolik je hodin? Je osm hodin.", "Котра година? Восьма."], ["V kolik hodin jdeš do práce?", "О котрій годині ти йдеш на роботу?"],
    ["Kolikrát za týden sportuješ?", "Скільки разів на тиждень ти займаєшся спортом?"], ["Rád tancuju.", "Я люблю танцювати."],
    ["Nerad uklízím.", "Я не люблю прибирати."], ["Většinou vstávám v šest.", "Зазвичай я встаю о шостій."], ["Nikdy nevařím.", "Я ніколи не готую."],
    ["Když je víkend, často sportuju.", "Коли вихідні, я часто займаюся спортом."], ["Dnes nemůžu jít ven, učím se.", "Сьогодні я не можу вийти, я вчуся."],
    ["Můžeme jít někdy na pivo.", "Можемо якось піти на пиво."], ["Už nestuduju, už pracuju.", "Я вже не навчаюся, я вже працюю."],
    ["Ještě nemluvím moc dobře česky.", "Я ще не дуже добре розмовляю чеською."], ["Studuješ, nebo pracuješ?", "Ти навчаєшся чи працюєш?"],
    ["Petra vstává už v šest.", "Петра встає вже о шостій."], ["Jdu spát v jednu.", "Я йду спати о першій."], ["Myju se ráno a večer.", "Я вмиваюся вранці й увечері."],
    ["O víkendu můžu spát dlouho.", "На вихідних я можу довго спати."], ["Ráda nakupuju online.", "Я (жін.) люблю купувати онлайн."],
    ["Jdeme ven, můžeš jít taky.", "Ми йдемо гуляти, ти теж можеш піти."], ["Pracuju doma, online.", "Я працюю вдома, онлайн."],
    ["Večer odpočívám.", "Увечері я відпочиваю."], ["Obědvám ve dvanáct.", "Я обідаю о дванадцятій."], ["Večeřím ve dvacet hodin.", "Я вечеряю о двадцятій годині."]
  ],
  dialogs: [
    { title: "Můj den", uk: "Мій день", lines: [
      ["Kurt", "V kolik hodin většinou vstáváš?", "О котрій ти зазвичай встаєш?"],
      ["Amy", "Většinou v sedm. Ale když je víkend, tak v devět. A ty?", "Зазвичай о сьомій. Але коли вихідні, то о дев'ятій. А ти?"],
      ["Kurt", "Já vstávám brzo, už v pět. Pracuju na skladě.", "Я встаю рано, вже о п'ятій. Я працюю на складі."],
      ["Amy", "Ty rád vstáváš tak brzo?", "Ти любиш вставати так рано?"],
      ["Kurt", "Ne, nerad. Ale večer můžu jít ven.", "Ні, не люблю. Але ввечері можу вийти погуляти."],
      ["Amy", "Jdeme dnes tancovat?", "Підемо сьогодні танцювати?"],
      ["Kurt", "Dnes nemůžu, učím se česky. Můžeme jít o víkendu.", "Сьогодні не можу, я вчу чеську. Можемо піти на вихідних."]
    ]},
    { title: "Co rádi děláte?", uk: "Що ви любите робити?", lines: [
      ["Učitel", "Co rádi děláte?", "Що ви любите робити?"],
      ["Eldar", "Rád čtu a rád se učím. Taky rád stříhám videa.", "Я люблю читати і вчитися. Також люблю монтувати відео."],
      ["Učitel", "A co neradi děláte?", "А що не любите робити?"],
      ["Eldar", "Nerad uklízím a nerad vstávám brzo.", "Не люблю прибирати і не люблю рано вставати."],
      ["Učitel", "Kolikrát za týden sportujete?", "Скільки разів на тиждень ви займаєтеся спортом?"],
      ["Eldar", "Někdy dvakrát, ale většinou jednou.", "Іноді двічі, але здебільшого один раз."]
    ]}
  ]
});

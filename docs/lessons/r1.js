/* Тексти для читання до уроку 1. Підключаються до уроку з тим самим id. */
CZUK.read("L1", [
  { id: "r1", title: "Nová studentka", uk: "Нова студентка",
    text: `Dobrý den! Jmenuji se Olena a jsem z Ukrajiny. Jsem studentka. Teď jsem v Praze a učím se česky.
Mluvím ukrajinsky, rusky a trochu anglicky. Česky ještě nemluvím moc dobře, ale už trochu rozumím.
Moje učitelka je paní Nováková. Je Češka a mluví česky, anglicky a německy. Na lekci mluvíme jen česky. Je to těžké, ale je to super!
Můj spolužák je Marek. Marek je cizinec, je z Polska. Umí dobře kreslit a fotit, ale neumí vařit. Já umím vařit, ale neumím kreslit.`,
    tr: `Добрий день! Мене звати Олена, я з України. Я студентка. Тепер я в Празі й вчу чеську.
Я розмовляю українською, російською і трохи англійською. Чеською я ще говорю не дуже добре, але вже трохи розумію.
Моя вчителька — пані Новакова. Вона чешка і розмовляє чеською, англійською та німецькою. На уроці ми говоримо тільки чеською. Це важко, але це супер!
Мій однокласник — Марек. Марек іноземець, він з Польщі. Він добре вміє малювати й фотографувати, але не вміє готувати. Я вмію готувати, але не вмію малювати.`,
    gloss: { "jmenuji": "мене звати (jmenovat se)", "teď": "тепер, зараз", "praze": "Празі (Praha)", "v": "в, у", "z": "з", "ukrajiny": "України", "moje": "моя", "můj": "мій", "nováková": "Новакова (прізвище)", "olena": "Олена", "marek": "Марек", "na": "на", "těžké": "важко, важке", "polska": "Польщі (Polsko)", "lekci": "уроці (lekce)", "je": "є (být)", "to": "це", "mluvíme": "ми говоримо", "nemluvím": "я не розмовляю", "rozumím": "я розумію", "neumí": "не вміє", "neumím": "я не вмію", "umí": "вміє", "umím": "я вмію", "učím": "вчу (učit se)", "se": "-ся (зворотна частка)" },
    q: [
      { q: "Olena je z Ukrajiny.", tf: true, a: true },
      { q: "Olena už mluví česky moc dobře.", tf: true, a: false },
      { q: "Kdo je paní Nováková?", o: ["učitelka", "studentka", "spolužačka"], a: "učitelka" },
      { q: "Odkud je Marek?", o: ["z Polska", "z Česka", "z Ukrajiny"], a: "z Polska" },
      { q: "Co umí Olena?", o: ["vařit", "kreslit", "fotit"], a: "vařit" }
    ] },
  { id: "r2", title: "Můj pokoj", uk: "Моя кімната",
    text: `Tohle je můj pokoj. Vlevo je stůl a na stole je počítač. Vpravo je okno. Nahoře je lampa a dole je koberec.
Kde je kočka? Kočka není tady, je venku. A kde je můj mobil? Mobil je tam, vedle počítače.
Tady je učebnice a tam jsou papíry. To jsou moje papíry z univerzity. Ta učebnice je česká.
Tohle kafe je moje a tohle je čaj pro kamarádku. Kamarádka je dnes taky doma. Jsme spolu doma a učíme se gramatiku.`,
    tr: `Ось це моя кімната. Ліворуч стіл, а на столі комп'ютер. Праворуч вікно. Нагорі лампа, а внизу килим.
Де кішка? Кішки тут немає, вона надворі. А де мій мобільний? Мобільний там, біля комп'ютера.
Тут підручник, а там папери. Це мої папери з університету. Той підручник чеський.
Ось ця кава моя, а ось це чай для подруги. Подруга сьогодні теж удома. Ми разом удома і вчимо граматику.`,
    gloss: { "pokoj": "кімната", "stůl": "стіл", "stole": "столі (stůl)", "okno": "вікно", "lampa": "лампа", "koberec": "килим", "vedle": "біля, поруч з", "počítače": "комп'ютера (počítač)", "univerzity": "університету (univerzita)", "česká": "чеська", "pro": "для", "kamarádku": "подругу (kamarádka)", "moje": "мої, моя", "můj": "мій", "není": "немає, не є", "jsou": "є (вони)", "jsme": "ми є", "učíme": "вчимо (učit se)", "gramatiku": "граматику", "na": "на", "z": "з", "se": "-ся (зворотна частка)", "to": "це", "ta": "та, ця" },
    q: [
      { q: "Počítač je na stole.", tf: true, a: true },
      { q: "Kočka je doma.", tf: true, a: false },
      { q: "Kde je mobil?", o: ["vedle počítače", "venku", "nahoře"], a: "vedle počítače" },
      { q: "Odkud jsou papíry?", o: ["z univerzity", "ze školy", "z Česka"], a: "z univerzity" },
      { q: "Kdo je dnes doma?", o: ["já a kamarádka", "jen kočka", "učitelka"], a: "já a kamarádka" }
    ] },
  { id: "r3", title: "Ahoj, jak se máš?", uk: "Привіт, як справи?",
    text: `Petr: Ahoj Oleno, jak se máš?
Olena: Ahoj! Mám se fajn. A ty?
Petr: Jde to. Co dnes děláš?
Olena: Dnes jsem doma. Učím se česky a vařím.
Petr: Ty umíš vařit? To je super! Já vařit neumím.
Olena: A co děláš ty?
Petr: Jsem venku s kamarádem. Fotíme Prahu.
Olena: Ty umíš dobře fotit?
Petr: Trochu. Ale kamarád fotí moc dobře, je fotograf.
Olena: Tak ahoj!
Petr: Čau!`,
    tr: `Петр: Привіт, Олено, як справи?
Олена: Привіт! У мене все класно. А в тебе?
Петр: Нормально. Що ти сьогодні робиш?
Олена: Сьогодні я вдома. Вчу чеську і готую.
Петр: Ти вмієш готувати? Це супер! Я готувати не вмію.
Олена: А що робиш ти?
Петр: Я надворі з другом. Ми фотографуємо Прагу.
Олена: Ти добре вмієш фотографувати?
Петр: Трохи. Але друг фотографує дуже добре, він фотограф.
Олена: Ну, бувай!
Петр: Бувай!`,
    gloss: { "petr": "Петр (ім'я)", "oleno": "Олено (звертання)", "olena": "Олена", "mám": "маю (mít); mám se — у мене справи", "máš": "маєш; jak se máš — як справи", "fajn": "класно, добре", "jde": "іде; jde to — нормально", "děláš": "робиш", "učím": "вчу (učit se)", "vařím": "готую", "umíš": "вмієш", "neumím": "не вмію", "s": "з", "kamarádem": "з другом (kamarád)", "fotíme": "фотографуємо", "prahu": "Прагу (Praha)", "fotí": "фотографує", "fotograf": "фотограф", "tak": "так, ну", "ale": "але", "moc": "дуже", "se": "-ся (зворотна частка)", "to": "це" },
    q: [
      { q: "Olena je dnes doma.", tf: true, a: true },
      { q: "Petr umí vařit.", tf: true, a: false },
      { q: "Co dělá Petr?", o: ["fotí Prahu", "vaří", "učí se česky"], a: "fotí Prahu" },
      { q: "Kdo fotí moc dobře?", o: ["kamarád", "Petr", "Olena"], a: "kamarád" },
      { q: "Olena se dnes učí česky.", tf: true, a: true }
    ] }
]);

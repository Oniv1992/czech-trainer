/* Тексти для читання до уроку 2 */
CZUK.read("L2", [
  { id: "r1", title: "Můj den", uk: "Мій день",
    text: `Jmenuji se Andrij. Pracuju na skladě jako operátor. Ve všední den vstávám brzo, už v pět hodin. Myju se, snídám a v šest jdu do práce.
Pracuju osm hodin. Obědvám ve dvanáct. Odpoledne ve dvě jdu domů. Doma odpočívám a potom se učím česky.
Večer často sportuju nebo jdu ven. Večeřím v sedm. Nerad uklízím, ale uklízím jednou za týden.
O víkendu nepracuju. Můžu spát dlouho, vstávám v devět nebo v deset. V sobotu jdu nakupovat a v neděli jdu někdy s kamarády na pivo. Spát jdu většinou v deset, o víkendu o půlnoci.`,
    tr: `Мене звати Андрій. Я працюю на складі оператором. У будні я встаю рано, вже о п'ятій. Вмиваюся, снідаю і о шостій іду на роботу.
Я працюю вісім годин. Обідаю о дванадцятій. Після обіду о другій іду додому. Вдома відпочиваю, а потім вчу чеську.
Увечері я часто займаюся спортом або виходжу гуляти. Вечеряю о сьомій. Я не люблю прибирати, але прибираю раз на тиждень.
На вихідних я не працюю. Можу довго спати, встаю о дев'ятій або о десятій. У суботу йду по покупки, а в неділю іноді йду з друзями на пиво. Спати лягаю здебільшого о десятій, на вихідних — опівночі.`,
    gloss: { "jmenuji": "мене звати (jmenovat se)", "andrij": "Андрій", "obědvám": "обідаю (obědvat)", "nepracuju": "не працюю", "skladě": "складі (sklad)", "jako": "як, у ролі", "operátor": "оператор", "ve": "в, у", "všední": "будній", "den": "день", "hodin": "годин", "osm": "вісім", "pět": "п'ять", "šest": "шість", "sedm": "сім", "devět": "дев'ять", "deset": "десять", "dvanáct": "дванадцять", "dvě": "дві", "do": "до, в", "práce": "роботи (práce)", "doma": "вдома", "domů": "додому", "potom": "потім", "víkendu": "вихідних (víkend)", "můžu": "можу", "dlouho": "довго", "sobotu": "суботу (sobota)", "neděli": "неділю (neděle)", "s": "з", "kamarády": "з друзями (kamarád)", "na": "на", "pivo": "пиво", "půlnoci": "опівночі (půlnoc)", "o": "о, на (про час)", "za": "за, на", "týden": "тиждень", "jednou": "один раз", "nerad": "не люблю (чол.)", "se": "-ся (зворотна частка)" },
    q: [
      { q: "V kolik hodin vstává Andrij ve všední den?", o: ["v pět", "v šest", "v devět"], a: "v pět" },
      { q: "Andrij obědvá ve dvanáct.", tf: true, a: true },
      { q: "Andrij rád uklízí.", tf: true, a: false },
      { q: "Co dělá Andrij v sobotu?", o: ["jde nakupovat", "pracuje", "jde na pivo"], a: "jde nakupovat" },
      { q: "O víkendu jde spát o půlnoci.", tf: true, a: true }
    ] },
  { id: "r2", title: "Kdo je to?", uk: "Хто це?",
    text: `To je Lucie. Lucie je studentka a studuje v Brně. Ráda tancuje a zpívá, ale nerada vstává brzo. Většinou vstává v devět. Nikdy nesnídá, jen pije kafe.
To je pan Dvořák. Je učitel a pracuje ve škole. Vstává už v šest, protože jde do práce v sedm. Rád cestuje a fotí. Nerad telefonuje.
To je Max. Max je pes. Pořád spí. Ráno spí, odpoledne spí a večer taky spí. Někdy jde ven, ale jen na deset minut. Nepracuje, nestuduje a neuklízí. Má se dobře!`,
    tr: `Це Люціє. Люціє студентка, вона навчається в Брно. Вона любить танцювати й співати, але не любить рано вставати. Здебільшого встає о дев'ятій. Вона ніколи не снідає, тільки п'є каву.
Це пан Дворжак. Він учитель і працює в школі. Встає вже о шостій, бо йде на роботу о сьомій. Він любить подорожувати й фотографувати. Не любить телефонувати.
Це Макс. Макс — пес. Він постійно спить. Вранці спить, після обіду спить і ввечері теж спить. Іноді виходить надвір, але тільки на десять хвилин. Не працює, не навчається і не прибирає. Добре йому живеться!`,
    gloss: { "lucie": "Люціє (ім'я)", "brně": "Брно (місто, у Брно)", "v": "в, у", "ráda": "любить (жін.)", "nerada": "не любить (жін.)", "rád": "любить (чол.)", "nerad": "не любить (чол.)", "nesnídá": "не снідає", "pije": "п'є (pít)", "pan": "пан", "dvořák": "Дворжак (прізвище)", "ve": "в, у", "škole": "школі (škola)", "protože": "тому що, бо", "do": "до, на", "práce": "роботи", "max": "Макс (кличка)", "pes": "пес", "spí": "спить", "ven": "надвір", "na": "на", "minut": "хвилин", "deset": "десять", "devět": "дев'ять", "šest": "шість", "sedm": "сім", "nepracuje": "не працює", "nestuduje": "не навчається", "neuklízí": "не прибирає", "má": "має; má se dobře — йому добре", "se": "-ся (зворотна частка)", "to": "це" },
    q: [
      { q: "Lucie ráda vstává brzo.", tf: true, a: false },
      { q: "Kde pracuje pan Dvořák?", o: ["ve škole", "na skladě", "doma"], a: "ve škole" },
      { q: "Co pan Dvořák nerad dělá?", o: ["telefonuje", "cestuje", "fotí"], a: "telefonuje" },
      { q: "Max pořád spí.", tf: true, a: true },
      { q: "Kdo nikdy nesnídá?", o: ["Lucie", "pan Dvořák", "Max"], a: "Lucie" }
    ] },
  { id: "r3", title: "Zpráva od Tarase", uk: "Повідомлення від Тараса",
    text: `Ahoj Kateřino,
jak se máš? Já se mám dobře. Teď mám nový rozvrh. V pondělí a ve středu chodím na lekci češtiny. Lekce je v pět hodin a končí v šest třicet.
Dvakrát za týden sportuju, většinou v úterý a ve čtvrtek. V pátek večer jdu někdy tancovat. Nakupuju jednou za týden, v sobotu.
V pondělí nikdy nevařím, protože nemám čas. Telefonuju mámě každý den.
A co ty? Kolikrát za týden sportuješ? Můžeme jít někdy spolu.
Ahoj, Taras`,
    tr: `Привіт, Катерино,
як справи? У мене все добре. Тепер у мене новий розклад. У понеділок і в середу я ходжу на урок чеської. Урок о п'ятій і закінчується о шостій тридцять.
Двічі на тиждень я займаюся спортом, здебільшого у вівторок і в четвер. У п'ятницю ввечері іноді йду танцювати. Покупки роблю раз на тиждень, у суботу.
У понеділок я ніколи не готую, бо не маю часу. Мамі телефоную щодня.
А ти? Скільки разів на тиждень ти займаєшся спортом? Можемо колись піти разом.
Бувай, Тарас`,
    gloss: { "kateřino": "Катерино (звертання)", "taras": "Тарас", "mám": "маю; mám se — у мене справи", "máš": "маєш; jak se máš — як справи", "teď": "тепер", "nový": "новий", "rozvrh": "розклад", "pondělí": "понеділок", "středu": "середу (středa)", "chodím": "ходжу", "na": "на", "lekci": "урок (lekce)", "češtiny": "чеської мови", "lekce": "урок", "pět": "п'ять", "hodin": "годин", "končí": "закінчується", "šest": "шість", "třicet": "тридцять", "úterý": "вівторок", "čtvrtek": "четвер", "ve": "в, у", "v": "в, у", "pátek": "п'ятниця", "sobotu": "суботу", "nevařím": "не готую", "protože": "тому що, бо", "nemám": "не маю", "čas": "час", "mámě": "мамі (máma)", "každý": "кожен", "den": "день", "kolikrát": "скільки разів", "sportuješ": "займаєшся спортом", "můžeme": "можемо", "jít": "піти", "za": "за, на", "týden": "тиждень", "se": "-ся (зворотна частка)" },
    q: [
      { q: "Kolikrát za týden sportuje Taras?", o: ["dvakrát", "jednou", "třikrát"], a: "dvakrát" },
      { q: "Kdy jde Taras někdy tancovat?", o: ["v pátek večer", "v pondělí ráno", "v sobotu odpoledne"], a: "v pátek večer" },
      { q: "Taras vaří v pondělí.", tf: true, a: false },
      { q: "Lekce češtiny je v pět hodin.", tf: true, a: true },
      { q: "Komu telefonuje Taras každý den?", o: ["mámě", "Kateřině", "učiteli"], a: "mámě" }
    ] }
]);

/* Telefonnotiz — данные v1.1 (15.12.2026). Источник: «Alle Information», 9 реальных тем + 18 аудиозаписей. */
const VERSION = "1.1";
const THEMEN = [
 {
  "n": 1,
  "titel": "Tischreservierung",
  "ru": "Бронь столика",
  "typ": "Buchung",
  "freq": 12,
  "text": "Nikol Meßner, Firma Karcher & Söhne. Guten Tag. Wir waren letzte Woche bei Ihnen zum Essen, und ich muss sagen, es hat hervorragend geschmeckt. Ich würde jetzt gerne ⟦einen Tisch für fünf Personen reservieren⟧. Es geht um ein Geschäftsessen für meinen Chef und vier Kunden, und zwar ⟦für Freitagabend um 19.30 Uhr⟧. Ich bestelle auch jetzt gleich das Essen: Bitte bereiten Sie für alle das Menü 1 vor. Haben Sie eigentlich einen Parkplatz für Ihre Gäste? Bitte rufen Sie mich zurück, um ⟦meine Reservierung zu bestätigen⟧. Mein Name ist Meßner, M-E-ß-N-E-R. Meine Telefonnummer lautet 0413 378 430 09.",
  "aendern": "Meßner / Herrmann / Möller · 5 / 6 / 2 Personen · Fr 19:30 / Do 18:30 / Mi 18:00 · Menü 1 / 2 / 3 / 4",
  "notiz": [
   "Tisch für 5 Pers. (Chef + 4 Kunden)",
   "Fr., 19:30 Uhr",
   "Menü 1 für alle",
   "Parkplatz für Gäste?"
  ],
  "erl": "Zurückrufen: Reservierung + Parkplatz bestätigen",
  "erl_ru": "Перезвонить: подтвердить бронь и парковку",
  "falle": "«Ich bestelle … das Essen» — слово bestellen, но всё в будущем → Buchung. «Wir waren letzte Woche bei Ihnen» — прошлое, но это комплимент, не жалоба."
 },
 {
  "n": 2,
  "titel": "Malerarbeit",
  "ru": "Покраска стен",
  "typ": "Beschwerde",
  "freq": 9,
  "text": "Guten Tag, hier ist Dr. Meyer. Wir müssen dringend etwas besprechen. Vor ein paar Tagen ⟦hatten wir vereinbart⟧, dass Ihre Firma heute unsere Praxis streicht. Wir haben extra dafür die Praxis geschlossen und alles vorbereitet. Nun höre ich, dass ⟦die Maler überhaupt nicht erschienen sind⟧. Denken Sie auch daran, weiße und grüne Farbe mitzubringen. Ich erwarte, dass die Wände bis morgen um 13 Uhr fertig gestrichen sind. Bitte rufen Sie mich ⟦umgehend⟧ zurück. Mein Name ist Meyer, M-E-Y-E-R. Nummer 0512 37 285 618.",
  "aendern": "Mayer / Meyer / Meier / Maier / Schröder · Praxis / Geschäft / Friseursalon · Farben weiß + grün / blau / rot / pink · bis morgen Mittag / 13 Uhr / Montagmittag",
  "notiz": [
   "Maler heute nicht gekommen (Praxis extra geschlossen)",
   "weiße + grüne Farbe mitbringen",
   "Wände bis morgen 13 Uhr fertig"
  ],
  "erl": "Dringend zurückrufen",
  "erl_ru": "Срочно перезвонить",
  "falle": "Договорились (прошлое) — не пришли → наша ошибка → Beschwerde."
 },
 {
  "n": 3,
  "titel": "Büromaterialien",
  "ru": "Канцтовары",
  "typ": "Beschwerde",
  "freq": 9,
  "text": "Guten Morgen, hier spricht Paul Becker von der Firma KBL. Ich rufe wegen Ihrer Lieferung an. ⟦Wir hatten letzte Woche 200 Prospekthüllen bestellt⟧. Im Paket sind ⟦nur 150⟧. Ich brauche ⟦die fehlenden Hüllen⟧ unbedingt übermorgen. Können Sie sie bitte spätestens morgen abschicken? Bitte rufen Sie mich zurück. Becker, B-E-C-K-E-R. Telefon 0175 933 797 6.",
  "aendern": "Städtler / Hoffmann / Becker / Brandt · Prospekte / Prospekthüllen / Schnellhefter / Umschläge · 180→100, 200→120 / 150, 500→400 · bis morgen / übermorgen",
  "notiz": [
   "200 Prospekthüllen bestellt, nur 150 geliefert",
   "fehlende 50 übermorgen nötig",
   "spätestens morgen abschicken"
  ],
  "erl": "Zurückrufen: Lieferung bestätigen",
  "erl_ru": "Перезвонить: подтвердить доставку",
  "falle": "ГЛАВНАЯ ЛОВУШКА: «пришлите недостающие» звучит как дозаказ. Но заказывали 200, пришло 150 → ошиблись мы → Beschwerde."
 },
 {
  "n": 4,
  "titel": "Premiumpapier",
  "ru": "Бумага премиум",
  "typ": "Angebot",
  "freq": 9,
  "text": "Guten Tag, hier spricht Walter von der Firma Groß und Co. Ich rufe wegen Ihrer Kopierpapierbestellung an. ⟦Wir haben aktuell das Premiumpapier im Angebot⟧. Sie nehmen ja immer unser Standardpapier. Kopierpapier in Premiumqualität gibt es momentan ⟦für 4,49 € pro 500 Blatt⟧. Wir können im Rahmen des Expressversands innerhalb eines Tages liefern, wenn Sie bis 18:00 Uhr bestellen. Bitte rufen Sie mich zurück und ⟦bestätigen Sie die Papiersorte⟧. Walter, W-A-L-T-E-R. 0174 113 806 6.",
  "aendern": "Kienzle / Walter / Walther / Strauß / Fröhlich · Visitenkarten / Kopierpapier · 60,99 € für 100 Stück / 16,32 € für 25 / 4,49 € oder 7,89 € pro 500 Blatt · Express 2 Tage / bis morgen / 1 Tag",
  "notiz": [
   "Angebot: Kopierpapier, Premiumqualität",
   "4,49 € / 500 Blatt",
   "Express: 1 Tag, Bestellung bis 18 Uhr"
  ],
  "erl": "Zurückrufen: Papiersorte bestätigen",
  "erl_ru": "Перезвонить: подтвердить сорт бумаги",
  "falle": "В начале слово «Bestellung» («wegen Ihrer … bestellung») — но звонит ПОСТАВЩИК и называет цену → Angebot."
 },
 {
  "n": 5,
  "titel": "Autovermietung",
  "ru": "Прокат авто",
  "typ": "Angebot",
  "freq": 8,
  "text": "Guten Tag, hier spricht Roman Schmitz von der Autovermietung Devid. ⟦Sie hatten um ein Angebot gebeten⟧. Ich hätte dieses Mal leider nur einen kleinen Wagen für Sie ⟦zum Sonderpreis von 55 Euro pro Tag⟧. Sonst haben Sie immer einen Mittelklassewagen. Sie können das Auto vollgetankt wieder abgeben, oder wir machen das kostenpflichtig für Sie. Außerdem müssen Sie mit uns die Versicherung regeln. Bitte rufen Sie mich zurück und sagen Sie mir, ⟦ob Sie das Angebot so annehmen⟧. Schmitz, S-C-H-M-I-T-Z. Telefon 0173 916 94 42.",
  "aendern": "Schmitt / Schmidt / Schmid / Schmitz · kleines Auto / Mittelklassewagen · 55 / 75 / 80 / 99 € pro Tag",
  "notiz": [
   "kleiner Wagen: 55 €/Tag (Sonderpreis)",
   "vollgetankt zurückgeben, sonst kostenpflichtig",
   "Versicherung regeln"
  ],
  "erl": "Zurückrufen: Angebot annehmen?",
  "erl_ru": "Перезвонить: принимаем ли предложение?",
  "falle": "«leider nur einen kleinen Wagen» — leider говорит фирма, не клиент → это не жалоба → Angebot."
 },
 {
  "n": 6,
  "titel": "Wasser + Saft",
  "ru": "Вода и сок",
  "typ": "Beschwerde",
  "freq": 2,
  "text": "Stefan Wolff, Restaurant Ätna, guten Tag. ⟦Wir haben für heute Getränke … bestellt⟧, aber ⟦die Lieferung ist noch nicht da⟧, und es ist bereits 11 Uhr. Wir warten auf 50 Kästen Wasser und 15 gemischte Saftkisten. Die Sachen müssen bis spätestens 14:30 Uhr bei uns sein. Bitte schicken Sie so schnell wie möglich die Getränke oder geben Sie Bescheid, wann sie kommen. Sollte ich bis 12 Uhr nichts von Ihnen hören, kaufe ich bei einem anderen Getränkemarkt — und das war dann unser letzter Auftrag. 0162 744 642 8. Wolff, W-O-L-F-F.",
  "aendern": "Wolff / Knopper · 200 / 100 Personen · 50 Kästen Wasser + 15 Kisten Saft / 30 + 10",
  "notiz": [
   "Getränke für heute (200 Pers.) — 11 Uhr noch nicht da",
   "50 Kästen Wasser + 15 Kisten Saft",
   "spätestens 14:30 Uhr da",
   "bis 12 Uhr keine Antwort → anderer Markt, letzter Auftrag"
  ],
  "erl": "Sofort liefern + bis 12 Uhr Bescheid geben",
  "erl_ru": "Срочно доставить + до 12 сообщить",
  "falle": "Здесь «Zu erledigen» без «zurückrufen»: клиент просит доставить и сообщить."
 },
 {
  "n": 7,
  "titel": "Wein + Saft",
  "ru": "Вино и сок",
  "typ": "Beschwerde",
  "freq": 2,
  "text": "Guten Tag, hier ist Frau Günter. ⟦Leider mussten wir feststellen⟧, dass ⟦statt der 40 Kisten Rotwein nur 30⟧ Kisten angekommen sind. ⟦Statt 10 Kisten Weißwein haben wir 20 bekommen⟧. Vom Rotwein müssen Sie ⟦schnell nachliefern⟧. Vom Saft sind zwei Flaschen ⟦kaputt gegangen⟧. Bitte schicken Sie uns eine neue Rechnung für alles. Bitte rufen Sie zurück. Günter, G-Ü-N-T-E-R. 0135 821 764 9.",
  "aendern": "Günter / Guenther · Kisten / Kartons · 40→30 / 30→25 Rotwein · 10→20 / 15→30 Weißwein",
  "notiz": [
   "Rotwein: statt 40 nur 30 Kisten → schnell nachliefern",
   "Weißwein: 20 statt 10 Kisten",
   "Saft: 2 Flaschen kaputt",
   "neue Rechnung für alles"
  ],
  "erl": "Zurückrufen + Rotwein schnell nachliefern",
  "erl_ru": "Перезвонить + быстро допоставить красное",
  "falle": "Привезли БОЛЬШЕ, чем заказали, — тоже Beschwerde: любая разница «заказ ≠ поставка»."
 },
 {
  "n": 8,
  "titel": "Teller",
  "ru": "Тарелки",
  "typ": "Beschwerde",
  "freq": 2,
  "text": "Guten Tag, hier ist Frau Schweizer. Danke für die Lieferung der Geschirrsets. ⟦Leider ist ein Karton mit Tellern zerbrochen angekommen⟧: 7 Teller sind kaputt. Nächste Woche haben wir eine große Familienfeier mit über 20 Personen, deshalb brauchen wir so schnell wie möglich ⟦Ersatz⟧. Bitte rufen Sie mich zurück.",
  "aendern": "7 Teller kaputt / statt 100 nur 80 Teller / von 15 Flaschen Rotwein 8 zerbrochen · текст восстановлен по словам участников — неточный",
  "notiz": [
   "Karton Teller zerbrochen: 7 Teller kaputt",
   "nächste Woche Familienfeier (20 Pers.)",
   "Ersatz so schnell wie möglich"
  ],
  "erl": "Zurückrufen: Ersatz schnell schicken",
  "erl_ru": "Перезвонить: быстро прислать замену",
  "falle": "Начинается со «спасибо» — но дальше «Leider … zerbrochen» → Beschwerde."
 },
 {
  "n": 9,
  "titel": "Kopierer",
  "ru": "Копир",
  "typ": "Angebot",
  "freq": 2,
  "text": "Mein Name ist Anna Schulze, Firma Shell. Ich habe mir Ihren defekten Kopierer angesehen. Es gibt ein größeres Problem mit der Elektronik, das man nur in unserer Werkstatt beheben kann. ⟦Ein Austausch würde ca. 4 Wochen dauern⟧, da wir Probleme mit dem Lieferanten haben. ⟦Für eine Reparatur⟧ müssten wir ein Ersatzteil bestellen — insgesamt ca. 2 Werktage. Ein Leihgerät haben wir zurzeit leider nicht. ⟦Entscheiden Sie bitte: Austausch oder Reparatur?⟧ Rufen Sie mich bis morgen zurück. Schulze, S-C-H-U-L-Z-E. 0160 335 101 8.",
  "aendern": "Schulze / Scholtz · Austausch 3 / 4 Wochen · Reparatur 2 Werktage / 5 Tage",
  "notiz": [
   "Elektronik defekt, Reparatur nur in Werkstatt",
   "Austausch: ca. 4 Wochen (Lieferprobleme)",
   "Reparatur: Ersatzteil nötig, ca. 2 Werktage",
   "kein Leihgerät"
  ],
  "erl": "Bis morgen zurückrufen: Reparatur oder Austausch?",
  "erl_ru": "До завтра перезвонить: ремонт или замена?",
  "falle": "«defekt», «Problem», «leider» — звучит как жалоба, но звонит МАСТЕРСКАЯ и предлагает два варианта со сроками → Angebot."
 }
];
const QUIZ = [
 {
  "de": "Sie hatten um ein Angebot gebeten. Ich hätte dieses Mal leider nur einen kleinen Wagen für Sie zum Sonderpreis von 55 Euro pro Tag.",
  "typ": "Angebot",
  "warum": "Звонит прокат и называет цену. «leider» говорит фирма — это не жалоба."
 },
 {
  "de": "Wir hatten letzte Woche 200 Prospekthüllen bestellt. Im Paket sind nur 150. Ich brauche die fehlenden Hüllen unbedingt übermorgen.",
  "typ": "Beschwerde",
  "warum": "Звучит как дозаказ, но заказ ≠ поставка (200 → 150) — ошиблись мы."
 },
 {
  "de": "Ich würde gerne einen Tisch für fünf Personen reservieren. Ich bestelle auch jetzt gleich das Essen: Bitte bereiten Sie das Menü 1 vor.",
  "typ": "Buchung",
  "warum": "«bestelle» — но всё в будущем: стол на пятницу."
 },
 {
  "de": "Wir haben statt 10 Kisten Weißwein 20 bekommen.",
  "typ": "Beschwerde",
  "warum": "Привезли больше, чем заказали, — тоже ошибка поставки."
 },
 {
  "de": "Ich habe mir Ihren defekten Kopierer angesehen. Ein Austausch würde ca. 4 Wochen dauern, eine Reparatur ca. 2 Werktage. Entscheiden Sie bitte.",
  "typ": "Angebot",
  "warum": "Звонит мастерская с вариантами и сроками. «defekt» — это про прибор, не жалоба клиента."
 },
 {
  "de": "Vor ein paar Tagen hatten wir vereinbart, dass Ihre Firma heute unsere Praxis streicht. Nun höre ich, dass die Maler überhaupt nicht erschienen sind.",
  "typ": "Beschwerde",
  "warum": "Договорились (прошлое) — не пришли."
 },
 {
  "de": "Wir haben aktuell das Premiumpapier im Angebot. Sie nehmen ja immer unser Standardpapier.",
  "typ": "Angebot",
  "warum": "«im Angebot» + звонит поставщик."
 },
 {
  "de": "Leider ist ein Karton mit Tellern zerbrochen angekommen. Wir brauchen so schnell wie möglich Ersatz.",
  "typ": "Beschwerde",
  "warum": "Разбито при доставке → наша ошибка."
 },
 {
  "de": "Wir warten auf 50 Kästen Wasser. Sollte ich bis 12 Uhr nichts von Ihnen hören, kaufe ich bei einem anderen Getränkemarkt.",
  "typ": "Beschwerde",
  "warum": "Заказ не пришёл + угроза уйти к другому."
 },
 {
  "de": "Ich möchte für kommenden Donnerstagabend um 18.30 Uhr eine Tischreservierung für sechs Personen vornehmen.",
  "typ": "Buchung",
  "warum": "Будущее, стол, люди, время."
 },
 {
  "de": "Ich wollte Ihnen bezüglich Ihrer Visitenkartenbestellung ein Angebot unterbreiten.",
  "typ": "Angebot",
  "warum": "Слово «Bestellung» в начале — ловушка. «ein Angebot unterbreiten» решает."
 },
 {
  "de": "Vom Rotwein müssen Sie schnell nachliefern. Vom Saft sind zwei Flaschen kaputt gegangen.",
  "typ": "Beschwerde",
  "warum": "nachliefern = исправить недостачу, не новый заказ."
 },
 {
  "de": "Ich rufe wegen Ihrer Kopierpapierbestellung an. Wir können innerhalb eines Tages liefern, wenn Sie bis 18 Uhr bestellen.",
  "typ": "Angebot",
  "warum": "Поставщик предлагает условия: срок + «если закажете до …»."
 },
 {
  "de": "Sie können das Auto vollgetankt wieder abgeben, oder wir machen das kostenpflichtig für Sie.",
  "typ": "Angebot",
  "warum": "Условия проката — предложение фирмы."
 },
 {
  "de": "Wir waren letzte Woche bei Ihnen zum Essen, und es hat hervorragend geschmeckt. Jetzt würde ich gerne einen Tisch reservieren.",
  "typ": "Buchung",
  "warum": "Прошлое — комплимент. Просьба — на будущее."
 },
 {
  "de": "Danke für die Lieferung der Geschirrsets. Leider sind 7 Teller kaputt.",
  "typ": "Beschwerde",
  "warum": "Начало вежливое, но «Leider … kaputt» о НАШЕЙ поставке."
 },
 {
  "de": "Ein Leihgerät haben wir zurzeit leider nicht. Rufen Sie mich bis morgen zurück.",
  "typ": "Angebot",
  "warum": "«leider» от сервиса — не жалоба. Жалуется только наш клиент."
 },
 {
  "de": "Ich habe kürzlich 180 Prospekte bei Ihnen bestellt. Allerdings sind nur 100 angekommen. Bitte liefern Sie die fehlenden 80 bis morgen.",
  "typ": "Beschwerde",
  "warum": "«bestellt … allerdings nur» — недостача."
 }
];
const SIGNALE = [
 {
  "typ": "Beschwerde",
  "wer": "звонит НАШ клиент — про прошлый заказ",
  "de": [
   "wir hatten … bestellt / vereinbart",
   "nur 150 · statt 40 nur 30",
   "die fehlenden …",
   "nicht gekommen / nicht erschienen / noch nicht da",
   "kaputt · zerbrochen",
   "nachliefern · Ersatz",
   "Leider mussten wir feststellen …"
  ]
 },
 {
  "typ": "Buchung",
  "wer": "звонит клиент — хочет на БУДУЩЕЕ",
  "de": [
   "einen Tisch reservieren",
   "eine Reservierung vornehmen",
   "für 5 Personen",
   "am Freitag um 19:30 Uhr",
   "Menü 1 vorbereiten"
  ]
 },
 {
  "typ": "Angebot",
  "wer": "звонит ПОСТАВЩИК / СЕРВИС — предлагает",
  "de": [
   "Sie hatten um ein Angebot gebeten",
   "ein Angebot unterbreiten · im Angebot",
   "Preis: … pro Tag / pro 500 Blatt",
   "Austausch oder Reparatur?",
   "ob Sie das Angebot annehmen"
  ]
 }
];
const FALLEN = [
 {
  "a": "«пришлите недостающие» ≠ дозаказ",
  "b": "Заказ ≠ поставка → Beschwerde (Büromaterialien, Wein)."
 },
 {
  "a": "Привезли БОЛЬШЕ",
  "b": "Тоже Beschwerde (Weißwein 20 statt 10)."
 },
 {
  "a": "«bestellen» в звонке",
  "b": "Tischreservierung: «Ich bestelle … das Essen» → Buchung. Premiumpapier: «wegen Ihrer … bestellung» → Angebot."
 },
 {
  "a": "«leider», «defekt»",
  "b": "Говорит фирма / сервис → не жалоба (Autovermietung, Kopierer). Жалуется только НАШ клиент."
 },
 {
  "a": "«Danke …» в начале",
  "b": "Teller: дальше «Leider … zerbrochen» → Beschwerde."
 },
 {
  "a": "Bestellung в бланке",
  "b": "В 9 реальных темах — ни разу. Только Angebot / Beschwerde / Buchung."
 }
];
const WOERTER = [
 {
  "t": "Звонок: начало и конец",
  "items": [
   {
    "de": "am Apparat",
    "ru": "у телефона (Hier ist Frau Schulze am Apparat.)"
   },
   {
    "de": "buchstabieren",
    "ru": "произносить по буквам"
   },
   {
    "de": "Ich buchstabiere: …",
    "ru": "Произношу по буквам: …"
   },
   {
    "de": "Doppel-F / Doppel-N",
    "ru": "две буквы F / N подряд (Wolff, Herrmann)"
   },
   {
    "de": "erreichen (unter der Nummer …)",
    "ru": "связаться (по номеру …)"
   },
   {
    "de": "Meine Telefonnummer lautet …",
    "ru": "Мой номер телефона — …"
   },
   {
    "de": "wegen (+ G.)",
    "ru": "по поводу, из-за (Ich rufe wegen Ihrer Lieferung an.)"
   },
   {
    "de": "bezüglich (+ G.)",
    "ru": "касательно (bezüglich Ihrer Bestellung)"
   },
   {
    "de": "es geht um (+ A.)",
    "ru": "речь идёт о"
   },
   {
    "de": "es handelt sich um (+ A.)",
    "ru": "речь идёт о"
   },
   {
    "de": "klären",
    "ru": "выяснить, прояснить"
   },
   {
    "de": "besprechen",
    "ru": "обсудить"
   },
   {
    "de": "in Erfahrung bringen",
    "ru": "узнать, выяснить"
   },
   {
    "de": "die Rückmeldung, -en",
    "ru": "ответ, обратная связь"
   },
   {
    "de": "im Voraus",
    "ru": "заранее (Vielen Dank im Voraus.)"
   },
   {
    "de": "Auf Wiederhören!",
    "ru": "До свидания! (по телефону)"
   }
  ]
 },
 {
  "t": "Тип звонка (41) — 3 балла",
  "items": [
   {
    "de": "das Angebot, -e",
    "ru": "предложение (с ценой)"
   },
   {
    "de": "ein Angebot unterbreiten",
    "ru": "сделать предложение"
   },
   {
    "de": "etwas im Angebot haben",
    "ru": "продавать что-то по акции"
   },
   {
    "de": "um ein Angebot bitten",
    "ru": "запросить предложение"
   },
   {
    "de": "die Anfrage, -n",
    "ru": "запрос"
   },
   {
    "de": "die Beschwerde, -n",
    "ru": "жалоба"
   },
   {
    "de": "sich beschweren (über + A.)",
    "ru": "жаловаться (на)"
   },
   {
    "de": "feststellen",
    "ru": "обнаружить, установить (Leider mussten wir feststellen, dass …)"
   },
   {
    "de": "die Buchung, -en",
    "ru": "бронирование"
   },
   {
    "de": "buchen",
    "ru": "бронировать"
   },
   {
    "de": "reservieren",
    "ru": "бронировать (стол, номер)"
   },
   {
    "de": "die Reservierung, -en",
    "ru": "бронь"
   },
   {
    "de": "eine Reservierung vornehmen",
    "ru": "сделать бронь (официально)"
   },
   {
    "de": "die Bestellung, -en",
    "ru": "заказ (! не тип звонка — ловушка)"
   },
   {
    "de": "nachbestellen",
    "ru": "дозаказать (! в реальных вариантах — ни разу)"
   }
  ]
 },
 {
  "t": "Zu erledigen (45) — что сделать",
  "items": [
   {
    "de": "zu erledigen",
    "ru": "нужно сделать"
   },
   {
    "de": "erledigen",
    "ru": "выполнить, сделать"
   },
   {
    "de": "zurückrufen (rief zurück, hat zurückgerufen)",
    "ru": "перезвонить"
   },
   {
    "de": "der Rückruf, -e",
    "ru": "обратный звонок"
   },
   {
    "de": "um Rückruf bitten",
    "ru": "просить перезвонить"
   },
   {
    "de": "bestätigen",
    "ru": "подтвердить"
   },
   {
    "de": "die Bestätigung, -en",
    "ru": "подтверждение"
   },
   {
    "de": "annehmen (nimmt an, nahm an, hat angenommen)",
    "ru": "принять (предложение)"
   },
   {
    "de": "sich entscheiden (für + A.)",
    "ru": "решить, выбрать (что-то)"
   },
   {
    "de": "die Entscheidung, -en",
    "ru": "решение"
   },
   {
    "de": "Bescheid geben / sagen",
    "ru": "сообщить, дать знать"
   },
   {
    "de": "abschicken",
    "ru": "отправить"
   },
   {
    "de": "nachliefern",
    "ru": "допоставить (то, чего не хватило)"
   },
   {
    "de": "die Nachlieferung, -en",
    "ru": "допоставка"
   },
   {
    "de": "der Ersatz",
    "ru": "замена (вместо разбитого / сломанного)"
   },
   {
    "de": "dringend",
    "ru": "срочно"
   },
   {
    "de": "umgehend",
    "ru": "немедленно"
   },
   {
    "de": "spätestens",
    "ru": "самое позднее"
   },
   {
    "de": "bis morgen",
    "ru": "до завтра"
   }
  ]
 },
 {
  "t": "Tischreservierung — Buchung",
  "items": [
   {
    "de": "die Tischreservierung, -en",
    "ru": "бронь столика"
   },
   {
    "de": "das Geschäftsessen, -",
    "ru": "деловой обед / ужин"
   },
   {
    "de": "der Leiter, -",
    "ru": "руководитель"
   },
   {
    "de": "kommender Freitag",
    "ru": "ближайшая пятница"
   },
   {
    "de": "der Freitagabend",
    "ru": "вечер пятницы"
   },
   {
    "de": "vorbereiten",
    "ru": "подготовить (Bitte bereiten Sie das Menü 1 vor.)"
   },
   {
    "de": "bereitstellen",
    "ru": "предоставить, подготовить"
   },
   {
    "de": "der Parkplatz, ¨-e",
    "ru": "парковочное место"
   },
   {
    "de": "die Parkmöglichkeit, -en",
    "ru": "где можно припарковаться"
   },
   {
    "de": "zur Verfügung stehen",
    "ru": "быть в распоряжении, иметься"
   },
   {
    "de": "die Verfügbarkeit",
    "ru": "наличие (свободного места)"
   },
   {
    "de": "hervorragend",
    "ru": "превосходно"
   },
   {
    "de": "problemlos",
    "ru": "без проблем"
   }
  ]
 },
 {
  "t": "Malerarbeit — Beschwerde",
  "items": [
   {
    "de": "der Maler, -",
    "ru": "маляр"
   },
   {
    "de": "streichen (strich, hat gestrichen)",
    "ru": "красить (стены)"
   },
   {
    "de": "streichen lassen",
    "ru": "заказать покраску"
   },
   {
    "de": "die Wand, ¨-e",
    "ru": "стена"
   },
   {
    "de": "die Praxis, die Praxen",
    "ru": "кабинет врача"
   },
   {
    "de": "der Friseursalon, -s",
    "ru": "парикмахерская"
   },
   {
    "de": "vereinbaren",
    "ru": "договориться"
   },
   {
    "de": "verabreden",
    "ru": "договориться"
   },
   {
    "de": "erscheinen (erschien, ist erschienen)",
    "ru": "появиться, прийти"
   },
   {
    "de": "vorgehen",
    "ru": "действовать (Wie gedenken Sie vorzugehen?)"
   },
   {
    "de": "erwarten",
    "ru": "ожидать, требовать"
   },
   {
    "de": "fertig gestrichen",
    "ru": "полностью покрашен"
   },
   {
    "de": "mitbringen",
    "ru": "принести с собой"
   },
   {
    "de": "Mittag / bis morgen Mittag",
    "ru": "полдень / до завтрашнего полудня"
   }
  ]
 },
 {
  "t": "Büromaterialien — Beschwerde",
  "items": [
   {
    "de": "die Büromaterialien (Pl.)",
    "ru": "канцтовары"
   },
   {
    "de": "die Prospekthülle, -n",
    "ru": "файл-вкладыш"
   },
   {
    "de": "der Schnellhefter, -",
    "ru": "скоросшиватель"
   },
   {
    "de": "der Umschlag, ¨-e",
    "ru": "конверт"
   },
   {
    "de": "der Prospekt, -e",
    "ru": "брошюра, проспект"
   },
   {
    "de": "fehlend",
    "ru": "недостающий (die fehlenden 50 Hüllen)"
   },
   {
    "de": "insgesamt",
    "ru": "всего, в общей сложности"
   },
   {
    "de": "übermorgen",
    "ru": "послезавтра"
   },
   {
    "de": "ankommen (ist angekommen)",
    "ru": "прибыть, прийти"
   },
   {
    "de": "unbedingt",
    "ru": "обязательно"
   }
  ]
 },
 {
  "t": "Premiumpapier — Angebot",
  "items": [
   {
    "de": "das Kopierpapier",
    "ru": "бумага для копира"
   },
   {
    "de": "die Papiersorte, -n",
    "ru": "сорт бумаги"
   },
   {
    "de": "in Premiumqualität",
    "ru": "премиум-качества"
   },
   {
    "de": "das Standardpapier",
    "ru": "обычная бумага"
   },
   {
    "de": "das Blatt, ¨-er",
    "ru": "лист (pro 500 Blatt — за 500 листов)"
   },
   {
    "de": "die Visitenkarte, -n",
    "ru": "визитная карточка"
   },
   {
    "de": "der Expressversand",
    "ru": "экспресс-доставка"
   },
   {
    "de": "im Rahmen (+ G.)",
    "ru": "в рамках (im Rahmen des Expressversands)"
   },
   {
    "de": "innerhalb (+ G.)",
    "ru": "в течение (innerhalb eines Tages)"
   },
   {
    "de": "garantieren",
    "ru": "гарантировать"
   },
   {
    "de": "erhältlich",
    "ru": "в продаже"
   },
   {
    "de": "ab 16,32 €",
    "ru": "от 16,32 € (цена)"
   },
   {
    "de": "momentan / derzeit / aktuell",
    "ru": "сейчас, в данный момент"
   },
   {
    "de": "der Rabatt, -e",
    "ru": "скидка"
   },
   {
    "de": "die gewünschte Papiersorte",
    "ru": "нужный (желаемый) сорт бумаги"
   }
  ]
 },
 {
  "t": "Autovermietung — Angebot",
  "items": [
   {
    "de": "die Autovermietung",
    "ru": "прокат автомобилей"
   },
   {
    "de": "der Mittelklassewagen, -",
    "ru": "машина среднего класса"
   },
   {
    "de": "der Kleinwagen, -",
    "ru": "маленькая машина"
   },
   {
    "de": "der Sonderpreis, -e",
    "ru": "специальная цена"
   },
   {
    "de": "verfügbar",
    "ru": "в наличии, свободен"
   },
   {
    "de": "vollgetankt",
    "ru": "с полным баком"
   },
   {
    "de": "abgeben",
    "ru": "сдать (машину)"
   },
   {
    "de": "die Rückgabe",
    "ru": "возврат"
   },
   {
    "de": "kostenpflichtig",
    "ru": "платно"
   },
   {
    "de": "die Versicherung, -en",
    "ru": "страховка"
   },
   {
    "de": "regeln",
    "ru": "урегулировать, оформить"
   }
  ]
 },
 {
  "t": "Getränke — Beschwerde",
  "items": [
   {
    "de": "der Kasten, ¨-",
    "ru": "ящик (воды)"
   },
   {
    "de": "die Kiste, -n",
    "ru": "ящик"
   },
   {
    "de": "der Karton, -s",
    "ru": "коробка"
   },
   {
    "de": "gemischt",
    "ru": "смешанный, ассорти"
   },
   {
    "de": "die Veranstaltung, -en",
    "ru": "мероприятие"
   },
   {
    "de": "rechnen (mit + D.)",
    "ru": "рассчитывать (на)"
   },
   {
    "de": "der Getränkemarkt, ¨-e",
    "ru": "магазин напитков"
   },
   {
    "de": "der Auftrag, ¨-e",
    "ru": "заказ (der letzte Auftrag — последний заказ)"
   },
   {
    "de": "statt (+ G.)",
    "ru": "вместо (statt der 40 Kisten nur 30)"
   },
   {
    "de": "kaputtgehen (ist kaputtgegangen)",
    "ru": "разбиться, сломаться"
   },
   {
    "de": "die Rechnung, -en",
    "ru": "счёт"
   }
  ]
 },
 {
  "t": "Teller — Beschwerde",
  "items": [
   {
    "de": "das Geschirr",
    "ru": "посуда"
   },
   {
    "de": "das Geschirrset, -s",
    "ru": "набор посуды"
   },
   {
    "de": "der Teller, -",
    "ru": "тарелка"
   },
   {
    "de": "zerbrechen (zerbrach, ist zerbrochen)",
    "ru": "разбиться"
   },
   {
    "de": "zerbrochen",
    "ru": "разбитый"
   },
   {
    "de": "die Familienfeier, -n",
    "ru": "семейный праздник"
   },
   {
    "de": "sich bedanken (für + A.)",
    "ru": "поблагодарить (за)"
   }
  ]
 },
 {
  "t": "Kopierer — Angebot",
  "items": [
   {
    "de": "der Kopierer, -",
    "ru": "копировальный аппарат"
   },
   {
    "de": "defekt",
    "ru": "неисправный"
   },
   {
    "de": "sich etwas ansehen",
    "ru": "осмотреть что-то"
   },
   {
    "de": "die Werkstatt, ¨-en",
    "ru": "мастерская"
   },
   {
    "de": "beheben (behob, hat behoben)",
    "ru": "устранить (проблему)"
   },
   {
    "de": "vor Ort",
    "ru": "на месте"
   },
   {
    "de": "zum Laufen bringen",
    "ru": "запустить, заставить работать"
   },
   {
    "de": "der Austausch",
    "ru": "замена (на новый)"
   },
   {
    "de": "austauschen",
    "ru": "заменить"
   },
   {
    "de": "die Reparatur, -en",
    "ru": "ремонт"
   },
   {
    "de": "das Ersatzteil, -e",
    "ru": "запчасть"
   },
   {
    "de": "der Werktag, -e",
    "ru": "рабочий день"
   },
   {
    "de": "das Leihgerät, -e",
    "ru": "подменный прибор (на время)"
   },
   {
    "de": "zur Verfügung stellen",
    "ru": "предоставить"
   },
   {
    "de": "der Lieferant, -en",
    "ru": "поставщик"
   },
   {
    "de": "die Lieferschwierigkeiten (Pl.)",
    "ru": "проблемы с поставкой"
   }
  ]
 },
 {
  "t": "Сокращения в записке",
  "items": [
   {
    "de": "Pers.",
    "ru": "Personen — человек"
   },
   {
    "de": "ca.",
    "ru": "circa — примерно"
   },
   {
    "de": "Std.",
    "ru": "Stunde(n) — час(ы)"
   },
   {
    "de": "Fr. / Hr.",
    "ru": "Frau / Herr (Fr. — и «пятница»: лучше Freitag полностью)"
   },
   {
    "de": "Nr.",
    "ru": "Nummer — номер (Menü Nr. 1)"
   },
   {
    "de": "Tel.",
    "ru": "Telefon"
   },
   {
    "de": "inkl.",
    "ru": "inklusive — включая"
   },
   {
    "de": "→",
    "ru": "значит / следствие (keine Antwort → anderer Markt)"
   }
  ]
 }
];
const AUD = {
 "1": [
  {
   "id": "114261",
   "lbl": "Herr Messner · Fr 19:30, 5 Pers. · запись 06.09.24, ИИ",
   "src": "звуковая дорожка от 06.09.24 – Tischreservirung – B2 Hören und Notizen schreiben",
   "text": "Guten Tag, hier spricht Herr Messner, buchstabiert M-E-S-S-N-E-R. Ich möchte für kommenden Freitagabend, den 19.30 Uhr, eine Tischreservierung für fünf Personen vornehmen. Außerdem würde ich gerne wissen, ob für Ihre Gäste Parkmöglichkeiten zur Verfügung stehen. Es wäre ideal, wenn Sie für unsere Gruppe das Menü Nr. 1 vorbereiten könnten. Bitte bestätigen Sie mir die Reservierung sowie die Verfügbarkeit eines Parkplatzes. Sie erreichen mich unter der Telefonnummer 041-337-843-009. Vielen Dank im Voraus für Ihre Rückmeldung. Auf Wiederhören."
  },
  {
   "id": "120162",
   "lbl": "Nikol Meßner, Karcher & Söhne · запись 27.09.24",
   "src": "звуковая дорожка от 27.09.24 – 190101 notiz",
   "text": "Nikol Meßner, Firma Karcher & Söhne. Guten Tag. Wir waren letzte Woche bei Ihnen zum Essen, und ich muss sagen, es hat hervorragend geschmeckt. Derzeit würde ich jetzt gerne einen Tisch für fünf Personen reservieren. Es geht um ein Geschäftsessen für meinen Chef und vier Kunden, und zwar für Freitagabend um 19.30 Uhr. Ich bestelle auch jetzt gleich das Essen, damit dann alles problemlos funktioniert. Bitte bereiten Sie für alle das Menü 1 vor. Haben Sie eigentlich einen Parkplatz für Gäste? Bitte rufen Sie mich zurück, um meine Reservierung zu bestätigen. Mein Name ist MEßNER, M-E-ß-N- E-R. Meine Telefonnummer lautet 0413 378 430 09. Vielen Dank. Auf Wiedersehen."
  },
  {
   "id": "125035",
   "lbl": "Herr Herrmann · Do 18:30, 6 Pers. · запись 19.10.24, ИИ",
   "src": "звуковая дорожка от 19.10.24 – Herrmann",
   "text": "Guten Tag, hier spricht Herr Herrmann. Ich möchte für kommenden Donnerstagabend um 18.30 eine Tischreservierung für sechs Personen vornehmen. Es handelt sich dabei um fünf Kunden sowie mich als Leiter. Darüber hinaus würde ich gerne in Erfahrung bringen, ob für unsere Gäste Parkplätze zur Verfügung stehen. Zudem bitte ich um Bestätigung, dass das Menü 2  für uns bereitgestellt wird. Ich wäre Ihnen sehr dankbar, wenn Sie mir die Reservierung sowie die Verfügbarkeit des Parkplatzes telefonisch bestätigen könnten. Sie erreichen mich unter der Nummer 0172 439 378 6. Mein Name wird wie folgt buchstabiert H-E-RR-M-A-NN. Vielen Dank und auf Wiederhören."
  }
 ],
 "2": [
  {
   "id": "109520",
   "lbl": "Dr. Mayer · Praxis · запись 18.08.24",
   "src": "звуковая дорожка от 18.08.24 – Telefonnotiz_Mayer",
   "text": "Guten Tag. Hier spricht Dr. Mayer. Wir müssen dringend etwas klären. Wir hatten doch vor ein paar Tagen verabredet, dass Ihre Firma heute unsere Praxis streicht. Wir haben extra unsere Praxis geschlossen und alles für Sie vorbereitet. Und jetzt höre ich von meinen Mitarbeitern, dass die Maler gar nicht gekommen sind. Wie stellen Sie sich das jetzt vor? Wir haben zuletzt vor fünf Jahren streichen lassen. Da gab es solche Probleme gar nicht. Ach ja? Sie denken auch daran, dass Sie weiße und grüne Farbe mitbringen. Ich erwarte, dass bis morgen Mittag die Wände gestrichen sind. Ich bitte dringend um Rückruf. Mein Name ist Mayer. M-A-Y-E-R. Sie erreichen mich unter der Nummer 05123 72 85 618. Danke und auf Wiederhören."
  }
 ],
 "3": [
  {
   "id": "125046",
   "lbl": "Herr Städtler · 180 → 100 Prospekte · ИИ",
   "src": "звуковая дорожка от 19.10.24 – Städtler",
   "text": "Guten Tag, hier spricht Herr Städtler, buchstabiert S-T-Ä-D-T-L-E-R. Ich habe kürzlich 180 Prospekte bei Ihnen bestellt. Allerdings sind nur 100 angekommen. Ich würde darum bitten, die fehlenden 80 Prospekte bis morgen zu liefern. Bitte rufen Sie mich zurück, um die Lieferung zu bestätigen. Sie erreichen mich unter der Telefonnummer 0173 536 47 15. Vielen Dank und auf Wiederhören"
  },
  {
   "id": "125047",
   "lbl": "Herr Hoffmann · 200 → 120 Prospekte · ИИ",
   "src": "звуковая дорожка от 19.10.24 – Hoffmann",
   "text": "Guten Tag, hier spricht Herr Hoffmann, buchstabiert H-O-F-F-M-A-N-N. Ich habe kürzlich 200 Prospekte bei Ihnen bestellt, allerdings sind nur 120 angekommen. Ich würde darum bitten, die fehlenden 80 Prospekte bis morgen zu liefern. Bitte rufen Sie mich zurück, um die Lieferung zu bestätigen. Sie erreichen mich unter der Telefonnummer 0179 536 47 15. Vielen Dank und auf Wiederhören."
  },
  {
   "id": "158143",
   "lbl": "Paul Becker, KBL · 200 → 150 Prospekthüllen · 07.02.25",
   "src": "звуковая дорожка от 13.02.25 – 100221 Hören Notizen Becker",
   "text": "Guten Morgen, hier spricht Paul Becker von der Firma KBL. Ich rufe wegen Ihrer Lieferung an. Wir hatten bei Ihnen letzte Woche 200 Prospekthüllen bestellt. Wir kaufen ja oft Büromaterialien bei Ihnen ein. Gerade eben habe ich die Lieferung bekommen und habe gesehen, dass in dem Paket nur insgesamt 150 Prospekthüllen sind. Ich brauche die fehlenden Hüllen unbedingt übermorgen. Können Sie sie bitte spätestens morgen abschicken? Bitte rufen Sie mich zurück. Mein Name ist Becker. B-E-C-K-E-R. Telefon 0175 933 797 6 Ich danke Ihnen. Auf Wiederhören."
  },
  {
   "id": "158144",
   "lbl": "Eno Hofmann, Multico · 200 → 80 Prospekthüllen · 07.02.25",
   "src": "звуковая дорожка от 13.02.25 – 07-02-25 Hören und Schreiben Hofmann",
   "text": "Guten Morgen. Hier spricht Eno Hofmann von der Firma Multico. Ich rufe wegen Ihrer Lieferung an. Wir hatten bei Ihnen Anfang der Woche 200 Prospekthüllen bestellt. Wir kaufen ja oft Büromaterialen bei Ihnen ein. Gerade eben habe ich die Lieferung bekommen und habe gesehen, dass in dem Paket nur insgesamt 80 Prospekthüllen sind. Ich brauche die fehlenden Hüllen unbedingt morgen. Können Sie sie bitte sofort losschicken? Bitte rufen Sie mich zurück. Mein Name ist Hofmann, H-O-F-M-A-N-N. Telefon 0173 715 720 3. Ich danke Ihnen. Auf Wiederhören."
  }
 ],
 "4": [
  {
   "id": "125091",
   "lbl": "Herr Kienzle · Visitenkarten 100 St. 60,99 € · ИИ",
   "src": "звуковая дорожка от 20.10.24 – Kienzle",
   "text": "Guten Tag, hier spricht Herr Kienzle, buchstabiert K-I-E-N-Z-L-E. Ich wollte Ihnen bezüglich Ihrer Visitenkartenbestellung ein Angebot unterbreiten. Aktuell haben wir Premiumpapier im Angebot. 100 Stück für 60,99. Die Lieferung erfolgt innerhalb von zwei Tagen per Expressversand. Bitte rufen Sie mich zurück, um die gewünschte Papiersorte zu bestätigen. Sie erreichen mich unter der Telefonnummer 0179-335-36 37. Vielen Dank und auf Wiederhören."
  },
  {
   "id": "219642",
   "lbl": "Walter, Groß und Co · Kopierpapier 4,49 € · 30.09.25",
   "src": "звуковая дорожка от 30.09.25 – Tel.Notizen 130301",
   "text": "Guten Tag, hier spricht Walter von der Firma Groß und Co. Ich rufe wegen Ihrer Kopierpapierbestellung an. Zu Ihren Fragen: Wir haben aktuell das Premiumpapier im Angebot. Sie nehmen ja immer unser Standardpapier. Kopierpapier in Premiumqualität gibt es momentan Standard 4,49 € pro 500 Blatt. Wir können Ihnen das Kopierpapier im Rahmen des Expressversands innerhalb eines Tages liefern. Wenn Sie bis 18:00 Uhr bestellen, können wir Ihnen dieses garantieren.Bitte rufen Sie mich zurück und bestätigen die Papiersorte. Mein Name ist Walter. W-A-L-T-E-R. Meine Telefonnummer ist die 0174 113 806 6. Ich wünsche Ihnen noch einen schönen Tag. Auf Wiederhören."
  }
 ],
 "5": [
  {
   "id": "108835",
   "lbl": "Herr Schmitt · kleines Auto 75 € · 16.08.24, ИИ",
   "src": "звуковая дорожка от 16.08.24 – Hören+Schreiben ( 41-45",
   "text": "Guten Morgen. Herr Schmitt am Apparat. Vielen Dank für Ihr Interesse an unserer Autovermietung. Gerne bestätigen wir den Eingang Ihrer Anfrage und möchten Ihnen einige weitere Details zu unserem Angebot mitteilen. Wir haben ein kleines Auto für Sie verfügbar, dass zu einem besonderen Preis von 75 € pro Tag angeboten wird. Bitte beachten Sie, dass das Auto mit einem vollen Tank Benzin bereitgestellt wird. Bitte beachten Sie auch, dass wir derzeit keine großen Fahrzeuge mehr verfügbar haben, sondern nur noch kleine. In Bezug auf das bereits gesprochene andere Auto stehen wir Ihnen natürlich weiterhin zur Verfügung, um Ihre Fragen zu beantworten. Die Rückgabe des Autos kann entweder von Ihnen persönlich vorgenommen werden, oder wir können dies für Sie arrangieren. Abschließend möchten wir gerne noch über die Versicherungsoptionen sprechen. Bitte rufen Sie uns zurück, damit wir diese Details klären können. Sie können uns unter der Telefonnummer 0 171 88 45 545 erreichen. Mein Name ist Schmitt. Ich buchstabiere S-C-H-M-I-T-T. Vielen Dank für Ihr Verständnis und Ihre Zusammenarbeit."
  },
  {
   "id": "123640",
   "lbl": "Adriane Schmid, Autovermietung Klein · Mittelklasse 99 € · 12.10.24",
   "src": "звуковая дорожка от 12.10.24 – нотитцен",
   "text": "Guten Tag, hier spricht Adriane Schmid von der Autovermietung Klein. Sie haben angerufen und um ein Angebot gebeten. Ich kann Ihnen dieses Mal einen Mittelklassewagen für Sie zum Sonderpreis von 99 Euro pro Tag anbieten. Sonst tragen Sie ja immer einen Kleinwagen. Wir haben schon mehrmals über andere Optionen gesprochen. Sie können das Auto vollgetankt wieder abgeben oder wir machen das kostenpflichtig für Sie. Außerdem wissen Sie ja, dass Sie mit uns die Versicherung bilden müssen. Bitte rufen Sie mich zurück und sagen Sie mir, ob Sie das Angebot so annehmen. Ich wiederhole nochmal meinen Namen. Adriane Schmid, S-C-H-M-I-D Telefon 0173 721 572 6 Ich wünsche Ihnen noch einen schönen Tag und freue mich auf Ihren Anruf."
  },
  {
   "id": "195107",
   "lbl": "Roman Schmitz, Autovermietung Devid · kleiner Wagen 55 € · 18.06.25",
   "src": "звуковая дорожка от 18.06.25 – Notiz Schmitz",
   "text": "Guten Tag, hier spricht Roman Schmitz von der Autovermietung Devid. Sie hatten angerufen und um ein Angebot gebeten. Also, ich hätte dieses Mal leider nur einen kleinen Wagen für Sie zum Sonderpreis von nur 55 Euro pro Tag. Sonst haben Sie immer einen Mittelklassewagen. Wir haben schon mehrmals über andere Optionen gesprochen. Sie können das Auto vollgetankt wieder abgeben oder wir machen das kostenpflichtig für Sie. Außerdem wissen Sie ja, dass Sie mit uns die Versicherung regeln müssen. Bitte rufen Sie mich zurück und sagen Sie mir, ob Sie das Angebot so annehmen. Ich wiederhole nochmal meinen Namen. Roman Schmitz, S-C-H-M-I-T-Z. Telefon 0173 916 94 42. Ich wünsche Ihnen noch einen schönen Tag und freue mich auf Ihren Anruf. Auf Wiederhören."
  }
 ],
 "6": [
  {
   "id": "153235",
   "lbl": "Stefan Wolff, Restaurant Ätna · тест 150321 · 28.01.25",
   "src": "звуковая дорожка от 28.01.25 – HörenSreiben Wolff",
   "text": "Stefan Wolff, Restaurant Ätna, guten Tag. Wir haben für heute Getränke für eine Veranstaltung mit über 200 Personen bestellt, aber leider ist die Lieferung noch nicht da und es ist bereits 11 Uhr. Wir warten auf 50 Kästen Wasser und 15 gemischte Saftkisten. Die Sachen müssen bis spätestens 14:30 Uhr bei uns sein, da wir noch alles vorbereiten müssen. Bitte schicken Sie so schnell wie möglich die bestellten Getränke oder geben Sie Bescheid, wann wir mit der Lieferung rechnen können. Sollte ich bis 12 Uhr nichts von Ihnen gehört haben, muss ich versuchen, die Sachen bei einem anderen Getränkemarkt zu bekommen. Das war dann aber auch unser letzter Auftrag für Sie. Sie erreichen mich unter der Nummer 0162 744 642 8. Mein Name ist Wolff. W-O-L-FF."
  }
 ],
 "7": [
  {
   "id": "246297",
   "lbl": "Herr Guenther · 30 Kartons Rotwein · тест 160201 · ИИ",
   "src": "звуковая дорожка от 19.01.26 – ElevenLabs_2026_01_19",
   "text": "Guten Tag, hier ist Herr Guenther. Leider mussten wir feststellen, dass statt der 30 Kartons Rotwein nur 25 Kartons angekommen sind. … Wir haben statt 15 Kartons Weißwein 30 bekommen. Aber vom roten müssen Sie schnell nachliefern. … vom Saft sind zwei Flaschen kaputt gegangen. Bitte rufen Sie doch zurück. Mein Name ist Guenther, G-U-E-N-T-H-E-R. Meine Telefonnummer lautet 0135 821 76 49. Vielen Dank. Auf Wiederhören."
  }
 ],
 "8": [
  {
   "id": "246298",
   "lbl": "Frau Schweizer · 7 Teller · тест 090201 · ИИ",
   "src": "звуковая дорожка от 19.01.26 – ElevenLabs_2026_01_19",
   "text": "Guten Tag, hier ist Frau Schweizer / Schwietzler / Schwalzer . Ich wollte mich für die Lieferung der Geschirrsets bedanken . Leider ist bei der Lieferung ein Karton mit Tellern zerbrochen angekommen. Es gibt 7 zerbrochene Teller. Da wir nächste Woche eine große Familienfeier mit über 20 Personen haben , wäre es wichtig, Ersatz so schnell wie möglich zu bekommen. Bitte rufen Sie mich unter der Nummer ………zurück. Vielen Dank."
  }
 ],
 "9": [
  {
   "id": "254562",
   "lbl": "Anna Schulze, Firma Shell · запись 19.02.26, ИИ",
   "src": "звуковая дорожка от 19.02.26 – Telefonnotiz (вариант №7",
   "text": "Mein Name ist Anna Schulze, Firma Shell am Apparat. Ich habe mir Ihren defekten Kopierer angesehen. Es liegt ein größeres Problem mit der Elektronik vor, dass man nur in unserer Werkstatt beheben kann. Vor Ort konnte ich ihn nicht wieder zum Laufen bringen. Ein Austausch würde ca. 4 Wochen dauern, da wir derzeit Probleme mit dem Lieferanten haben. Wenn Sie sich für eine Reparatur entscheiden, müssten wir noch einen Ersatzteil bestellen. Das würde insgesamt ca. 2 Werktage dauern. Leider haben wir zurzeit noch kein Gerät, deswegen Leihweite zur Verfügung stellen können. Die Reparatur würde mein Kollege machen, da ich nächste Woche im Urlaub bin. Die Frage ist nun, ob wir den Kopierer austauschen oder die alte Reparatur besorgen. Rufen Sie mich bitte bis morgen zurück. Schulze, SCH-U-L-Z-E. Meine Telefonnummer ist 0160 335 101 8."
  },
  {
   "id": "246295",
   "lbl": "Anna Schulze · другая озвучка 19.01.26, ИИ",
   "src": "звуковая дорожка от 19.01.26 – ElevenLabs_2026_01_19",
   "text": "Mein Name ist Anna Schulze, Firma Shell am Apparat. Ich habe mir Ihren defekten Kopierer angesehen. Es liegt ein größeres Problem mit der Elektronik vor, dass man nur in unserer Werkstatt beheben kann. Vor Ort konnte ich ihn nicht wieder zum Laufen bringen. Ein Austausch würde ca. 4 Wochen dauern, da wir derzeit Probleme mit dem Lieferanten haben. Wenn Sie sich für eine Reparatur entscheiden, müssten wir noch einen Ersatzteil bestellen. Das würde insgesamt ca. 2 Werktage dauern. Leider haben wir zurzeit noch kein Gerät, deswegen Leihweite zur Verfügung stellen können. Die Reparatur würde mein Kollege machen, da ich nächste Woche im Urlaub bin. Die Frage ist nun, ob wir den Kopierer austauschen oder die alte Reparatur besorgen. Rufen Sie mich bitte bis morgen zurück. Schulze, SCH-U-L-Z-E. Meine Telefonnummer ist 0160 335 101 8."
  }
 ]
};

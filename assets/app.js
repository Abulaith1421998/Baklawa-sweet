/* BAKLAWA SWEET – static site behaviour (no dependencies) */
(function () {
  'use strict';
  var I18N = {"de": {"meta": {"title": "Orientalische Süßigkeiten in Aachen – Baklava & Kunafa | BAKLAWA SWEET", "description": "Orientalische & arabische Süßigkeiten in Aachen und Umgebung: Baklava, Kunafa, Maamoul, Barazek. BAKLAWA SWEET, Wilhelmstraße 44, 52070 Aachen."}, "brand": {"tagline": "Orientalische Süßigkeiten"}, "a11y": {"skip": "Zum Inhalt springen", "menu": "Menü öffnen", "closeMenu": "Menü schließen", "mainNav": "Hauptnavigation", "language": "Sprache wählen", "lbClose": "Schließen", "lbPrev": "Vorheriges Bild", "lbNext": "Nächstes Bild", "lbLabel": "Bildansicht", "backToTop": "Nach oben"}, "nav": {"home": "Home", "about": "Über uns", "specialties": "Unsere Spezialitäten", "gallery": "Galerie", "contact": "Kontakt"}, "hero": {"eyebrow": "Aachen · Orientalische Süßigkeiten", "title": "Ein Stück orientalischer Genuss", "text": "Entdecken Sie die Welt traditioneller orientalischer Süßigkeiten.", "ctaSpecialties": "Unsere Spezialitäten", "ctaContact": "Kontakt", "scroll": "Entdecken"}, "about": {"eyebrow": "Über uns", "title": "Tradition, die man schmecken kann", "lead": "Orientalische Süßigkeiten erzählen Geschichten – von festlichen Tafeln, von Gastfreundschaft und von der Kunst, Einfaches in etwas Besonderes zu verwandeln.", "p1": "Hauchdünne Teigblätter, goldener Sirup, Butter, Grieß und feine Pistazien: Die Kunst der orientalischen Patisserie lebt von wenigen Zutaten und viel Handwerk. Jedes Stück entsteht mit Geduld und Sorgfalt – so, wie es seit Generationen Tradition ist.", "p2": "Bei BAKLAWA SWEET in Aachen möchten wir Ihnen diesen Geschmack näherbringen: für den Moment zwischendurch, für Gäste zu Hause oder als Geschenk zu besonderen Anlässen.", "quote": "Süßes teilt man gern – genau darin liegt der Zauber des Orients.", "badge": "Handwerk & Tradition"}, "specialties": {"eyebrow": "Unsere Spezialitäten", "title": "Baklava, Kunafa & Maamoul – unsere Spezialitäten in Aachen", "text": "Von knusprigem Baklava bis zu zarten Butterplätzchen – entdecken Sie die Vielfalt der orientalischen Süßwaren.", "items": {"baklava": {"name": "Baklava", "ar": "بقلاوة", "desc": "Knusprig gefaltete Teigblätter, goldener Sirup und Pistazien – der Klassiker des Orients."}, "kunafa": {"name": "Kunafa", "ar": "كنافة", "desc": "Feine Teigfäden, goldbraun gebacken, mit Pistazien gefüllt und von Sirup umhüllt."}, "maamoul": {"name": "Maamoul", "ar": "معمول", "desc": "Zartes Mürbegebäck mit traditionellen Mustern, gefüllt mit orientalischen Aromen."}, "barazek": {"name": "Barazek", "ar": "برازق", "desc": "Dünne, knusprige Sesamplätzchen mit Pistazien – ein feines Gebäck zum Tee."}, "mabroumeh": {"name": "Mabroumeh", "ar": "مبرومة", "desc": "Gedrehtes Gebäck, großzügig mit grünen Pistazien gefüllt und mit Sirup verfeinert."}, "halawet": {"name": "Halawet el-Jibn", "ar": "حلاوة الجبن", "desc": "Weiche Käse-Grieß-Röllchen mit cremiger Füllung und feinen Pistazien."}, "osh": {"name": "Osh el-Bulbul", "ar": "عش البلبل", "desc": "Das „Nachtigallennest“: feine Teigfäden, die ganze Pistazien umschließen."}, "ghraybeh": {"name": "Ghraybeh", "ar": "غريبة", "desc": "Butterzarte Plätzchen, die auf der Zunge zergehen – mit einer Pistazie verziert."}}, "cardAlt": {"baklava": "Baklava – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "kunafa": "Kunafa – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "maamoul": "Maamoul – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "barazek": "Barazek – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "mabroumeh": "Mabroumeh – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "halawet": "Halawet el-Jibn – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "osh": "Osh el-Bulbul – orientalische Süßigkeit von BAKLAWA SWEET in Aachen", "ghraybeh": "Ghraybeh – orientalische Süßigkeit von BAKLAWA SWEET in Aachen"}}, "gallery": {"eyebrow": "Galerie", "title": "Ein Fest für die Sinne", "text": "Ein Blick auf die Vielfalt, Farben und Details unserer Süßigkeiten.", "open": "Bild vergrößern", "images": {"assortment": "Gemischte orientalische Süßigkeiten auf einer runden Platte", "baklava": "Baklava mit Pistazien in Nahaufnahme", "kunafa": "Kunafa-Stücke auf einer runden Platte", "kunafaWeiss": "Helle Kunafa-Stücke mit Pistazienfüllung", "barazek": "Barazek – Sesamplätzchen mit Pistazien", "maamoul": "Maamoul, Ghraybeh und Barazek auf einer Platte", "mabroumeh": "Pistaziengefüllte Mabroumeh in Nahaufnahme", "osh": "Osh el-Bulbul – Teignester mit Pistazien", "halawet": "Halawet el-Jibn mit Pistazien auf einem Teller"}}, "why": {"eyebrow": "Warum BAKLAWA SWEET", "title": "Was uns besonders macht", "items": [{"title": "Orientalische Tradition", "text": "Klassische Rezepte und Techniken, die über Generationen weitergegeben werden."}, {"title": "Qualitätszutaten", "text": "Wir achten auf feine Zutaten – von Pistazien über Butter bis zum Sirup."}, {"title": "Authentischer Geschmack", "text": "Der unverwechselbare Geschmack des Orients, wie man ihn kennt und liebt."}, {"title": "Frisch zubereitet", "text": "Süßigkeiten, die mit Sorgfalt zubereitet werden und mit Liebe zum Detail überzeugen."}]}, "contact": {"eyebrow": "Kontakt", "title": "Besuchen Sie uns in Aachen", "text": "Wir freuen uns auf Ihren Besuch in der Wilhelmstraße.", "address": "Adresse", "phone": "Telefon", "hours": "Öffnungszeiten", "phoneLabel": "Telefon:", "opening": "Öffnet um 10:00 Uhr", "call": "Jetzt anrufen", "directions": "Route planen", "openMaps": "In Google Maps öffnen", "mapTitle": "Standort von BAKLAWA SWEET auf Google Maps", "mapConsentTitle": "Karte laden", "mapConsentText": "Beim Laden der Karte werden Daten an Google übertragen. Möchten Sie die interaktive Karte anzeigen?", "mapConsentButton": "Karte anzeigen", "whatsapp": "Per WhatsApp schreiben", "whatsappAria": "Per WhatsApp schreiben"}, "footer": {"nav": "Navigation", "visit": "Besuchen Sie uns", "rights": "Alle Rechte vorbehalten.", "tagline": "Ein Stück orientalischer Genuss.", "imprint": "Impressum", "privacy": "Datenschutz"}, "region": {"eyebrow": "Aachen & Region", "title": "Orientalische Süßigkeiten in Aachen und Umgebung", "p1": "BAKLAWA SWEET ist Ihr Geschäft für orientalische und arabische Süßigkeiten in Aachen, Wilhelmstraße 44. Baklava, Kunafa, Maamoul, Barazek und weitere Spezialitäten – für den Genuss zwischendurch, für Gäste oder als Geschenk.", "p2": "Ob aus Aachen selbst oder aus der Region: Wir freuen uns auf Besucher aus Würselen, Stolberg, Eschweiler, Herzogenrath, Alsdorf, Baesweiler und der gesamten Städteregion Aachen."}}, "ar": {"meta": {"title": "حلويات شرقية في آخن – بقلاوة وكنافة ومعمول | BAKLAWA SWEET", "description": "حلويات شرقية وعربية في آخن (Aachen) وما حولها: بقلاوة، كنافة، معمول، برازق وغيرها. BAKLAWA SWEET – Wilhelmstraße 44، 52070 آخن، ألمانيا. الهاتف 0176 23917855"}, "brand": {"tagline": "حلويات شرقية"}, "a11y": {"skip": "انتقل إلى المحتوى", "menu": "فتح القائمة", "closeMenu": "إغلاق القائمة", "mainNav": "التنقل الرئيسي", "language": "اختيار اللغة", "lbClose": "إغلاق", "lbPrev": "الصورة السابقة", "lbNext": "الصورة التالية", "lbLabel": "عرض الصورة", "backToTop": "العودة إلى الأعلى"}, "nav": {"home": "الرئيسية", "about": "من نحن", "specialties": "تخصصاتنا", "gallery": "المعرض", "contact": "اتصل بنا"}, "hero": {"eyebrow": "آخن · حلويات شرقية", "title": "قطعة من متعة الشرق", "text": "اكتشفوا عالم الحلويات الشرقية التقليدية.", "ctaSpecialties": "تخصصاتنا", "ctaContact": "اتصل بنا", "scroll": "اكتشف"}, "about": {"eyebrow": "من نحن", "title": "تقاليد يمكنك تذوّقها", "lead": "الحلويات الشرقية تحكي قصصًا؛ عن الموائد العامرة، وعن كرم الضيافة، وعن فنّ تحويل البسيط إلى شيء مميز.", "p1": "عجينة رقيقة كالورق، وقطر ذهبي، وسمن وسميد وفستق حلبي فاخر: فنّ الحلويات الشرقية يقوم على مكوّنات قليلة وحِرفة كبيرة. تُصنع كل قطعة بصبر وعناية، كما جرت العادة جيلًا بعد جيل.", "p2": "في BAKLAWA SWEET بمدينة آخن نودّ أن نقرّب إليكم هذا الطعم: للحظة حلوة في يومكم، أو لضيوفكم في البيت، أو كهدية في المناسبات الخاصة.", "quote": "الحلوى تُقتسم بفرح، وفي ذلك سحر الشرق.", "badge": "حِرفة وتقاليد"}, "specialties": {"eyebrow": "تخصصاتنا", "title": "بقلاوة وكنافة ومعمول – تخصصاتنا في آخن", "text": "من البقلاوة المقرمشة إلى الغريبة الناعمة – اكتشفوا تنوّع الحلويات الشرقية.", "items": {"baklava": {"name": "بقلاوة", "ar": "Baklava", "desc": "طبقات مقرمشة من العجين الرقيق وقطر ذهبي وفستق حلبي – كلاسيكية الشرق."}, "kunafa": {"name": "كنافة", "ar": "Kunafa", "desc": "خيوط عجين رفيعة مخبوزة حتى الذهبي، محشوّة بالفستق ومغمورة بالقطر."}, "maamoul": {"name": "معمول", "ar": "Maamoul", "desc": "معجنات هشّة بنقوش تقليدية، محشوّة بنكهات شرقية أصيلة."}, "barazek": {"name": "برازق", "ar": "Barazek", "desc": "أقراص رقيقة مقرمشة بالسمسم والفستق – رفيقة الشاي المثالية."}, "mabroumeh": {"name": "مبرومة", "ar": "Mabroumeh", "desc": "معجنات ملفوفة محشوّة بسخاء بالفستق الأخضر ومحلّاة بالقطر."}, "halawet": {"name": "حلاوة الجبن", "ar": "Halawet el-Jibn", "desc": "لفائف ناعمة من الجبن والسميد بحشوة كريمية ويرشّها الفستق المطحون."}, "osh": {"name": "عش البلبل", "ar": "Osh el-Bulbul", "desc": "«عش البلبل»: خيوط عجين رفيعة تحتضن حبّات الفستق الكاملة."}, "ghraybeh": {"name": "غريبة", "ar": "Ghraybeh", "desc": "بسكويت زبدة يذوب في الفم، تزيّنه حبّة فستق."}}, "cardAlt": {"baklava": "بقلاوة – حلويات شرقية من BAKLAWA SWEET في آخن", "kunafa": "كنافة – حلويات شرقية من BAKLAWA SWEET في آخن", "maamoul": "معمول – حلويات شرقية من BAKLAWA SWEET في آخن", "barazek": "برازق – حلويات شرقية من BAKLAWA SWEET في آخن", "mabroumeh": "مبرومة – حلويات شرقية من BAKLAWA SWEET في آخن", "halawet": "حلاوة الجبن – حلويات شرقية من BAKLAWA SWEET في آخن", "osh": "عش البلبل – حلويات شرقية من BAKLAWA SWEET في آخن", "ghraybeh": "غريبة – حلويات شرقية من BAKLAWA SWEET في آخن"}}, "gallery": {"eyebrow": "المعرض", "title": "وليمة للحواس", "text": "نظرة على تنوّع حلوياتنا وألوانها وتفاصيلها.", "open": "تكبير الصورة", "images": {"assortment": "حلويات شرقية متنوعة على صينية دائرية", "baklava": "لقطة قريبة للبقلاوة بالفستق", "kunafa": "قطع كنافة على صينية دائرية", "kunafaWeiss": "قطع كنافة فاتحة محشوّة بالفستق", "barazek": "برازق – أقراص السمسم بالفستق", "maamoul": "معمول وغريبة وبرازق على صينية واحدة", "mabroumeh": "لقطة قريبة للمبرومة المحشوّة بالفستق", "osh": "عش البلبل – أعشاش العجين بالفستق", "halawet": "حلاوة الجبن بالفستق في طبق"}}, "why": {"eyebrow": "لماذا BAKLAWA SWEET", "title": "ما يميّزنا", "items": [{"title": "التقاليد الشرقية", "text": "وصفات وتقنيات كلاسيكية تنتقل من جيل إلى جيل."}, {"title": "مكوّنات عالية الجودة", "text": "نهتم بالمكوّنات الفاخرة، من الفستق إلى السمن والقطر."}, {"title": "طعم أصيل", "text": "الطعم الشرقي الذي تعرفونه وتحبّونه."}, {"title": "طازجة دائمًا", "text": "حلويات تُحضَّر بعناية وبحبّ للتفاصيل."}]}, "contact": {"eyebrow": "اتصل بنا", "title": "زوروننا في آخن", "text": "يسعدنا استقبالكم في Wilhelmstraße.", "address": "العنوان", "phone": "الهاتف", "hours": "ساعات العمل", "phoneLabel": "الهاتف:", "opening": "يفتح الساعة 10:00 صباحًا", "call": "اتصل الآن", "directions": "احصل على الاتجاهات", "openMaps": "افتح في خرائط Google", "mapTitle": "موقع BAKLAWA SWEET على خرائط Google", "mapConsentTitle": "تحميل الخريطة", "mapConsentText": "عند تحميل الخريطة تُنقل بيانات إلى Google. هل ترغب في عرض الخريطة التفاعلية؟", "mapConsentButton": "عرض الخريطة", "whatsapp": "راسلنا على واتساب", "whatsappAria": "راسلنا على واتساب"}, "footer": {"nav": "التنقل", "visit": "زوروننا", "rights": "جميع الحقوق محفوظة.", "tagline": "قطعة من متعة الشرق.", "imprint": "Impressum", "privacy": "Datenschutz"}, "region": {"eyebrow": "آخن والمنطقة", "title": "حلويات شرقية في آخن وما حولها", "p1": "BAKLAWA SWEET متجركم للحلويات الشرقية والعربية في آخن، ويقع في Wilhelmstraße 44 بمدينة Aachen الألمانية. بقلاوة وكنافة ومعمول وبرازق وغيرها من التخصصات – للحظة حلوة، أو للضيوف، أو كهدية.", "p2": "أهلًا بكم من آخن نفسها ومن المدن المجاورة في المنطقة، مثل Würselen وStolberg وEschweiler وHerzogenrath وAlsdorf وBaesweiler."}}, "en": {"meta": {"title": "Oriental Sweets in Aachen – Baklava & Kunafa | BAKLAWA SWEET", "description": "Oriental & Arabic sweets in Aachen and the surrounding area: baklava, kunafa, maamoul, barazek. BAKLAWA SWEET, Wilhelmstraße 44, 52070 Aachen, Germany."}, "brand": {"tagline": "Oriental Sweets"}, "a11y": {"skip": "Skip to content", "menu": "Open menu", "closeMenu": "Close menu", "mainNav": "Main navigation", "language": "Choose language", "lbClose": "Close", "lbPrev": "Previous image", "lbNext": "Next image", "lbLabel": "Image viewer", "backToTop": "Back to top"}, "nav": {"home": "Home", "about": "About us", "specialties": "Our specialties", "gallery": "Gallery", "contact": "Contact"}, "hero": {"eyebrow": "Aachen · Oriental Sweets", "title": "A Taste of Oriental Delight", "text": "Discover the world of traditional oriental sweets.", "ctaSpecialties": "Our specialties", "ctaContact": "Contact", "scroll": "Discover"}, "about": {"eyebrow": "About us", "title": "Tradition you can taste", "lead": "Oriental sweets tell stories – of festive tables, of hospitality and of the art of turning simple things into something special.", "p1": "Paper-thin sheets of pastry, golden syrup, butter, semolina and fine pistachios: the art of oriental patisserie lives on few ingredients and a great deal of craftsmanship. Every piece is made with patience and care – just as it has been for generations.", "p2": "At BAKLAWA SWEET in Aachen we want to bring this taste closer to you: for a moment in between, for guests at home or as a gift for special occasions.", "quote": "Sweets are made to be shared – that is the magic of the Orient.", "badge": "Craft & Tradition"}, "specialties": {"eyebrow": "Our specialties", "title": "Baklava, Kunafa & Maamoul – our specialties in Aachen", "text": "From crisp baklava to tender butter cookies – discover the variety of oriental sweets.", "items": {"baklava": {"name": "Baklava", "ar": "بقلاوة", "desc": "Crisp folded layers of pastry, golden syrup and pistachios – the classic of the Orient."}, "kunafa": {"name": "Kunafa", "ar": "كنافة", "desc": "Fine pastry threads baked golden brown, filled with pistachios and wrapped in syrup."}, "maamoul": {"name": "Maamoul", "ar": "معمول", "desc": "Tender shortbread pastry with traditional patterns, filled with oriental flavours."}, "barazek": {"name": "Barazek", "ar": "برازق", "desc": "Thin, crunchy sesame cookies with pistachios – a fine pastry to go with tea."}, "mabroumeh": {"name": "Mabroumeh", "ar": "مبرومة", "desc": "Twisted pastry generously filled with green pistachios and refined with syrup."}, "halawet": {"name": "Halawet el-Jibn", "ar": "حلاوة الجبن", "desc": "Soft cheese-and-semolina rolls with a creamy filling and fine pistachios."}, "osh": {"name": "Osh el-Bulbul", "ar": "عش البلبل", "desc": "The “nightingale’s nest”: fine pastry threads wrapped around whole pistachios."}, "ghraybeh": {"name": "Ghraybeh", "ar": "غريبة", "desc": "Buttery cookies that melt on the tongue – decorated with a single pistachio."}}, "cardAlt": {"baklava": "Baklava – oriental sweet from BAKLAWA SWEET in Aachen", "kunafa": "Kunafa – oriental sweet from BAKLAWA SWEET in Aachen", "maamoul": "Maamoul – oriental sweet from BAKLAWA SWEET in Aachen", "barazek": "Barazek – oriental sweet from BAKLAWA SWEET in Aachen", "mabroumeh": "Mabroumeh – oriental sweet from BAKLAWA SWEET in Aachen", "halawet": "Halawet el-Jibn – oriental sweet from BAKLAWA SWEET in Aachen", "osh": "Osh el-Bulbul – oriental sweet from BAKLAWA SWEET in Aachen", "ghraybeh": "Ghraybeh – oriental sweet from BAKLAWA SWEET in Aachen"}}, "gallery": {"eyebrow": "Gallery", "title": "A feast for the senses", "text": "A look at the variety, colours and details of our sweets.", "open": "Enlarge image", "images": {"assortment": "Assorted oriental sweets on a round platter", "baklava": "Close-up of baklava with pistachios", "kunafa": "Kunafa with melted cheese and pistachios", "kunafaWeiss": "Light kunafa pieces with pistachio filling", "barazek": "Barazek – sesame cookies with pistachios", "maamoul": "Maamoul, ghraybeh and barazek on one platter", "mabroumeh": "Close-up of pistachio-filled mabroumeh", "osh": "Osh el-Bulbul – pastry nests with pistachios", "halawet": "Halawet el-Jibn with pistachios on a plate"}}, "why": {"eyebrow": "Why BAKLAWA SWEET", "title": "What makes us special", "items": [{"title": "Oriental tradition", "text": "Classic recipes and techniques handed down through generations."}, {"title": "Quality ingredients", "text": "We care about fine ingredients – from pistachios and butter to syrup."}, {"title": "Authentic taste", "text": "The unmistakable taste of the Orient, just as you know and love it."}, {"title": "Freshly prepared", "text": "Sweets prepared with care and a love of detail."}]}, "contact": {"eyebrow": "Contact", "title": "Visit us in Aachen", "text": "We look forward to welcoming you on Wilhelmstraße.", "address": "Address", "phone": "Phone", "hours": "Opening hours", "phoneLabel": "Phone:", "opening": "Opens at 10:00 am", "call": "Call now", "directions": "Get directions", "openMaps": "Open in Google Maps", "mapTitle": "Location of BAKLAWA SWEET on Google Maps", "mapConsentTitle": "Load map", "mapConsentText": "Loading the map transfers data to Google. Do you want to show the interactive map?", "mapConsentButton": "Show map", "whatsapp": "Message on WhatsApp", "whatsappAria": "Message on WhatsApp"}, "footer": {"nav": "Navigation", "visit": "Visit us", "rights": "All rights reserved.", "tagline": "A taste of oriental delight.", "imprint": "Legal notice (Impressum)", "privacy": "Privacy (Datenschutz)"}, "region": {"eyebrow": "Aachen & region", "title": "Oriental sweets in Aachen and the surrounding area", "p1": "BAKLAWA SWEET is your shop for oriental and Arabic sweets in Aachen, Germany, at Wilhelmstraße 44. Baklava, kunafa, maamoul, barazek and more specialties – for a treat in between, for guests or as a gift.", "p2": "Whether you come from Aachen itself or from the region: we welcome visitors from Würselen, Stolberg, Eschweiler, Herzogenrath, Alsdorf, Baesweiler and the whole Aachen region."}}};
  /* Google Maps embed of the registered business listing; interface language follows the page language. */
  var MAPS_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d315.39766764834775!2d6.094785916504125!3d50.77221188956899!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c099239495a10f%3A0xc1adcd99375662d7!2sBaklawa%20Sweet!5e0!3m2!1sen!2sde!4v1798411377724!5m2!1sen!2sde';
  function mapsSrc() { return MAPS_EMBED.replace(/!3m2!1sen!2sde/, '!3m2!1s' + lang + '!2sde').replace(/!5m2!1sen!2sde/, '!5m2!1s' + lang + '!2sde'); }
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Each language has its own URL (/ and /ar/) – the page language decides. */
  var lang = I18N[root.lang] ? root.lang : 'de';
  var BASE = root.getAttribute('data-base') || '';

  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }
  function t(path) { return get(I18N[lang], path); }

  /* ---------- language ---------- */
  function applyLang(next, persist) {
    lang = next;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.description'));
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', t('meta.title'));
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (typeof v === 'string') el.textContent = v;
      if (el.hasAttribute('data-alt-lang')) el.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-alt')); if (v) el.setAttribute('alt', v);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria')); if (v) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
      btn.setAttribute('aria-label', t('gallery.open') + ': ' + t('gallery.images.' + btn.getAttribute('data-alt-key')));
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateBurgerLabel();
    var iframe = document.querySelector('.contact__map iframe');
    if (iframe) iframe.title = t('contact.mapTitle');
    if (persist) { try { localStorage.setItem('baklawa-lang', lang); } catch (e) {} }
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
  });

  /* ---------- header ---------- */
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  function updateBurgerLabel() {
    burger.setAttribute('aria-label', header.classList.contains('is-open') ? t('a11y.closeMenu') : t('a11y.menu'));
  }
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    updateBurgerLabel();
  }
  burger.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
  document.querySelectorAll('.nav a, .logo--header').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('is-open')) setMenu(false);
  });
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // active nav entry
  if ('IntersectionObserver' in window) {
    var navLinks = document.querySelectorAll('[data-nav]');
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('data-nav') === en.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'about', 'specialties', 'gallery', 'contact'].forEach(function (id) {
      var el = document.getElementById(id); if (el) navIo.observe(el);
    });
  }

  /* ---------- hero slideshow ---------- */
  var slides = document.querySelectorAll('.hero__slide');
  var dots = document.querySelectorAll('.hero__dots span');
  var idx = 0;
  if (!reduce && slides.length > 1) {
    setInterval(function () {
      slides[idx].classList.remove('is-active'); slides[idx].setAttribute('aria-hidden', 'true'); dots[idx].classList.remove('is-active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('is-active'); slides[idx].removeAttribute('aria-hidden'); dots[idx].classList.add('is-active');
    }, 7000);
  }

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); rio.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { rio.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- parallax on the About photos ---------- */
  var big = document.querySelector('.about__big .px');
  var small = document.querySelector('.about__small .px');
  if (big && small && !reduce) {
    var media = document.querySelector('.about__media'), raf = 0;
    var update = function () {
      raf = 0;
      var r = media.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height))) - 0.5;
      big.style.transform = 'translate3d(0,' + (p * -40) + 'px,0)';
      small.style.transform = 'translate3d(0,' + (p * 70) + 'px,0)';
    };
    var req = function () { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    update();
  }

  /* ---------- lightbox ---------- */
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var FILES = { kunafaWeiss: 'kunafa-weiss' };
  var lb = null, current = 0, lastFocus = null;
  function imgFile(key) { return FILES[key] || key; }
  function showLb(i) {
    current = (i + buttons.length) % buttons.length;
    var key = buttons[current].getAttribute('data-lightbox');
    var altKey = buttons[current].getAttribute('data-alt-key');
    var alt = t('gallery.images.' + altKey);
    var f = imgFile(key);
    var img = lb.querySelector('img');
    img.src = BASE + 'img/' + f + '-1500.webp';
    img.srcset = [480, 800, 1200, 1500].map(function (w) { return BASE + 'img/' + f + '-' + w + '.webp ' + w + 'w'; }).join(', ');
    img.sizes = '96vw';
    img.alt = alt;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    lb.querySelector('figcaption').innerHTML = '';
    var cap = document.createElement('span'); cap.textContent = alt;
    var cnt = document.createElement('span'); cnt.textContent = (current + 1) + ' / ' + buttons.length;
    lb.querySelector('figcaption').appendChild(cap); lb.querySelector('figcaption').appendChild(cnt);
  }
  function closeLb() {
    if (!lb) return;
    document.removeEventListener('keydown', lbKey);
    lb.remove(); lb = null; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function lbKey(e) {
    var rtl = root.dir === 'rtl';
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') showLb(current + (rtl ? -1 : 1));
    else if (e.key === 'ArrowLeft') showLb(current + (rtl ? 1 : -1));
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    lb = document.createElement('div');
    lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', t('a11y.lbLabel'));
    lb.innerHTML =
      '<button type="button" class="lightbox__btn lightbox__close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>' +
      '<button type="button" class="lightbox__btn lightbox__prev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button>' +
      '<button type="button" class="lightbox__btn lightbox__next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>' +
      '<figure class="lightbox__figure"><img alt=""><figcaption></figcaption></figure>';
    lb.querySelector('.lightbox__close').setAttribute('aria-label', t('a11y.lbClose'));
    lb.querySelector('.lightbox__prev').setAttribute('aria-label', t('a11y.lbPrev'));
    lb.querySelector('.lightbox__next').setAttribute('aria-label', t('a11y.lbNext'));
    lb.addEventListener('click', closeLb);
    lb.querySelector('.lightbox__close').addEventListener('click', closeLb);
    lb.querySelector('.lightbox__prev').addEventListener('click', function (e) { e.stopPropagation(); showLb(current - 1); });
    lb.querySelector('.lightbox__next').addEventListener('click', function (e) { e.stopPropagation(); showLb(current + 1); });
    lb.querySelector('figure').addEventListener('click', function (e) { e.stopPropagation(); });
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';
    showLb(i);
    lb.querySelector('.lightbox__close').focus();
    document.addEventListener('keydown', lbKey);
  }
  buttons.forEach(function (b, i) { b.addEventListener('click', function () { openLb(i); }); });

  /* ---------- map (loaded only after consent click) ---------- */
  var mapBtn = document.getElementById('map-load');
  if (mapBtn) mapBtn.addEventListener('click', function () {
    var box = document.getElementById('map');
    box.innerHTML = '';
    var f = document.createElement('iframe');
    f.src = mapsSrc(); f.title = t('contact.mapTitle'); f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
    box.appendChild(f);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  applyLang(lang, false);
})();

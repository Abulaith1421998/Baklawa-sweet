/* BAKLAWA SWEET – static site behaviour (no dependencies) */
(function () {
  'use strict';
  var I18N = {"de":{"meta":{"title":"Orientalische Süßigkeiten in Aachen – Baklava & Kunafa | BAKLAWA SWEET","description":"Orientalische & arabische Süßigkeiten in Aachen und Umgebung: Baklava, Kunafa, Maamoul, Barazek. BAKLAWA SWEET, Wilhelmstraße 44, 52070 Aachen."},"brand":{"tagline":"Orientalische Süßigkeiten"},"a11y":{"skip":"Zum Inhalt springen","menu":"Menü öffnen","closeMenu":"Menü schließen","mainNav":"Hauptnavigation","language":"Sprache wählen","lbClose":"Schließen","lbPrev":"Vorheriges Bild","lbNext":"Nächstes Bild","lbLabel":"Bildansicht","backToTop":"Nach oben"},"nav":{"home":"Home","about":"Über uns","specialties":"Unsere Süßigkeiten","gallery":"Galerie","contact":"Kontakt"},"hero":{"eyebrow":"Aachen · Orientalische Süßigkeiten","title":"Orientalische Süßigkeiten mitten in Aachen","text":"Baklava, Kunafa und Maamoul – zum Teilen, Verschenken oder einfach zum Genießen.","ctaSpecialties":"Süßigkeiten entdecken","ctaContact":"Besuchen Sie uns","scroll":"Entdecken"},"about":{"eyebrow":"Über uns","title":"Süßes, das verbindet","lead":"Bei BAKLAWA SWEET finden Sie eine Auswahl orientalischer Süßigkeiten: von Baklava mit Pistazien über Kunafa bis hin zu Maamoul, Barazek und Halawet el-Jibn.","p1":"Wir legen Wert auf gute Zutaten und eine sorgfältige Zubereitung. Was unsere Süßigkeiten ausmacht, sind feine Teigschichten, Pistazien und die richtige Menge Sirup.","p2":"Für den Besuch bei Freunden, eine Familienfeier oder zum Kaffee: Schauen Sie bei uns in Aachen vorbei und entdecken Sie Ihre Lieblingssüßigkeit.","quote":"Gemeinsam schmeckt es am besten.","badge":"Tradition & Geschmack"},"specialties":{"eyebrow":"Unsere Süßigkeiten","title":"Baklava, Kunafa und Maamoul in Aachen","text":"Entdecken Sie unsere Auswahl – vom knusprigen Baklava bis zu zartem Buttergebäck.","items":{"baklava":{"name":"Baklava","ar":"بقلاوة","desc":"Hauchdünne, knusprige Teigschichten mit Pistazien und Sirup."},"kunafa":{"name":"Kunafa","ar":"كنافة","desc":"Goldbraun gebackene Teigfäden mit Pistazienfüllung und Sirup."},"maamoul":{"name":"Maamoul","ar":"معمول","desc":"Zartes, gefülltes Gebäck mit traditionellen Verzierungen."},"barazek":{"name":"Barazek","ar":"برازق","desc":"Knusprige Sesamplätzchen mit Pistazien, besonders lecker zum Tee."},"mabroumeh":{"name":"Mabroumeh","ar":"مبرومة","desc":"Knusprige Teigröllchen, gefüllt mit Pistazien und verfeinert mit Sirup."},"halawet":{"name":"Halawet el-Jibn","ar":"حلاوة الجبن","desc":"Weiche Röllchen aus Käse und Grieß mit cremiger Füllung und feinen Pistazien."},"osh":{"name":"Osh el-Bulbul","ar":"عش البلبل","desc":"Kleine knusprige Teignester mit ganzen Pistazien."},"ghraybeh":{"name":"Ghraybeh","ar":"غريبة","desc":"Zarte Butterplätzchen, die auf der Zunge zergehen, mit Pistazien verziert."}},"cardAlt":{"baklava":"Baklava – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","kunafa":"Kunafa – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","maamoul":"Maamoul – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","barazek":"Barazek – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","mabroumeh":"Mabroumeh – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","halawet":"Halawet el-Jibn – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","osh":"Osh el-Bulbul – orientalische Süßigkeit von BAKLAWA SWEET in Aachen","ghraybeh":"Ghraybeh – orientalische Süßigkeit von BAKLAWA SWEET in Aachen"}},"gallery":{"eyebrow":"Galerie","title":"Unsere Süßigkeiten im Bild","text":"Hier sehen Sie eine Auswahl unserer Spezialitäten.","open":"Bild vergrößern","images":{"assortment":"Gemischte orientalische Süßigkeiten auf einer runden Platte","baklava":"Baklava mit Pistazien in Nahaufnahme","kunafa":"Kunafa-Stücke auf einer runden Platte","kunafaWeiss":"Helle Kunafa-Stücke mit Pistazienfüllung","barazek":"Barazek – Sesamplätzchen mit Pistazien","maamoul":"Maamoul, Ghraybeh und Barazek auf einer Platte","mabroumeh":"Pistaziengefüllte Mabroumeh in Nahaufnahme","osh":"Osh el-Bulbul – Teignester mit Pistazien","halawet":"Halawet el-Jibn mit Pistazien auf einem Teller"}},"why":{"eyebrow":"Warum BAKLAWA SWEET","title":"Was uns besonders macht","items":[{"title":"Traditionelle Rezepte","text":"Orientalische Süßigkeiten nach traditionellen Rezepten."},{"title":"Ausgewählte Zutaten","text":"Wir achten auf die Qualität unserer Zutaten, von Pistazien bis zum Sirup."},{"title":"Authentischer Geschmack","text":"Der vertraute Geschmack orientalischer Süßigkeiten."},{"title":"Sorgfältig zubereitet","text":"Jedes Stück wird mit Sorgfalt zubereitet und angerichtet."}]},"contact":{"eyebrow":"Kontakt","title":"Besuchen Sie uns in Aachen","text":"Haben Sie Fragen zu unseren Süßigkeiten oder Bestellungen? Rufen Sie uns an, schreiben Sie uns oder besuchen Sie uns im Geschäft.","address":"Adresse","phone":"Telefon","hours":"Öffnungszeiten","phoneLabel":"Telefon:","opening":"Wir öffnen um 10:00 Uhr","call":"Jetzt anrufen","directions":"Route planen","openMaps":"In Google Maps öffnen","mapTitle":"Standort von BAKLAWA SWEET auf Google Maps","mapConsentTitle":"Karte laden","mapConsentText":"Beim Laden der Karte werden Daten an Google übertragen. Möchten Sie die interaktive Karte anzeigen?","mapConsentButton":"Karte anzeigen","whatsapp":"Per WhatsApp schreiben","whatsappAria":"Per WhatsApp schreiben"},"footer":{"nav":"Navigation","visit":"Besuchen Sie uns","rights":"Alle Rechte vorbehalten.","tagline":"Orientalische Süßigkeiten mitten in Aachen.","imprint":"Impressum","privacy":"Datenschutz"},"region":{"eyebrow":"Aachen & Region","title":"Orientalische Süßigkeiten in Aachen und Umgebung","p1":"Besuchen Sie BAKLAWA SWEET in der Wilhelmstraße 44 in Aachen. Bei uns finden Sie orientalische und arabische Süßigkeiten wie Baklava, Kunafa, Maamoul und Barazek.","p2":"Wir freuen uns auf Ihren Besuch, ob Sie aus Aachen, Würselen, Stolberg, Eschweiler, Herzogenrath, Alsdorf oder Baesweiler kommen."}}, "ar": {"meta":{"title":"حلويات شرقية في آخن – بقلاوة وكنافة ومعمول | BAKLAWA SWEET","description":"حلويات شرقية وعربية في آخن (Aachen) وما حولها: بقلاوة، كنافة، معمول، برازق وغيرها. BAKLAWA SWEET – Wilhelmstraße 44، 52070 آخن، ألمانيا. الهاتف 0176 23917855"},"brand":{"tagline":"حلويات شرقية"},"a11y":{"skip":"انتقل إلى المحتوى","menu":"فتح القائمة","closeMenu":"إغلاق القائمة","mainNav":"التنقل الرئيسي","language":"اختيار اللغة","lbClose":"إغلاق","lbPrev":"الصورة السابقة","lbNext":"الصورة التالية","lbLabel":"عرض الصورة","backToTop":"العودة إلى الأعلى"},"nav":{"home":"الرئيسية","about":"من نحن","specialties":"حلوياتنا","gallery":"المعرض","contact":"اتصل بنا"},"hero":{"eyebrow":"آخن · حلويات شرقية","title":"حلاوة الشرق في قلب آخن","text":"بقلاوة بالفستق، كنافة ومعمول. حلويات شرقية لضيافتكم ومناسباتكم، أو لحظة حلوة مع فنجان قهوة.","ctaSpecialties":"اكتشفوا حلوياتنا","ctaContact":"زورونا في آخن","scroll":"اكتشف"},"about":{"eyebrow":"من نحن","title":"حلويات بطعم يجمعنا","lead":"في BAKLAWA SWEET نقدم لكم تشكيلة من الحلويات الشرقية في مدينة آخن، من البقلاوة بالفستق إلى الكنافة والمعمول والبرازق وحلاوة الجبن.","p1":"نهتم بجودة المكونات وطريقة التحضير، من العجين الرقيق إلى الفستق الحلبي والسمن والقطر.","p2":"سواء كنتم تستعدون لاستقبال الضيوف، تبحثون عن هدية لمناسبة خاصة، أو ترغبون في الاستمتاع بقطعة حلوى، أهلًا وسهلًا بكم.","quote":"الحلوى أحلى مع من نحب.","badge":"طعم شرقي أصيل"},"specialties":{"eyebrow":"أصناف الحلويات","title":"بقلاوة وكنافة ومعمول في آخن","text":"اختاروا ما تحبّون من تشكيلتنا، من البقلاوة المقرمشة إلى الغريبة الناعمة.","items":{"baklava":{"name":"بقلاوة","ar":"Baklava","desc":"طبقات رقيقة ومقرمشة من العجين، مع الفستق الحلبي والقطر."},"kunafa":{"name":"كنافة","ar":"Kunafa","desc":"خيوط عجين ذهبية ومقرمشة، محشوّة بالفستق ومحلّاة بالقطر."},"maamoul":{"name":"معمول","ar":"Maamoul","desc":"معمول هشّ بنقوش تقليدية وحشوات شرقية."},"barazek":{"name":"برازق","ar":"Barazek","desc":"برازق رقيقة ومقرمشة بالسمسم والفستق، لذيذة مع الشاي."},"mabroumeh":{"name":"مبرومة","ar":"Mabroumeh","desc":"لفائف عجين مقرمشة محشوّة بالفستق ومحلّاة بالقطر."},"halawet":{"name":"حلاوة الجبن","ar":"Halawet el-Jibn","desc":"لفائف ناعمة من الجبن والسميد، بحشوة كريمية وفستق مطحون."},"osh":{"name":"عش البلبل","ar":"Osh el-Bulbul","desc":"خيوط عجين مقرمشة على شكل عشّ صغير، محشوّة بحبّات الفستق."},"ghraybeh":{"name":"غريبة","ar":"Ghraybeh","desc":"غريبة ناعمة تذوب في الفم، مزيّنة بالفستق."}},"cardAlt":{"baklava":"بقلاوة – حلويات شرقية من BAKLAWA SWEET في آخن","kunafa":"كنافة – حلويات شرقية من BAKLAWA SWEET في آخن","maamoul":"معمول – حلويات شرقية من BAKLAWA SWEET في آخن","barazek":"برازق – حلويات شرقية من BAKLAWA SWEET في آخن","mabroumeh":"مبرومة – حلويات شرقية من BAKLAWA SWEET في آخن","halawet":"حلاوة الجبن – حلويات شرقية من BAKLAWA SWEET في آخن","osh":"عش البلبل – حلويات شرقية من BAKLAWA SWEET في آخن","ghraybeh":"غريبة – حلويات شرقية من BAKLAWA SWEET في آخن"}},"gallery":{"eyebrow":"المعرض","title":"من حلوياتنا","text":"تعرّفوا على أصناف الحلويات التي تجدونها في محلّنا.","open":"تكبير الصورة","images":{"assortment":"حلويات شرقية متنوعة على صينية دائرية","baklava":"لقطة قريبة للبقلاوة بالفستق","kunafa":"قطع كنافة على صينية دائرية","kunafaWeiss":"قطع كنافة فاتحة محشوّة بالفستق","barazek":"برازق – أقراص السمسم بالفستق","maamoul":"معمول وغريبة وبرازق على صينية واحدة","mabroumeh":"لقطة قريبة للمبرومة المحشوّة بالفستق","osh":"عش البلبل – أعشاش العجين بالفستق","halawet":"حلاوة الجبن بالفستق في طبق"}},"why":{"eyebrow":"لماذا BAKLAWA SWEET","title":"ما يميّزنا","items":[{"title":"وصفات شرقية","text":"حلويات على الطريقة الشرقية التقليدية."},{"title":"مكونات مختارة","text":"نهتم بجودة الفستق والسمن وباقي المكونات."},{"title":"طعم أصيل","text":"نكهات الحلويات الشرقية التي تعرفونها وتحبّونها."},{"title":"عناية بكل قطعة","text":"نهتم بتحضير الحلويات وتقديمها بعناية."}]},"contact":{"eyebrow":"اتصل بنا","title":"زورونا في آخن","text":"للاستفسار عن الحلويات والطلبات، تواصلوا معنا أو زورونا في المحل.","address":"العنوان","phone":"الهاتف","hours":"ساعات العمل","phoneLabel":"الهاتف:","opening":"نفتح الساعة 10:00 صباحًا","call":"اتصل الآن","directions":"الطريق إلى المحل","openMaps":"افتح في خرائط Google","mapTitle":"موقع BAKLAWA SWEET على خرائط Google","mapConsentTitle":"تحميل الخريطة","mapConsentText":"عند تحميل الخريطة تُنقل بيانات إلى Google. هل ترغب في عرض الخريطة التفاعلية؟","mapConsentButton":"عرض الخريطة","whatsapp":"راسلنا على واتساب","whatsappAria":"راسلنا على واتساب"},"footer":{"nav":"التنقل","visit":"زورونا","rights":"جميع الحقوق محفوظة.","tagline":"حلاوة الشرق في قلب آخن.","imprint":"Impressum","privacy":"Datenschutz"},"region":{"eyebrow":"آخن والمنطقة","title":"حلويات شرقية في آخن وما حولها","p1":"تجدون BAKLAWA SWEET في Wilhelmstraße 44 بمدينة آخن (Aachen). نقدم البقلاوة والكنافة والمعمول والبرازق وغيرها من الحلويات الشرقية والعربية.","p2":"نرحّب بكم من آخن والمدن القريبة، مثل Würselen وStolberg وEschweiler وHerzogenrath وAlsdorf وBaesweiler."}}, "en":{"meta":{"title":"Oriental Sweets in Aachen – Baklava & Kunafa | BAKLAWA SWEET","description":"Oriental & Arabic sweets in Aachen and the surrounding area: baklava, kunafa, maamoul, barazek. BAKLAWA SWEET, Wilhelmstraße 44, 52070 Aachen, Germany."},"brand":{"tagline":"Oriental Sweets"},"a11y":{"skip":"Skip to content","menu":"Open menu","closeMenu":"Close menu","mainNav":"Main navigation","language":"Choose language","lbClose":"Close","lbPrev":"Previous image","lbNext":"Next image","lbLabel":"Image viewer","backToTop":"Back to top"},"nav":{"home":"Home","about":"About us","specialties":"Our sweets","gallery":"Gallery","contact":"Contact"},"hero":{"eyebrow":"Aachen · Middle Eastern Sweets","title":"A Taste of the Middle East in Aachen","text":"Baklava, kunafa and maamoul. Perfect for sharing, gifting or enjoying with a cup of coffee.","ctaSpecialties":"Explore our sweets","ctaContact":"Visit us in Aachen","scroll":"Discover"},"about":{"eyebrow":"About us","title":"Sweet moments, shared","lead":"At BAKLAWA SWEET in Aachen, you’ll find a selection of traditional Middle Eastern sweets, from pistachio baklava and kunafa to maamoul, barazek and halawet el-jibn.","p1":"We care about the ingredients and the way our sweets are made. Delicate pastry layers, pistachios and just the right touch of syrup make every bite special.","p2":"Whether you’re bringing a gift, welcoming guests or picking up something to enjoy with coffee, we’d love to see you at our shop.","quote":"Sweets taste better when shared.","badge":"Traditional flavours"},"specialties":{"eyebrow":"Our sweets","title":"Baklava, Kunafa and Maamoul in Aachen","text":"Find your favourites, from crisp baklava to delicate butter cookies.","items":{"baklava":{"name":"Baklava","ar":"بقلاوة","desc":"Thin, crisp layers of pastry with pistachios and syrup."},"kunafa":{"name":"Kunafa","ar":"كنافة","desc":"Golden, crisp pastry strands filled with pistachios and sweetened with syrup."},"maamoul":{"name":"Maamoul","ar":"معمول","desc":"Delicate filled cookies with traditional decorative patterns."},"barazek":{"name":"Barazek","ar":"برازق","desc":"Thin, crunchy sesame cookies with pistachios, lovely with tea."},"mabroumeh":{"name":"Mabroumeh","ar":"مبرومة","desc":"Crisp pastry rolls filled with pistachios and sweetened with syrup."},"halawet":{"name":"Halawet el-Jibn","ar":"حلاوة الجبن","desc":"Soft cheese and semolina rolls with a creamy filling and pistachios."},"osh":{"name":"Osh el-Bulbul","ar":"عش البلبل","desc":"Little crisp pastry nests filled with whole pistachios."},"ghraybeh":{"name":"Ghraybeh","ar":"غريبة","desc":"Melt-in-your-mouth butter cookies topped with pistachios."}},"cardAlt":{"baklava":"Baklava – oriental sweet from BAKLAWA SWEET in Aachen","kunafa":"Kunafa – oriental sweet from BAKLAWA SWEET in Aachen","maamoul":"Maamoul – oriental sweet from BAKLAWA SWEET in Aachen","barazek":"Barazek – oriental sweet from BAKLAWA SWEET in Aachen","mabroumeh":"Mabroumeh – oriental sweet from BAKLAWA SWEET in Aachen","halawet":"Halawet el-Jibn – oriental sweet from BAKLAWA SWEET in Aachen","osh":"Osh el-Bulbul – oriental sweet from BAKLAWA SWEET in Aachen","ghraybeh":"Ghraybeh – oriental sweet from BAKLAWA SWEET in Aachen"}},"gallery":{"eyebrow":"Gallery","title":"A look at our sweets","text":"Explore some of the treats you’ll find in our shop.","open":"Enlarge image","images":{"assortment":"Assorted oriental sweets on a round platter","baklava":"Close-up of baklava with pistachios","kunafa":"Kunafa with melted cheese and pistachios","kunafaWeiss":"Light kunafa pieces with pistachio filling","barazek":"Barazek – sesame cookies with pistachios","maamoul":"Maamoul, ghraybeh and barazek on one platter","mabroumeh":"Close-up of pistachio-filled mabroumeh","osh":"Osh el-Bulbul – pastry nests with pistachios","halawet":"Halawet el-Jibn with pistachios on a plate"}},"why":{"eyebrow":"Why BAKLAWA SWEET","title":"What makes us special","items":[{"title":"Traditional recipes","text":"Middle Eastern sweets made in the traditional way."},{"title":"Carefully chosen ingredients","text":"We pay attention to the quality of our ingredients, from pistachios to syrup."},{"title":"Authentic taste","text":"The familiar flavours of traditional Middle Eastern sweets."},{"title":"Made with care","text":"We take care in preparing and presenting our sweets."}]},"contact":{"eyebrow":"Contact","title":"Visit us in Aachen","text":"Questions about our sweets or placing an order? Get in touch or visit us at the shop.","address":"Address","phone":"Phone","hours":"Opening hours","phoneLabel":"Phone:","opening":"We open at 10:00 am","call":"Call now","directions":"Get directions","openMaps":"Open in Google Maps","mapTitle":"Location of BAKLAWA SWEET on Google Maps","mapConsentTitle":"Load map","mapConsentText":"Loading the map transfers data to Google. Do you want to show the interactive map?","mapConsentButton":"Show map","whatsapp":"Message on WhatsApp","whatsappAria":"Message on WhatsApp"},"footer":{"nav":"Navigation","visit":"Visit us","rights":"All rights reserved.","tagline":"A taste of the Middle East in Aachen.","imprint":"Legal notice (Impressum)","privacy":"Privacy (Datenschutz)"},"region":{"eyebrow":"Aachen & region","title":"Middle Eastern sweets in Aachen and the surrounding area","p1":"Visit BAKLAWA SWEET at Wilhelmstraße 44 in Aachen, Germany. Our selection of oriental and Middle Eastern sweets includes baklava, kunafa, maamoul and barazek.","p2":"We’re happy to welcome visitors from Aachen and nearby Würselen, Stolberg, Eschweiler, Herzogenrath, Alsdorf and Baesweiler."}}};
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

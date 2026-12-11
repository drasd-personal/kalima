/*
 * Kalima word list
 * ----------------
 * Want to help? Add a word, fix a translation, or add a new language!
 * See CONTRIBUTING.md for the simple rules.
 *
 * A translation is either:
 *   "word"                      -> plain word
 *   ["word", "romanization"]    -> word + how to read it in Latin letters
 */

window.KALIMA_LANGUAGES = [
  { code: "en", name: "English", native: "English", dir: "ltr", voice: "en-US" },
  { code: "ar", name: "Arabic",  native: "العربية", dir: "rtl", voice: "ar-SA" },
  { code: "es", name: "Spanish", native: "Español", dir: "ltr", voice: "es-ES" },
  { code: "de", name: "German",  native: "Deutsch", dir: "ltr", voice: "de-DE" },
  { code: "fr", name: "French",  native: "Français", dir: "ltr", voice: "fr-FR" },
  { code: "tr", name: "Turkish", native: "Türkçe", dir: "ltr", voice: "tr-TR" }
];

window.KALIMA_CATEGORIES = {
  greetings: "👋 Greetings",
  basics:    "🧩 Basics",
  food:      "🍞 Food & drink",
  travel:    "✈️ Travel",
  numbers:   "🔢 Numbers",
  family:    "👨‍👩‍👧 Family",
  describe:  "🎨 Describing things"
};

window.KALIMA_WORDS = [
  // Greetings
  { id: "hello", cat: "greetings", en: "hello", ar: ["مرحبا", "marḥaban"], es: "hola", de: "Hallo", fr: "bonjour", tr: "merhaba" },
  { id: "goodbye", cat: "greetings", en: "goodbye", ar: ["مع السلامة", "maʿa as-salāma"], es: "adiós", de: "auf Wiedersehen", fr: "au revoir", tr: "hoşça kal" },
  { id: "thank-you", cat: "greetings", en: "thank you", ar: ["شكرًا", "shukran"], es: "gracias", de: "danke", fr: "merci", tr: "teşekkürler" },
  { id: "please", cat: "greetings", en: "please", ar: ["من فضلك", "min faḍlak"], es: "por favor", de: "bitte", fr: "s'il vous plaît", tr: "lütfen" },
  { id: "yes", cat: "greetings", en: "yes", ar: ["نعم", "naʿam"], es: "sí", de: "ja", fr: "oui", tr: "evet" },
  { id: "no", cat: "greetings", en: "no", ar: ["لا", "lā"], es: "no", de: "nein", fr: "non", tr: "hayır" },
  { id: "sorry", cat: "greetings", en: "sorry", ar: ["آسف", "āsif"], es: "lo siento", de: "Entschuldigung", fr: "désolé", tr: "özür dilerim" },
  { id: "good-morning", cat: "greetings", en: "good morning", ar: ["صباح الخير", "ṣabāḥ al-khayr"], es: "buenos días", de: "guten Morgen", fr: "bonjour", tr: "günaydın" },
  { id: "good-night", cat: "greetings", en: "good night", ar: ["تصبح على خير", "tuṣbiḥ ʿalā khayr"], es: "buenas noches", de: "gute Nacht", fr: "bonne nuit", tr: "iyi geceler" },
  { id: "welcome", cat: "greetings", en: "welcome", ar: ["أهلًا وسهلًا", "ahlan wa sahlan"], es: "bienvenido", de: "willkommen", fr: "bienvenue", tr: "hoş geldiniz" },

  // Basics
  { id: "water", cat: "basics", en: "water", ar: ["ماء", "māʾ"], es: "agua", de: "Wasser", fr: "eau", tr: "su" },
  { id: "friend", cat: "basics", en: "friend", ar: ["صديق", "ṣadīq"], es: "amigo", de: "Freund", fr: "ami", tr: "arkadaş" },
  { id: "house", cat: "basics", en: "house", ar: ["بيت", "bayt"], es: "casa", de: "Haus", fr: "maison", tr: "ev" },
  { id: "book", cat: "basics", en: "book", ar: ["كتاب", "kitāb"], es: "libro", de: "Buch", fr: "livre", tr: "kitap" },
  { id: "work", cat: "basics", en: "work", ar: ["عمل", "ʿamal"], es: "trabajo", de: "Arbeit", fr: "travail", tr: "iş" },
  { id: "money", cat: "basics", en: "money", ar: ["مال", "māl"], es: "dinero", de: "Geld", fr: "argent", tr: "para" },
  { id: "city", cat: "basics", en: "city", ar: ["مدينة", "madīna"], es: "ciudad", de: "Stadt", fr: "ville", tr: "şehir" },
  { id: "car", cat: "basics", en: "car", ar: ["سيارة", "sayyāra"], es: "coche", de: "Auto", fr: "voiture", tr: "araba" },
  { id: "phone", cat: "basics", en: "phone", ar: ["هاتف", "hātif"], es: "teléfono", de: "Telefon", fr: "téléphone", tr: "telefon" },
  { id: "love", cat: "basics", en: "love", ar: ["حب", "ḥubb"], es: "amor", de: "Liebe", fr: "amour", tr: "aşk" },
  { id: "time", cat: "basics", en: "time", ar: ["وقت", "waqt"], es: "tiempo", de: "Zeit", fr: "temps", tr: "zaman" },
  { id: "today", cat: "basics", en: "today", ar: ["اليوم", "al-yawm"], es: "hoy", de: "heute", fr: "aujourd'hui", tr: "bugün" },
  { id: "tomorrow", cat: "basics", en: "tomorrow", ar: ["غدًا", "ghadan"], es: "mañana", de: "morgen", fr: "demain", tr: "yarın" },
  { id: "yesterday", cat: "basics", en: "yesterday", ar: ["أمس", "ams"], es: "ayer", de: "gestern", fr: "hier", tr: "dün" },

  // Food & drink
  { id: "bread", cat: "food", en: "bread", ar: ["خبز", "khubz"], es: "pan", de: "Brot", fr: "pain", tr: "ekmek" },
  { id: "coffee", cat: "food", en: "coffee", ar: ["قهوة", "qahwa"], es: "café", de: "Kaffee", fr: "café", tr: "kahve" },
  { id: "tea", cat: "food", en: "tea", ar: ["شاي", "shāy"], es: "té", de: "Tee", fr: "thé", tr: "çay" },
  { id: "milk", cat: "food", en: "milk", ar: ["حليب", "ḥalīb"], es: "leche", de: "Milch", fr: "lait", tr: "süt" },
  { id: "apple", cat: "food", en: "apple", ar: ["تفاحة", "tuffāḥa"], es: "manzana", de: "Apfel", fr: "pomme", tr: "elma" },
  { id: "chicken", cat: "food", en: "chicken", ar: ["دجاج", "dajāj"], es: "pollo", de: "Hähnchen", fr: "poulet", tr: "tavuk" },
  { id: "rice", cat: "food", en: "rice", ar: ["أرز", "aruzz"], es: "arroz", de: "Reis", fr: "riz", tr: "pirinç" },
  { id: "restaurant", cat: "food", en: "restaurant", ar: ["مطعم", "maṭʿam"], es: "restaurante", de: "Restaurant", fr: "restaurant", tr: "restoran" },
  { id: "delicious", cat: "food", en: "delicious", ar: ["لذيذ", "ladhīdh"], es: "delicioso", de: "lecker", fr: "délicieux", tr: "lezzetli" },

  // Travel
  { id: "airport", cat: "travel", en: "airport", ar: ["مطار", "maṭār"], es: "aeropuerto", de: "Flughafen", fr: "aéroport", tr: "havalimanı" },
  { id: "hotel", cat: "travel", en: "hotel", ar: ["فندق", "funduq"], es: "hotel", de: "Hotel", fr: "hôtel", tr: "otel" },
  { id: "ticket", cat: "travel", en: "ticket", ar: ["تذكرة", "tadhkira"], es: "billete", de: "Ticket", fr: "billet", tr: "bilet" },
  { id: "beach", cat: "travel", en: "beach", ar: ["شاطئ", "shāṭiʾ"], es: "playa", de: "Strand", fr: "plage", tr: "plaj" },
  { id: "street", cat: "travel", en: "street", ar: ["شارع", "shāriʿ"], es: "calle", de: "Straße", fr: "rue", tr: "sokak" },
  { id: "left", cat: "travel", en: "left", ar: ["يسار", "yasār"], es: "izquierda", de: "links", fr: "gauche", tr: "sol" },
  { id: "right", cat: "travel", en: "right", ar: ["يمين", "yamīn"], es: "derecha", de: "rechts", fr: "droite", tr: "sağ" },
  { id: "where", cat: "travel", en: "where?", ar: ["أين؟", "ayna?"], es: "¿dónde?", de: "wo?", fr: "où ?", tr: "nerede?" },
  { id: "how-much", cat: "travel", en: "how much?", ar: ["كم؟", "kam?"], es: "¿cuánto?", de: "wie viel?", fr: "combien ?", tr: "ne kadar?" },

  // Numbers
  { id: "one", cat: "numbers", en: "one", ar: ["واحد", "wāḥid"], es: "uno", de: "eins", fr: "un", tr: "bir" },
  { id: "two", cat: "numbers", en: "two", ar: ["اثنان", "ithnān"], es: "dos", de: "zwei", fr: "deux", tr: "iki" },
  { id: "three", cat: "numbers", en: "three", ar: ["ثلاثة", "thalātha"], es: "tres", de: "drei", fr: "trois", tr: "üç" },
  { id: "four", cat: "numbers", en: "four", ar: ["أربعة", "arbaʿa"], es: "cuatro", de: "vier", fr: "quatre", tr: "dört" },
  { id: "five", cat: "numbers", en: "five", ar: ["خمسة", "khamsa"], es: "cinco", de: "fünf", fr: "cinq", tr: "beş" },
  { id: "ten", cat: "numbers", en: "ten", ar: ["عشرة", "ʿashara"], es: "diez", de: "zehn", fr: "dix", tr: "on" },

  // Family
  { id: "mother", cat: "family", en: "mother", ar: ["أم", "umm"], es: "madre", de: "Mutter", fr: "mère", tr: "anne" },
  { id: "father", cat: "family", en: "father", ar: ["أب", "ab"], es: "padre", de: "Vater", fr: "père", tr: "baba" },
  { id: "brother", cat: "family", en: "brother", ar: ["أخ", "akh"], es: "hermano", de: "Bruder", fr: "frère", tr: "erkek kardeş" },
  { id: "sister", cat: "family", en: "sister", ar: ["أخت", "ukht"], es: "hermana", de: "Schwester", fr: "sœur", tr: "kız kardeş" },
  { id: "child", cat: "family", en: "child", ar: ["طفل", "ṭifl"], es: "niño", de: "Kind", fr: "enfant", tr: "çocuk" },
  { id: "family", cat: "family", en: "family", ar: ["عائلة", "ʿāʾila"], es: "familia", de: "Familie", fr: "famille", tr: "aile" },

  // Describing things
  { id: "happy", cat: "describe", en: "happy", ar: ["سعيد", "saʿīd"], es: "feliz", de: "glücklich", fr: "heureux", tr: "mutlu" },
  { id: "tired", cat: "describe", en: "tired", ar: ["متعب", "mutʿab"], es: "cansado", de: "müde", fr: "fatigué", tr: "yorgun" },
  { id: "big", cat: "describe", en: "big", ar: ["كبير", "kabīr"], es: "grande", de: "groß", fr: "grand", tr: "büyük" },
  { id: "small", cat: "describe", en: "small", ar: ["صغير", "ṣaghīr"], es: "pequeño", de: "klein", fr: "petit", tr: "küçük" },
  { id: "beautiful", cat: "describe", en: "beautiful", ar: ["جميل", "jamīl"], es: "hermoso", de: "schön", fr: "beau", tr: "güzel" },
  { id: "new", cat: "describe", en: "new", ar: ["جديد", "jadīd"], es: "nuevo", de: "neu", fr: "nouveau", tr: "yeni" }
];

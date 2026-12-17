// All user-facing strings, in English, Bangla and Italian — every
// locale is fully translated (title, greeting, phone/name steps,
// placeholders, errors, bot replies). The English copy is the original
// csnItalia wording, kept word for word. The Bangla / Italian strings
// come from the host site's own config; the brand name stays
// 'CSN Assistant' in all locales.

export const STRINGS = {
  en: {
    title: 'CSN Assistant',
    subtitle: 'Here 24/7 for your services',
    helpBubble: 'Do you need help?',
    greetingStrong: 'Welcome to CSN Assistant 👋',
    greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
    suggestions: [
      'What service do I need?',
      'What documents do I need to prepare?',
      'I want to speak to an operator',
    ],
    askPhoneText: 'Thanks for your message! 😊\n\nFirst, please share your ',
    askPhoneStrong: 'mobile number',
    askPhoneRest: ' so I can pass your request to our team and they can get in touch with you. 📱',
    phonePlaceholder: '333 123 4567',
    phoneAriaLabel: 'Italian mobile number',
    phonePrivacy: '🔒 Private & secure. We’ll only use it to reply to you, never to share or spam.',
    phoneLandlineError: 'That looks like a landline. Please enter an Italian mobile number starting with 3.',
    phoneInvalidError: 'Please enter a valid Italian mobile number, e.g. 333 123 4567',
    phoneContinue: 'Continue',
    askNameText: 'Thank you! And how should we call you?',
    askNameNote: 'Optional — you can skip this.',
    namePlaceholder: 'Your name',
    nameSkip: 'Skip for now',
    composerPlaceholder: 'Start conversation…',
    composerLockedPlaceholder: 'Enter your number above…',
    attachFile: 'Attach a file',
    removeAttachment: 'Remove attachment',
    attachmentTooLarge: 'That file is too large. Please choose a file up to 10 MB.',
    attachmentTooMany: 'You can attach up to 5 files at a time.',
    attachmentTypeNotAllowed: 'That file type is not supported. Please choose an image, video, PDF or document.',
    loadFailed: 'Your chat couldn’t be loaded. Please try again later.',
    genericError: 'Something went wrong. Please try again.',
    keepWritingNote: 'You can keep writing here in the meantime.',
    // Words in the visitor's first message that pick the reply after
    // sign-up: greetingService, greetingDocuments or greetingOperator, in
    // that order; with none of them, greetingDefault.
    serviceWords: ['service'],
    documentsWords: ['documents'],
    operatorWords: ['operator'],
    greetingService: 'Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.',
    greetingDocuments: 'Which service are you interested in? I’ll list the documents to prepare.',
    greetingOperator: 'Your request is registered. An operator will message you on ',
    greetingOperatorRest: ' (Mon–Fri, 9:00–18:00).',
    greetingDefault: 'I’ve passed your message to our team. They’ll reply on ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfect, ${name}! ✅ `,
    perfectWithoutName: 'Perfect! ✅ ',
    skipForNow: 'Skip for now',
    viewCourse: 'View course',
    enroll: 'Enroll',
    enrollIn: (course) => `I’d like to enroll in “${course}”`,
    enrolled: 'You’re enrolled',
    viewExam: 'View details',
    register: 'Register',
    registerFor: (exam, where) => `I’d like to register for “${exam}” (${where})`,
    free: 'Free',
    priceFrom: (price) => `from ${price}`,
    pricePeriods: { monthly: '/ month', quarterly: '/ quarter', yearly: '/ year' },
  },
  bn: {
    title: 'CSN Assistant',
    subtitle: 'আপনার সেবায় ২৪/৭',
    helpBubble: 'আপনার কি কোনো সাহায্য প্রয়োজন?',
    greetingStrong: 'হ্যালো, স্বাগতম! 👋',
    greetingRest: 'আমি আপনাকে প্রয়োজনীয় সেবা খুঁজে পেতে, সেবার শর্তাবলি বুঝতে এবং কী কী ডকুমেন্ট প্রস্তুত করতে হবে তা জানতে সাহায্য করতে পারি।',
    suggestions: [
      'আমার কোন সেবাটি প্রয়োজন?',
      'আমাকে কী কী ডকুমেন্ট প্রস্তুত করতে হবে?',
      'আমি একজন অপারেটরের সাথে কথা বলতে চাই',
    ],
    askPhoneText: 'আপনার মেসেজের জন্য ধন্যবাদ! 😊\n\nপ্রথমে, আপনার ',
    askPhoneStrong: 'মোবাইল নম্বর',
    askPhoneRest: ' টি দিন, যাতে আমি আপনার অনুরোধটি আমাদের টিমের কাছে পৌঁছে দিতে পারি এবং তারা আপনার সাথে যোগাযোগ করতে পারে। 📱',
    phonePlaceholder: '333 123 4567',
    phoneAriaLabel: 'Italian mobile number',
    phonePrivacy: '🔒 ব্যক্তিগত ও নিরাপদ। আমরা শুধু আপনাকে উত্তর দিতে এটি ব্যবহার করব, কখনো শেয়ার বা স্প্যাম করব না।',
    phoneLandlineError: 'এটি ল্যান্ডলাইন নম্বর বলে মনে হচ্ছে। 3 দিয়ে শুরু হওয়া একটি ইতালিয়ান মোবাইল নম্বর দিন।',
    phoneInvalidError: 'একটি সঠিক ইতালিয়ান মোবাইল নম্বর দিন, যেমন 333 123 4567',
    phoneContinue: 'চালিয়ে যান',
    askNameText: 'ধন্যবাদ! আপনাকে কী নামে ডাকব?',
    askNameNote: 'ঐচ্ছিক — আপনি এড়িয়ে যেতে পারেন।',
    namePlaceholder: 'আপনার নাম',
    nameSkip: 'এখন এড়িয়ে যান',
    composerPlaceholder: 'কথোপকথন শুরু করুন…',
    composerLockedPlaceholder: 'উপরে আপনার নম্বর দিন…',
    attachFile: 'ফাইল সংযুক্ত করুন',
    removeAttachment: 'সংযুক্তি সরান',
    attachmentTooLarge: 'ফাইলটি অনেক বড়। অনুগ্রহ করে সর্বোচ্চ ১০ MB-এর ফাইল বেছে নিন।',
    attachmentTooMany: 'একবারে সর্বোচ্চ ৫টি ফাইল সংযুক্ত করতে পারবেন।',
    attachmentTypeNotAllowed: 'এই ধরনের ফাইল সমর্থিত নয়। অনুগ্রহ করে ছবি, ভিডিও, PDF বা ডকুমেন্ট বেছে নিন।',
    loadFailed: 'আপনার চ্যাট লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
    genericError: 'কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
    keepWritingNote: 'এর মধ্যে আপনি এখানে লিখতে থাকতে পারেন।',
    serviceWords: ['সেবা', 'service'],
    documentsWords: ['ডকুমেন্ট', 'নথি', 'documents'],
    operatorWords: ['অপারেটর', 'operator'],
    greetingService: 'আপনার পরিস্থিতি সম্পর্কে একটু বলুন (যেমন ট্যাক্স রিটার্ন, ISEE, রেসিডেন্স পারমিট), আমি সঠিক সেবাটি সাজেস্ট করব।',
    greetingDocuments: 'আপনি কোন সেবায় আগ্রহী? আমি প্রস্তুত করার ডকুমেন্টগুলোর তালিকা দেব।',
    greetingOperator: 'আপনার অনুরোধটি নিবন্ধিত হয়েছে। একজন অপারেটর আপনাকে মেসেজ করবেন ',
    greetingOperatorRest: ' (সোম–শুক্র, ৯:০০–১৮:০০)।',
    greetingDefault: 'আমি আপনার মেসেজটি আমাদের টিমের কাছে পৌঁছে দিয়েছি। তারা উত্তর দেবে ',
    greetingDefaultRest: '।',
    perfectWithName: (name) => `দারুণ, ${name}! ✅ `,
    perfectWithoutName: 'দারুণ! ✅ ',
    skipForNow: 'এখন এড়িয়ে যান',
    viewCourse: 'কোর্সের বিস্তারিত',
    enroll: 'ভর্তি হন',
    enrollIn: (course) => `আমি “${course}” কোর্সে ভর্তি হতে চাই`,
    enrolled: 'ভর্তি সম্পন্ন হয়েছে',
    viewExam: 'বিস্তারিত দেখুন',
    register: 'রেজিস্ট্রেশন',
    registerFor: (exam, where) => `আমি “${exam}” পরীক্ষায় রেজিস্ট্রেশন করতে চাই (${where})`,
    free: 'ফ্রি',
    priceFrom: (price) => `${price} থেকে`,
    pricePeriods: { monthly: '/ মাস', quarterly: '/ ৩ মাস', yearly: '/ বছর' },
  },
  it: {
    title: 'CSN Assistant',
    subtitle: 'Qui per te 24/7',
    helpBubble: 'Hai bisogno di aiuto?',
    greetingStrong: 'Ciao, benvenuto! 👋',
    greetingRest: 'Posso aiutarti a trovare un servizio, capire i requisiti o sapere quali documenti preparare.',
    suggestions: [
      'Di quale servizio ho bisogno?',
      'Quali documenti devo preparare?',
      'Vorrei parlare con un operatore',
    ],
    askPhoneText: 'Grazie per il tuo messaggio! 😊\n\nPer prima cosa, condividi il tuo ',
    askPhoneStrong: 'numero di cellulare',
    askPhoneRest: ' così posso inoltrare la tua richiesta al nostro team e loro potranno contattarti. 📱',
    phonePlaceholder: '333 123 4567',
    phoneAriaLabel: 'Italian mobile number',
    phonePrivacy: '🔒 Privato e sicuro. Lo useremo solo per risponderti, mai per condividerlo o inviarti spam.',
    phoneLandlineError: 'Sembra un numero fisso. Inserisci un numero di cellulare italiano che inizia con 3.',
    phoneInvalidError: 'Inserisci un numero di cellulare italiano valido, ad es. 333 123 4567',
    phoneContinue: 'Continua',
    askNameText: 'Grazie! Come dobbiamo chiamarti?',
    askNameNote: 'Facoltativo — puoi saltare questo passaggio.',
    namePlaceholder: 'Il tuo nome',
    nameSkip: 'Salta per ora',
    composerPlaceholder: 'Inizia la conversazione…',
    composerLockedPlaceholder: 'Inserisci il tuo numero qui sopra…',
    attachFile: 'Allega un file',
    removeAttachment: 'Rimuovi allegato',
    attachmentTooLarge: 'Il file è troppo grande. Scegli un file fino a 10 MB.',
    attachmentTooMany: 'Puoi allegare fino a 5 file alla volta.',
    attachmentTypeNotAllowed: 'Questo tipo di file non è supportato. Scegli un’immagine, un video, un PDF o un documento.',
    loadFailed: 'Non è stato possibile caricare la chat. Riprova più tardi.',
    genericError: 'Qualcosa è andato storto. Riprova.',
    keepWritingNote: 'Nel frattempo puoi continuare a scrivere qui.',
    // Stems: 'servizi' also finds servizio, 'document' documento / documenti
    // and the English documents, 'operator' operatore / operatori.
    serviceWords: ['servizi', 'service'],
    documentsWords: ['document'],
    operatorWords: ['operator'],
    greetingService: 'Raccontami un po’ della tua situazione (ad es. dichiarazione dei redditi, ISEE, permesso di soggiorno) e ti suggerirò il servizio giusto.',
    greetingDocuments: 'A quale servizio sei interessato? Ti elencherò i documenti da preparare.',
    greetingOperator: 'La tua richiesta è stata registrata. Un operatore ti scriverà su ',
    greetingOperatorRest: ' (lun–ven, 9:00–18:00).',
    greetingDefault: 'Ho inoltrato il tuo messaggio al nostro team. Ti risponderanno su ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfetto, ${name}! ✅ `,
    perfectWithoutName: 'Perfetto! ✅ ',
    skipForNow: 'Salta per ora',
    viewCourse: 'Dettagli del corso',
    enroll: 'Iscriviti',
    enrollIn: (course) => `Vorrei iscrivermi al corso “${course}”`,
    enrolled: 'Iscrizione completata',
    viewExam: 'Dettagli dell’esame',
    register: 'Iscrizione',
    registerFor: (exam, where) => `Vorrei iscrivermi all’esame “${exam}” (${where})`,
    free: 'Gratis',
    priceFrom: (price) => `da ${price}`,
    pricePeriods: { monthly: '/ mese', quarterly: '/ trimestre', yearly: '/ anno' },
  },
};

export function stringsFor(locale, stringsMap) {
  const map = stringsMap || STRINGS;
  return map[locale] || map.en || STRINGS.en;
}

// Merge host-provided language strings over the built-in defaults.
// `custom` is a map of locale -> partial strings, e.g.
//   { en: { greetingStrong: 'Hello!' }, fr: { title: 'Assistant CSN', ... } }
// For each locale, start from that locale's built-in strings if it exists,
// otherwise from the English defaults, then shallow-merge the host's keys
// over it — anything the host does not pass keeps the default. A brand-new
// language (fr, es, ar, …) works the same way, with English as its base.
// Function values (e.g. perfectWithName) pass through untouched.
export function mergeStrings(custom) {
  const merged = { ...STRINGS };
  if (!custom || typeof custom !== 'object') return merged;
  for (const [locale, strings] of Object.entries(custom)) {
    if (!strings || typeof strings !== 'object') continue;
    merged[locale] = { ...(STRINGS[locale] || STRINGS.en), ...strings };
  }
  return merged;
}

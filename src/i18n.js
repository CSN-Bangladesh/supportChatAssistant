// All user-facing strings, in English, Bangla and Italian.
// The English copy is the original csnItalia wording, kept word for word.
// The Bangla / Italian quick replies come from the csnItalia ChatController
// defaults; the other strings are the same messages translated.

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
    loadFailed: 'Your chat couldn’t be loaded. Please try again later.',
    genericError: 'Something went wrong. Please try again.',
    keepWritingNote: 'You can keep writing here in the meantime.',
    greetingService: 'Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.',
    greetingDocuments: 'Which service are you interested in? I’ll list the documents to prepare.',
    greetingOperator: 'Your request is registered. An operator will message you on ',
    greetingOperatorRest: ' (Mon–Fri, 9:00–18:00).',
    greetingDefault: 'I’ve passed your message to our team. They’ll reply on ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfect, ${name}! ✅ `,
    perfectWithoutName: 'Perfect! ✅ ',
    skipForNow: 'Skip for now',
  },
  bn: {
    title: 'CSN Assistant',
    subtitle: 'Here 24/7 for your services',
    helpBubble: 'Do you need help?',
    greetingStrong: 'Welcome to CSN Assistant 👋',
    greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
    suggestions: [
      'আমার কোন পরিষেবা দরকার?',
      'কোন নথি প্রস্তুত করতে হবে?',
      'আমি একজন অপারেটরের সাথে কথা বলতে চাই',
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
    loadFailed: 'Your chat couldn’t be loaded. Please try again later.',
    genericError: 'Something went wrong. Please try again.',
    keepWritingNote: 'You can keep writing here in the meantime.',
    greetingService: 'Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.',
    greetingDocuments: 'Which service are you interested in? I’ll list the documents to prepare.',
    greetingOperator: 'Your request is registered. An operator will message you on ',
    greetingOperatorRest: ' (Mon–Fri, 9:00–18:00).',
    greetingDefault: 'I’ve passed your message to our team. They’ll reply on ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfect, ${name}! ✅ `,
    perfectWithoutName: 'Perfect! ✅ ',
    skipForNow: 'Skip for now',
  },
  it: {
    title: 'CSN Assistant',
    subtitle: 'Here 24/7 for your services',
    helpBubble: 'Do you need help?',
    greetingStrong: 'Welcome to CSN Assistant 👋',
    greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
    suggestions: [
      'Di quale servizio ho bisogno?',
      'Quali documenti devo preparare?',
      'Voglio parlare con un operatore',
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
    loadFailed: 'Your chat couldn’t be loaded. Please try again later.',
    genericError: 'Something went wrong. Please try again.',
    keepWritingNote: 'You can keep writing here in the meantime.',
    greetingService: 'Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.',
    greetingDocuments: 'Which service are you interested in? I’ll list the documents to prepare.',
    greetingOperator: 'Your request is registered. An operator will message you on ',
    greetingOperatorRest: ' (Mon–Fri, 9:00–18:00).',
    greetingDefault: 'I’ve passed your message to our team. They’ll reply on ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfect, ${name}! ✅ `,
    perfectWithoutName: 'Perfect! ✅ ',
    skipForNow: 'Skip for now',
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

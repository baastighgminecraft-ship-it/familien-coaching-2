// All copy lives here in both languages. German is the default; components
// read the active language through src/i18n.tsx. Remove a section by deleting
// it from App.tsx.

export type Locale = 'de' | 'en'

export const locales: Locale[] = ['de', 'en']

export const localeNames: Record<Locale, string> = { de: 'Deutsch', en: 'English' }

const brandName = 'Herzfaden'
const coachName = 'Fatima'

export type FeatureKey = 'conflict' | 'boundaries' | 'progress' | 'everyday'
export type TopicKey = 'erstgespraech' | 'einzel' | 'paket' | 'frage'

const en = {
  meta: {
    title: `${brandName} – Family coaching with ${coachName}, by video or phone`,
    description: `Family coaching with ${coachName}: talk to each other again and truly understand each other – by video or phone. Free first call. Send your request now.`,
    ogLocale: 'en_US',
  },
  brand: {
    name: brandName,
    tagline: 'Family coaching that connects.',
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer',
    mobileMenu: 'Menu',
  },
  language: {
    label: 'Language',
  },
  theme: {
    label: 'Appearance',
    light: 'Bright mode',
    dark: 'Dark mode',
    toLight: 'Switch to bright mode',
    toDark: 'Switch to dark mode',
  },
  nav: {
    links: [
      { label: 'Services', href: '#features' },
      { label: 'How it works', href: '#how' },
      { label: 'About me', href: '#about' },
      { label: 'Families', href: '#customers' },
      { label: 'Pricing', href: '#pricing' },
    ],
    cta: { label: 'First call', href: '#cta' },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    badge: 'Free first call',
    title: ['Talk to each other again', 'and truly understand each other'],
    highlight: 'understand',
    description:
      `I’m ${coachName}, a family coach for parents, children and teenagers. Together we find out what your family needs – with clear steps that work in real everyday life. By video or phone.`,
    primary: { label: 'Book a free first call', href: '#cta' },
    secondary: { label: 'See how it works', href: '#how' },
    footnote: '20 minutes, free and without obligation. By video or phone.',
    photo: {
      alt: 'A family of four laughs together on a bright cream sofa in a sunlit living room.',
      rating: '4.9 / 5',
      families: '250+ families coached',
      quote: '“For the first time in a long while, our evenings are calm again.”',
      quoteName: 'Sabine K., mother of two',
    },
  },
  features: {
    eyebrow: 'What I can help with',
    title: 'Support for the things families really struggle with',
    description: 'Every topic is different. We look closely and find ways that fit your family.',
    items: [
      {
        key: 'conflict' as FeatureKey,
        title: 'Defuse conflicts',
        description: 'Arguments turn back into conversations – calm, clear and respectful.',
        alt: 'A mother and her son sit at the kitchen table with mugs of cocoa, smiling and listening to each other.',
      },
      {
        key: 'boundaries' as FeatureKey,
        title: 'Boundaries that stick',
        description: 'Clear rules that everyone understands and supports.',
        alt: 'A father reads a bedtime story to his child in bed under warm lamp light.',
      },
      {
        key: 'progress' as FeatureKey,
        title: 'Change you can feel',
        description: 'More good conversations, fewer heated moments – week by week.',
        alt: 'A family of four laughs together while playing a wooden board game at the table.',
      },
      {
        key: 'everyday' as FeatureKey,
        title: 'Make everyday life lighter',
        description: 'Morning routine, homework, screen time – with a plan that works.',
        alt: 'A father and his daughter prepare breakfast together in a bright kitchen.',
      },
    ],
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Three steps to a calmer home',
    items: [
      {
        title: 'Free first call',
        description: 'I listen, find out what is going on and tell you honestly whether I can help.',
      },
      {
        title: 'Find new ways together',
        description: 'In 4 to 6 sessions we look at where things get stuck and try new ways in everyday life.',
      },
      {
        title: 'An everyday life that holds up',
        description: 'You get a plan with small steps and rituals that strengthen your family.',
      },
    ],
  },
  about: {
    eyebrow: 'About me',
    title: `I’m ${coachName}.`,
    photoAlt: `Portrait of ${coachName} wearing a light headscarf and a yellow top.`,
    caption: `${coachName}, your family coach`,
    paragraphs: [
      `I’m ${coachName} – family coach, mother and founder of ${brandName}. For twelve years I have been helping families talk to each other again and understand each other better.`,
      'I am a Muslim woman and wear a headscarf. Every family is welcome with me – without prejudice and with great respect for your own way of life.',
      'My approach is simple: listen first, then find small steps together that really hold up in everyday life.',
    ],
    facts: ['Free first call', 'Evening slots available', 'By video or phone'],
    cta: 'Book a free first call',
  },
  showcase: {
    eyebrow: 'A look inside',
    title: 'Coaching that makes a visible difference',
    note: 'The photos in this section are illustrative scenes. The portrait of Fatima in “About me” is a real photo.',
    tabs: [
      {
        key: 'first',
        title: 'First call',
        description: '20 minutes, free: we find out what is going on and whether I can help.',
        alt: `Illustrative video-call scene: a coach wearing a light headscarf and a yellow top talks to a couple over a laptop.`,
        meta: 'Free · Video or phone',
      },
      {
        key: 'sessions',
        title: 'Sessions',
        description: 'By video or phone – with clear steps for everyday life.',
        alt: 'A mother and her teenage daughter talk openly to each other on a sofa.',
        meta: '60 minutes · Video or phone',
      },
      {
        key: 'everyday',
        title: 'Everyday life at home',
        description: 'Small rituals and a plan that holds up in real family life.',
        alt: 'A family cooks and laughs together in a warm kitchen in the evening.',
        meta: 'Weekly plan & rituals',
      },
    ],
  },
  metrics: [
    { value: 250, suffix: '+', label: 'Families coached' },
    { value: 4.9, decimals: 1, label: 'Average rating' },
    { value: 96, suffix: '%', label: 'Would recommend' },
    { value: 12, label: 'Years of experience' },
  ],
  testimonials: {
    eyebrow: 'Voices from practice',
    title: 'What families say after coaching',
    items: [
      {
        quote:
          'After three sessions, mornings were no longer a battle. We get up, have breakfast and nobody shouts. I did not think that was possible.',
        name: 'Sabine K.',
        role: 'Mother of two (7 and 10)',
        hue: 250,
      },
      {
        quote: 'I was sceptical whether this kind of thing helps. But now we really talk to each other instead of past each other.',
        name: 'Thomas B.',
        role: 'Father of a daughter (15)',
        hue: 170,
      },
      {
        quote: 'Our daughter did not want to join at first. After the second session she asked when the next video call was.',
        name: 'Nadia Ö.',
        role: 'Mother of a daughter (13)',
        hue: 20,
      },
      {
        quote: 'The rules sound simple, but they stick. Even on stressful days we now know how to stay calm.',
        name: 'Markus L.',
        role: 'Father of twins (8)',
        hue: 300,
      },
      {
        quote: 'As a single mother I was often at my limit. The weekly plan gave me room to breathe.',
        name: 'Petra H.',
        role: 'Single mother of a son (9)',
        hue: 120,
      },
      {
        quote: 'We started as a patchwork family and learned to argue fairly. That helped more than any book.',
        name: 'Elena S.',
        role: 'Mother in a patchwork family with three children',
        hue: 40,
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Clear prices, no surprises',
    description: 'The first call is free. After that you only book the sessions you need – by video or phone.',
    formatsLabel: 'Format: video or phone',
    formats: [
      { key: 'video' as const, label: 'Video call' },
      { key: 'phone' as const, label: 'Phone call' },
    ],
    popular: 'Popular',
    disclaimerPrefix:
      'Family coaching is not psychotherapy and does not replace medical or psychotherapeutic treatment. Our',
    termsLabel: 'terms and conditions',
    disclaimerJoin: 'and',
    privacyLabel: 'privacy policy',
    disclaimerEnd: 'apply.',
    tiers: [
      {
        name: 'First call',
        price: 0,
        topic: 'erstgespraech' as TopicKey,
        description: `Get to know ${coachName} and describe what is going on.`,
        cta: 'Request a call',
        unit: 'free and without obligation',
        features: [
          '20 minutes by video or phone',
          'Honest check whether it is a good fit',
          'One first concrete idea for your everyday life',
          'No obligation',
        ],
      },
      {
        name: 'Single session',
        price: 89,
        topic: 'einzel' as TopicKey,
        description: 'One session for parents, one child or the whole family.',
        cta: 'Book a session',
        unit: 'per session (60 min)',
        popular: true,
        features: [
          '60 minutes by video or phone',
          'Flexible times, also in the evening',
          'Small steps for everyday life',
          'Exercises and materials included',
          'Short follow-up question by message',
        ],
      },
      {
        name: 'Family package',
        price: 390,
        topic: 'paket' as TopicKey,
        description: 'Five sessions for coaching that really makes a difference – and you save €55 compared with five single sessions.',
        cta: 'Request the package',
        unit: 'for 5 sessions',
        features: [
          '5 sessions of 60 minutes by video or phone',
          'Parents and children together',
          'Plan with rituals for everyday life',
          'Reachable between sessions',
          'Review and closing session',
        ],
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Good to know',
    items: [
      {
        q: 'Who is family coaching for?',
        a: 'For parents, children and teenagers who are stuck on one topic: arguments, boundaries, school stress, screen time or transitions such as separation, a move or a new sibling.',
      },
      {
        q: 'What happens in the first call?',
        a: 'You tell me briefly what is going on. I ask questions, sort through what I hear and tell you honestly whether and how I can help. 20 minutes, free, by video or phone – without obligation.',
      },
      {
        q: 'Does everyone in the family have to take part?',
        a: 'No. We often start with the parents. Children and teenagers join when it suits them and they want to.',
      },
      {
        q: 'How long does the coaching take?',
        a: 'Usually 4 to 6 sessions over 2 to 3 months. You decide at any time whether to continue.',
      },
      {
        q: 'What does family coaching cost?',
        a: 'The first call is free. A single session (60 minutes) costs €89; the family package with five sessions costs €390 – by video or phone. All prices are final prices; no extra costs apply.',
      },
      {
        q: 'Does the coaching take place at our home?',
        a: 'No. Every call – from the first call to the last session – takes place by video or phone. You only need a quiet spot and a stable connection.',
      },
      {
        q: 'Is family coaching therapy?',
        a: 'No. Family coaching is prevention and education – not psychotherapy, not medical treatment and not a diagnosis. If I notice that you need medical or psychotherapeutic help, I will say so openly.',
      },
      {
        q: 'Does health insurance cover the cost?',
        a: 'Family coaching is prevention and education, not therapy. Health insurers usually do not cover it. I can issue an invoice on request.',
      },
      {
        q: 'How do I pay?',
        a: 'You receive an invoice by email, payable within 14 days by bank transfer. No subscription and no automatic renewal.',
      },
      {
        q: 'Is everything confidential?',
        a: 'Yes. Conversations are treated confidentially. I do not pass on any content to third parties without your consent.',
      },
      {
        q: 'What if we are in a crisis?',
        a: 'Family coaching does not replace therapy or emergency counselling. If I see that you need more, I will say so openly and help you find the right support. In an acute crisis, Telefonseelsorge is there around the clock, free of charge: 0800 111 0 111 or 0800 222 222 2. In an emergency, dial 112.',
      },
    ],
  },
  cta: {
    eyebrow: 'Free first call',
    title: 'Give your family a calmer week',
    description: `Tell me briefly what is going on – ${coachName} will get back to you personally.`,
    nameLabel: 'Name',
    namePlaceholder: 'First and last name',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@email.com',
    phoneLabel: 'Phone (optional)',
    phonePlaceholder: 'For a callback',
    topicLabel: 'What is it about?',
    topicPlaceholder: 'Please choose',
    topicOptions: [
      { value: 'erstgespraech' as TopicKey, label: 'Free first call' },
      { value: 'einzel' as TopicKey, label: 'Single session (€89)' },
      { value: 'paket' as TopicKey, label: 'Family package (€390)' },
      { value: 'frage' as TopicKey, label: 'Something else' },
    ],
    messageLabel: 'Message (optional)',
    messagePlaceholder: 'One or two sentences are enough.',
    consent:
      'I have read the privacy policy and acknowledge that my details will be stored to handle my request.',
    linksPrefix: 'More information:',
    privacyLabel: 'Privacy policy',
    termsLabel: 'Terms & withdrawal',
    cookiesLabel: 'Cookie notice',
    button: 'Send request',
    sending: 'Sending …',
    successTitle: 'Thank you! Your request has reached me.',
    successText: `${coachName} will get back to you personally – usually within 1 to 2 working days.`,
    successReset: 'Send another request',
    note: 'No newsletter, no sharing of your data.',
    honeypotLabel: 'Website',
    errors: {
      name: 'Please enter your name.',
      invalidEmail: 'Enter a valid email address.',
      consent: 'Please confirm that you have read the privacy policy.',
      message: 'Your message is too long (maximum 1000 characters).',
      rate: 'Too many requests. Please try again a little later.',
      storage: 'Your request could not be saved right now. Please try again or send an email.',
      network: 'The connection did not work. Please check your internet and try again.',
      generic: 'Something went wrong. Please try again.',
    },
  },
  footer: {
    blurb: `Family coaching with ${coachName} that connects – for more understanding and ease in everyday life.`,
    columns: [
      {
        title: 'Services',
        links: [
          { label: 'Family coaching', href: '#features' },
          { label: 'How it works', href: '#how' },
          { label: 'A look inside', href: '#insights' },
          { label: 'Pricing', href: '#pricing' },
        ],
      },
      {
        title: 'About',
        links: [
          { label: 'About me', href: '#about' },
          { label: 'Families', href: '#customers' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Contact', href: '#cta' },
        ],
      },
    ],
    legalTitle: 'Legal',
    legalLinks: {
      impressum: 'Imprint',
      datenschutz: 'Privacy policy',
      agb: 'Terms & withdrawal',
      cookies: 'Cookie notice',
    },
    photoNote: `The portrait of ${coachName} is a real photo. All other photos are illustrative scenes.`,
    legalNote: 'Legal notices on this website are provided in German.',
    legal: `© ${new Date().getFullYear()} ${brandName} · ${coachName}`,
  },
}

export type Content = typeof en

const de: Content = {
  meta: {
    title: `${brandName} – Familiencoaching mit ${coachName} per Video & Telefon`,
    description: `Familiencoaching mit ${coachName}: wieder miteinander reden und sich verstehen – per Video oder Telefon. Kostenloses Erstgespräch. Jetzt Anfrage senden.`,
    ogLocale: 'de_DE',
  },
  brand: {
    name: brandName,
    tagline: 'Familiencoaching, das verbindet.',
  },
  a11y: {
    skip: 'Zum Inhalt springen',
    mainNav: 'Hauptnavigation',
    footerNav: 'Fußzeile',
    mobileMenu: 'Menü',
  },
  language: {
    label: 'Sprache',
  },
  theme: {
    label: 'Darstellung',
    light: 'Helle Ansicht',
    dark: 'Dunkle Ansicht',
    toLight: 'Zur hellen Ansicht wechseln',
    toDark: 'Zur dunklen Ansicht wechseln',
  },
  nav: {
    links: [
      { label: 'Angebot', href: '#features' },
      { label: 'So funktioniert’s', href: '#how' },
      { label: 'Über mich', href: '#about' },
      { label: 'Familien', href: '#customers' },
      { label: 'Preise', href: '#pricing' },
    ],
    cta: { label: 'Erstgespräch', href: '#cta' },
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
  },
  hero: {
    badge: 'Kostenloses Erstgespräch',
    title: ['Wieder miteinander reden', 'und sich verstehen'],
    highlight: 'verstehen',
    description:
      `Ich bin ${coachName} und begleite als Familiencoach Eltern, Kinder und Jugendliche. Gemeinsam finden wir heraus, was Ihre Familie braucht – mit klaren Schritten, die im Alltag halten. Per Video oder Telefon.`,
    primary: { label: 'Kostenloses Erstgespräch', href: '#cta' },
    secondary: { label: 'So funktioniert’s', href: '#how' },
    footnote: '20 Minuten, kostenlos und unverbindlich. Per Video oder Telefon.',
    photo: {
      alt: 'Eine Familie mit zwei Kindern lacht gemeinsam auf einem hellen Sofa in einem sonnigen Wohnzimmer.',
      rating: '4,9 / 5',
      families: '250+ Familien begleitet',
      quote: '„Zum ersten Mal seit Langem sind unsere Abende wieder ruhig.“',
      quoteName: 'Sabine K., Mutter von zwei Kindern',
    },
  },
  features: {
    eyebrow: 'Wobei ich Sie begleite',
    title: 'Unterstützung für die Themen, die Familien wirklich beschäftigen',
    description: 'Jedes Thema ist anders. Wir schauen genau hin und suchen Wege, die zu Ihrer Familie passen.',
    items: [
      {
        key: 'conflict',
        title: 'Konflikte entschärfen',
        description: 'Aus Streit wird wieder ein Gespräch – ruhig, klar und respektvoll.',
        alt: 'Eine Mutter und ihr Sohn sitzen mit Kakaotassen am Küchentisch, lächeln und hören einander zu.',
      },
      {
        key: 'boundaries',
        title: 'Grenzen, die halten',
        description: 'Klare Regeln, die alle verstehen und mittragen.',
        alt: 'Ein Vater liest seinem Kind im Bett bei warmem Lampenlicht eine Gutenachtgeschichte vor.',
      },
      {
        key: 'progress',
        title: 'Veränderung, die Sie spüren',
        description: 'Mehr gute Gespräche, weniger hitzige Momente – Woche für Woche.',
        alt: 'Eine Familie mit vier Personen lacht beim Brettspiel am Tisch.',
      },
      {
        key: 'everyday',
        title: 'Den Alltag leichter machen',
        description: 'Morgenroutine, Hausaufgaben, Medienzeit – mit einem Plan, der funktioniert.',
        alt: 'Ein Vater und seine Tochter bereiten gemeinsam in einer hellen Küche das Frühstück zu.',
      },
    ],
  },
  steps: {
    eyebrow: 'So funktioniert’s',
    title: 'In drei Schritten zu mehr Ruhe',
    items: [
      {
        title: 'Kostenloses Erstgespräch',
        description: 'Ich höre zu, kläre Ihr Anliegen und schaue ehrlich, ob ich Ihnen helfen kann.',
      },
      {
        title: 'Gemeinsam neue Wege finden',
        description: 'In 4 bis 6 Sitzungen schauen wir hin, wo es hakt, und probieren neue Wege im Alltag aus.',
      },
      {
        title: 'Alltag, der trägt',
        description: 'Sie bekommen einen Plan mit kleinen Schritten und Ritualen, die Ihre Familie stärken.',
      },
    ],
  },
  about: {
    eyebrow: 'Über mich',
    title: `Ich bin ${coachName}.`,
    photoAlt: `Porträt von ${coachName} mit hellem Kopftuch und gelbem Oberteil.`,
    caption: `${coachName}, Ihre Familiencoach`,
    paragraphs: [
      `Ich bin ${coachName} – Familiencoach, Mutter und Gründerin von ${brandName}. Seit zwölf Jahren begleite ich Familien dabei, wieder miteinander zu reden und sich besser zu verstehen.`,
      'Ich bin Muslimin und trage Kopftuch. Bei mir ist jede Familie willkommen – ohne Vorurteile und mit viel Respekt für Ihre eigene Lebenswirklichkeit.',
      'Mein Ansatz ist einfach: erst zuhören, dann gemeinsam kleine Schritte finden, die im Alltag wirklich halten.',
    ],
    facts: ['Erstgespräch kostenlos', 'Termine auch abends', 'Per Video oder Telefon'],
    cta: 'Kostenloses Erstgespräch',
  },
  showcase: {
    eyebrow: 'Einblicke',
    title: 'So sieht Begleitung aus, die wirkt',
    note: 'Die Fotos in diesem Bereich sind illustrative Szenen. Das Porträt von Fatima unter „Über mich“ ist ein echtes Foto.',
    tabs: [
      {
        key: 'first',
        title: 'Erstgespräch',
        description: '20 Minuten, kostenlos: Wir klären, worum es geht und ob ich Ihnen helfen kann.',
        alt: 'Illustrative Videoanruf-Szene: Eine Coach mit hellem Kopftuch und gelbem Oberteil spricht über den Laptop mit einem Elternpaar.',
        meta: 'Kostenlos · Video oder Telefon',
      },
      {
        key: 'sessions',
        title: 'Sitzungen',
        description: 'Per Video oder Telefon – mit klaren Schritten für den Alltag.',
        alt: 'Eine Mutter und ihre jugendliche Tochter sprechen offen auf dem Sofa miteinander.',
        meta: '60 Minuten · Video oder Telefon',
      },
      {
        key: 'everyday',
        title: 'Alltag zu Hause',
        description: 'Kleine Rituale und ein Plan, der im echten Familienleben hält.',
        alt: 'Eine Familie kocht und lacht am Abend gemeinsam in einer warmen Küche.',
        meta: 'Wochenplan & Rituale',
      },
    ],
  },
  metrics: [
    { value: 250, suffix: '+', label: 'Begleitete Familien' },
    { value: 4.9, decimals: 1, label: 'Durchschnittliche Bewertung' },
    { value: 96, suffix: '%', label: 'Würden mich weiterempfehlen' },
    { value: 12, label: 'Jahre Erfahrung' },
  ],
  testimonials: {
    eyebrow: 'Stimmen aus der Praxis',
    title: 'Was Familien nach der Begleitung sagen',
    items: [
      {
        quote:
          'Nach drei Sitzungen war der Morgen kein Kampf mehr. Wir stehen auf, frühstücken und keiner schreit. Das hätte ich nicht für möglich gehalten.',
        name: 'Sabine K.',
        role: 'Mutter von zwei Kindern (7 und 10)',
        hue: 250,
      },
      {
        quote: 'Ich war skeptisch, ob so etwas hilft. Aber wir reden inzwischen wirklich miteinander statt aneinander vorbei.',
        name: 'Thomas B.',
        role: 'Vater einer Tochter (15)',
        hue: 170,
      },
      {
        quote: 'Unsere Tochter wollte erst nicht mitmachen. Nach der zweiten Sitzung hat sie gefragt, wann der nächste Videoanruf ist.',
        name: 'Nadia Ö.',
        role: 'Mutter einer Tochter (13)',
        hue: 20,
      },
      {
        quote: 'Die Regeln klingen einfach, aber sie halten. Auch an stressigen Tagen wissen wir jetzt, wie wir ruhig bleiben.',
        name: 'Markus L.',
        role: 'Vater von Zwillingen (8)',
        hue: 300,
      },
      {
        quote: 'Als Alleinerziehende war ich oft am Limit. Der Plan für die Woche hat mir Luft verschafft.',
        name: 'Petra H.',
        role: 'Alleinerziehende Mutter eines Sohnes (9)',
        hue: 120,
      },
      {
        quote: 'Wir sind als Patchworkfamilie gestartet und haben gelernt, fair zu streiten. Das hat mehr gebracht als jedes Buch.',
        name: 'Elena S.',
        role: 'Mutter in einer Patchworkfamilie mit drei Kindern',
        hue: 40,
      },
    ],
  },
  pricing: {
    eyebrow: 'Preise',
    title: 'Klare Preise, keine Überraschungen',
    description: 'Das Erstgespräch ist kostenlos. Danach buchen Sie nur die Sitzungen, die Sie brauchen – per Video oder Telefon.',
    formatsLabel: 'Format: Video oder Telefon',
    formats: [
      { key: 'video', label: 'Videoanruf' },
      { key: 'phone', label: 'Telefonanruf' },
    ],
    popular: 'Beliebt',
    disclaimerPrefix:
      'Familiencoaching ist keine Psychotherapie und ersetzt keine ärztliche oder psychotherapeutische Behandlung. Es gelten unsere',
    termsLabel: 'AGB',
    disclaimerJoin: 'und unsere',
    privacyLabel: 'Datenschutzerklärung',
    disclaimerEnd: '.',
    tiers: [
      {
        name: 'Erstgespräch',
        price: 0,
        topic: 'erstgespraech',
        description: `Lernen Sie ${coachName} kennen und schildern Sie Ihr Anliegen.`,
        cta: 'Termin anfragen',
        unit: 'kostenlos und unverbindlich',
        features: [
          '20 Minuten per Video oder Telefon',
          'Ehrliche Einschätzung, ob es passt',
          'Erste konkrete Idee für Ihren Alltag',
          'Keine Verpflichtung',
        ],
      },
      {
        name: 'Einzelbegleitung',
        price: 89,
        topic: 'einzel',
        description: 'Eine Sitzung für Eltern, ein Kind oder die ganze Familie.',
        cta: 'Sitzung buchen',
        unit: 'pro Sitzung (60 Min.)',
        popular: true,
        features: [
          '60 Minuten per Video oder Telefon',
          'Termine flexibel, auch abends',
          'Kleine Schritte für den Alltag',
          'Übungen und Materialien inklusive',
          'Kurze Rückfrage per Nachricht möglich',
        ],
      },
      {
        name: 'Familienpaket',
        price: 390,
        topic: 'paket',
        description: 'Fünf Sitzungen für eine Begleitung, die wirklich etwas verändert – und Sie sparen 55 € gegenüber fünf Einzelsitzungen.',
        cta: 'Paket anfragen',
        unit: 'für 5 Sitzungen',
        features: [
          '5 Sitzungen à 60 Minuten per Video oder Telefon',
          'Eltern und Kinder gemeinsam',
          'Plan mit Ritualen für den Alltag',
          'Zwischen den Sitzungen erreichbar',
          'Rückschau und Abschlussgespräch',
        ],
      },
    ],
  },
  faq: {
    eyebrow: 'Häufige Fragen',
    title: 'Gut zu wissen',
    items: [
      {
        q: 'Für wen ist Familiencoaching geeignet?',
        a: 'Für Eltern, Kinder und Jugendliche, die gerade an einem Thema festhängen: Streit, Grenzen, Schulstress, Medienzeit oder Übergänge wie Trennung, Umzug oder ein neues Geschwisterkind.',
      },
      {
        q: 'Wie läuft das Erstgespräch ab?',
        a: 'Sie erzählen mir kurz, worum es geht. Ich stelle Fragen, ordne ein, was ich höre, und sage Ihnen ehrlich, ob und wie ich Sie begleiten kann. 20 Minuten, kostenlos, per Video oder Telefon – ohne Verpflichtung.',
      },
      {
        q: 'Müssen alle in der Familie mitmachen?',
        a: 'Nein. Oft starten wir mit den Eltern. Kinder und Jugendliche kommen dazu, wenn es für sie passt und sie es wollen.',
      },
      {
        q: 'Wie lange dauert eine Begleitung?',
        a: 'Meist 4 bis 6 Sitzungen über 2 bis 3 Monate. Sie entscheiden jederzeit, ob es weitergeht.',
      },
      {
        q: 'Was kostet Familiencoaching?',
        a: 'Das Erstgespräch ist kostenlos. Die Einzelbegleitung (60 Minuten) kostet 89 €, das Familienpaket mit fünf Sitzungen 390 € – per Video oder Telefon. Alle Preise sind Endpreise, es fallen keine weiteren Kosten an.',
      },
      {
        q: 'Findet die Begleitung bei uns zu Hause statt?',
        a: 'Nein. Alle Gespräche – vom Erstgespräch bis zur letzten Sitzung – finden per Video oder Telefon statt. Sie brauchen nur einen ruhigen Platz und eine stabile Verbindung.',
      },
      {
        q: 'Ist Familiencoaching Therapie?',
        a: 'Nein. Familiencoaching ist Prävention und Bildung – keine Psychotherapie, keine Heilbehandlung und keine Diagnose. Wenn ich merke, dass Sie ärztliche oder psychotherapeutische Hilfe brauchen, sage ich es Ihnen offen.',
      },
      {
        q: 'Übernimmt die Krankenkasse die Kosten?',
        a: 'Familiencoaching ist Prävention und Bildung, keine Therapie. Krankenkassen übernehmen die Kosten meist nicht. Sie erhalten auf Wunsch eine Rechnung.',
      },
      {
        q: 'Wie bezahle ich?',
        a: 'Sie erhalten eine Rechnung per E-Mail, zahlbar innerhalb von 14 Tagen per Überweisung. Kein Abo, keine automatische Verlängerung.',
      },
      {
        q: 'Bleibt alles vertraulich?',
        a: 'Ja. Gespräche werden vertraulich behandelt. Ich gebe keine Inhalte ohne Ihre Zustimmung an Dritte weiter.',
      },
      {
        q: 'Was ist, wenn wir in eine Krise geraten?',
        a: 'Familiencoaching ersetzt keine Therapie und keine Beratungsstelle in akuten Notlagen. Wenn ich merke, dass Sie mehr brauchen, sage ich es offen und helfe bei der Vermittlung. In akuten Krisen erreichen Sie die Telefonseelsorge rund um die Uhr und kostenlos unter 0800 111 0 111 oder 0800 222 222 2. Im Notfall wählen Sie 112.',
      },
    ],
  },
  cta: {
    eyebrow: 'Kostenloses Erstgespräch',
    title: 'Geben Sie Ihrer Familie eine ruhigere Woche',
    description: `Schreiben Sie mir kurz, worum es geht – ${coachName} meldet sich persönlich bei Ihnen.`,
    nameLabel: 'Name',
    namePlaceholder: 'Vor- und Nachname',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'ihre@email.de',
    phoneLabel: 'Telefon (optional)',
    phonePlaceholder: 'Für einen Rückruf',
    topicLabel: 'Worum geht es?',
    topicPlaceholder: 'Bitte wählen',
    topicOptions: [
      { value: 'erstgespraech', label: 'Kostenloses Erstgespräch' },
      { value: 'einzel', label: 'Einzelbegleitung (89 €)' },
      { value: 'paket', label: 'Familienpaket (390 €)' },
      { value: 'frage', label: 'Etwas anderes' },
    ],
    messageLabel: 'Nachricht (optional)',
    messagePlaceholder: 'Ein bis zwei Sätze reichen.',
    consent:
      'Ich habe die Datenschutzerklärung gelesen und nehme zur Kenntnis, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert werden.',
    linksPrefix: 'Mehr dazu:',
    privacyLabel: 'Datenschutzerklärung',
    termsLabel: 'AGB & Widerruf',
    cookiesLabel: 'Cookie-Hinweis',
    button: 'Anfrage senden',
    sending: 'Wird gesendet …',
    successTitle: 'Danke! Ihre Anfrage ist bei mir eingegangen.',
    successText: `${coachName} meldet sich persönlich bei Ihnen – in der Regel innerhalb von 1 bis 2 Werktagen.`,
    successReset: 'Weitere Anfrage senden',
    note: 'Kein Newsletter, keine Weitergabe Ihrer Daten.',
    honeypotLabel: 'Website',
    errors: {
      name: 'Bitte geben Sie Ihren Namen ein.',
      invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      consent: 'Bitte bestätigen Sie die Kenntnisnahme der Datenschutzerklärung.',
      message: 'Ihre Nachricht ist zu lang (maximal 1000 Zeichen).',
      rate: 'Zu viele Anfragen. Bitte versuchen Sie es später noch einmal.',
      storage: 'Ihre Anfrage konnte gerade nicht gespeichert werden. Bitte versuchen Sie es erneut oder schreiben Sie eine E-Mail.',
      network: 'Die Verbindung hat nicht geklappt. Bitte prüfen Sie Ihr Internet und versuchen Sie es erneut.',
      generic: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    },
  },
  footer: {
    blurb: `Familiencoaching mit ${coachName}, das verbindet – für mehr Verständnis und Leichtigkeit im Alltag.`,
    columns: [
      {
        title: 'Angebot',
        links: [
          { label: 'Familiencoaching', href: '#features' },
          { label: 'So funktioniert’s', href: '#how' },
          { label: 'Einblicke', href: '#insights' },
          { label: 'Preise', href: '#pricing' },
        ],
      },
      {
        title: 'Über',
        links: [
          { label: 'Über mich', href: '#about' },
          { label: 'Familien', href: '#customers' },
          { label: 'Häufige Fragen', href: '#faq' },
          { label: 'Kontakt', href: '#cta' },
        ],
      },
    ],
    legalTitle: 'Rechtliches',
    legalLinks: {
      impressum: 'Impressum',
      datenschutz: 'Datenschutz',
      agb: 'AGB & Widerruf',
      cookies: 'Cookie-Hinweis',
    },
    photoNote: `Das Porträt von ${coachName} ist ein echtes Foto. Alle übrigen Fotos sind illustrative Szenen.`,
    legalNote: '',
    legal: `© ${new Date().getFullYear()} ${brandName} · ${coachName}`,
  },
}

export const content: Record<Locale, Content> = { de, en }

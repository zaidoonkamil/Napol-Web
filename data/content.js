// ================================================================
// نصوص الموقع — عربي / إنجليزي
// Site copy — Arabic / English
// ================================================================

export const TX = {
  ar: {
    nav: [
      { label: 'عنّي', href: '#about' },
      { label: 'الخدمات', href: '#services' },
      { label: 'أبرز الأعمال', href: '#featured' },
      { label: 'المعرض', href: '#work' },
      { label: 'تواصل', href: '#contact' },
    ],
    navCta: 'ناقش مشروعك',
    hero: {
      pill: 'متاح لمشاريع فريلانس عن بُعد',
      role: 'مطوّر تطبيقات ومنصات ويب',
      sub: 'أساعد الشركات ورواد الأعمال على تحويل أفكارهم إلى تطبيقات موبايل ومنصات ويب متكاملة — من واجهة المستخدم إلى الـ APIs وقواعد البيانات والنشر.',
      cta1: 'ناقش مشروعك',
      cta2: 'استعرض أعمالي',
      badgeTitle: 'Full-Stack & Flutter',
      badgeText: 'Developer',
      openTitle: '#OpenToWork',
      openText: 'مشاريع عن بُعد',
      waMsg: 'مرحباً زيدون، عندي فكرة مشروع وأحب نتناقش فيها.',
    },
    stats: (apps, webs) => [
      { value: `${apps}+`, label: 'تطبيق منشور على المتاجر' },
      { value: `${webs}+`, label: 'موقع ومنصة ويب' },
      { value: '100%', label: 'عمل عن بُعد' },
    ],

    about: {
      tag: 'عنّي',
      title: 'أبني منتجات رقمية',
      accent: 'من الفكرة حتى الإطلاق',
      lit: 'أحوّل الأفكار إلى تطبيقات ومنصات حقيقية يستخدمها الناس كل يوم — من أول شاشة يراها المستخدم، إلى آخر سطر يعمل على السيرفر، حتى لحظة النشر على المتاجر.',
      p: 'مطوّر Full-Stack و Flutter مستقل، وأدرس حالياً الماجستير في هندسة الذكاء الاصطناعي والروبوتات في جامعة سمنان — وهذا يمنحني نظرة أعمق لبناء أنظمة ذكية وقابلة للتوسع.',
      counters: (apps, webs) => [
        { value: String(apps), label: 'تطبيق على المتاجر' },
        { value: String(webs), label: 'موقع ومنصة' },
        { value: '3', label: 'منصات: iOS • Android • Web' },
      ],
      cards: [
        { icon: 'briefcase', title: 'مطوّر مستقل', text: 'مشاريع بنظام القطعة' },
        { icon: 'cap', title: 'ماجستير AI & Robotics', text: 'جامعة سمنان — قيد الدراسة' },
        { icon: 'pin', title: 'ديالى، العراق', text: 'أعمل عن بُعد مع عملاء حول العالم' },
      ],
      codeTitle: 'zaidoon.dart',
    },

    services: {
      tag: 'الخدمات',
      title: 'ماذا أستطيع',
      accent: 'أن أبني لك؟',
      sub: 'كل ما يحتاجه منتجك الرقمي تحت سقف واحد — بجودة عالية وتواصل واضح.',
      items: [
        { icon: 'phone', title: 'تطبيقات Android و iOS', text: 'تطبيقات موبايل سريعة وأنيقة بـ Flutter و Dart، بكود واحد يعمل على المنصتين مع تجربة استخدام سلسة.', tags: ['Flutter', 'Dart'] },
        { icon: 'web', title: 'منصات ويب و SaaS', text: 'منصات ويب ومنتجات SaaS ولوحات تحكم إدارية مرتبة، سريعة ومتجاوبة مع جميع الشاشات.', tags: ['React', 'Dashboards'] },
        { icon: 'server', title: 'Backend و APIs', text: 'واجهات برمجية قوية وآمنة وقابلة للتوسع باستخدام Node.js و Express و MySQL.', tags: ['Node.js', 'Express', 'MySQL'] },
        { icon: 'cart', title: 'أنظمة متكاملة', text: 'متاجر إلكترونية، أنظمة حجوزات، تطبيقات مكافآت، وأنظمة إدارة وتتبع الشحنات.', tags: ['E-commerce', 'Booking'] },
        { icon: 'bolt', title: 'الدفع والإشعارات اللحظية', text: 'ربط بوابات الدفع، الإشعارات الفورية، الميزات اللحظية، ونظام صلاحيات حسب الأدوار.', tags: ['Payments', 'Realtime'] },
        { icon: 'wrench', title: 'تطوير تطبيقات قائمة', text: 'تحسين الأداء وإصلاح المشاكل وإضافة ميزات جديدة لتطبيقك أو منصتك الحالية.', tags: ['Upgrade', 'Features'] },
      ],
    },

    band1: ['MOBILE APPS ✦ WEB PLATFORMS ✦', 'BACKEND ✦ APIs ✦ DASHBOARDS ✦'],
    band2: ["LET'S BUILD ✦ YOUR NEXT PRODUCT ✦", 'REMOTE ✦ FREELANCE ✦ AVAILABLE ✦'],

    featured: {
      tag: 'أعمال مختارة',
      title: 'مشاريع',
      accent: 'أفتخر بها',
      sub: 'منتجات حقيقية بنيتها من الصفر وتعمل اليوم مع مستخدمين حقيقيين. مرّر للأسفل لتتعرف على كل مشروع.',
      live: 'منشور ويعمل',
      visit: 'زيارة الموقع',
      items: {
        onfield: { kind: 'منصة كرة قدم', text: 'تطبيق متكامل لعشّاق كرة القدم: حجز الملاعب، تنظيم البطولات، متابعة إحصائيات اللاعبين، والدفع الإلكتروني — كل شيء في مكان واحد.', features: ['حجز الملاعب أونلاين', 'تنظيم البطولات', 'إحصائيات اللاعبين', 'الدفع الإلكتروني'] },
        eng: { kind: 'إدارة الشحنات', text: 'منصة لشركة شحن مع لوحة تحكم لإدارة الشحنات، ورابط تتبع خاص لكل عميل يعرض حالة شحنته مباشرة.', features: ['لوحة تحكم إدارية', 'تتبع الشحنات للعملاء', 'إدارة الحالات', 'محتوى عربي/إنجليزي'] },
        emshy: { kind: 'تطبيق مشي ومكافآت', text: 'تطبيق يحفّز الناس على المشي: يتتبع الخطوات، يجمع النقاط، ويحوّلها لكوبونات خصم من التجار — مع أدوات خاصة للتجار.', features: ['تتبع الخطوات', 'نقاط ومكافآت', 'كوبونات خصم', 'أدوات التجار'] },
        allakeek: { kind: 'تطبيق + موقع', text: 'مجتمع عربي متكامل للتواصل والترفيه: غرف صوتية ومحادثات مباشرة، هدايا رقمية، ألعاب اجتماعية، باقات ونقاط ومتجر داخل التطبيق — مع موقع تفاعلي للشركة بحركات متقدمة.', features: ['غرف صوتية ومحادثات', 'هدايا وألعاب اجتماعية', 'باقات ونقاط ومتجر', 'موقع تفاعلي للشركة'] },
        pure: { kind: 'منصة Multi-tenant', text: 'منصة واحدة تخدم عدة عملاء: كل متجر أو مطعم يحصل على صفحة منيو ومتجر خاصة برابط مستقل، مع تصنيفات وسلة طلبات ولوحة تحكم لكل عميل — مثل متجر كوزمتك دكتورة رقية.', features: ['صفحة متجر لكل عميل', 'تصنيفات وسلة طلبات', 'وضع ليلي وتعدد لغات', 'لوحة تحكم لكل عميل'] },
      },
    },

    stack: {
      tag: 'التقنيات',
      title: 'أدوات',
      accent: 'أتقنها',
      sub: 'تقنيات حديثة ومجرّبة أختارها حسب احتياج كل مشروع — لا حسب الموضة.',
      groups: [
        { label: 'Mobile', items: ['Flutter', 'Dart', 'Kotlin', 'Swift'] },
        { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
        { label: 'Web', items: ['React', 'Next.js', 'Dashboards'] },
        { label: 'Data', items: ['MySQL', 'Payments', 'Notifications'] },
      ],
    },

    work: {
      tag: 'معرض الأعمال',
      title: 'تطبيقات ومواقع',
      accent: 'تم إطلاقها',
      sub: 'كل مشروع هنا منشور ويعمل — اضغط على أي مشروع لعرض التفاصيل.',
      t: {
        all: 'الكل', apps: 'التطبيقات', webs: 'المواقع', app: 'تطبيق', web: 'موقع',
        visit: 'زيارة الموقع', details: 'عرض التفاصيل', filterLabel: 'تصفية الأعمال',
        close: 'إغلاق', prev: 'السابق', next: 'التالي', of: 'من',
        emptyTitle: 'لا توجد مشاريع هنا بعد', emptyText: 'أضف مشروعاً من ملف data/portfolio.js وسيظهر هنا.',
      },
    },

    process: {
      tag: 'طريقة العمل',
      title: 'من الفكرة إلى المنتج',
      accent: 'في ٤ خطوات',
      sub: 'خطوات واضحة من أول رسالة حتى إطلاق منتجك — وتبقى على اطلاع بكل مرحلة.',
      steps: [
        { icon: 'bulb', title: 'نفهم الفكرة', text: 'ترسل لي فكرتك والمميزات المطلوبة والمدة، ونحدد النطاق بوضوح.' },
        { icon: 'layers', title: 'التخطيط والتصميم', text: 'نتفق على الشاشات وتجربة المستخدم والبنية التقنية قبل البدء.' },
        { icon: 'code', title: 'التطوير', text: 'أبني المنتج على مراحل مع تحديثات مستمرة لتتابع التقدم بنفسك.' },
        { icon: 'rocket', title: 'الإطلاق والدعم', text: 'أنشر التطبيق على المتاجر والسيرفر وأبقى معك بعد الإطلاق.' },
      ],
    },

    contact: {
      eyebrow: 'لنبدأ',
      title: ['عندك فكرة مشروع؟', 'خلّينا نحوّلها لمنتج حقيقي'],
      sub: 'أستقبل مشاريع فريلانس عن بُعد فقط: تطبيقات موبايل، منصات ويب، لوحات تحكم وواجهات API. راسلني بـ:',
      checklist: ['فكرة مشروعك', 'المتطلبات والمميزات', 'المدة المطلوبة'],
      whatsapp: 'راسلني على واتساب',
      linkedin: 'راسلني على LinkedIn',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد',
      ring: 'AVAILABLE FOR FREELANCE • REMOTE WORK • ',
    },
    footer: {
      tagline: 'مطوّر تطبيقات ومنصات ويب — Flutter • Node.js • React • MySQL',
      rights: 'جميع الحقوق محفوظة',
      top: 'للأعلى',
    },
    langBtn: 'EN',
    langAria: 'Switch to English',
  },

  en: {
    nav: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Featured', href: '#featured' },
      { label: 'Work', href: '#work' },
      { label: 'Contact', href: '#contact' },
    ],
    navCta: 'Discuss a project',
    hero: {
      pill: 'Available for remote freelance projects',
      role: 'Mobile App & Web Platform Developer',
      sub: 'I help businesses turn ideas into mobile apps and web platforms — from the user interface to backend APIs, databases and deployment.',
      cta1: 'Discuss your project',
      cta2: 'View my work',
      badgeTitle: 'Full-Stack & Flutter',
      badgeText: 'Developer',
      openTitle: '#OpenToWork',
      openText: 'Remote projects',
      waMsg: "Hi Zaidoon, I have a project idea and I'd love to discuss it.",
    },
    stats: (apps, webs) => [
      { value: `${apps}+`, label: 'Apps live on the stores' },
      { value: `${webs}+`, label: 'Websites & web platforms' },
      { value: '100%', label: 'Remote work' },
    ],

    about: {
      tag: 'About me',
      title: 'I build digital products',
      accent: 'from idea to launch',
      lit: 'I turn ideas into real apps and platforms that people use every day — from the first screen a user sees, to the last line running on the server, all the way to publishing on the stores.',
      p: "I'm a freelance Full-Stack & Flutter Developer and a master's student in AI and Robotics Engineering at Semnan University — which gives me a deeper perspective on building smart, scalable systems.",
      counters: (apps, webs) => [
        { value: String(apps), label: 'Apps on the stores' },
        { value: String(webs), label: 'Websites & platforms' },
        { value: '3', label: 'Platforms: iOS • Android • Web' },
      ],
      cards: [
        { icon: 'briefcase', title: 'Freelance Developer', text: 'Project-based work' },
        { icon: 'cap', title: 'MSc AI & Robotics', text: 'Semnan University — in progress' },
        { icon: 'pin', title: 'Diyala, Iraq', text: 'Working remotely with clients worldwide' },
      ],
      codeTitle: 'zaidoon.dart',
    },

    services: {
      tag: 'Services',
      title: 'What can I',
      accent: 'build for you?',
      sub: 'Everything your digital product needs under one roof — high quality and clear communication.',
      items: [
        { icon: 'phone', title: 'Android & iOS Apps', text: 'Fast, elegant mobile apps with Flutter and Dart — one codebase, both platforms, smooth UX.', tags: ['Flutter', 'Dart'] },
        { icon: 'web', title: 'Web Platforms & SaaS', text: 'Web platforms, SaaS products and admin dashboards that are clean, fast and fully responsive.', tags: ['React', 'Dashboards'] },
        { icon: 'server', title: 'Backend & APIs', text: 'Robust, secure and scalable APIs built with Node.js, Express and MySQL.', tags: ['Node.js', 'Express', 'MySQL'] },
        { icon: 'cart', title: 'Complete Systems', text: 'E-commerce, booking, rewards and shipment-tracking systems.', tags: ['E-commerce', 'Booking'] },
        { icon: 'bolt', title: 'Payments, Push & Real-time', text: 'Payment integrations, notifications, real-time features and role-based access.', tags: ['Payments', 'Realtime'] },
        { icon: 'wrench', title: 'Improve Existing Apps', text: 'Performance improvements, bug fixes and new features for your existing app or platform.', tags: ['Upgrade', 'Features'] },
      ],
    },

    band1: ['MOBILE APPS ✦ WEB PLATFORMS ✦', 'BACKEND ✦ APIs ✦ DASHBOARDS ✦'],
    band2: ["LET'S BUILD ✦ YOUR NEXT PRODUCT ✦", 'REMOTE ✦ FREELANCE ✦ AVAILABLE ✦'],

    featured: {
      tag: 'Selected work',
      title: 'Projects',
      accent: "I'm proud of",
      sub: 'Real products I built from scratch, running today with real users. Scroll down to explore each one.',
      live: 'Live',
      visit: 'Visit website',
      items: {
        onfield: { kind: 'Football platform', text: 'An all-in-one app for football lovers: pitch bookings, tournaments, player stats and e-payments — everything in one place.', features: ['Online pitch booking', 'Tournaments', 'Player stats', 'E-payments'] },
        eng: { kind: 'Shipment management', text: 'A platform for a shipping company with an admin dashboard and a private tracking link for every customer showing their shipment live.', features: ['Admin dashboard', 'Customer tracking', 'Status management', 'Arabic/English content'] },
        emshy: { kind: 'Walking & rewards app', text: 'An app that motivates people to walk: it tracks steps, collects points and turns them into merchant coupons — with dedicated merchant tools.', features: ['Step tracking', 'Points & rewards', 'Discount coupons', 'Merchant tools'] },
        allakeek: { kind: 'App + website', text: 'An all-in-one Arabic social & entertainment community: voice rooms and live chat, digital gifts, social games, packages, points and an in-app store — plus a richly animated company website.', features: ['Voice rooms & chat', 'Gifts & social games', 'Packages, points & store', 'Interactive company site'] },
        pure: { kind: 'Multi-tenant platform', text: 'One platform serving many clients: every shop or restaurant gets its own menu & storefront page on its own link, with categories, a cart and a dashboard per client — like the Dr. Ruqayya Cosmetics store.', features: ['A storefront per client', 'Categories & cart', 'Dark mode & multi-language', 'Per-client dashboard'] },
      },
    },

    stack: {
      tag: 'Tech stack',
      title: 'Tools I',
      accent: 'work with',
      sub: 'Modern, proven technologies chosen for what each project needs — not for the hype.',
      groups: [
        { label: 'Mobile', items: ['Flutter', 'Dart', 'Kotlin', 'Swift'] },
        { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
        { label: 'Web', items: ['React', 'Next.js', 'Dashboards'] },
        { label: 'Data', items: ['MySQL', 'Payments', 'Notifications'] },
      ],
    },

    work: {
      tag: 'Portfolio',
      title: 'Apps & websites',
      accent: 'that went live',
      sub: 'Every project here is published and running — click any project for details.',
      t: {
        all: 'All', apps: 'Apps', webs: 'Websites', app: 'App', web: 'Web',
        visit: 'Visit website', details: 'View details', filterLabel: 'Filter projects',
        close: 'Close', prev: 'Previous', next: 'Next', of: 'of',
        emptyTitle: 'Nothing here yet', emptyText: 'Add a project in data/portfolio.js and it will appear here.',
      },
    },

    process: {
      tag: 'How I work',
      title: 'From idea to product',
      accent: 'in 4 steps',
      sub: 'Clear steps from the first message to launch — and you stay in the loop at every stage.',
      steps: [
        { icon: 'bulb', title: 'Understand the idea', text: 'You send your idea, required features and timeline, and we define a clear scope.' },
        { icon: 'layers', title: 'Plan & design', text: 'We agree on screens, user experience and technical architecture before building.' },
        { icon: 'code', title: 'Build', text: 'I build in milestones with regular updates so you can follow the progress.' },
        { icon: 'rocket', title: 'Launch & support', text: 'I publish to the stores and servers and stay with you after launch.' },
      ],
    },

    contact: {
      eyebrow: "Let's start",
      title: ['Have a project idea?', "Let's turn it into a real product"],
      sub: 'Available exclusively for remote freelance, project-based work: mobile apps, web platforms, dashboards and APIs. Send me:',
      checklist: ['Your project idea', 'Required features', 'Target timeline'],
      whatsapp: 'Message me on WhatsApp',
      linkedin: 'Message me on LinkedIn',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      ring: 'AVAILABLE FOR FREELANCE • REMOTE WORK • ',
    },
    footer: {
      tagline: 'Mobile App & Web Platform Developer — Flutter • Node.js • React • MySQL',
      rights: 'All rights reserved',
      top: 'Back to top',
    },
    langBtn: 'عربي',
    langAria: 'التبديل إلى العربية',
  },
};

/* Featured showcase.
   itemId   = portfolio item whose screenshot + links are used
   linkIds  = extra portfolio items whose store links are merged in
   links    = links for a project that is not in the portfolio list
   phones   = real app screens shown as a fan of phones
   phoneImg = one real screen shown inside a phone
   screen   = illustrated phone screen (drawn, see components/frames.js)
   stage    = colours the whole section turns to while this project is on screen */
export const FEATURED = [
  {
    key: 'onfield',
    title: 'ON-Field',
    itemId: 3,
    screen: 'onfield',
    stage: { bg: '#0b6b47', fg: '#ffffff', a: '#fdd702', b: '#14935f' },
  },
  { key: 'eng', title: 'ENG EXPRESS', itemId: 22, stage: { bg: '#2414e8', fg: '#ffffff', a: '#fdd702', b: '#4a45ff' } },
  { key: 'emshy', title: 'EMSHY', screen: 'emshy', itemId: 28, stage: { bg: '#fdd702', fg: '#0a0a3a', a: '#2414e8', b: '#ffe45a' } },
  {
    key: 'allakeek',
    title: 'Allakeek',
    itemId: 26,
    linkIds: [4],
    stage: { bg: '#6d28d9', fg: '#ffffff', a: '#fdd702', b: '#8b5cf6' },
  },
  {
    key: 'pure',
    title: 'Pure Suite',
    phoneImg: '/portfolio/puresuite-mobile.jpg',
    links: { project_url: 'https://puresuiteiq.com/r/drruqayya' },
    stage: { bg: '#c2537c', fg: '#ffffff', a: '#fdd702', b: '#d9789b' },
  },
];

export const MARQUEE = ['Flutter', 'Dart', 'Node.js', 'Express', 'React', 'MySQL', 'REST APIs', 'Kotlin', 'Swift', 'iOS', 'Android', 'SaaS'];

export const ORBIT = [
  ['Flutter', 'Dart', 'Node.js'],
  ['React', 'Express', 'MySQL', 'REST'],
  ['Kotlin', 'Swift', 'Next.js', 'APIs', 'iOS'],
];

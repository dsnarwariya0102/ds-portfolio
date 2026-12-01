export const profile = {
  firstName: 'Dharmendra',
  lastName: 'Singh',
  role: 'Senior React Native Developer',
  location: 'Noida, India',
  phone: '+91 6266404200',
  email: 'dsnarwariya0102@gmail.com',
  availability: 'Available for new opportunities',
  yearsExperience: '7.0+',
  appsShipped: '12+',
  companies: '4+',
  resumeUrl: '/Dharmendra_Singh_Resume.pdf',
  summary:
    'Senior Software Developer (React Native) with 7.0+ years of experience designing and developing high-quality, cross-platform mobile applications. Proficient in React Native, TypeScript, and UI/UX design, with a strong ability to translate business requirements into scalable technical solutions.',
  about:
    'Over the last 7+ years, I have shipped production mobile apps across healthcare, automotive, crypto, BLE hardware, and e-commerce domains. I care about clean architecture, measurable performance, and experiences that feel native on both Android and iOS.',
  exploring:
    'Deepening BLE/hardware integrations, performance tooling for React Native, and shipping reliable apps at scale with strong CI/CD discipline.',
  howIWork:
    'Product-minded and performance-obsessed. Clear architecture, thoughtful reviews, and collaboration with design, QA, and backend to ship stable releases.',
};

export const skills = [
  {
    title: 'Mobile Development',
    description: 'Cross-platform apps for Android and iOS',
    items: ['React Native', 'TypeScript', 'JavaScript', 'Android Deployment'],
  },
  {
    title: 'Frontend / React',
    description: 'Modern web and PWA interfaces',
    items: ['React.js', 'Material UI', 'CSS', 'Progressive Web Apps'],
  },
  {
    title: 'State & Architecture',
    description: 'Scalable app architecture and data flow',
    items: ['Redux', 'Redux Thunk', 'Redux Saga', 'Context API'],
  },
  {
    title: 'Integrations',
    description: 'APIs, cloud services, and hardware',
    items: ['RESTful APIs', 'Firebase', 'Google APIs', 'Push Notifications', 'BLE / Bluetooth'],
  },
  {
    title: 'Quality & Delivery',
    description: 'Testing, automation, and release workflows',
    items: ['Jest', 'Unit Testing', 'CI/CD', 'Agile'],
  },
  {
    title: 'Data & Backend Touchpoints',
    description: 'Supporting services and visualization',
    items: ['MySQL', 'Charts & Graphs', 'Java'],
  },
];

export const experience = [
  {
    role: 'Sr. Software Engineer (React Native)',
    company: 'Appinventiv',
    period: 'Mar 2025 — Present',
    current: true,
    points: [
      'Develop and maintain cross-platform mobile applications using React Native and TypeScript.',
      'Collaborate with cross-functional teams to deliver scalable, high-quality mobile solutions.',
      'Contribute to architecture and technical decisions on client projects.',
    ],
  },
  {
    role: 'Senior Software Developer',
    company: 'Programming.com',
    period: 'May 2024 — Jan 2025',
    current: false,
    points: [
      'Led development of cross-platform mobile applications using React Native and TypeScript.',
      'Architected and implemented scalable solutions based on complex business requirements.',
      'Translated business requirements into robust technical solutions in Agile environments.',
    ],
  },
  {
    role: 'Software Developer 2',
    company: 'Mobcoder Technologies',
    period: 'Jul 2022 — May 2024',
    current: false,
    points: [
      'Mentored junior developers and conducted code reviews.',
      'Implemented clean architecture patterns ensuring maintainable, scalable code.',
      'Recognized as Employee of the Month (August 2023).',
    ],
  },
  {
    role: 'React Native Developer',
    company: 'Numeric Infosystem Pvt',
    period: 'Jan 2019 — Jun 2022',
    current: false,
    points: [
      'Built and maintained cross-platform mobile applications.',
      'Implemented responsive UI designs and optimized application performance.',
      'Collaborated with backend teams to integrate RESTful APIs.',
    ],
  },
];

export const projects = [
  {
    title: 'Truemeds',
    tag: 'Healthcare · Pharmacy',
    period: 'Mar 2025 — Aug 2025',
    featured: true,
    description:
      'Healthcare and online pharmacy application enabling users to access medicines and healthcare services at scale.',
    contribution:
      'Implemented the end-to-end cart journey with payment integration — from cart composition to checkout and successful payment confirmation.',
    ratings: {
      appStore: '4.5',
      playStore: '4.4',
      users: '10M+',
    },
    highlights: [
      'Built cart journey and checkout experience',
      'Integrated payment flow for order completion',
      'Delivered React Native features focused on iOS UX and reliability',
    ],
    stack: ['React Native', 'iOS', 'Payments', 'REST APIs'],
  },
  {
    title: 'Kresus',
    tag: 'Crypto · Wallet',
    period: 'Mar 2023 — Mar 2024',
    featured: true,
    description:
      'Crypto trading and wallet platform for buying and selling cryptocurrency with multi-token wallet management.',
    contribution:
      'Implemented the cashout flow with Stripe and Ramp integrations, enabling users to move funds out of the platform securely.',
    ratings: {
      appStore: '4.8',
      playStore: '4.8',
    },
    highlights: [
      'Built cashout flow with Stripe / Ramp',
      'Wallet management and multi-token support',
      'Buy/sell cryptocurrency user journeys',
    ],
    stack: ['React Native', 'Stripe', 'Ramp', 'Redux'],
  },
  {
    title: 'Medela Family',
    tag: 'Bluetooth · Health',
    period: 'May 2024 — Present',
    featured: true,
    description:
      'Bluetooth-enabled breastfeeding tracker that helps nursing mothers track sessions with real-time pump data.',
    contribution:
      'Owned BLE and app communication — device discovery, connection reliability, and real-time data sync between Medela pumps and the mobile app.',
    ratings: {
      appStore: '4.3',
      playStore: '4.3',
    },
    highlights: [
      'Responsible for BLE ↔ app communication',
      'Bluetooth integration with Medela breast pumps',
      'Real-time session tracking and performance tuning',
    ],
    stack: ['React Native', 'BLE', 'Bluetooth', 'TypeScript'],
  },
  {
    title: 'Apollo',
    tag: 'React PWA',
    period: 'Jul 2026 — Present',
    featured: false,
    description:
      'A Progressive Web Application for patient registration and OPD-related workflows across desktop, tablet, and mobile.',
    highlights: [
      'Patient registration and onboarding flows',
      'API-driven application workflows',
      'Responsive multi-device interfaces',
    ],
    stack: ['React', 'PWA', 'TypeScript', 'REST APIs'],
  },
  {
    title: 'Quvio',
    tag: 'React Native · Android',
    period: 'Sep 2025 — Present',
    featured: false,
    description:
      'A car wash application helping users access and manage car wash booking and service workflows on Android.',
    highlights: [
      'Car wash booking workflows',
      'Service management features',
      'Performance and bug fixes for smooth UX',
    ],
    stack: ['React Native', 'TypeScript', 'Android'],
  },
  {
    title: 'LockAssure',
    tag: 'BLE Hardware',
    period: 'Aug 2025 — Dec 2025',
    featured: false,
    description:
      'A BLE-based mobile application that communicates with connected hardware devices for reliable read/write data exchange.',
    highlights: [
      'Bluetooth Low Energy connectivity',
      'Device connection and reconnection handling',
      'Hardware communication debugging',
    ],
    stack: ['React Native', 'BLE', 'TypeScript'],
  },
  {
    title: 'YKA',
    tag: 'Automobile',
    period: 'Jan 2026 — Mar 2026',
    featured: false,
    description:
      'Automobile domain mobile application providing a digital platform for automotive-related services.',
    highlights: [
      'Cross-platform mobile features',
      'UI and API integrations',
      'Production-ready feature delivery',
    ],
    stack: ['React Native', 'TypeScript'],
  },
  {
    title: 'Begig',
    tag: 'Marketplace',
    period: 'Jun 2021 — Apr 2022',
    featured: false,
    description:
      'Freelancer hiring platform connecting IT companies with freelancers for project-based work.',
    highlights: [
      'Company–freelancer matching',
      'Project collaboration workflows',
    ],
    stack: ['React Native', 'REST APIs'],
  },
];

export const education = [
  {
    degree: 'MCA – Computer Applications',
    school: 'Madhav Institute of Technology and Science',
    period: 'Aug 2016 — May 2020',
  },
  {
    degree: 'BCA – Computer Applications',
    school: 'Jiwaji University',
    period: 'Jul 2012 — Aug 2015',
  },
];

export const achievements = [
  'Employee of the Month — Mobcoder Technologies (August 2023)',
];

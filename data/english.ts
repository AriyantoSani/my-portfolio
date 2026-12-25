export type EnglishGalleryContent = {
  title: string;
  alt: string;
};

export type EnglishProjectContent = {
  category: string;
  description: string;
  problem: string;
  role: string;
  solution: string;
  results: string[];
  period: string;
  imageAlt: string;
  logoAlt?: string;
  gallery?: EnglishGalleryContent[];
  figmaGallery?: EnglishGalleryContent[];
  store?: {
    description: string;
    features: string[];
    gallery?: EnglishGalleryContent[];
  };
};

export const englishProfile = {
  role: "Software Developer",
  summary:
    "I build reliable mobile, web, and digital products, with a focus on transactions, performance, and user experience. I am currently focused on iOS and mobile development while staying open to learning new technologies and programming languages.",
  bio: [
    "I am a software developer with experience in digital banking, investment, and health-tech. I am used to turning business needs into features that are easy to use and easy to maintain.",
    "My current focus is iOS and mobile development, but I remain open to new technologies and programming languages. My approach combines Clean Architecture, testing, and open collaboration, with experience building RESTful APIs and web and full-stack products.",
  ],
  location: "Indonesia",
  availability: "Open to discussions about software development, mobile, web, and full-stack opportunities, including new technologies and programming languages.",
};

export const englishProjects: Record<string, EnglishProjectContent> = {
  "growin-mandiri-sekuritas": {
    category: "iOS · Investment & Trading",
    description:
      "Mandiri Sekuritas investment and trading app for stocks, mutual funds, and bonds, with an integrated portfolio and real-time market data.",
    problem:
      "Users need a consistent transaction experience across retail and professional trading, with visibility into IDX market movements.",
    role: "iOS Developer · Mandiri Sekuritas · Jun 2025 – Present",
    solution:
      "Built Grow Plan and Auto Order features, maintained Order/Pro Order, and delivered real-time Order Book and Trade Book with a maintainable architecture.",
    results: [
      "Integrated Grow Plan to support investment product expansion.",
      "Auto Order supports price triggers, stop-loss, take-profit, validation, and validity periods.",
      "IDX market data is displayed in real time through WebSocket and Protocol Buffers.",
    ],
    period: "2025 – Present",
    imageAlt: "Official Growin screenshot: stocks, mutual funds, and bonds in one app",
    logoAlt: "Growin by Mandiri Sekuritas logo",
    store: {
      description:
        "Mandiri Sekuritas official listing for beginner investors and traders. The app provides stock, mutual fund, and bond investing, an integrated portfolio, and access to RDN.",
      features: [
        "Stocks, mutual funds, and bonds with a variety of mutual fund categories.",
        "Integrated stock and mutual fund portfolios with unrealized profit & loss.",
        "Deposits and withdrawals through RDN, technical charts, running trade, and real-time market data.",
        "The official listing also includes Auto Order, Stock Screener, Broker Flow, and IEP/IEV Ranking.",
      ],
      gallery: [
        { title: "Investment portfolio", alt: "Official Growin screenshot: total assets and allocation across stocks, mutual funds, and bonds" },
        { title: "Pro View", alt: "Official Growin Pro View screenshot with an IHSG chart and stock watchlist" },
        { title: "Mutual fund selection", alt: "Official Growin screenshot: mutual fund products and their performance" },
      ],
    },
  },
  "amarbank-digital-banking": {
    category: "iOS & Flutter · Digital Banking",
    description:
      "Native iOS and Flutter digital banking app with transfers, biller payments, gamification, Tunaiku collaboration, and QRIS.",
    problem:
      "The bank needs a secure, modular app that can support many transaction flows without increasing maintenance complexity.",
    role: "Mobile Developer · PT Bank Amar Indonesia Tbk · Aug 2021 – Apr 2025",
    solution:
      "Developed banking features with Swift/UIKit/SwiftUI and Flutter, applied Clean Architecture and DDD, and built the AmarBank Embedded SDK. The mobile portfolio documents transfers, biller payments, missions/gamification, Tunaiku, and QRIS.",
    results: [
      "Supports QRIS, BI-FAST, RTOL, SKN, e-wallets, savings, and loan repayments.",
      "Transfers, biller payments, missions/gamification, Tunaiku collaboration, and QRIS are documented in the mobile portfolio.",
      "Unit test coverage increased above 90% in supported modules.",
      "CI/CD automation and technical documentation support more consistent delivery.",
    ],
    period: "2021 – 2025",
    imageAlt: "Three AmarBank screens showing the Tunaiku collaboration",
    logoAlt: "Amar Bank logo",
    gallery: [
      { title: "Transfer", alt: "Transfer form to an AmarBank recipient" },
      { title: "Biller Payment", alt: "PLN bill list in the Biller Payment feature" },
      { title: "Missions & Gamification", alt: "AmarBank missions and gamification list" },
      { title: "Transaction PIN", alt: "AmarBank transaction PIN form" },
    ],
    figmaGallery: [
      { title: "Tunaiku Collaboration (Figma)", alt: "Three AmarBank screens showing the Tunaiku collaboration in Figma" },
      { title: "QRIS (raw capture)", alt: "Photo of the QRIS code in the AmarBank payment feature" },
    ],
    store: {
      description:
        "Digital banking app from PT Bank Amar Indonesia Tbk for managing savings and everyday transactions.",
      features: [
        "Savings, Celengan, interbank transfers, QRIS, electricity token purchases, and Tunaiku payments.",
        "Brankas savings with layered protection through a password/PIN and a video call when withdrawing money.",
        "Online account opening, electricity token purchases, e-wallets, and a GPN debit card.",
      ],
      gallery: [
        { title: "Celengan & deposits", alt: "Official Amar Bank screenshot: savings, Celengan, and deposits" },
        { title: "Brankas savings", alt: "Official Amar Bank screenshot: Brankas savings with layered protection" },
        { title: "Online account opening", alt: "Official Amar Bank screenshot: dashboard and online account opening" },
      ],
    },
  },
  healthmii: {
    category: "Flutter · Full-Stack · Health Tech",
    description:
      "Cross-platform health and wellness app for weight loss, nutrition, hydration, activity, sleep, and mental wellness, with tracking and gamification.",
    problem:
      "Users need a flexible onboarding flow and easy-to-understand health tracking to build consistent habits.",
    role: "Full-Stack Developer (Freelance) · Healthmii · Nov 2024 – Nov 2025",
    solution:
      "Built the Flutter app end to end with a NestJS, Node.js, and MongoDB backend, including progress recovery and gamification.",
    results: [
      "Tracks nutrition, hydration, and exercise with daily, weekly, and monthly reports.",
      "Users can continue onboarding without losing data they have already entered.",
      "Achievements and gamification encourage consistent health tracking.",
    ],
    period: "2024 – 2025",
    imageAlt: "Official HealthMii screenshot: weight-loss progress analytics and health goals",
    logoAlt: "HealthMii app icon",
    store: {
      description:
        "A health companion app for a balanced lifestyle and sustainable weight loss.",
      features: [
        "Personalized weight-loss, fitness, and nutrition programs.",
        "Tracks hydration, sleep, and mental wellness with personalized recommendations.",
        "Daily, weekly, and monthly tasks with XP, levels, achievements, challenges, and a community.",
        "Guidance from experts and coaches to support the user's health journey.",
      ],
      gallery: [
        { title: "Daily challenges", alt: "Official HealthMii screenshot: daily tasks and XP claims" },
        { title: "Experts & coaches", alt: "Official HealthMii screenshot: guidance from experts and coaches" },
        { title: "Progress analytics", alt: "Official HealthMii screenshot: weight-loss progress chart and target estimate" },
      ],
    },
  },
  "konekzy-mobile": {
    category: "Flutter · Networking & Community",
    description:
      "Startup networking and collaboration app with login/register, dashboard/matchmaking, podcasts, posts, and comments.",
    problem:
      "Users need a way to connect with entrepreneurs, innovators, professionals, and startup teams in one mobile experience.",
    role: "Software Engineer (Part Time) · Konekzy · Aug 2020 – Jul 2021",
    solution:
      "Developed Flutter features for login/register, dashboard/matchmaking, podcasts, posts, and comment replies, supported by deep linking, Firebase Analytics, a React.js dashboard, and Node.js RESTful APIs.",
    results: [
      "Login/register, dashboard/matchmaking, podcasts, posts, and comment replies are available in the mobile app.",
      "Community discussions, articles, and digital learning content support collaboration and learning.",
      "Firebase Analytics helps monitor engagement and application usage.",
    ],
    period: "2020 – 2021",
    imageAlt: "Konekzy posts and user profile",
    logoAlt: "Konekzy logo",
    gallery: [
      { title: "Login & Register", alt: "Konekzy welcome page and login options" },
      { title: "Dashboard & Matchmaking", alt: "Konekzy dashboard and connection recommendations" },
      { title: "Podcast", alt: "Konekzy podcast list and content categories" },
      { title: "Posts", alt: "Konekzy posts and user profile" },
      { title: "Comment Replies", alt: "Konekzy post comments and replies" },
    ],
  },
  "i2c-studio": {
    category: "Web · Laravel · Web Development",
    description:
      "i2C Studio website development, including online assessment features with automatic question imports and Google Authentication.",
    problem:
      "Assessment preparation requires a lot of manual input for questions, answer keys, and participants.",
    role: "Web Developer (Part Time) · i2C Studio · Jun 2021 – Aug 2021",
    solution:
      "Built the i2C Studio Laravel website with automated imports, RESTful APIs, Google Authentication, and a responsive interface.",
    results: [
      "Automated question and answer key imports reduce manual data entry.",
      "Online assessment features are accessible through a responsive interface with Google Authentication.",
    ],
    period: "2021",
    imageAlt: "i2C Studio website illustration",
  },
  "cls-reborn": {
    category: "Web · Laravel · Blended Learning",
    description:
      "Blended learning platform with forums, scheduling, attendance, and automated notifications.",
    problem:
      "Students and instructors need a tool that connects materials, discussions, attendance, and schedules in one platform.",
    role: "Web Developer (Part Time) · ClsReborn · Jun 2019 – Jul 2020",
    solution:
      "Built a Laravel platform with collaborative learning features and contributed to a DIKTI research project.",
    results: [
      "Discussion forums, class scheduling, attendance tracking, and learning resource management are available.",
      "Automated notifications support the learning flow.",
    ],
    period: "2019 – 2020",
    imageAlt: "Course Learning System Reborn platform illustration",
  },
};

export type EnglishExperienceContent = {
  role: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
};

export const englishExperiences: Record<string, EnglishExperienceContent> = {
  "mandiri-sekuritas": {
    role: "iOS Developer",
    location: "Jakarta, Indonesia",
    period: "Jun 2025 – Present",
    description: "Developing and maintaining transaction features on growin by Mandiri Sekuritas for Invest and Pro.",
    achievements: [
      "Developed and integrated Grow Plan to support investment product expansion and transaction capabilities.",
      "Built the Auto Order buy/sell flow with price triggers, execution conditions, stop-loss, take-profit, order validation, and validity periods.",
      "Maintained Order and Pro Order modules, including transaction logic, validation, and production debugging.",
      "Built real-time Order Book and Trade Book with WebSocket and Protocol Buffers for IDX market data.",
      "Designed navigation and dynamic menus that can be rearranged through drag-and-drop, grouping, and reusable templates.",
      "Improved watchlists, stock search, and broker summaries for real-time market monitoring.",
      "Maintained quality through refactoring, automated testing, production debugging, and peer code reviews.",
    ],
  },
  healthmii: {
    role: "Full-Stack Developer (Freelance)",
    location: "South Tangerang, Indonesia",
    period: "Nov 2024 – Nov 2025",
    description: "Built a health and wellness app for iOS and Android with Flutter, supported by NestJS, Node.js, and MongoDB.",
    achievements: [
      "Delivered end-to-end features: authentication, onboarding, personalized dashboards, activity tracking, and user settings.",
      "Built nutrition, hydration, and exercise tracking with daily, weekly, and monthly reports.",
      "Designed RESTful APIs and MongoDB data models for activity logging, progress monitoring, and gamification.",
      "Restored onboarding progress so users can continue the questionnaire without losing previous data.",
      "Developed achievements and gamification to encourage consistent health tracking.",
    ],
  },
  "bank-amar": {
    role: "Mobile Developer (Full Time)",
    location: "Jakarta, Indonesia",
    period: "Aug 2021 – Apr 2025",
    description: "Developed native iOS and Flutter digital banking apps for transactions, onboarding, payments, savings, and lending.",
    achievements: [
      "iOS: built QRIS payments, authentication, PIN management, promotional campaigns, voucher redemption, and gamification with Swift, UIKit, and SwiftUI.",
      "iOS: standardized API response handling and separated domain models from networking logic with Clean Architecture.",
      "iOS: applied Domain-Driven Design to QRIS and PIN flows and migrated UIKit components to SwiftUI.",
      "iOS: integrated Smartlook and analytics and added unit/UI tests to prevent regressions.",
      "Flutter: developed registration, BI-FAST/RTOL/SKN transfers, QRIS, e-wallets, bill payments, savings, financial insights, and loan repayments.",
      "Collaborated with the Tunaiku loan app on upsell, simulation, and a more practical loan application flow.",
      "Flutter: refactored legacy modules with Clean Architecture and contributed to the AmarBank Embedded SDK.",
      "Increased unit test coverage above 90% in supported modules and contributed to CI/CD automation.",
      "Created technical documentation for features and new internal frameworks.",
    ],
  },
  "i2c-studio": {
    role: "Web Developer (Part Time)",
    location: "Bandung, Indonesia",
    period: "Jun 2021 – Aug 2021",
    description: "Developed the i2C Studio website and its online assessment features.",
    achievements: [
      "Built the i2C Studio website with Laravel, PHP, MySQL, JavaScript, and Bootstrap.",
      "Automated question and answer key imports to reduce manual data entry.",
      "Developed RESTful APIs, Google Authentication integration, and a responsive interface for online assessments.",
    ],
  },
  konekzy: {
    role: "Software Engineer (Part Time)",
    location: "Jakarta, Indonesia",
    period: "Aug 2020 – Jul 2021",
    description: "Developed mobile features for networking, startup collaboration, community, and content management.",
    achievements: [
      "Developed cross-platform Flutter features: login/register, dashboard/matchmaking, community discussions, podcasts, posts, comment replies, articles, and deep linking.",
      "Integrated Firebase Analytics to monitor engagement and usage.",
      "Rebuilt the internal content management dashboard with React.js.",
      "Developed and maintained Node.js RESTful APIs for the mobile app and content management dashboard.",
    ],
  },
  "cls-reborn": {
    role: "Web Developer (Part Time)",
    location: "Bandung, Indonesia",
    period: "Jun 2019 – Jul 2020",
    description: "Developed a blended learning platform for students and instructors.",
    achievements: [
      "Built a web-based blended learning platform with Laravel, PHP, MySQL, and JavaScript.",
      "Implemented discussion forums, class scheduling, attendance tracking, learning resources, and automated notifications.",
      "Contributed to a DIKTI research project with digital learning tools and collaborative features.",
    ],
  },
};

export const indonesianSkillCategories: Record<string, string> = {
  "Programming Languages": "Bahasa Pemrograman",
  "iOS Development": "Pengembangan iOS",
  "Flutter Development": "Pengembangan Flutter",
  "Android Development": "Pengembangan Android",
  "Architecture & Design": "Arsitektur & Desain",
  "Backend & Database": "Backend & Database",
  "Networking & Real-Time Data": "Networking & Data Real-Time",
  "Testing & Code Quality": "Testing & Kualitas Kode",
  "DevOps & Tools": "DevOps & Tools",
  "Analytics & Monitoring": "Analytics & Monitoring",
};

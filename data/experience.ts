import type { Education, Experience } from "./types";

export const experiences: Experience[] = [
  {
    id: "mandiri-sekuritas",
    company: "Mandiri Sekuritas",
    role: "iOS Developer",
    location: "Jakarta, ID",
    period: "Jun 2025 – Sekarang",
    current: true,
    description:
      "Mengembangkan dan memelihara fitur transaksi pada growin by Mandiri Sekuritas untuk Invest dan Pro.",
    achievements: [
      "Mengembangkan dan mengintegrasikan Grow Plan untuk mendukung ekspansi produk investasi dan kemampuan transaksi.",
      "Membangun alur Auto Order buy/sell dengan price trigger, execution conditions, stop-loss, take-profit, validasi order, dan validity period.",
      "Memelihara modul Order dan Pro Order, termasuk transaction logic, validasi order, dan debugging produksi.",
      "Membangun real-time Order Book dan Trade Book dengan WebSocket dan Protocol Buffers untuk data pasar IDX.",
      "Merancang navigasi dan dynamic menu yang dapat disusun ulang melalui drag-and-drop, grouping, dan reusable templates.",
      "Meningkatkan watchlists, stock search, dan broker summary untuk monitoring pasar secara real-time.",
      "Menjaga kualitas melalui refactoring, automated testing, production debugging, dan peer code reviews.",
    ],
    technologies: ["Swift", "UIKit", "RxSwift", "MVVM", "Clean Architecture", "WebSocket", "Protocol Buffers"],
  },
  {
    id: "healthmii",
    company: "Healthmii",
    role: "Full-Stack Developer (Freelance)",
    location: "Tangerang Selatan, ID",
    period: "Nov 2024 – Nov 2025",
    description:
      "Membangun aplikasi health and wellness untuk iOS dan Android dengan Flutter, didukung NestJS, Node.js, dan MongoDB.",
    achievements: [
      "Mengirimkan fitur end-to-end: authentication, onboarding, personalized dashboards, activity tracking, dan user settings.",
      "Membangun nutrition, hydration, dan exercise tracking dengan laporan harian, mingguan, dan bulanan.",
      "Merancang RESTful APIs dan MongoDB data models untuk activity logging, progress monitoring, dan gamification.",
      "Memulihkan progress onboarding agar pengguna dapat melanjutkan kuesioner tanpa kehilangan data sebelumnya.",
      "Mengembangkan achievement dan gamification untuk mendorong kebiasaan tracking kesehatan.",
    ],
    technologies: ["Flutter", "NestJS", "Node.js", "MongoDB", "RESTful APIs"],
  },
  {
    id: "bank-amar",
    company: "PT Bank Amar Indonesia Tbk",
    role: "Mobile Developer (Full Time)",
    location: "Jakarta, ID",
    period: "Aug 2021 – Apr 2025",
    description:
      "Mengembangkan aplikasi digital banking native iOS dan Flutter untuk transaksi, onboarding, payment, savings, dan lending.",
    achievements: [
      "iOS: membangun QRIS payments, authentication, PIN management, promotional campaigns, voucher redemption, dan gamification dengan Swift, UIKit, dan SwiftUI.",
      "iOS: menstandardisasi API response handling dan memisahkan domain models dari networking logic dengan Clean Architecture.",
      "iOS: menerapkan Domain-Driven Design pada alur QRIS dan PIN serta migrasi komponen UIKit ke SwiftUI.",
      "iOS: mengintegrasikan Smartlook dan analytics serta unit/UI tests untuk mencegah regression.",
      "Flutter: mengembangkan registration, BI-FAST/RTOL/SKN transfers, QRIS, e-wallet, bill payments, savings, financial insights, dan loan repayments.",
      "Berkolaborasi dengan loan app Tunaiku untuk upsell pinjaman, simulasi, dan pengajuan yang lebih praktis.",
      "Flutter: merefactor legacy modules dengan Clean Architecture dan berkontribusi pada AmarBank Embedded SDK.",
      "Meningkatkan unit test coverage di atas 90% pada modul yang didukung dan berkontribusi pada CI/CD automation.",
      "Membuat technical documentation untuk fitur dan internal frameworks baru.",
    ],
    technologies: ["Swift", "UIKit", "SwiftUI", "Flutter", "Clean Architecture", "DDD", "CI/CD"],
  },
  {
    id: "i2c-studio",
    company: "i2C Studio",
    role: "Web Developer (Part Time)",
    location: "Bandung, ID",
    period: "Jun 2021 – Aug 2021",
    description: "Mengembangkan website dan fitur assessment online untuk i2C Studio.",
    achievements: [
      "Membangun website dengan Laravel, PHP, MySQL, JavaScript, dan Bootstrap untuk i2C Studio.",
      "Mengotomatiskan import soal dan answer key untuk mengurangi input manual.",
      "Mengembangkan RESTful APIs, integrasi Google Authentication, dan responsive interface untuk online assessment.",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
  },
  {
    id: "konekzy",
    company: "Konekzy",
    role: "Software Engineer (Part Time)",
    location: "Jakarta, ID",
    period: "Aug 2020 – Jul 2021",
    description: "Mengembangkan fitur mobile untuk networking, kolaborasi startup, komunitas, dan content management.",
    achievements: [
      "Mengembangkan fitur cross-platform dengan Flutter: login/register, dashboard/matchmaking, community discussions, podcasts, postingan, comment replies, articles, dan deep linking.",
      "Mengintegrasikan Firebase Analytics untuk memantau engagement dan usage.",
      "Membangun ulang internal content management dashboard dengan React.js.",
      "Mengembangkan dan memelihara RESTful APIs dengan Node.js untuk mobile app dan content management.",
    ],
    technologies: ["Flutter", "Firebase Analytics", "React.js", "Node.js", "RESTful APIs"],
  },
  {
    id: "cls-reborn",
    company: "ClsReborn / Course Learning System Reborn",
    role: "Web Developer (Part Time)",
    location: "Bandung, ID",
    period: "Jun 2019 – Jul 2020",
    description: "Mengembangkan platform blended learning untuk siswa dan instruktur.",
    achievements: [
      "Membangun web-based blended learning platform dengan Laravel, PHP, MySQL, dan JavaScript.",
      "Mengimplementasikan discussion forums, class scheduling, attendance tracking, learning resources, dan automated notifications.",
      "Berkontribusi pada proyek riset DIKTI dengan digital learning tools dan collaborative features.",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript"],
  },
];

export const education: Education[] = [
  {
    school: "Maranatha Christian University",
    degree: "Bachelor of Computer Information Systems",
    location: "Bandung, ID",
    period: "Sep 2017 – Jan 2021",
    note: "GPA 3.85/4.00",
  },
];

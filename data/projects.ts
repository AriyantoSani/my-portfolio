import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "growin-mandiri-sekuritas",
    title: "Growin by Mandiri Sekuritas",
    category: "iOS · Investment & Trading",
    description:
      "Aplikasi investasi dan trading dari Mandiri Sekuritas untuk saham, reksa dana, dan obligasi, dengan portofolio terintegrasi serta data pasar real-time.",
    problem:
      "Pengguna membutuhkan pengalaman transaksi yang konsisten antara retail dan professional trading, serta visibilitas terhadap pergerakan pasar IDX.",
    role: "iOS Developer · Mandiri Sekuritas · Jun 2025 – Sekarang",
    solution:
      "Membangun fitur Grow Plan dan Auto Order, memelihara Order/Pro Order, serta menghadirkan Order Book dan Trade Book real-time dengan arsitektur yang dapat dipelihara.",
    techStack: ["Swift", "UIKit", "RxSwift", "MVVM", "Clean Architecture", "WebSocket", "Protocol Buffers"],
    results: [
      "Grow Plan terintegrasi untuk mendukung ekspansi produk investasi.",
      "Auto Order mendukung price triggers, stop-loss, take-profit, validasi, dan validity periods.",
      "Data pasar IDX ditampilkan secara real-time melalui WebSocket dan Protocol Buffers.",
    ],
    image: "/images/projects/growin/store-hero.webp",
    imageAlt: "Screenshot resmi Growin: portofolio saham, reksa dana, dan obligasi dalam satu aplikasi",
    logo: {
      src: "/images/projects/logos/growin.webp",
      alt: "Logo Growin by Mandiri Sekuritas",
    },
    store: {
      name: "Growin' - Invest & Trade",
      description:
        "Listing resmi Mandiri Sekuritas untuk investor pemula maupun trader. Aplikasi ini menyediakan investasi saham, reksa dana, dan obligasi, portofolio terintegrasi, serta akses ke RDN.",
      features: [
        "Saham, reksa dana, dan obligasi dengan berbagai kategori produk reksa dana.",
        "Portofolio saham dan reksa dana terintegrasi dengan unrealized profit & loss.",
        "Deposit dan withdrawal melalui RDN, chart teknikal, running trade, serta data pasar real-time.",
        "Listing resmi juga memuat Auto Order, Stock Screener, Broker Flow, dan IEP/IEV Ranking.",
      ],
      links: [
        { label: "App Store", url: "https://apps.apple.com/id/app/growin-invest-trade/id6736831346" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=id.growin.mandirisekuritas" },
      ],
      gallery: [
        { title: "Portofolio investasi", src: "/images/projects/growin/store-portfolio.webp", alt: "Screenshot resmi Growin: total aset dan alokasi saham, reksa dana, serta obligasi", width: 600, height: 1299 },
        { title: "Pro View", src: "/images/projects/growin/store-pro-view.webp", alt: "Screenshot resmi Growin Pro View dengan chart IHSG dan watchlist saham", width: 600, height: 1299 },
        { title: "Pilihan reksa dana", src: "/images/projects/growin/store-mutual-fund.webp", alt: "Screenshot resmi Growin: daftar produk reksa dana dan kinerjanya", width: 600, height: 1299 },
      ],
    },
    demoUrl: null,
    repoUrl: null,
    featured: true,
    status: "active",
    period: "2025 – Sekarang",
  },
  {
    slug: "amarbank-digital-banking",
    title: "AmarBank Digital Banking",
    category: "iOS & Flutter · Digital Banking",
    description:
      "Aplikasi perbankan digital native iOS dan Flutter dengan fitur transfer, biller payment, gamification, kolaborasi Tunaiku, dan QRIS.",
    problem:
      "Bank membutuhkan aplikasi yang aman, modular, dan dapat mendukung banyak alur transaksi tanpa meningkatkan kompleksitas maintenance.",
    role: "Mobile Developer · PT Bank Amar Indonesia Tbk · Aug 2021 – Apr 2025",
    solution:
      "Mengembangkan fitur perbankan pada Swift/UIKit/SwiftUI dan Flutter, menerapkan Clean Architecture dan DDD, serta membangun AmarBank Embedded SDK. Mobile portfolio mendokumentasikan alur transfer, biller payment, missions/gamification, Tunaiku, dan QRIS.",
    techStack: ["Swift", "UIKit", "SwiftUI", "Flutter", "Clean Architecture", "DDD", "CI/CD"],
    results: [
      "Mendukung QRIS, BI-FAST, RTOL, SKN, e-wallet, savings, dan loan repayments.",
      "Fitur transfer, biller payment, missions/gamification, kolaborasi Tunaiku, dan QRIS terdokumentasi dalam mobile portfolio.",
      "Unit test coverage meningkat di atas 90% pada modul yang didukung.",
      "CI/CD automation dan technical documentation mendukung delivery yang lebih konsisten.",
    ],
    image: "/images/projects/amarbank/tunaiku-collaboration.webp",
    imageAlt: "Tiga layar kolaborasi AmarBank dengan Tunaiku",
    logo: {
      src: "/images/projects/logos/amarbank.webp",
      alt: "Logo Amar Bank",
    },
    gallery: [
      { title: "Transfer", src: "/images/projects/amarbank/transfer.webp", alt: "Form transfer ke penerima AmarBank", width: 354, height: 767 },
      { title: "Biller Payment", src: "/images/projects/amarbank/biller-payment.webp", alt: "Daftar tagihan PLN pada fitur Biller Payment", width: 354, height: 767 },
      { title: "Missions & Gamification", src: "/images/projects/amarbank/missions-gamification.webp", alt: "Daftar misi dan gamification AmarBank", width: 354, height: 767 },
      { title: "PIN Transaksi", src: "/images/projects/amarbank/pin-transaction.webp", alt: "Form PIN transaksi AmarBank", width: 472, height: 1023 },
    ],
    figmaGallery: [
      { title: "Kolaborasi Tunaiku (Figma)", src: "/images/projects/amarbank/tunaiku-collaboration.webp", alt: "Tiga layar kolaborasi AmarBank dengan Tunaiku dari Figma", width: 892, height: 485 },
      { title: "QRIS (tangkapan mentah)", src: "/images/projects/amarbank/qris-payment.webp", alt: "Foto kode QRIS pada fitur pembayaran AmarBank", width: 472, height: 1023 },
    ],
    hideScreenshots: true,
    store: {
      name: "Amar Bank - Investasi & Tabungan",
      description:
        "Aplikasi digital banking dari PT Bank Amar Indonesia Tbk untuk mengelola tabungan dan transaksi sehari-hari.",
      features: [
        "Tabungan, Celengan, transfer antar bank, QRIS, pembelian token listrik, dan pembayaran Tunaiku.",
        "Tabungan Brankas dengan perlindungan berlapis melalui password/PIN dan video call saat penarikan.",
        "Buka rekening online, pembelian token listrik, e-wallet, dan kartu debit GPN.",
      ],
      links: [
        { label: "App Store", url: "https://apps.apple.com/id/app/amar-bank-investasi-tabungan/id1527998513" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.senyumkubank.rekeningonline" },
      ],
      gallery: [
        { title: "Celengan & deposito", src: "/images/projects/amarbank/store-celengan-deposito.webp", alt: "Screenshot resmi Amar Bank: tabungan, Celengan, dan deposito", width: 405, height: 720 },
        { title: "Tabungan Brankas", src: "/images/projects/amarbank/store-brankas.webp", alt: "Screenshot resmi Amar Bank: Tabungan Brankas dengan perlindungan berlapis", width: 392, height: 696 },
        { title: "Buka rekening online", src: "/images/projects/amarbank/store-buka-rekening.webp", alt: "Screenshot resmi Amar Bank: dashboard dan pembukaan rekening online", width: 405, height: 720 },
      ],
    },
    demoUrl: null,
    repoUrl: null,
    featured: true,
    status: "active",
    period: "2021 – 2025",
  },
  {
    slug: "healthmii",
    title: "Healthmii",
    category: "Flutter · Full-Stack · Health Tech",
    description:
      "Aplikasi health and wellness lintas platform untuk penurunan berat badan, nutrisi, hidrasi, aktivitas, tidur, dan kesehatan mental, dengan tracking serta gamification.",
    problem:
      "Pengguna membutuhkan alur onboarding yang fleksibel dan tracking kesehatan yang mudah dipahami untuk membangun kebiasaan yang konsisten.",
    role: "Full-Stack Developer (Freelance) · Healthmii · Nov 2024 – Nov 2025",
    solution:
      "Membangun aplikasi Flutter end-to-end dengan backend NestJS, Node.js, dan MongoDB, termasuk progress recovery dan gamification.",
    techStack: ["Flutter", "NestJS", "Node.js", "MongoDB", "RESTful APIs"],
    results: [
      "Tracking nutrition, hydration, dan exercise dengan laporan harian, mingguan, dan bulanan.",
      "Pengguna dapat melanjutkan onboarding tanpa kehilangan data yang sudah diisi.",
      "Achievement dan gamification mendorong kebiasaan health tracking.",
    ],
    image: "/images/projects/healthmii/store-hero.webp",
    imageAlt: "Screenshot resmi HealthMii: analitik progres berat badan dan target kesehatan",
    logo: {
      src: "/images/projects/logos/healthmii.webp",
      alt: "Ikon aplikasi HealthMii",
    },
    store: {
      name: "HealthMii",
      description:
        "Aplikasi pendamping kesehatan untuk gaya hidup seimbang dan penurunan berat badan yang berkelanjutan.",
      features: [
        "Program penurunan berat badan, kebugaran, dan nutrisi yang dipersonalisasi.",
        "Tracking hidrasi, tidur, dan kesehatan mental serta rekomendasi yang dipersonalisasi.",
        "Tugas harian, mingguan, dan bulanan dengan XP, level, achievement, tantangan, dan komunitas.",
        "Panduan dari expert & coach untuk mendukung perjalanan kesehatan pengguna.",
      ],
      links: [
        { label: "App Store", url: "https://apps.apple.com/id/app/healthmii/id6743347624" },
      ],
      gallery: [
        { title: "Tantangan harian", src: "/images/projects/healthmii/store-challenges.webp", alt: "Screenshot resmi HealthMii: tugas harian dan klaim XP", width: 600, height: 1300 },
        { title: "Expert & coach", src: "/images/projects/healthmii/store-expert.webp", alt: "Screenshot resmi HealthMii: panduan dari expert dan coach", width: 600, height: 1300 },
        { title: "Analitik progres", src: "/images/projects/healthmii/store-progress.webp", alt: "Screenshot resmi HealthMii: grafik progres berat badan dan estimasi target", width: 600, height: 1300 },
      ],
    },
    demoUrl: null,
    repoUrl: null,
    featured: true,
    status: "closed",
    period: "2024 – 2025",
  },
  {
    slug: "konekzy-mobile",
    title: "Konekzy Mobile",
    category: "Flutter · Networking & Community",
    description:
      "Aplikasi networking dan kolaborasi startup dengan login/register, dashboard/matchmaking, podcast, postingan, dan komentar.",
    problem:
      "Pengguna membutuhkan cara untuk terhubung dengan entrepreneur, innovator, profesional, dan tim startup dalam satu pengalaman mobile.",
    role: "Software Engineer (Part Time) · Konekzy · Aug 2020 – Jul 2021",
    solution:
      "Mengembangkan fitur Flutter untuk login/register, dashboard/matchmaking, podcast, postingan, dan comment replies, didukung deep linking, Firebase Analytics, dashboard React.js, dan RESTful APIs dengan Node.js.",
    techStack: ["Flutter", "Firebase Analytics", "React.js", "Node.js", "RESTful APIs"],
    results: [
      "Login/register, dashboard/matchmaking, podcast, postingan, dan comment replies tersedia pada mobile app.",
      "Community discussions, articles, dan digital learning content tetap mendukung kolaborasi dan pembelajaran.",
      "Firebase Analytics membantu memantau engagement dan application usage.",
    ],
    image: "/images/projects/konekzy/postingan.webp",
    imageAlt: "Tampilan postingan dan profil pengguna Konekzy",
    logo: {
      src: "/images/projects/logos/konekzy.webp",
      alt: "Logo Konekzy",
    },
    gallery: [
      { title: "Login & Register", src: "/images/projects/konekzy/welcome.webp", alt: "Halaman selamat datang dan pilihan login Konekzy", width: 324, height: 597 },
      { title: "Dashboard & Matchmaking", src: "/images/projects/konekzy/dashboard-matchmaking.webp", alt: "Dashboard dan rekomendasi koneksi Konekzy", width: 338, height: 601 },
      { title: "Podcast", src: "/images/projects/konekzy/podcast.webp", alt: "Daftar podcast dan kategori konten Konekzy", width: 338, height: 1565 },
      { title: "Postingan", src: "/images/projects/konekzy/postingan.webp", alt: "Postingan dan profil pengguna Konekzy", width: 370, height: 378 },
      { title: "Comment Replies", src: "/images/projects/konekzy/comment-replies.webp", alt: "Komentar dan balasan postingan Konekzy", width: 357, height: 573 },
    ],
    demoUrl: null,
    repoUrl: null,
    featured: false,
    status: "closed",
    period: "2020 – 2021",
  },
  {
    slug: "i2c-studio",
    title: "i2C Studio",
    category: "Web · Laravel · Web Development",
    description:
      "Pengembangan website i2C Studio, termasuk fitur assessment online dengan import soal otomatis dan Google Authentication.",
    problem:
      "Proses persiapan assessment membutuhkan banyak input manual untuk soal, answer key, dan peserta.",
    role: "Web Developer (Part Time) · i2C Studio · Jun 2021 – Aug 2021",
    solution:
      "Membangun website Laravel untuk i2C Studio dengan automated imports, RESTful APIs, Google Authentication, dan responsive interface.",
    techStack: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    results: [
      "Automated question dan answer key imports mengurangi data entry manual.",
      "Fitur assessment online dapat diakses melalui responsive interface dengan Google Authentication.",
    ],
    image: "/images/projects/i2c.webp",
    imageAlt: "Ilustrasi website i2C Studio",
    demoUrl: null,
    repoUrl: null,
    featured: false,
    status: "closed",
    period: "2021",
  },
  {
    slug: "cls-reborn",
    title: "Course Learning System Reborn",
    category: "Web · Laravel · Blended Learning",
    description:
      "Platform blended learning dengan forum, scheduling, attendance, dan notifikasi otomatis.",
    problem:
      "Siswa dan instruktur membutuhkan alat yang menghubungkan materi, diskusi, kehadiran, dan jadwal dalam satu platform.",
    role: "Web Developer (Part Time) · ClsReborn · Jun 2019 – Jul 2020",
    solution:
      "Membangun platform Laravel dengan fitur collaborative learning dan berkontribusi pada proyek riset DIKTI.",
    techStack: ["Laravel", "PHP", "MySQL", "JavaScript"],
    results: [
      "Discussion forums, class scheduling, attendance tracking, dan learning resource management tersedia.",
      "Automated notifications mendukung alur pembelajaran.",
    ],
    image: "/images/projects/cls-reborn.webp",
    imageAlt: "Ilustrasi platform Course Learning System Reborn",
    demoUrl: null,
    repoUrl: null,
    featured: false,
    status: "closed",
    period: "2019 – 2020",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

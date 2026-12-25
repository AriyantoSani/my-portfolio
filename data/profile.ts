import type { Profile } from "./types";

export const profile: Profile = {
  name: "Ariyanto Sani",
  initials: "AS",
  role: "Software Developer",
  summary:
    "Saya membangun aplikasi mobile, web, dan digital products yang andal, dengan fokus pada transaksi, performa, dan pengalaman pengguna. Saat ini fokus pada iOS dan mobile development, sambil tetap terbuka untuk mempelajari teknologi dan bahasa pemrograman baru.",
  bio: [
    "Saya adalah software developer dengan latar belakang di perbankan digital, investasi, dan health-tech. Saya terbiasa menerjemahkan kebutuhan bisnis menjadi fitur yang mudah digunakan dan mudah dirawat.",
    "Saat ini fokus saya ada di iOS dan mobile development, tetapi saya tetap terbuka untuk teknologi dan bahasa pemrograman baru. Pendekatan saya menggabungkan Clean Architecture, testing, dan kolaborasi yang terbuka, dengan pengalaman membangun RESTful APIs serta produk web dan full-stack.",
  ],
  location: "Indonesia",
  email: "ariyantosani555@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/ariyantosani",
  githubUrl: "https://github.com/AriyantoSani",
  availability: "Terbuka untuk diskusi peluang software development, mobile, web, dan full-stack, termasuk teknologi dan bahasa pemrograman baru.",
  cvUrl: "/cv/ariyanto-sani-cv.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ariyantosani.dev",
};

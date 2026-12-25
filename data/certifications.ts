export type Certification = {
  name: string;
  issuer: string;
  period: string;
  image: string;
  imageAlt: string;
  description: string;
  english: {
    name: string;
    description: string;
    imageAlt: string;
  };
  credentialUrl?: string;
};

// Four selected university, academic, and professional documents from the Sertifikat folder.
export const certifications: Certification[] = [
  {
    name: "Student Activity In Blended Learning — Pencatatan Hak Cipta",
    issuer: "Kementerian Hukum dan HAM · Universitas Kristen Maranatha",
    period: "2019",
    image: "/certificates/blended-learning-copyright-2019.webp",
    imageAlt: "Surat pencatatan hak cipta Student Activity In Blended Learning",
    description: "Pencatatan hak cipta untuk program komputer Student Activity In Blended Learning; Ariyanto Sani tercantum sebagai pencipta.",
    english: {
      name: "Student Activity In Blended Learning — Copyright Registration",
      description: "Copyright registration for the Student Activity In Blended Learning computer program; Ariyanto Sani is listed as a creator.",
      imageAlt: "Copyright registration letter for Student Activity In Blended Learning",
    },
    credentialUrl: "/certificates/blended-learning-copyright-2019.pdf",
  },
  {
    name: "Dean’s List — Odd Semester 2018/2019",
    issuer: "Fakultas Teknologi Informasi, Universitas Kristen Maranatha",
    period: "2019",
    image: "/certificates/deans-list-2019.webp",
    imageAlt: "Surat penghargaan Dean’s List FTI untuk Ariyanto Sani",
    description: "Penghargaan Dekan’s List untuk Semester Ganjil 2018/2019.",
    english: {
      name: "Dean’s List — Odd Semester 2018/2019",
      description: "Academic recognition for inclusion in the Odd Semester 2018/2019 Dean’s List.",
      imageAlt: "Dean’s List recognition letter for Ariyanto Sani from the Faculty of Information Technology",
    },
  },
  {
    name: "Tugas Besar Terbaik — Semester Ganjil 2017/2018",
    issuer: "Fakultas Teknologi Informasi, Universitas Kristen Maranatha",
    period: "2018",
    image: "/certificates/best-final-project-2018.webp",
    imageAlt: "Surat keterangan penghargaan Tugas Besar Terbaik dari Dekan FTI",
    description: "Penghargaan akademik untuk Tugas Besar Terbaik pada Semester Ganjil 2017/2018, dengan proyek All About Packman.",
    english: {
      name: "Best Final Project — Odd Semester 2017/2018",
      description: "Academic award for Best Final Project in the Odd Semester 2017/2018, with the project All About Packman.",
      imageAlt: "Dean’s award letter for Best Final Project from the Faculty of Information Technology",
    },
    credentialUrl: "/certificates/best-final-project-2018.pdf",
  },
  {
    name: "Red Hat Enterprise Linux System Administration I (RH124)",
    issuer: "Universitas Kristen Maranatha · Red Hat",
    period: "2019",
    image: "/certificates/redhat-rh124-2019.webp",
    imageAlt: "Sertifikat penyelesaian Red Hat Enterprise Linux System Administration I",
    description: "Pelatihan RH124 di Universitas Kristen Maranatha.",
    english: {
      name: "Red Hat Enterprise Linux System Administration I (RH124)",
      description: "RH124 training at Maranatha Christian University.",
      imageAlt: "Red Hat RH124 certificate of completion for Ariyanto Sani",
    },
  },
];

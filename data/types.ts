export type Profile = {
  name: string;
  initials: string;
  role: string;
  summary: string;
  bio: string[];
  location: string;
  email: string;
  linkedInUrl: string | null;
  githubUrl: string | null;
  availability: string;
  cvUrl: string;
  siteUrl: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
};

export type Education = {
  school: string;
  degree: string;
  location: string;
  period: string;
  note: string;
};

export type ProjectGalleryImage = {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectStore = {
  name: string;
  description: string;
  features: string[];
  links: { label: string; url: string }[];
  gallery?: ProjectGalleryImage[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  role: string;
  solution: string;
  techStack: string[];
  results: string[];
  image: string;
  imageAlt: string;
  logo?: {
    src: string;
    alt: string;
  };
  gallery?: ProjectGalleryImage[];
  figmaGallery?: ProjectGalleryImage[];
  hideScreenshots?: boolean;
  store?: ProjectStore;
  demoUrl: string | null;
  repoUrl: string | null;
  featured: boolean;
  status: "active" | "closed";
  period: string;
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

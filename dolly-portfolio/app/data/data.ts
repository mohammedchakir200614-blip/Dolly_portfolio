export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  missions: string[];
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  iconName: 'video' | 'car' | 'home' | 'palette';
}

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  category: string;
  image: string;
  videoUrl: string;
}

export interface SocialItem {
  name: string;
  url: string;
  icon: 'instagram' | 'vimeo' | 'youtube' | 'linkedin' | 'tiktok' | 'behance';
}

export const heroData = {
  greeting: "HELLO, I'M DOOLLY",
  title: "DOOLLY",
  roles: ["Filmmaker", "Visual Storyteller", "Creative Director"],
  catchphrase: "Cinematic films. Commercial visuals. Unforgettable stories.",
  buttons: {
    primary: "View Work",
    secondary: "Contact Me",
    cta: "Let's Talk",
  },
  videoBg: "https://assets.mixkit.co/videos/preview/mixkit-camera-operator-filming-a-scene-41566-large.mp4",
  portraitImage: "/dolly-acc.png",
};

export const aboutData = {
  title: "ABOUT DOOLLY",
  shortBio: "Available for worldwide assignments. Based in Marrakech, Morocco.",
  fullBio: "Filmmaker and visual storyteller passionate about crafting high-end cinematic experiences that blend emotion, movement, and aesthetics.",
  stats: [
    { value: "50+", label: "Projects Completed" },
    { value: "5+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Freelance Producer",
    company: "DOOLLY Productions",
    period: "2024 - Present",
    missions: [
      "Directing, filming, editing.",
      "Professional color grading.",
      "Full post-production workflow.",
    ],
  },
  {
    id: 2,
    role: "Real Estate Media",
    company: "Luxographe",
    period: "2026",
    missions: [
      "Airbnb & luxury real estate.",
      "Architectural walkthroughs.",
      "Interior storytelling.",
    ],
  },
  {
    id: 3,
    role: "Digital Content",
    company: "ENIX Creative",
    period: "2026",
    missions: [
      "High-retention video campaigns.",
      "Fast-paced visual storytelling.",
      "Creative direction & editing.",
    ],
  },
  {
    id: 4,
    role: "Marketing Content",
    company: "Redbox",
    period: "2025 - 2026",
    missions: [
      "High-impact visual campaigns.",
      "Filmmaking + marketing strategy.",
    ],
  },
  {
    id: 5,
    role: "Lead Media & Design",
    company: "JLM ESTK",
    period: "2025 - 2026",
    missions: [
      "Brand identity & photography.",
      "Promotional film production.",
    ],
  },
];

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Commercial Films",
    description: "Brand films, promos, social media reels.",
    iconName: "video",
  },
  {
    id: 2,
    title: "Automotive Cinematography",
    description: "Dynamic tracking shots, atmospheric commercials.",
    iconName: "car",
  },
  {
    id: 3,
    title: "Luxury Real Estate",
    description: "Architectural walkthroughs, interior cinematography.",
    iconName: "home",
  },
  {
    id: 4,
    title: "Color Grading",
    description: "DaVinci Resolve, sound design, visual polish.",
    iconName: "palette",
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Automotivo",
    subtitle: "Porsche 911 GT3",
    description: "Dynamic tracking & sound design.",
    tag: "Automotive",
    category: "Automotive",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.tiktok.com/@doolly.mov/video/7623240789354728722?is_from_webapp=1&sender_device=pc",
  },
  {
    id: 2,
    title: "Luxographie",
    subtitle: "Marrakech Villa",
    description: "Architectural cinematography.",
    tag: "Real Estate",
    category: "Luxury Real Estate",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "ENIX Creative",
    subtitle: "Brand Campaign",
    description: "High-retention commercial.",
    tag: "Commercial",
    category: "Commercial Films",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];

export const contactData = {
  title: "Let's Build Something Cinematic.",
  subtitle: "Commercial films, automotive, real estate, or creative direction.",
  email: "doolly.contact@gmail.com",
  responseTime: "Within 24 Hours",
  location: "Marrakech, Morocco",
};

export const socials: SocialItem[] = [
  { name: "Instagram", url: "https://www.instagram.com/doolly.mov/", icon: "instagram" },
  { name: "Vimeo", url: "https://vimeo.com", icon: "vimeo" },
  { name: "YouTube", url: "https://www.youtube.com/@Doolly_mov", icon: "youtube" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { name: "TikTok", url: "https://www.tiktok.com/@doolly.mov", icon: "tiktok" },
  { name: "Behance", url: "https://www.behance.net/dooolly", icon: "behance" },
];

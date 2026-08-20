export interface ShoraiImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  category: "lab" | "students" | "teachers" | "robotics" | "drone" | "coding" | "exhibition";
}

export const REALISTIC_INDIAN_IMAGES: Record<string, ShoraiImage> = {
  heroLab: {
    id: "heroLab",
    url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1200",
    alt: "Indian students collaborating on robotics and coding projects in an innovation lab",
    caption: "Indian students engaged in practical hands-on STEM project building",
    category: "lab"
  },
  teacherMentorship: {
    id: "teacherMentorship",
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200",
    alt: "Indian educator facilitating AI and technology concepts in classroom",
    caption: "Empowered educators facilitating future-ready learning",
    category: "teachers"
  },
  prePrimaryPlay: {
    id: "prePrimaryPlay",
    url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200",
    alt: "Young Indian kids engaging in tactile building and spatial reasoning",
    caption: "Pre-Primary play-based motor skills and tactile logic",
    category: "students"
  },
  primaryCoding: {
    id: "primaryCoding",
    url: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=1200",
    alt: "Primary school Indian students exploring visual coding and STEM basics",
    caption: "Primary grades exploring visual programming & robotics",
    category: "coding"
  },
  middleSchoolRobotics: {
    id: "middleSchoolRobotics",
    url: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=1200",
    alt: "Middle school students programming autonomous microcontrollers and hardware",
    caption: "Middle school text-based Python & hardware mechanics",
    category: "robotics"
  },
  secondaryAI: {
    id: "secondaryAI",
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
    alt: "Secondary Indian students working on computer vision and IoT cloud models",
    caption: "Secondary students building IoT and machine intelligence models",
    category: "coding"
  },
  seniorCapstone: {
    id: "seniorCapstone",
    url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200",
    alt: "Senior secondary students presenting advanced drone technology prototype",
    caption: "Senior capstone projects, drone flight telemetry & innovations",
    category: "drone"
  },
  modernSmartLab: {
    id: "modernSmartLab",
    url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1200",
    alt: "Modern Indian school smart classroom equipped with SHORAI future skills ecosystem",
    caption: "Turnkey Innovation Lab setup inside modern Indian schools",
    category: "lab"
  },
  exhibitionShowcase: {
    id: "exhibitionShowcase",
    url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200",
    alt: "Indian school students presenting their inventions to parents and school leadership",
    caption: "Annual School Innovation Fest and live project demonstrations",
    category: "exhibition"
  }
};

export const GALLERY_IMAGES = [
  REALISTIC_INDIAN_IMAGES.heroLab,
  REALISTIC_INDIAN_IMAGES.teacherMentorship,
  REALISTIC_INDIAN_IMAGES.middleSchoolRobotics,
  REALISTIC_INDIAN_IMAGES.secondaryAI,
  REALISTIC_INDIAN_IMAGES.seniorCapstone,
  REALISTIC_INDIAN_IMAGES.exhibitionShowcase
];

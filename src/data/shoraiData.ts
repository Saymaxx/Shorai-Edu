export interface FutureSkillDomain {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  purpose: string;
  whatStudentsExplore: string[];
  futureReadinessContribution: string;
  iconName: string;
  tag: string;
}

export const FUTURE_SKILL_DOMAINS: FutureSkillDomain[] = [
  {
    id: "robotics",
    number: "01",
    title: "Robotics",
    shortDesc: "Autonomous systems, mechanics, sensors, and intelligent motor control.",
    purpose: "Transform abstract physics and logic into physical tangible machines that solve real-world problems.",
    whatStudentsExplore: [
      "Sensor integration (ultrasonic, IR, gyro)",
      "Motor control & kinematics",
      "Microcontroller programming (Arduino/ESP32)",
      "Autonomous navigation algorithms"
    ],
    futureReadinessContribution: "Develops spatial reasoning, mechanical intuition, and hardware-software integration capabilities.",
    iconName: "Bot",
    tag: "Core Engineering"
  },
  {
    id: "artificial-intelligence",
    number: "02",
    title: "Artificial Intelligence",
    shortDesc: "Machine learning, computer vision, natural language processing, and neural concepts.",
    purpose: "Demystify AI so students transition from passive consumers of algorithms to ethical creators.",
    whatStudentsExplore: [
      "Machine learning models & training datasets",
      "Computer vision & facial/gesture recognition",
      "Prompt engineering & NLP fundamentals",
      "AI ethics, bias, and responsible AI usage"
    ],
    futureReadinessContribution: "Prepares students to harness AI for problem solving across every domain in the future economy.",
    iconName: "BrainCircuit",
    tag: "Next-Gen Tech"
  },
  {
    id: "coding-programming",
    number: "03",
    title: "Coding & Programming",
    shortDesc: "Visual block coding moving seamlessly into Python, JavaScript, and computational thinking.",
    purpose: "Build computational thinking as a fundamental literacy alongside reading and mathematics.",
    whatStudentsExplore: [
      "Block-based drag-and-drop logic (Scratch/Blockly)",
      "Text-based programming with Python",
      "Data structures, loops, and conditional logic",
      "Algorithm design and modular code structure"
    ],
    futureReadinessContribution: "Establishes core logical rigor and problem decomposition abilities essential for technical leadership.",
    iconName: "Code2",
    tag: "Core Literacy"
  },
  {
    id: "stem-electronics",
    number: "04",
    title: "STEM & Electronics",
    shortDesc: "Circuitry, microcontrollers, breadboarding, and physical computing foundations.",
    purpose: "Bridge theoretical science and mathematics through active physical circuit experimentation.",
    whatStudentsExplore: [
      "Voltage, current, and resistance principles",
      "Breadboarding and circuit schematic design",
      "Analog & digital sensors and actuators",
      "Power management and safety in electronics"
    ],
    futureReadinessContribution: "Grounds hardware technology in fundamental scientific and mathematical laws.",
    iconName: "Cpu",
    tag: "Scientific Foundation"
  },
  {
    id: "cyber-security",
    number: "05",
    title: "Cyber Security",
    shortDesc: "Digital safety, encryption basics, network hygiene, and ethical hacking concepts.",
    purpose: "Instill robust digital defense practices and ethical digital citizenship in a connected world.",
    whatStudentsExplore: [
      "Data privacy & digital footprint management",
      "Encryption, hashing & secure passwords",
      "Phishing awareness & threat vector identification",
      "Network security basics & ethical guidelines"
    ],
    futureReadinessContribution: "Ensures students navigate and protect connected systems responsibly and securely.",
    iconName: "ShieldCheck",
    tag: "Digital Safety"
  },
  {
    id: "drone-technology",
    number: "06",
    title: "Drone Technology",
    shortDesc: "Aerodynamics, flight physics, remote piloting, and aerial payload programming.",
    purpose: "Explore aviation physics, aerial robotics, and spatial telemetry through flight.",
    whatStudentsExplore: [
      "Aerodynamics and multirotor mechanics",
      "Flight controllers and telemetry sensors",
      "Block-programmed autonomous flight paths",
      "Safety protocols and airspace awareness"
    ],
    futureReadinessContribution: "Opens career awareness in aerial logistics, precision survey, and aerospace engineering.",
    iconName: "Plane",
    tag: "Aerospace & Flight"
  },
  {
    id: "iot-smart-systems",
    number: "07",
    title: "Internet of Things",
    shortDesc: "Smart sensors, Wi-Fi/Bluetooth nodes, cloud telemetry, and connected automation.",
    purpose: "Connect everyday objects to cloud networks to build smart, responsive environments.",
    whatStudentsExplore: [
      "Wi-Fi / Bluetooth IoT microcontrollers (ESP32)",
      "Cloud telemetry dashboards and MQTT protocol",
      "Smart home and environmental monitoring prototypes",
      "Sensor-to-actuator cloud automation loops"
    ],
    futureReadinessContribution: "Equips students to design interconnected smart systems for smart cities and Industry 4.0.",
    iconName: "Wifi",
    tag: "Connected Tech"
  },
  {
    id: "3d-printing-design",
    number: "08",
    title: "3D Printing & Design",
    shortDesc: "CAD modeling, rapid prototyping, additive manufacturing, and spatial design.",
    purpose: "Empower students to turn digital 3D models into physical custom-manufactured prototypes.",
    whatStudentsExplore: [
      "3D CAD modeling with Tinkercad / Fusion 360",
      "Slicing software and G-code conversion",
      "Material properties (PLA/PETG) and tolerance design",
      "Rapid iterative rapid-prototyping workflows"
    ],
    futureReadinessContribution: "Fosters spatial visualization, mechanical design, and rapid physical fabrication skills.",
    iconName: "Box",
    tag: "Design & Making"
  },
  {
    id: "ar-vr-immersive",
    number: "09",
    title: "AR / VR",
    shortDesc: "Augmented and Virtual Reality design, 3D spatial environments, and interactive media.",
    purpose: "Transform passive content consumption into immersive 3D spatial creation and simulation.",
    whatStudentsExplore: [
      "3D space, coordinates, and camera physics",
      "Interactive 3D environment creation",
      "AR marker tracking & spatial projection",
      "Virtual simulations for science & history"
    ],
    futureReadinessContribution: "Prepares students for spatial computing, immersive training, and future digital media design.",
    iconName: "Glasses",
    tag: "Immersive Computing"
  },
  {
    id: "electronics-microcontrollers",
    number: "10",
    title: "Electronics & Microcontrollers",
    shortDesc: "PCB understanding, soldering basics, microcontroller architectures, and power systems.",
    purpose: "Understand the microscopic brains powering every modern technological appliance.",
    whatStudentsExplore: [
      "Microcontroller pinouts (GPIO, PWM, I2C, SPI)",
      "Power distribution and regulation",
      "Interfacing display modules (OLED, LCD)",
      "Basic soldering and component assembly"
    ],
    futureReadinessContribution: "Instills deep hardware confidence and fundamental hardware engineering literacy.",
    iconName: "Zap",
    tag: "Hardware Mastery"
  },
  {
    id: "design-thinking",
    number: "11",
    title: "Design Thinking",
    shortDesc: "Empathy mapping, problem definition, ideation, rapid prototyping, and user testing.",
    purpose: "Cultivate human-centric problem definition before jumping straight into building tech.",
    whatStudentsExplore: [
      "Empathy interviews & user journey mapping",
      "Problem statement formulation (How Might We...)",
      "Ideation matrix & rapid low-fidelity prototyping",
      "User feedback loops and solution iteration"
    ],
    futureReadinessContribution: "Ensures technology solutions solve real human needs with high usability and purpose.",
    iconName: "Lightbulb",
    tag: "Problem Solving"
  },
  {
    id: "innovation-entrepreneurship",
    number: "12",
    title: "Innovation & Entrepreneurship",
    shortDesc: "Business models, project pitching, product showcases, and innovation leadership.",
    purpose: "Teach students how to translate technological inventions into viable, impactful solutions.",
    whatStudentsExplore: [
      "Value proposition canvas & solution elevator pitch",
      "Prototyping cost estimation & sustainability",
      "Exhibition & public presentation skills",
      "Team collaboration & project leadership"
    ],
    futureReadinessContribution: "Transforms technical builders into confident communicators, leaders, and future founders.",
    iconName: "Rocket",
    tag: "Leadership & Impact"
  }
];

export interface GradeStage {
  id: string;
  stageName: string;
  gradeRange: string;
  ageRange: string;
  focusTitle: string;
  focusPoints: string[];
  outcome: string;
  outcomeBadge: string;
  iconName: string;
}

export const GRADE_STAGES: GradeStage[] = [
  {
    id: "pre-primary",
    stageName: "01 PRE-PRIMARY",
    gradeRange: "Nursery - UKG",
    ageRange: "Age 3–5",
    focusTitle: "Play-Based Curiosity & Motor Logic",
    focusPoints: [
      "Play-based learning with tactile mechanical blocks",
      "Basic motor skills & spatial assembly",
      "Logical pattern recognition and cause-and-effect thinking",
      "Creative expression through guided building stories"
    ],
    outcome: "Curiosity & Confidence",
    outcomeBadge: "CURIOUS",
    iconName: "Sparkles"
  },
  {
    id: "primary",
    stageName: "02 PRIMARY",
    gradeRange: "Grades 1–5",
    ageRange: "Age 6–10",
    focusTitle: "Visual Coding & Foundational STEM",
    focusPoints: [
      "Drag-and-drop visual block coding logic",
      "Basic robotics assembly with sensors and motors",
      "STEM physical experiments & hands-on logic games",
      "Introductory 3D shape modeling and digital design"
    ],
    outcome: "Interest & Exploration",
    outcomeBadge: "EXPLORE",
    iconName: "Compass"
  },
  {
    id: "middle-school",
    stageName: "03 MIDDLE SCHOOL",
    gradeRange: "Grades 6–8",
    ageRange: "Age 11–13",
    focusTitle: "Text Coding, Robotics & Electronics",
    focusPoints: [
      "Transition from blocks to Python programming",
      "Robotics mechanics, gear ratios, and autonomous navigation",
      "Breadboarding electronics & microcontroller sensors",
      "Project-based group challenges and design thinking"
    ],
    outcome: "Skills & Understanding",
    outcomeBadge: "BUILD",
    iconName: "Hammer"
  },
  {
    id: "secondary",
    stageName: "04 SECONDARY",
    gradeRange: "Grades 9–10",
    ageRange: "Age 14–15",
    focusTitle: "IoT, App Dev & AI Fundamentals",
    focusPoints: [
      "App development and UI/UX logic design",
      "Internet of Things (IoT) sensors & cloud telemetry",
      "AI fundamentals, computer vision, and machine learning models",
      "Data analytics, cybersecurity hygiene, and digital safety"
    ],
    outcome: "Application & Innovation",
    outcomeBadge: "APPLY",
    iconName: "Cpu"
  },
  {
    id: "senior-secondary",
    stageName: "05 SENIOR SECONDARY",
    gradeRange: "Grades 11–12",
    ageRange: "Age 16–18",
    focusTitle: "Advanced AI, Drone Tech & Capstone Projects",
    focusPoints: [
      "Advanced AI & Machine Learning algorithm implementation",
      "Drone technology aerodynamics and autonomous flight paths",
      "Cybersecurity defense and ethical hacking concepts",
      "Industry-aligned capstone projects & competition showcases"
    ],
    outcome: "Expertise & Leadership",
    outcomeBadge: "LEAD",
    iconName: "Trophy"
  }
];

export interface EcosystemPillar {
  id: string;
  title: string;
  shortDescription: string;
  fullDetail: string;
  iconName: string;
}

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: "curriculum",
    title: "Structured Curriculum",
    shortDescription: "Grade-progressive, NEP-aligned mapped learning pathways.",
    fullDetail: "A comprehensive, multi-grade mapped curriculum bridging STEM theory with hands-on practice, designed to integrate seamlessly into existing school schedules without overburdening timetables.",
    iconName: "BookOpen"
  },
  {
    id: "lab-infrastructure",
    title: "Robotics & Innovation Lab",
    shortDescription: "Turnkey hardware kits, microcontrollers, and lab setup.",
    fullDetail: "Complete physical infrastructure deployment, including modular robotics kits, microcontrollers, 3D printing equipment, IoT hardware, safety protocols, and storage management.",
    iconName: "Layers"
  },
  {
    id: "ai-lms",
    title: "AI Learning Platform",
    shortDescription: "Student progress tracking, reports, and AI analytics.",
    fullDetail: "An AI-powered LMS dashboard tracking real-time student participation, project submissions, skill mastery metrics, and automated progress reports for parents and school leadership.",
    iconName: "LayoutDashboard"
  },
  {
    id: "teacher-empowerment",
    title: "Teacher Empowerment",
    shortDescription: "On-campus mentorship, workshops, and AI teaching tools.",
    fullDetail: "Dedicated on-campus expert trainers alongside continuous professional development workshops that empower school faculty with AI teaching tools and tech confidence.",
    iconName: "GraduationCap"
  },
  {
    id: "project-learning",
    title: "Project-Based Learning",
    shortDescription: "Real-world problem solving through iterative building.",
    fullDetail: "Students apply theoretical knowledge directly by building tangible, functional projects that solve real community, environmental, or technological challenges.",
    iconName: "Wrench"
  },
  {
    id: "competitions",
    title: "Competitions & Hackathons",
    shortDescription: "In-school showcases, regional and national challenges.",
    fullDetail: "Mentorship and strategic support for students competing in school innovation showcases, regional hackathons, and national-level STEM and robotics competitions.",
    iconName: "Award"
  },
  {
    id: "career-guidance",
    title: "Career Guidance",
    shortDescription: "Exposure to emerging STEM careers and tech pathways.",
    fullDetail: "Monthly guidance sessions and industry exposure that connect classroom technology concepts to future higher education pathways and high-impact career opportunities.",
    iconName: "TrendingUp"
  },
  {
    id: "parent-engagement",
    title: "Parent Engagement",
    shortDescription: "Exhibitions, progress updates, and visible outcomes.",
    fullDetail: "Parent awareness sessions, live project exhibitions, and tangible learning evidence so parents see direct, measurable proof of their child's practical development.",
    iconName: "Users"
  }
];

export interface PartnershipModel {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  isRecommended?: boolean;
  trainerPresence: string;
  gradeCoverage: string;
  features: string[];
  ctaText: string;
}

export const PARTNERSHIP_MODELS: PartnershipModel[] = [
  {
    id: "spark",
    name: "SPARK",
    tagline: "Foundation Track for Initial Future-Skill Integration",
    trainerPresence: "On-campus trainer, 1 day/week",
    gradeCoverage: "Grades 3–8",
    features: [
      "On-campus trainer presence (1 day per week)",
      "Structured curriculum for Grades 3 to 8",
      "Shared Robotics & Coding kit lab setup",
      "AI-powered LMS student progress tracking",
      "Teacher-training workshop once per term",
      "Annual in-school innovation showcase"
    ],
    ctaText: "Explore Spark Partnership"
  },
  {
    id: "ascend",
    name: "ASCEND",
    tagline: "Growth Track for Deep School-Wide Transformation",
    badge: "RECOMMENDED STARTING OPTION",
    isRecommended: true,
    trainerPresence: "On-campus trainers, 2 days/week",
    gradeCoverage: "Grades 1–12",
    features: [
      "On-campus trainers presence (2 days per week)",
      "Comprehensive curriculum for Grades 1 to 12",
      "Dedicated Robotics & AI Innovation Lab infrastructure",
      "Monthly career guidance & counselling sessions",
      "Teacher certification & professional empowerment programme",
      "Regional competitions & hackathon mentorship",
      "Termly parent-engagement workshops & live project demos"
    ],
    ctaText: "Choose Ascend Partnership"
  },
  {
    id: "pinnacle",
    name: "PINNACLE",
    tagline: "Signature Track for Premier Institutional Leadership",
    badge: "FULL ECOSYSTEM",
    trainerPresence: "Daily on-campus trainer presence",
    gradeCoverage: "Full School Ecosystem (Pre-Primary to 12)",
    features: [
      "Daily on-campus dedicated trainer presence",
      "Full SHORAI 360° ecosystem integration across all grades",
      "Drone Tech, AR/VR & Cyber Security specialized modules",
      "National & international competition preparation & mentoring",
      "School branding, PR & media showcase support",
      "Dedicated senior relationship manager for institutional alignment",
      "Annual SHORAI Signature Innovation Fest hosted at school"
    ],
    ctaText: "Select Pinnacle Signature Track"
  }
];

export interface ImplementationStep {
  stepNumber: string;
  title: string;
  description: string;
  schoolInvolvement: string;
  transitionNext: string;
}

export const IMPLEMENTATION_ROADMAP: ImplementationStep[] = [
  {
    stepNumber: "01",
    title: "Discovery Meeting",
    description: "Initial consultation with school management and academic coordinators to align on institutional vision.",
    schoolInvolvement: "Leadership shares school goals, current tech setup, and student demographic profile.",
    transitionNext: "Leads directly to a customized school needs assessment."
  },
  {
    stepNumber: "02",
    title: "Needs Assessment",
    description: "In-depth audit of existing lab facilities, schedule availability, and faculty readiness.",
    schoolInvolvement: "Provide access to lab spaces and academic schedule overview.",
    transitionNext: "Informs the creation of a tailored implementation blueprint."
  },
  {
    stepNumber: "03",
    title: "Customised Planning",
    description: "Tailoring curriculum mapping, kit inventory, trainer schedules, and calendar milestones.",
    schoolInvolvement: "Review and approve customized curriculum roadmap and lab requirements.",
    transitionNext: "Triggers lab infrastructure procurement and setup."
  },
  {
    stepNumber: "04",
    title: "Lab Setup & Infrastructure",
    description: "Delivery and setup of Robotics & Innovation Lab hardware, microcontrollers, 3D printers, and storage.",
    schoolInvolvement: "Designate secure room space and power infrastructure for lab.",
    transitionNext: "Prepares environment for faculty empowerment."
  },
  {
    stepNumber: "05",
    title: "Teacher Training",
    description: "Comprehensive workshops for school teachers on AI tools, kit usage, and digital LMS platform.",
    schoolInvolvement: "Nominate participating science/computer faculty for hands-on orientation.",
    transitionNext: "Enables readiness for classroom curriculum roll-out."
  },
  {
    stepNumber: "06",
    title: "Curriculum Roll-out",
    description: "Integration of weekly SHORAI future-skills timetable sessions led or supported by SHORAI trainers.",
    schoolInvolvement: "Allocate scheduled timetable slots in weekly academic calendar.",
    transitionNext: "Transitions into student onboarding and platform access."
  },
  {
    stepNumber: "07",
    title: "Student Onboarding",
    description: "Students receive individual LMS accounts, project workbooks, and safety lab orientation.",
    schoolInvolvement: "Facilitate student roster sync for digital progress tracking.",
    transitionNext: "Launches active project building and experimentation."
  },
  {
    stepNumber: "08",
    title: "Project & Activity Execution",
    description: "Hands-on building sessions where students construct robots, write code, and prototype IoT devices.",
    schoolInvolvement: "Encourage cross-subject integration during regular school hours.",
    transitionNext: "Feeds continuous learning data into LMS assessments."
  },
  {
    stepNumber: "09",
    title: "Assessment & Progress Tracking",
    description: "Continuous real-time tracking of student skills, participation, and automated performance reports.",
    schoolInvolvement: "School leaders review quarterly progress insights on LMS dashboard.",
    transitionNext: "Prepares students for competitive showcases."
  },
  {
    stepNumber: "10",
    title: "Competitions & Certifications",
    description: "In-school innovation fest, student project certification, and mentorship for external hackathons.",
    schoolInvolvement: "Host parents and community at the annual School Innovation Showcase.",
    transitionNext: "Establishes a continuous, multi-year innovation culture."
  }
];

export const SEG_ACADEMY_CREDIBILITY = {
  parentOrg: "SEG Academy Pvt. Ltd.",
  subsidiaryName: "SHORAI",
  tagline: "School Innovation & Future Skills Partner",
  domain: "www.shorai.in",
  stats: [
    { label: "Educational Excellence", value: 15, suffix: "+ Years", description: "Proven track record in academic & skill education" },
    { label: "Learners Empowered", value: 1000, suffix: "+", description: "Students impacted through structured initiatives group-wide" },
    { label: "Industry Programmes", value: 50, suffix: "+", description: "Practical curriculum modules tailored for future readiness" }
  ]
};

export const FOUNDING_TEAM = [
  {
    name: "Academic & Tech Leadership",
    role: "SEG Academy / SHORAI Curriculum & Engineering Team",
    bio: "Engineers, EdTech strategists, and robotics educators committed to designing practical, hands-on future-skills pathways for K-12 institutions."
  }
];

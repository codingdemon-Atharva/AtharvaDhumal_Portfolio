export type ProjectCategoryFilter =
  | "All"
  | "Full-Stack Development"
  | "AI & Computer Vision"
  | "Robotics & IoT"
  | "GIS & 3D Visualization"
  | "Android Development"
  | "Developer Tools";

export const projectCategoryFilters: ProjectCategoryFilter[] = [
  "All",
  "Full-Stack Development",
  "AI & Computer Vision",
  "Robotics & IoT",
  "GIS & 3D Visualization",
  "Android Development",
  "Developer Tools",
];

export type ProjectReleaseGroup =
  | "All"
  | "Published Products"
  | "Featured Projects"
  | "Projects Under Development";

export const projectReleaseGroups: ProjectReleaseGroup[] = [
  "All",
  "Published Products",
  "Featured Projects",
  "Projects Under Development",
];

export type ProjectVisualKind =
  | "unveil"
  | "bhuvista"
  | "safepaste"
  | "agromedic"
  | "refund-assister"
  | "bnbee"
  | "robotic-arm";

export interface FeatureWithStatus {
  label: string;
  detail: string;
  status: "core-foundation" | "in-development";
}

export interface PipelineStep {
  label: string;
  sublabel: string;
}

export interface ProjectExternalAction {
  label: string;
  href: string;
  kind: "marketplace" | "playstore" | "showcase" | "youtube" | "repo";
}

export interface Project {
  number: string;
  slug: string;
  title: string;
  categories: string[];
  filterCategories: Exclude<ProjectCategoryFilter, "All">[];
  categoryLine: string;
  tagline?: string;
  shortDescription: string;
  description: string[];
  statusLabel: string;
  releaseGroup: Exclude<ProjectReleaseGroup, "All">;
  statusTone: "published" | "featured" | "in-dev" | "prototype";
  visualKind: ProjectVisualKind;
  imagePath?: string;
  imageAlt?: string;
  youtube?: {
    videoId: string;
    url: string;
    thumbnailUrl: string;
    title: string;
  };
  externalAction?: ProjectExternalAction;
  technologies: string[];
  keyFeatures: string[];
  featureStatusBreakdown?: {
    note: string;
    implemented: FeatureWithStatus[];
    inDevelopment: FeatureWithStatus[];
  };
  hierarchyLevels?: {
    level: string;
    summary: string;
  }[];
  pipeline?: {
    title: string;
    steps: PipelineStep[];
  };
  architectureHighlights?: {
    title: string;
    detail: string;
  }[];
  conciseNote?: string;
}

export const projects: Project[] = [
  {
    number: "01",
    slug: "unveil",
    title: "Unveil",
    categories: ["Healthcare Technology", "Android Development", "Privacy"],
    filterCategories: ["Android Development"],
    categoryLine: "Healthcare Technology | Android Development | Privacy",
    tagline: "Your Story. Your Privacy. Your Choice.",
    shortDescription:
      "A privacy-focused healthcare application helping patients communicate sensitive personal and health information more comfortably with healthcare professionals.",
    description: [
      "Unveil is a privacy-focused healthcare application designed to help patients communicate sensitive personal and health information more comfortably with healthcare professionals.",
      "It aims to overcome barriers such as embarrassment, social stigma, fear of judgment, and discomfort during medical consultations.",
      "The application focuses on patient-controlled information sharing, allowing users to maintain control over their personal information.",
    ],
    statusLabel: "Under Development",
    releaseGroup: "Projects Under Development",
    statusTone: "in-dev",
    visualKind: "unveil",
    imagePath: "/images/unveil-showcase.jpg",
    imageAlt: "Unveil privacy-first healthcare Android application showcase",
    youtube: {
      videoId: "wURG9vz8d04",
      url: "https://youtu.be/wURG9vz8d04",
      thumbnailUrl: "https://i.ytimg.com/vi/wURG9vz8d04/maxresdefault.jpg",
      title: "Unveil Demo Video",
    },
    technologies: ["Kotlin", "Jetpack Compose", "Room Database", "Android SDK", "Bluetooth"],
    keyFeatures: [
      "Patient-controlled information sharing",
      "Local-first persistence with Room Database",
      "Privacy-focused healthcare communication",
      "Native Android experience built with Kotlin & Jetpack Compose",
      "Bluetooth-based communication exploration",
    ],
    featureStatusBreakdown: {
      note:
        "Unveil is actively under development. Feature status groupings below distinguish foundational local-first architecture from capabilities still being developed — verify exact milestones as builds progress.",
      implemented: [
        {
          label: "Patient Onboarding & Local-First Flows",
          detail: "Guided entry experience framed around privacy expectations and user control.",
          status: "core-foundation",
        },
        {
          label: "Private Documentation & Records",
          detail: "Structured local storage foundation built with Room Database on Android.",
          status: "core-foundation",
        },
      ],
      inDevelopment: [
        {
          label: "Patient-Controlled Doctor Sharing",
          detail: "Granular selection workflows letting users decide what to share before visits.",
          status: "in-development",
        },
        {
          label: "Bluetooth Communication Workflows",
          detail: "Direct device-to-device transfer concepts for consultation handoffs.",
          status: "in-development",
        },
      ],
    },
    pipeline: {
      title: "Privacy-First Communication Concept",
      steps: [
        { label: "Private Entry", sublabel: "Patient documentation" },
        { label: "Local Vault", sublabel: "Room Database" },
        { label: "Consent Gate", sublabel: "Patient choice" },
        { label: "Consultation Share", sublabel: "Bluetooth exploration" },
      ],
    },
    architectureHighlights: [
      {
        title: "Patient-Controlled Privacy",
        detail:
          "Architected so users retain direct control over what personal and health information is shared during medical consultations.",
      },
      {
        title: "Native Android Stack",
        detail:
          "Built using Kotlin, Jetpack Compose, Room Database, Android SDK, and Bluetooth APIs.",
      },
    ],
  },
  {
    number: "02",
    slug: "bhuvista",
    title: "BhuVista",
    categories: ["Full-Stack Development", "GIS", "3D Visualization"],
    filterCategories: ["Full-Stack Development", "GIS & 3D Visualization"],
    categoryLine: "Full-Stack Development | GIS | 3D Visualization",
    tagline: "Taking Property Identification Beyond Two Dimensions.",
    shortDescription:
      "A 3D geospatial visualization project focused on property identification and transforming traditional land records into interactive 2D and 3D representations.",
    description: [
      "BhuVista is a 3D geospatial visualization project focused on property identification and spatial representation.",
      "It explores the transformation of traditional land and property information into interactive 2D and 3D representations.",
    ],
    statusLabel: "Featured Project",
    releaseGroup: "Featured Projects",
    statusTone: "featured",
    visualKind: "bhuvista",
    imagePath: "/images/bhuvista-showcase.jpg",
    imageAlt: "BhuVista 3D architectural building visualization over a spatial GIS grid",
    youtube: {
      videoId: "peDoFCrwVSc",
      url: "https://youtu.be/peDoFCrwVSc",
      thumbnailUrl: "https://i.ytimg.com/vi/peDoFCrwVSc/maxresdefault.jpg",
      title: "BhuVista Demo Video",
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "MapLibre",
      "PostgreSQL/PostGIS",
      "Prisma",
    ],
    keyFeatures: [
      "Interactive 2D and 3D property representation",
      "Spatial visualization with Three.js & React Three Fiber",
      "Geospatial mapping powered by MapLibre",
      "Spatial database foundation with PostgreSQL/PostGIS & Prisma",
    ],
    hierarchyLevels: [
      { level: "Parcel", summary: "Base geographic land footprint anchoring property identity." },
      { level: "Building", summary: "Vertical structural envelope associated with the parcel." },
      { level: "Floor", summary: "Segmented elevation layers across multi-story builds." },
      { level: "Unit", summary: "Discrete apartments, offices, or owned units." },
      { level: "Space", summary: "Sub-unit rooms and interior functional zones." },
    ],
    pipeline: {
      title: "2D to 3D Spatial Pipeline",
      steps: [
        { label: "Property Records", sublabel: "Land & spatial input" },
        { label: "PostGIS Storage", sublabel: "PostgreSQL + Prisma" },
        { label: "MapLibre 2D", sublabel: "Geographic context" },
        { label: "R3F 3D Scene", sublabel: "Interactive inspection" },
      ],
    },
    architectureHighlights: [
      {
        title: "Interactive 2D & 3D Views",
        detail:
          "Combines MapLibre geospatial context with Three.js and React Three Fiber to inspect urban properties beyond flat maps.",
      },
      {
        title: "Spatial Full-Stack Architecture",
        detail:
          "Connects Next.js, React, and TypeScript with Prisma and PostgreSQL/PostGIS for structured property representation.",
      },
    ],
  },
  {
    number: "03",
    slug: "safepaste",
    title: "SafePaste",
    categories: ["Developer Tools", "VS Code Extension"],
    filterCategories: ["Developer Tools"],
    categoryLine: "Developer Tools | VS Code Extension",
    shortDescription:
      "A published Visual Studio Code extension available directly on the official VS Code Marketplace.",
    description: [
      "SafePaste is a published Visual Studio Code extension.",
      "Explore the official listing on the Visual Studio Code Marketplace for current release details, documentation, and installation.",
    ],
    statusLabel: "Published",
    releaseGroup: "Published Products",
    statusTone: "published",
    visualKind: "safepaste",
    externalAction: {
      label: "View on Marketplace",
      href: "https://marketplace.visualstudio.com/items?itemName=safepaste.safepaste",
      kind: "marketplace",
    },
    technologies: ["VS Code Extension"],
    keyFeatures: [
      "Publicly published on the VS Code Marketplace",
      "Direct installation from the official marketplace listing",
    ],
    conciseNote:
      "Additional feature details are intentionally kept minimal pending verification from the official extension documentation.",
  },
  {
    number: "04",
    slug: "agromedic",
    title: "AgroMedic",
    categories: ["Android Development", "Healthcare Technology"],
    filterCategories: ["Android Development"],
    categoryLine: "Android Development | Healthcare Technology",
    shortDescription:
      "A published Android application available on the Google Play Store.",
    description: [
      "AgroMedic is a published Android application available on the Google Play Store.",
      "Visit the official Play Store listing to view screenshots, compatibility, and current release information.",
    ],
    statusLabel: "Published",
    releaseGroup: "Published Products",
    statusTone: "published",
    visualKind: "agromedic",
    externalAction: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=agromedic.myapp",
      kind: "playstore",
    },
    technologies: ["Android"],
    keyFeatures: [
      "Publicly published on the Google Play Store",
      "Direct download via the official Play Store listing",
    ],
    conciseNote:
      "Feature claims are intentionally omitted until verified directly against the published listing and source documentation.",
  },
  {
    number: "05",
    slug: "refund-assister",
    title: "Refund Assister",
    categories: ["Software Development", "Full-Stack Development"],
    filterCategories: ["Full-Stack Development"],
    categoryLine: "Software Development | Full-Stack Development",
    shortDescription:
      "A full-stack software development project with an embedded video demo showcasing the application.",
    description: [
      "Refund Assister is a software and full-stack development project showcased through the embedded demo video below.",
      "Written feature specifications are intentionally kept concise so only verified functionality from the demo and repository is presented.",
    ],
    statusLabel: "Demo Available",
    releaseGroup: "Featured Projects",
    statusTone: "featured",
    visualKind: "refund-assister",
    youtube: {
      videoId: "I16_iQpHk0w",
      url: "https://youtu.be/I16_iQpHk0w",
      thumbnailUrl: "https://i.ytimg.com/vi/I16_iQpHk0w/maxresdefault.jpg",
      title: "Refund Assister Demo Video",
    },
    technologies: ["Next.js", "Prisma", "PostgreSQL"],
    keyFeatures: [
      "Next.js full-stack application foundation",
      "Prisma ORM & PostgreSQL persistence layer",
      "Playable video walkthrough embedded directly inside this page",
    ],
  },
  {
    number: "06",
    slug: "bnbee",
    title: "BNBEE",
    categories: ["Software Development"],
    filterCategories: [],
    categoryLine: "Software Development",
    shortDescription:
      "Software development project showcased externally.",
    description: [
      "BNBEE is a software development project shared via an external showcase link.",
      "The description is intentionally kept minimal until further verified project details are added.",
    ],
    statusLabel: "Showcase",
    releaseGroup: "Featured Projects",
    statusTone: "featured",
    visualKind: "bnbee",
    externalAction: {
      label: "View Project",
      href: "https://lnkd.in/p/daa96cJZ",
      kind: "showcase",
    },
    technologies: ["Software Development"],
    keyFeatures: [
      "External project showcase linked directly",
      "Description kept minimal pending further documentation",
    ],
  },
  {
    number: "07",
    slug: "ai-powered-robotic-arm",
    title: "AI-Powered Robotic Arm",
    categories: ["Artificial Intelligence", "Robotics", "Computer Vision", "IoT"],
    filterCategories: ["AI & Computer Vision", "Robotics & IoT"],
    categoryLine: "Artificial Intelligence | Robotics | Computer Vision | IoT",
    tagline: "Human Gestures. Intelligent Motion.",
    shortDescription:
      "A gesture-controlled robotic arm translating real-time hand landmark detection into wireless servo commands via Python, OpenCV, MediaPipe, Blynk, and ESP32.",
    description: [
      "A gesture-controlled robotic arm that translates human hand movements into physical robotic actions.",
      "The system uses computer vision and hand landmark detection to recognize gestures and communicate movement commands to an ESP32-controlled robotic arm.",
    ],
    statusLabel: "Prototype",
    releaseGroup: "Featured Projects",
    statusTone: "prototype",
    visualKind: "robotic-arm",
    imagePath: "/images/robotic-arm-showcase.jpg",
    imageAlt: "Articulated robotic arm connected to a hand-tracking landmark wireframe",
    technologies: ["Python", "OpenCV", "MediaPipe", "ESP32", "Arduino C++", "Blynk"],
    keyFeatures: [
      "Real-time camera input",
      "Hand landmark detection",
      "Gesture recognition & servo mapping",
      "ESP32 communication via Blynk",
      "Servo motor control",
    ],
    pipeline: {
      title: "Vision-to-Actuation Signal Pipeline",
      steps: [
        { label: "Camera Input", sublabel: "OpenCV capture" },
        { label: "Hand Landmarks", sublabel: "MediaPipe tracking" },
        { label: "Gesture Logic", sublabel: "Servo mapping" },
        { label: "Blynk Bridge", sublabel: "IoT relay" },
        { label: "ESP32 Firmware", sublabel: "Arduino C++" },
        { label: "Servo Motors", sublabel: "Physical motion" },
      ],
    },
    architectureHighlights: [
      {
        title: "Real-Time Hand Perception",
        detail:
          "Processes live camera input with OpenCV and MediaPipe to detect hand landmarks and interpret gestures.",
      },
      {
        title: "Wireless Hardware Actuation",
        detail:
          "Relays movement commands through Blynk to an ESP32 running Arduino C++ firmware for servo control.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

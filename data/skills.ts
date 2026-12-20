export type SkillIconName =
  | "Code2"
  | "Layout"
  | "Server"
  | "BrainCircuit"
  | "Cpu"
  | "Box"
  | "Database";

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: SkillIconName;
  accent: "primary" | "secondary" | "blend";
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    shortTitle: "Languages",
    description:
      "Core languages used across web apps, native Android builds, computer vision scripts, and embedded control.",
    icon: "Code2",
    accent: "primary",
    skills: ["Python", "JavaScript", "TypeScript", "Kotlin", "C++", "SQL"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    shortTitle: "Frontend",
    description:
      "Responsive user interfaces, component architectures, and clean interactive web applications.",
    icon: "Layout",
    accent: "secondary",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend Development",
    shortTitle: "Backend",
    description:
      "Server-side APIs, ORM data layers, and relational application workflows.",
    icon: "Server",
    accent: "blend",
    skills: ["Node.js", "Next.js API Routes", "Prisma", "REST APIs"],
  },
  {
    id: "ai-vision",
    index: "04",
    title: "AI & Computer Vision",
    shortTitle: "AI & Vision",
    description:
      "Real-time hand tracking, gesture recognition pipelines, and applied LLM exploration.",
    icon: "BrainCircuit",
    accent: "secondary",
    skills: ["OpenCV", "MediaPipe", "Gesture Recognition", "LLMs"],
  },
  {
    id: "robotics-iot",
    index: "05",
    title: "Robotics & IoT",
    shortTitle: "Robotics & IoT",
    description:
      "Microcontroller firmware, IoT relays, and physical servo actuation.",
    icon: "Cpu",
    accent: "primary",
    skills: ["ESP32", "Arduino", "Blynk", "Servo Control"],
  },
  {
    id: "geospatial",
    index: "06",
    title: "Geospatial Technologies",
    shortTitle: "GIS & 3D",
    description:
      "Interactive 2D/3D mapping, spatial formats, and coordinate-aligned WebGL visualization.",
    icon: "Box",
    accent: "blend",
    skills: ["Three.js", "React Three Fiber", "MapLibre", "Leaflet", "GeoJSON"],
  },
  {
    id: "databases-tools",
    index: "07",
    title: "Databases and Tools",
    shortTitle: "Databases & Tools",
    description:
      "Spatial/relational databases, native Android toolkit, and local-first device communication.",
    icon: "Database",
    accent: "primary",
    skills: [
      "PostgreSQL",
      "PostGIS",
      "Supabase",
      "Room Database",
      "Jetpack Compose",
      "Android SDK",
      "Bluetooth",
    ],
  },
];

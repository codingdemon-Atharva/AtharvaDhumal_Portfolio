export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  domainTag: string;
  summary: string;
  focusAreas: string[];
  icon: "Globe" | "Box" | "ScanEye" | "Cpu" | "Smartphone" | "BookOpen";
  relatedProjectSlug?: string;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "fullstack",
    phase: "Domain 01",
    title: "Full-Stack Web & Developer Tools",
    domainTag: "Web & Extensions",
    summary:
      "Building full-stack web applications using React, Next.js, Node.js, Prisma, and PostgreSQL, alongside publishing SafePaste on the Visual Studio Code Marketplace.",
    focusAreas: ["Next.js & React", "Prisma & PostgreSQL", "VS Code Extensions"],
    icon: "Globe",
    relatedProjectSlug: "safepaste",
  },
  {
    id: "gis-3d",
    phase: "Domain 02",
    title: "GIS and 3D Visualization",
    domainTag: "Spatial Computing",
    summary:
      "Transforming traditional 2D land and property records into interactive 2D/3D spatial experiences using Three.js, React Three Fiber, MapLibre, and PostGIS.",
    focusAreas: ["BhuVista", "MapLibre & 3D", "PostGIS"],
    icon: "Box",
    relatedProjectSlug: "bhuvista",
  },
  {
    id: "ai-cv",
    phase: "Domain 03",
    title: "Artificial Intelligence and Computer Vision",
    domainTag: "Intelligent Perception",
    summary:
      "Working with OpenCV and MediaPipe for real-time hand landmark detection and gesture recognition pipelines.",
    focusAreas: ["OpenCV", "MediaPipe", "Gesture Recognition"],
    icon: "ScanEye",
    relatedProjectSlug: "ai-powered-robotic-arm",
  },
  {
    id: "robotics-iot",
    phase: "Domain 04",
    title: "Robotics and IoT",
    domainTag: "Connected Hardware",
    summary:
      "Connecting software perception with physical actuation through ESP32 microcontrollers, Arduino C++, Blynk telemetry bridges, and servo motor control.",
    focusAreas: ["ESP32 & Arduino", "Blynk IoT", "Servo Control"],
    icon: "Cpu",
    relatedProjectSlug: "ai-powered-robotic-arm",
  },
  {
    id: "android",
    phase: "Domain 05",
    title: "Android Development — AgroMedic & Unveil",
    domainTag: "Mobile Products",
    summary:
      "Publishing AgroMedic on the Google Play Store and actively building Unveil, a privacy-first healthcare app using Kotlin, Jetpack Compose, Room Database, and Bluetooth.",
    focusAreas: ["Kotlin & Compose", "Room Database", "Play Store Release"],
    icon: "Smartphone",
    relatedProjectSlug: "unveil",
  },
];

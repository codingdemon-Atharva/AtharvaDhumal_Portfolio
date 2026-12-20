import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F8FAFE",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: {
    default: "Atharva Dhumal — Software Developer | AI, Robotics & Spatial Technologies",
    template: "%s | Atharva Dhumal",
  },
  description:
    "Portfolio of Atharva Dhumal — Software Developer building across Full-Stack Development, AI, Computer Vision, Robotics, IoT, Android Development, and Geospatial 3D Visualization.",
  keywords: [
    "Atharva Dhumal",
    "Software Developer",
    "Full-Stack Development",
    "Artificial Intelligence",
    "Computer Vision",
    "Robotics",
    "IoT",
    "GIS",
    "3D Visualization",
    "Android Development",
    "Unveil",
    "BhuVista",
    "SafePaste",
    "AgroMedic",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Atharva Dhumal — Software Developer",
    description:
      "Full-Stack Development, AI, Computer Vision, Robotics, IoT, Android Development, and Spatial Technologies.",
    siteName: "Atharva Dhumal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atharva Dhumal — Software Developer",
    description:
      "Interdisciplinary developer building practical products across software, AI, hardware, and spatial systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-obsidian text-ink antialiased overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

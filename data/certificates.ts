export interface Certificate {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  issuer: string;
  signatory: string;
  credentialId: string;
  previewImage: string;
  previewAlt: string;
  fullFileUrl: string;
  fileType: "Image" | "PDF";
  accent: "primary" | "secondary";
}

export const certificates: Certificate[] = [
  {
    id: "delta-full-stack",
    index: "01",
    title: "Delta (Full Stack Web Development)",
    subtitle: "Certificate of Completion",
    issuer: "Apna College",
    signatory: "Shradha Khapra · Co-Founder",
    credentialId: "6a4dfdab01d5bbd9ca0db69e",
    previewImage: "/images/cert-delta-fullstack.jpg",
    previewAlt:
      "Apna College Certificate of Completion for Atharva Dhumal in Delta (Full Stack Web Development)",
    fullFileUrl: "/images/cert-delta-fullstack.jpg",
    fileType: "Image",
    accent: "primary",
  },
  {
    id: "alpha-dsa-java",
    index: "02",
    title: "Alpha (DSA with Java)",
    subtitle: "Certificate of Completion",
    issuer: "Apna College",
    signatory: "Shradha Khapra · Co-Founder",
    credentialId: "685c16dd879fe8da0d0f0a76",
    previewImage: "/images/cert-alpha-dsa-java.png",
    previewAlt:
      "Apna College Certificate of Completion for Atharva Dhumal in Alpha (DSA with Java)",
    fullFileUrl: "/certificates/alpha-dsa-java.pdf",
    fileType: "PDF",
    accent: "secondary",
  },
];

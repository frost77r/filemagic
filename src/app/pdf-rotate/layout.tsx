import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rotate PDF Online - Change PDF Orientation for Free | FileMagic",
  description: "Rotate your PDF pages 90, 180, or 270 degrees online. Fix upside-down or sideways scans instantly in your browser. Fast, free, and secure.",
  keywords: ["rotate pdf", "change pdf orientation", "fix pdf orientation", "rotate pdf pages", "online pdf rotator"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

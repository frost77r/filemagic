import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image Resizer Online - Change Image Dimensions for Free | FileMagic",
  description: "Resize JPG, PNG, and WEBP images online. Change width and height with aspect ratio lock. 100% private and secure browser-based processing.",
  keywords: ["image resizer", "resize image online", "change image dimensions", "aspect ratio lock", "resize jpg", "resize png"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

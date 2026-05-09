import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image Compressor Online - Reduce Image Size for Free | FileMagic",
  description: "Compress JPG, PNG, and WEBP images online without losing quality. Reduce file size for faster web performance and easier sharing. Browser-based processing for supported tasks.",
  keywords: ["image compressor", "reduce image size", "compress jpg", "compress png", "online image optimizer", "webp compressor"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

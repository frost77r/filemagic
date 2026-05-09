import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Images to PDF Converter - Merge Multiple Images into PDF | FileMagic",
  description: "Convert and merge multiple JPG and PNG images into a single PDF document online. Browser-based processing for supported tasks.",
  keywords: ["images to pdf", "convert images to pdf", "merge jpg to pdf", "png to pdf", "online image to pdf converter"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

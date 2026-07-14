import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Desk Wellness Guide",
  description: "Download our free 30-page guide: desk exercises, ergonomic tips, supplement doses, breathing techniques and daily routines for desk workers.",
};

export default function FreeGuideLayout({ children }: { children: React.ReactNode }) {
  return children;
}

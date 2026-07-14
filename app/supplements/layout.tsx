import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Desk Worker Supplement Guide",
  description: "Evidence-based supplement recommendations for desk workers: Vitamin D, Magnesium, Omega-3, Lutein and more with exact doses and timing.",
};

export default function SupplementsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

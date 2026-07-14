import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personalized Nutrition",
  description: "Budget-friendly meal plans under €7/day. Personalized calories, macros and anti-inflammatory recipes for desk workers.",
};

export default function NutritionLayout({ children }: { children: React.ReactNode }) {
  return children;
}

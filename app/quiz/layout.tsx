import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Wellness Assessment",
  description:
    "Take our free 2-minute assessment to get a personalized desk wellness plan. Tailored exercises, posture correction and ergonomic support based on your habits and goals.",
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}

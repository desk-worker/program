// ============================================================
// DAILY SUPPLEMENTS DATA
// Evidence-based supplement recommendations for desk workers
// ============================================================

export type DailySupp = {
  name: string;
  icon: string;
  dose: string;
  timing: string;
  priority: "essential" | "recommended";
  symptoms: string[];
};

export const DAILY_SUPPLEMENTS: DailySupp[] = [
  { name: "Vitamin D3", icon: "☀️", dose: "2,000–4,000 IU", timing: "With breakfast", priority: "essential", symptoms: [] },
  { name: "Magnesium Glycinate", icon: "🌙", dose: "300–400mg", timing: "Before bed", priority: "essential", symptoms: ["Poor sleep", "Back pain", "Stress", "Muscle tension"] },
  { name: "Omega-3 (EPA/DHA)", icon: "🐟", dose: "1,000–2,000mg", timing: "With meal", priority: "essential", symptoms: ["Back pain", "Neck stiffness", "Shoulder tension", "Eye strain"] },
  { name: "Lutein + Zeaxanthin", icon: "👁️", dose: "10mg + 2mg", timing: "With meal containing fat", priority: "essential", symptoms: ["Eye strain", "Headaches"] },
  { name: "Vitamin B Complex", icon: "⚡", dose: "1 capsule", timing: "With breakfast", priority: "recommended", symptoms: ["Low energy", "Stress", "Brain fog"] },
  { name: "Ashwagandha", icon: "🌿", dose: "300–600mg", timing: "Morning or evening", priority: "recommended", symptoms: ["Stress", "Poor sleep", "Low energy"] },
  { name: "Vitamin K2 (MK-7)", icon: "🥬", dose: "100–200mcg", timing: "With Vitamin D3", priority: "recommended", symptoms: [] },
  { name: "Coenzyme Q10", icon: "🔋", dose: "100–200mg", timing: "With breakfast", priority: "recommended", symptoms: ["Low energy", "Brain fog", "Headaches"] },
  { name: "Vitamin C", icon: "🍊", dose: "500–1,000mg", timing: "With breakfast", priority: "recommended", symptoms: ["Back pain", "Stress", "Low energy"] },
  { name: "Zinc", icon: "🔩", dose: "15–30mg", timing: "With dinner", priority: "recommended", symptoms: ["Low energy", "Brain fog", "Stress"] },
  { name: "Curcumin", icon: "🟡", dose: "500–1,000mg", timing: "With meals", priority: "recommended", symptoms: ["Back pain", "Neck stiffness", "Shoulder tension", "Wrist pain"] },
];

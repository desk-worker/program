// ============================================================
// DAILY TEAS DATA
// Evidence-based herbal tea recommendations for desk workers
// ============================================================

export type DailyTea = {
  name: string;
  icon: string;
  dose: string;
  timing: string;
  priority: "essential" | "recommended";
  symptoms: string[];
  evidence: string;
};

export const DAILY_TEAS: DailyTea[] = [
  { name: "Green Tea", icon: "🍵", dose: "2–3 cups", timing: "Morning & early afternoon", priority: "essential", symptoms: ["Low energy", "Brain fog"], evidence: "Contains L-theanine + caffeine: improves focus and calm alertness without jitters" },
  { name: "Chamomile Tea", icon: "🌼", dose: "1–2 cups", timing: "Evening, 30 min before bed", priority: "essential", symptoms: ["Poor sleep", "Stress"], evidence: "RCT: improved sleep quality and reduced anxiety. Helps unwind after screen-heavy days" },
  { name: "Peppermint Tea", icon: "🍃", dose: "1–2 cups", timing: "After lunch or mid-afternoon", priority: "essential", symptoms: ["Headaches", "Low energy", "Brain fog"], evidence: "Improves alertness and reduces tension headaches. Cooling menthol effect aids focus" },
  { name: "Ginger Tea", icon: "🫚", dose: "1–2 cups", timing: "Morning or with meals", priority: "recommended", symptoms: ["Back pain", "Neck stiffness", "Shoulder tension"], evidence: "Anti-inflammatory. RCT: reduces muscle pain and stiffness comparable to ibuprofen" },
  { name: "Turmeric Tea", icon: "🟡", dose: "1 cup", timing: "With meals (add black pepper)", priority: "recommended", symptoms: ["Back pain", "Wrist pain", "Neck stiffness"], evidence: "Curcumin reduces inflammatory markers. Systematic review supports joint pain reduction" },
  { name: "Lemon Balm Tea", icon: "🍋", dose: "1–2 cups", timing: "Afternoon or evening", priority: "recommended", symptoms: ["Stress", "Poor sleep", "Brain fog"], evidence: "Reduces anxiety and improves cognitive function. Mild sedative without drowsiness" },
  { name: "Rooibos Tea", icon: "🌺", dose: "2–3 cups", timing: "Any time (caffeine-free)", priority: "recommended", symptoms: ["Stress", "Low energy"], evidence: "Rich in antioxidants, caffeine-free. Supports relaxation without affecting sleep" },
  { name: "Hibiscus Tea", icon: "🌺", dose: "1–2 cups", timing: "Afternoon (cold or hot)", priority: "recommended", symptoms: ["Low energy", "Stress"], evidence: "Lowers blood pressure, rich in antioxidants. Good caffeine-free afternoon option" },
  { name: "Valerian Root Tea", icon: "🌱", dose: "1 cup", timing: "30–60 min before bed", priority: "recommended", symptoms: ["Poor sleep"], evidence: "Systematic review: improves sleep quality without morning drowsiness. Good for screen-disrupted sleep" },
  { name: "Nettle Tea", icon: "🌿", dose: "1–2 cups", timing: "With meals", priority: "recommended", symptoms: ["Low energy", "Back pain"], evidence: "Rich in iron, calcium, magnesium. Supports bone density and reduces fatigue from sedentary lifestyle" },
];

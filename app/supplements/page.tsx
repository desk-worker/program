"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";

type QuizData = {
  symptoms?: string[];
  age?: string;
  goal?: string;
};

type Supplement = {
  name: string;
  icon: string;
  dose: string;
  timing: string;
  why: string;
  food_sources: string[];
  priority: "essential" | "recommended" | "optional";
  symptoms: string[];
};

const ALL_SUPPLEMENTS: Supplement[] = [
  {
    name: "Vitamin D3",
    icon: "☀️",
    dose: "2,000–4,000 IU daily",
    timing: "With breakfast (fat-containing meal)",
    why: "Essential for indoor workers with limited sun exposure. Supports bone health, immune function and mood regulation.",
    food_sources: ["Fatty fish (salmon, sardines)", "Egg yolks", "Fortified milk"],
    priority: "essential",
    symptoms: [],
  },
  {
    name: "Magnesium Glycinate",
    icon: "🌙",
    dose: "300–400mg daily",
    timing: "Before bed (promotes muscle relaxation)",
    why: "Relaxes tense muscles from prolonged sitting. Reduces cramps, improves sleep quality after screen-heavy days.",
    food_sources: ["Dark chocolate", "Almonds", "Spinach", "Pumpkin seeds"],
    priority: "essential",
    symptoms: ["Poor sleep", "Back pain", "Stress", "Shoulder tension"],
  },
  {
    name: "Omega-3 (EPA/DHA)",
    icon: "🐟",
    dose: "1,000–2,000mg daily",
    timing: "With any meal",
    why: "Reduces joint inflammation from sedentary posture. Supports brain function, eye health and cardiovascular system.",
    food_sources: ["Salmon", "Sardines", "Walnuts", "Flaxseeds"],
    priority: "essential",
    symptoms: ["Back pain", "Neck stiffness", "Eye strain", "Shoulder tension"],
  },
  {
    name: "Lutein + Zeaxanthin",
    icon: "👁️",
    dose: "10mg + 2mg daily",
    timing: "With meal containing fat",
    why: "Protects retina from blue light damage. Reduces digital eye fatigue and supports long-term macular health for screen workers.",
    food_sources: ["Kale", "Spinach", "Eggs", "Corn", "Orange peppers"],
    priority: "essential",
    symptoms: ["Eye strain", "Headaches"],
  },
  {
    name: "Vitamin B Complex",
    icon: "⚡",
    dose: "1 capsule daily",
    timing: "With breakfast (can cause energy boost)",
    why: "B6 supports nerve health, B12 prevents fatigue and brain fog, folate supports cell repair. Essential for focus-intensive work.",
    food_sources: ["Eggs", "Chicken", "Lentils", "Bananas"],
    priority: "recommended",
    symptoms: ["Low energy", "Stress", "Headaches"],
  },
  {
    name: "Ashwagandha",
    icon: "🌿",
    dose: "300–600mg daily",
    timing: "Morning or evening (consistent timing matters)",
    why: "Adaptogen that reduces cortisol from work stress by up to 30%. Improves focus, reduces anxiety and balances energy.",
    food_sources: [],
    priority: "recommended",
    symptoms: ["Stress", "Poor sleep", "Low energy"],
  },
  {
    name: "Vitamin K2 (MK-7)",
    icon: "🥬",
    dose: "100–200mcg daily",
    timing: "With Vitamin D3 (they work together)",
    why: "Directs calcium to bones instead of arteries. Essential partner for Vitamin D3, especially for sedentary workers.",
    food_sources: ["Natto", "Hard cheese", "Egg yolks", "Sauerkraut"],
    priority: "recommended",
    symptoms: [],
  },
  {
    name: "Coenzyme Q10",
    icon: "🔋",
    dose: "100–200mg daily",
    timing: "With breakfast",
    why: "Supports cellular energy production. Reduces fatigue and brain fog during long work sessions. Powerful antioxidant for mitochondria.",
    food_sources: ["Organ meats", "Sardines", "Broccoli", "Peanuts"],
    priority: "recommended",
    symptoms: ["Low energy", "Headaches"],
  },
  {
    name: "Curcumin (Turmeric Extract)",
    icon: "🟡",
    dose: "500–1,000mg daily",
    timing: "With meals (add black pepper for absorption)",
    why: "Powerful anti-inflammatory. Reduces back pain, neck stiffness and joint inflammation from prolonged sitting postures.",
    food_sources: ["Turmeric", "Curry dishes"],
    priority: "recommended",
    symptoms: ["Back pain", "Neck stiffness", "Shoulder tension", "Wrist pain"],
  },
  {
    name: "Vitamin C",
    icon: "🍊",
    dose: "500–1,000mg daily",
    timing: "With breakfast (split dose if >500mg)",
    why: "Essential for collagen synthesis and connective tissue repair. Supports recovery from repetitive strain and boosts immune function.",
    food_sources: ["Kiwi", "Bell peppers", "Oranges", "Broccoli", "Strawberries"],
    priority: "recommended",
    symptoms: ["Back pain", "Wrist pain", "Low energy"],
  },
  {
    name: "Zinc",
    icon: "🛡️",
    dose: "15–25mg daily",
    timing: "With food (can cause nausea on empty stomach)",
    why: "Supports immune function, cognitive performance and thyroid health. Helps maintain focus during long work sessions.",
    food_sources: ["Pumpkin seeds", "Beef", "Chickpeas", "Cashews"],
    priority: "recommended",
    symptoms: ["Low energy", "Stress"],
  },
];

const PRIORITY_LABELS = {
  essential: { label: "Essential", cls: "bg-rose-50 text-rose-600 border-rose-100" },
  recommended: { label: "Recommended", cls: "bg-amber-50 text-amber-600 border-amber-100" },
  optional: { label: "Optional", cls: "bg-blue-50 text-blue-600 border-blue-100" },
};

export default function SupplementsPage() {
  const [data, setData] = useState<QuizData>({});

  useEffect(() => {
    const raw = localStorage.getItem("quizData");
    if (raw) {
      try { setData(JSON.parse(raw)); } catch { /* ignore */ }
    }
  }, []);

  const personalizedSupplements = useMemo(() => {
    const symptoms = data.symptoms || [];
    const age = Number(data.age) || 48;

    return ALL_SUPPLEMENTS.map((supp) => {
      let relevance = 0;

      // Essential always high
      if (supp.priority === "essential") relevance += 10;
      if (supp.priority === "recommended") relevance += 5;

      // Symptom matching
      for (const s of supp.symptoms) {
        if (symptoms.includes(s)) relevance += 3;
      }

      // Screen-heavy workers get eye support boosted
      if (supp.name === "Lutein + Zeaxanthin" && symptoms.includes("Eye strain")) relevance += 3;
      if (supp.name === "Omega-3 (EPA/DHA)" && symptoms.includes("Eye strain")) relevance += 1;

      return { ...supp, relevance };
    }).sort((a, b) => b.relevance - a.relevance);
  }, [data]);

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <section className="soft-card p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-[#b98fa1] mb-2 font-bold">
              {data.symptoms && data.symptoms.length > 0 ? "Personalized For You" : "Supplement Guide"}
            </p>
            <h1 className="text-4xl text-[#4a3f44]">Vitamins & Minerals</h1>
          </div>
          <PrintButton targetId="printable-supplements" label="Print Guide" />
        </div>

        {data.symptoms && data.symptoms.length > 0 ? (
          <p className="text-sm text-[#7b6870]">
            Based on your assessment, here are the supplements recommended for your specific needs.
            <span className="block mt-1 text-[#d8a7b5] font-medium">Your symptoms: {data.symptoms.join(", ")}.</span>
          </p>
        ) : (
          <div className="mt-3 p-4 rounded-2xl bg-[#fff4f7] border border-[#f0e3e8]">
            <p className="text-sm text-[#6f5a62] mb-2">
              📋 Take the assessment to get personalized supplement recommendations based on your symptoms, age and goals.
            </p>
            <Link href="/quiz" className="btn-primary text-xs px-4 py-2">
              Take Assessment
            </Link>
          </div>
        )}
      </section>

      <div id="printable-supplements">
        {/* ESSENTIAL */}
        {["essential", "recommended", "optional"].map((priority) => {
          const supps = personalizedSupplements.filter((s) => s.priority === priority);
          if (supps.length === 0) return null;
          const config = PRIORITY_LABELS[priority as keyof typeof PRIORITY_LABELS];

          return (
            <section key={priority} className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest border ${config.cls}`}>
                  {config.label}
                </span>
              </div>

              <div className="space-y-3">
                {supps.map((supp) => {
                  const isRelevant = (data.symptoms || []).some((s) => supp.symptoms.includes(s));

                  return (
                    <div
                      key={supp.name}
                      className={`soft-card p-5 ${isRelevant ? "border-[#d8a7b5]/40" : ""}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl shrink-0">{supp.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-base font-medium text-[#4a3f44]">{supp.name}</h3>
                            {isRelevant && (
                              <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#fdf2f5] text-[#d8a7b5] font-bold">
                                Matches your symptoms
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-3 text-xs mb-2">
                            <span className="text-[#d8a7b5] font-bold">{supp.dose}</span>
                            <span className="text-[#7b6870]">⏰ {supp.timing}</span>
                          </div>

                          <p className="text-xs text-[#6f5a62] leading-relaxed mb-2">{supp.why}</p>

                          {supp.food_sources.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              <span className="text-[9px] text-[#b98fa1] font-bold mr-1">Food sources:</span>
                              {supp.food_sources.map((f) => (
                                <span key={f} className="text-[9px] px-2 py-0.5 rounded-full bg-green-50 text-green-600 border border-green-100">
                                  {f}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        <section className="soft-card p-5 text-center">
          <p className="text-xs text-[#b98fa1] italic">
            ⚕️ Always consult your doctor before starting any supplement, especially if you take medication.
            Doses are general guidelines based on current research for desk workers.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mt-6">
        <Link href="/dashboard" className="btn-primary">Dashboard</Link>
        <Link href="/nutrition" className="btn-outline">Meal Plans</Link>
        <Link href="/shopping" className="btn-outline">Shopping List</Link>
      </div>
    </main>
  );
}

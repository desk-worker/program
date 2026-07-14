import Link from "next/link";
import type { Metadata } from "next";
import BlogJsonLd from "@/components/BlogJsonLd";

export const metadata: Metadata = {
  title: "Brain-Fuel Meals Under €6 Per Day for Desk Workers",
  description:
    "A full day of affordable meals optimized for focus, energy, and anti-inflammation. Budget-friendly brain food for desk workers who need sustained concentration.",
};

export default function BrainFuelArticle() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <Link
        href="/blog"
        className="text-sm text-[#b98fa1] hover:text-[#8f5d6f] mb-6 inline-block"
      >
        ← Back to Blog
      </Link>

      <article className="soft-card p-8 md:p-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[10px] px-3 py-1 rounded-full bg-[#fdf2f5] text-[#b98fa1] font-bold uppercase tracking-widest border border-[#f0e3e8]">
            Nutrition
          </span>
          <span className="text-[11px] text-[#b98fa1]">5 min read</span>
        </div>

        <h1 className="text-4xl md:text-5xl text-[#4a3f44] mb-6 leading-tight">
          Brain-Fuel Meals Under €6 Per Day for Desk Workers
        </h1>

        <p className="text-lg text-[#7b6870] mb-8 leading-relaxed">
          Your brain burns 20% of your daily calories despite being just 2% of
          your body weight. What you eat directly affects your ability to focus,
          problem-solve, and stay energized through the afternoon slump. Here&apos;s
          a full day of eating that keeps your mind sharp — for less than the
          cost of a single takeaway lunch.
        </p>

        <div className="space-y-8 text-[#6f5a62] leading-relaxed">
          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              The Desk Worker&apos;s Nutrition Problem
            </h2>
            <p>
              Most desk workers eat in ways that sabotage their focus: sugary
              breakfasts that crash by 10am, heavy lunches that trigger
              afternoon brain fog, and caffeine overdoses that wreck sleep
              quality. The fix isn&apos;t about restriction — it&apos;s about
              choosing foods that provide steady glucose, omega-3 fatty acids,
              and anti-inflammatory compounds your brain needs for sustained
              performance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Breakfast: Overnight Oats with Walnuts (€1.20)
            </h2>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">What:</span> 50g
                rolled oats, 100ml milk, 1 tbsp chia seeds, handful of walnuts,
                half a banana, pinch of cinnamon.
              </p>
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">Prep:</span> Mix
                oats, milk, and chia seeds the night before. Top with walnuts
                and banana in the morning.
              </p>
              <p className="text-sm">
                <span className="font-medium text-[#4a3f44]">Why it works:</span> Oats
                provide slow-release energy. Walnuts are the highest plant
                source of omega-3s. Chia seeds add fiber that prevents a glucose
                spike. You&apos;ll stay focused until lunch.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Lunch: Sardine &amp; Avocado Toast (€2.10)
            </h2>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">What:</span> 2
                slices whole grain bread, 1 tin sardines in olive oil, half an
                avocado, squeeze of lemon, handful of rocket leaves.
              </p>
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">Prep:</span> Toast
                bread, mash avocado on top, layer sardines, add rocket and
                lemon. Takes 4 minutes.
              </p>
              <p className="text-sm">
                <span className="font-medium text-[#4a3f44]">Why it works:</span> Sardines
                are loaded with DHA (the omega-3 your brain is literally made
                of). Avocado provides monounsaturated fats that reduce
                inflammation. Whole grain bread gives sustained energy without
                the post-lunch crash.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Snack: Dark Chocolate &amp; Almonds (€0.80)
            </h2>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">What:</span> 20g
                dark chocolate (70%+), small handful of almonds.
              </p>
              <p className="text-sm">
                <span className="font-medium text-[#4a3f44]">Why it works:</span> Dark
                chocolate contains flavonoids that increase blood flow to the
                brain. Almonds provide vitamin E and magnesium, both linked to
                better cognitive function. This is your 3pm focus booster.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Dinner: Turmeric Lentil Soup (€1.80)
            </h2>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">What:</span> 100g
                red lentils, 1 carrot, 1 onion, 2 garlic cloves, 1 tsp
                turmeric, 1 tsp cumin, vegetable stock, squeeze of lemon.
              </p>
              <p className="text-sm mb-2">
                <span className="font-medium text-[#4a3f44]">Prep:</span> Sauté
                onion and garlic, add spices, then lentils and stock. Simmer 20
                minutes. Blend if desired. Makes 2 portions — save one for
                tomorrow.
              </p>
              <p className="text-sm">
                <span className="font-medium text-[#4a3f44]">Why it works:</span> Turmeric
                is one of the most potent anti-inflammatory compounds found in
                food. Lentils provide iron and B-vitamins that support
                neurotransmitter production. This meal helps your brain recover
                from the day&apos;s work.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Daily Total: €5.90
            </h2>
            <p>
              That&apos;s a full day of brain-optimized eating for less than a
              single café lunch. Batch-cooking the lentil soup and prepping
              overnight oats means you spend less than 20 minutes total on
              weekday meal prep.
            </p>
          </section>

          <section className="p-6 rounded-2xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h2 className="text-xl text-[#4a3f44] mb-2">Key Takeaway</h2>
            <p>
              Focus isn&apos;t just about willpower — it&apos;s about fuel.
              Swap processed convenience food for these omega-3-rich,
              anti-inflammatory meals and you&apos;ll notice sharper
              concentration within days. DeskReset includes personalized
              nutrition guidance based on your work schedule and energy
              patterns.
            </p>
          </section>
        </div>
      </article>

      <div className="soft-card p-8 mt-8 text-center">
        <h3 className="text-2xl text-[#4a3f44] mb-3">
          Get a Personalized Nutrition Plan
        </h3>
        <p className="text-[#7b6870] mb-6 text-sm">
          Our free assessment analyzes your energy patterns and creates
          nutrition recommendations tailored to your work schedule.
        </p>
        <Link href="/quiz" className="btn-primary">
          Take Free Assessment
        </Link>
      </div>
      <BlogJsonLd title="Brain-Fuel Meals Under €6 Per Day for Desk Workers" description="A full day of affordable meals optimized for focus, energy, and anti-inflammation. Budget-friendly brain food for desk workers who need sustained concentration." slug="menopause-meal-plan-budget" datePublished="2026-04-10" />
    </main>
  );
}

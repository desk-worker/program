import Link from "next/link";
import type { Metadata } from "next";
import BlogJsonLd from "@/components/BlogJsonLd";

export const metadata: Metadata = {
  title: "Why Your Back Hurts After Sitting All Day (And What Helps)",
  description:
    "The biomechanics of why sitting causes back pain — disc compression, hip flexor tightening, and muscle imbalance — plus 4 specific things that provide relief.",
};

export default function BackPainArticle() {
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
            Health
          </span>
          <span className="text-[11px] text-[#b98fa1]">5 min read</span>
        </div>

        <h1 className="text-4xl md:text-5xl text-[#4a3f44] mb-6 leading-tight">
          Why Your Back Hurts After Sitting All Day (And What Helps)
        </h1>

        <p className="text-lg text-[#7b6870] mb-8 leading-relaxed">
          Back pain is the number one complaint among desk workers. It&apos;s not
          because sitting is inherently dangerous — it&apos;s because modern desk
          work requires holding one position for far longer than the human spine
          was designed to handle. Here&apos;s exactly what&apos;s happening in
          your body and the four things that actually fix it.
        </p>

        <div className="space-y-8 text-[#6f5a62] leading-relaxed">
          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              The Biomechanics: What Happens When You Sit for Hours
            </h2>
            <p className="mb-4">
              Three things go wrong simultaneously when you sit for extended
              periods:
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4 mb-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                1. Disc Compression
              </p>
              <p className="text-sm">
                Your spinal discs don&apos;t have their own blood supply — they
                absorb nutrients through movement. When you sit still, the discs
                are compressed under load without the pumping action that
                nourishes them. Over time, they dehydrate, thin, and lose their
                ability to cushion your vertebrae.
              </p>
            </div>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4 mb-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                2. Hip Flexor Tightening
              </p>
              <p className="text-sm">
                Your hip flexors (the muscles at the front of your hips) are
                held in a shortened position all day. They become chronically
                tight and pull your pelvis into an anterior tilt. This creates
                excessive curvature in your lower back, compressing the facet
                joints and causing that familiar aching sensation.
              </p>
            </div>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                3. Muscle Imbalance
              </p>
              <p className="text-sm">
                Sitting deactivates your glutes and deep core muscles while
                overloading your lower back muscles. Your back muscles do double
                duty trying to stabilize the spine without help from the muscles
                designed for that job. They fatigue, tighten, and eventually
                spasm.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              What Actually Helps: 4 Evidence-Based Solutions
            </h2>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              1. Movement Breaks Every 45 Minutes
            </h2>
            <p>
              Research shows that standing and walking for just 2 minutes every
              45 minutes reduces disc compression by 30% and restores nutrient
              flow to the spine. Set a timer. Stand up, walk to the kitchen, do
              a few squats — the movement itself matters more than what you do.
              Consistency is key: one long walk doesn&apos;t undo 7 hours of
              stillness.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              2. Core Strengthening (Not Crunches)
            </h2>
            <p>
              Your deep core muscles (transverse abdominis, multifidus) are your
              spine&apos;s internal brace. When they&apos;re strong, they take
              load off your back muscles. Dead bugs, bird dogs, and plank holds
              target these deep stabilizers. Even 5 minutes daily makes a
              measurable difference within two weeks. Avoid crunches — they
              increase disc pressure and train the wrong muscles for desk
              workers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              3. Hip Flexor Stretches
            </h2>
            <p>
              The kneeling hip flexor stretch is the single most important
              stretch for desk workers. Kneel on one knee, push hips forward
              until you feel a deep stretch at the front of the hip. Hold 60
              seconds each side. Do this at least twice daily — once mid-day and
              once after work. Add a gentle squeeze of the back glute to deepen
              the stretch and reinforce proper pelvic position.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              4. Ergonomic Adjustment
            </h2>
            <p>
              No amount of exercise fully compensates for a poorly set up
              workstation. Three quick fixes: monitor at eye level (use books to
              raise it if needed), elbows at 90 degrees when typing, and feet
              flat on the floor with knees at hip height. If your chair
              doesn&apos;t support your lower back curve, roll up a towel and
              place it behind your lumbar spine.
            </p>
          </section>

          <section className="p-6 rounded-2xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h2 className="text-xl text-[#4a3f44] mb-2">Key Takeaway</h2>
            <p>
              Back pain from sitting isn&apos;t inevitable — it&apos;s a signal
              that your body needs more movement variety, stronger stabilizers,
              and better positioning. Address all four factors and most desk
              workers see significant improvement within 2-3 weeks. DeskReset
              builds these habits into your workday automatically with timed
              reminders and guided exercises.
            </p>
          </section>
        </div>
      </article>

      <div className="soft-card p-8 mt-8 text-center">
        <h3 className="text-2xl text-[#4a3f44] mb-3">
          Get Your Personalized Back Pain Plan
        </h3>
        <p className="text-[#7b6870] mb-6 text-sm">
          Our free assessment identifies the specific causes of your back pain
          and creates a targeted daily plan to fix them.
        </p>
        <Link href="/quiz" className="btn-primary">
          Take Free Assessment
        </Link>
      </div>
      <BlogJsonLd title="Why Your Back Hurts After Sitting All Day (And What Helps)" description="The biomechanics of why sitting causes back pain — disc compression, hip flexor tightening, and muscle imbalance — plus 4 specific things that provide relief." slug="joint-pain-menopause" datePublished="2026-03-20" />
    </main>
  );
}

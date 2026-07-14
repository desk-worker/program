import Link from "next/link";
import type { Metadata } from "next";
import BlogJsonLd from "@/components/BlogJsonLd";

export const metadata: Metadata = {
  title: "5 Desk Exercises That Instantly Relieve Back Tension",
  description:
    "Simple exercises you can do right at your desk to relieve upper and lower back tension from sitting. No equipment needed, instant relief.",
};

export default function BackExercisesArticle() {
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
            Exercise
          </span>
          <span className="text-[11px] text-[#b98fa1]">4 min read</span>
        </div>

        <h1 className="text-4xl md:text-5xl text-[#4a3f44] mb-6 leading-tight">
          5 Desk Exercises That Instantly Relieve Back Tension
        </h1>

        <p className="text-lg text-[#7b6870] mb-8 leading-relaxed">
          If you sit at a desk for 6+ hours a day, your back is under constant
          compression. The good news: you don&apos;t need a gym or even a break
          room. These five exercises work right in your chair and deliver relief
          in under 3 minutes.
        </p>

        <div className="space-y-8 text-[#6f5a62] leading-relaxed">
          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Why Sitting Destroys Your Back
            </h2>
            <p>
              When you sit, your hip flexors shorten, your glutes switch off,
              and your spine loses its natural curve. This puts up to 40% more
              pressure on your lumbar discs compared to standing. Over hours,
              muscles stiffen and pain signals fire. These exercises reverse
              that cycle by mobilizing the spine, activating dormant muscles,
              and restoring blood flow to compressed tissues.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              1. Seated Cat-Cow (60 seconds)
            </h2>
            <p className="mb-3">
              This mobilizes the entire spine and wakes up the muscles along
              your vertebrae that go dormant during sitting.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Sit at the edge of your chair, feet flat on the floor.</li>
                <li>Place hands on your knees.</li>
                <li>Inhale: arch your back, push chest forward, look up (cow).</li>
                <li>Exhale: round your spine, tuck chin to chest, pull belly in (cat).</li>
                <li>Flow between these positions for 60 seconds.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              2. Thoracic Rotation (45 seconds each side)
            </h2>
            <p className="mb-3">
              Your upper back locks up from hunching over a keyboard. This
              rotation targets the thoracic spine — the section between your
              shoulder blades that stiffens first.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Sit upright. Cross arms over your chest.</li>
                <li>Keeping hips facing forward, rotate your upper body to the right.</li>
                <li>Hold for 3 seconds, feeling the stretch between your shoulder blades.</li>
                <li>Return to center, then rotate left.</li>
                <li>Repeat 8 times each side.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              3. Seated Figure-4 Hip Opener (30 seconds each side)
            </h2>
            <p className="mb-3">
              Tight hips pull on your lower back. This stretch releases the
              piriformis and outer hip, which directly reduces lumbar strain.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Cross your right ankle over your left knee.</li>
                <li>Sit tall and gently press the right knee down.</li>
                <li>Lean forward slightly until you feel a deep hip stretch.</li>
                <li>Hold 30 seconds, then switch sides.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              4. Chair-Assisted Lat Stretch (30 seconds each side)
            </h2>
            <p className="mb-3">
              Your lats connect from your arms to your lower back. When they
              shorten from desk posture, they pull your spine out of alignment.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Grab the edge of your desk with your right hand.</li>
                <li>Push your chair back and drop your right shoulder toward the floor.</li>
                <li>You should feel a stretch along the side of your torso.</li>
                <li>Hold 30 seconds. Switch sides.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              5. Glute Squeeze Hold (45 seconds)
            </h2>
            <p className="mb-3">
              Your glutes are your body&apos;s primary spinal stabilizers — but
              sitting switches them off completely. This isometric hold
              reactivates them without leaving your chair.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Sit upright with feet flat on the floor.</li>
                <li>Squeeze your glutes as hard as you can.</li>
                <li>Hold for 10 seconds, then release for 5 seconds.</li>
                <li>Repeat 3 times. Nobody will even notice you&apos;re doing it.</li>
              </ol>
            </div>
          </section>

          <section className="p-6 rounded-2xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h2 className="text-xl text-[#4a3f44] mb-2">Key Takeaway</h2>
            <p>
              Do this full sequence once mid-morning and once mid-afternoon. It
              takes under 5 minutes and prevents the tension from building up
              to painful levels. The DeskReset program reminds you at the right
              times and guides you through each movement.
            </p>
          </section>
        </div>
      </article>

      <div className="soft-card p-8 mt-8 text-center">
        <h3 className="text-2xl text-[#4a3f44] mb-3">
          Get a Personalized Desk Exercise Plan
        </h3>
        <p className="text-[#7b6870] mb-6 text-sm">
          Our free assessment identifies your specific tension patterns and
          creates a daily movement plan for your work schedule.
        </p>
        <Link href="/quiz" className="btn-primary">
          Take Free Assessment
        </Link>
      </div>
      <BlogJsonLd title="5 Desk Exercises That Instantly Relieve Back Tension" description="Simple exercises you can do right at your desk to relieve upper and lower back tension from sitting. No equipment needed, instant relief." slug="exercises-for-hot-flashes" datePublished="2026-04-15" />
    </main>
  );
}

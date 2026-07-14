import Link from "next/link";
import type { Metadata } from "next";
import BlogJsonLd from "@/components/BlogJsonLd";

export const metadata: Metadata = {
  title: "The Evening Routine That Fixed My Screen-Wrecked Sleep",
  description:
    "How blue light and late screen time destroy sleep quality, and a specific 15-minute evening routine that helps desk workers fall asleep faster and wake up refreshed.",
};

export default function SleepArticle() {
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
            Sleep
          </span>
          <span className="text-[11px] text-[#b98fa1]">3 min read</span>
        </div>

        <h1 className="text-4xl md:text-5xl text-[#4a3f44] mb-6 leading-tight">
          The Evening Routine That Fixed My Screen-Wrecked Sleep
        </h1>

        <p className="text-lg text-[#7b6870] mb-8 leading-relaxed">
          I used to lie awake for 45 minutes every night, mind racing, eyes
          tired but brain wired. The culprit wasn&apos;t stress or caffeine — it
          was the 8+ hours of screen exposure that had completely disrupted my
          melatonin production. Here&apos;s the 15-minute routine that changed
          everything.
        </p>

        <div className="space-y-8 text-[#6f5a62] leading-relaxed">
          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Why Screens Wreck Your Sleep
            </h2>
            <p>
              Blue light from screens suppresses melatonin production by up to
              50%. But the problem goes deeper than light: the constant
              stimulation of emails, news, and social media keeps your
              sympathetic nervous system (fight-or-flight mode) activated. Your
              body literally cannot shift into sleep mode while it&apos;s still
              in &ldquo;alert&rdquo; state. The key is creating a buffer zone
              between screen time and sleep time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              The 15-Minute Wind-Down Routine
            </h2>
            <p className="mb-4">
              Start this routine 30 minutes before your target sleep time.
              The goal is to systematically down-regulate your nervous system.
            </p>

            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4 mb-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                Step 1: Screen Shutdown (0 minutes)
              </p>
              <p className="text-sm">
                Put all devices in another room or in a drawer. Not on silent —
                physically out of reach. Enable blue light filters (Night Shift,
                f.lux) starting at 8pm if you must use screens in the evening.
                Put on blue light blocking glasses at least 90 minutes before
                bed for best results.
              </p>
            </div>

            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4 mb-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                Step 2: Neck &amp; Shoulder Release (5 minutes)
              </p>
              <p className="text-sm">
                After a day of hunching over screens, your neck and shoulders
                hold enormous tension. Do slow neck circles (5 each direction),
                then clasp hands behind your back and lift arms to open the
                chest. Finish with ear-to-shoulder stretches, holding 20
                seconds each side. This releases the physical tension that
                keeps your body in alert mode.
              </p>
            </div>

            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4 mb-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                Step 3: 4-7-8 Breathing (5 minutes)
              </p>
              <p className="text-sm">
                Inhale through your nose for 4 counts. Hold for 7 counts.
                Exhale slowly through your mouth for 8 counts. Repeat 6-8
                cycles. This activates the parasympathetic nervous system and
                physically slows your heart rate. Research shows it can reduce
                time to fall asleep by 50%.
              </p>
            </div>

            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">
                Step 4: Body Scan (5 minutes)
              </p>
              <p className="text-sm">
                Lie in bed. Starting at your toes, mentally scan up through your
                body, consciously relaxing each muscle group. Pay extra
                attention to your jaw, eyes, and forehead — these hold the most
                screen-related tension. Most people don&apos;t make it past
                their knees before falling asleep.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              What Changed for Me
            </h2>
            <p>
              Within 4 days of this routine, I was falling asleep in under 15
              minutes instead of 45+. Within two weeks, I was waking up before
              my alarm. The key insight: sleep quality isn&apos;t about what
              happens in bed — it&apos;s about what happens in the 30 minutes
              before bed.
            </p>
          </section>

          <section className="p-6 rounded-2xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h2 className="text-xl text-[#4a3f44] mb-2">Key Takeaway</h2>
            <p>
              Your brain needs a transition period between &ldquo;work
              mode&rdquo; and &ldquo;sleep mode.&rdquo; Screens eliminate that
              transition. Build a 15-minute buffer and your sleep transforms.
              DeskReset sends you an evening wind-down reminder customized to
              your bedtime schedule.
            </p>
          </section>
        </div>
      </article>

      <div className="soft-card p-8 mt-8 text-center">
        <h3 className="text-2xl text-[#4a3f44] mb-3">
          Get a Personalized Sleep Routine
        </h3>
        <p className="text-[#7b6870] mb-6 text-sm">
          Our free assessment analyzes your screen habits and creates an
          evening routine tailored to your schedule.
        </p>
        <Link href="/quiz" className="btn-primary">
          Take Free Assessment
        </Link>
      </div>
      <BlogJsonLd title="The Evening Routine That Fixed My Screen-Wrecked Sleep" description="How blue light and late screen time destroy sleep quality, and a specific 15-minute evening routine that helps desk workers fall asleep faster and wake up refreshed." slug="sleep-better-after-40" datePublished="2026-04-05" />
    </main>
  );
}

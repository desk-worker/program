import Link from "next/link";
import type { Metadata } from "next";
import BlogJsonLd from "@/components/BlogJsonLd";

export const metadata: Metadata = {
  title: "Wrist & Hand Exercises: RSI Prevention for Desk Workers",
  description:
    "Why typing causes RSI, how to spot early warning signs, and 5 specific wrist and hand exercises that prevent repetitive strain injury for desk workers.",
};

export default function WristExercisesArticle() {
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
          Wrist &amp; Hand Exercises: RSI Prevention for Desk Workers
        </h1>

        <p className="text-lg text-[#7b6870] mb-8 leading-relaxed">
          The average desk worker makes 10,000+ keystrokes per day. That&apos;s
          10,000 micro-movements through the same tiny range of motion. Without
          counterbalancing exercises, it&apos;s not a question of if you&apos;ll
          develop wrist problems — it&apos;s when. Here&apos;s how to prevent RSI
          before it starts.
        </p>

        <div className="space-y-8 text-[#6f5a62] leading-relaxed">
          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Why Typing Causes RSI
            </h2>
            <p>
              Repetitive Strain Injury happens when tendons in your wrist become
              inflamed from constant micro-movements. Typing holds your wrists
              in a slightly extended position for hours, compresses the carpal
              tunnel, and creates friction in the tendon sheaths. The muscles in
              your forearms shorten and tighten, while the tendons swell from
              overuse. Early intervention is critical — once RSI becomes chronic,
              recovery takes months.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              Early Warning Signs
            </h2>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <ul className="text-sm space-y-2 list-disc list-inside">
                <li>Tingling or numbness in fingers, especially thumb, index, and middle finger</li>
                <li>Aching in wrists or forearms that appears after work</li>
                <li>Weak grip — dropping things more often than usual</li>
                <li>Stiffness in hands first thing in the morning</li>
                <li>Pain that worsens through the week and improves over weekends</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              1. Tendon Glides (60 seconds)
            </h2>
            <p className="mb-3">
              These move each tendon through its full range, preventing adhesions
              from forming between tendon and sheath.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Start with fingers straight out (tabletop position).</li>
                <li>Curl fingers into a hook fist (fingers bent at middle joints only).</li>
                <li>Make a full fist.</li>
                <li>Open to straight again.</li>
                <li>Make a flat fist (fingers fold into palm at the knuckles).</li>
                <li>Repeat the sequence 10 times on each hand.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              2. Wrist Extensions &amp; Flexions (45 seconds each direction)
            </h2>
            <p className="mb-3">
              These stretch the forearm muscles that become chronically shortened
              from typing.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Extend your right arm straight, palm facing down.</li>
                <li>Use left hand to gently pull fingers back (toward you). Hold 15 seconds.</li>
                <li>Now flip: palm facing up, gently push fingers down. Hold 15 seconds.</li>
                <li>Repeat on the other hand. Do 3 rounds.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              3. Prayer Stretch (30 seconds)
            </h2>
            <p className="mb-3">
              This opens the carpal tunnel and stretches both wrist flexors
              simultaneously.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Press palms together in front of your chest (prayer position).</li>
                <li>Slowly lower hands toward your waist, keeping palms together.</li>
                <li>Stop when you feel a stretch in your wrists and forearms.</li>
                <li>Hold 30 seconds. You&apos;ll feel this along the inside of your wrists.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              4. Finger Spreads (30 seconds)
            </h2>
            <p className="mb-3">
              Typing keeps fingers close together. This exercise activates the
              intrinsic hand muscles that weaken from disuse.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Hold hands out, fingers together.</li>
                <li>Spread fingers as wide as possible. Hold 5 seconds.</li>
                <li>Bring them back together.</li>
                <li>Repeat 10 times. Optionally wrap a rubber band around fingers for resistance.</li>
              </ol>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#4a3f44] mb-3">
              5. Wrist Circles (30 seconds)
            </h2>
            <p className="mb-3">
              This restores full wrist mobility and encourages synovial fluid
              production that lubricates the joint.
            </p>
            <div className="bg-white border border-[#f0e3e8] rounded-2xl p-4">
              <p className="text-sm font-medium text-[#4a3f44] mb-2">How to do it:</p>
              <ol className="text-sm space-y-1 list-decimal list-inside">
                <li>Make gentle fists with both hands.</li>
                <li>Rotate wrists in slow, full circles — 10 clockwise, 10 counterclockwise.</li>
                <li>Keep movements smooth and controlled. If you hear crackling, slow down.</li>
              </ol>
            </div>
          </section>

          <section className="p-6 rounded-2xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h2 className="text-xl text-[#4a3f44] mb-2">Key Takeaway</h2>
            <p>
              Do this sequence every 2 hours during your workday. It takes under
              4 minutes and is the most effective way to prevent RSI from
              developing. DeskReset includes timed reminders and guided hand
              exercise breaks built into your daily work schedule.
            </p>
          </section>
        </div>
      </article>

      <div className="soft-card p-8 mt-8 text-center">
        <h3 className="text-2xl text-[#4a3f44] mb-3">
          Get a Personalized RSI Prevention Plan
        </h3>
        <p className="text-[#7b6870] mb-6 text-sm">
          Our free assessment evaluates your typing habits and creates a
          targeted exercise schedule to protect your wrists.
        </p>
        <Link href="/quiz" className="btn-primary">
          Take Free Assessment
        </Link>
      </div>
      <BlogJsonLd title="Wrist & Hand Exercises: RSI Prevention for Desk Workers" description="Why typing causes RSI, how to spot early warning signs, and 5 specific wrist and hand exercises that prevent repetitive strain injury for desk workers." slug="pelvic-floor-beginners" datePublished="2026-03-28" />
    </main>
  );
}

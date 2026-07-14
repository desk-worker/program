import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Complete Desk Worker Wellness Guide",
  description: "Free evidence-based guide: desk exercises, posture correction, ergonomic tips and daily routines for people who sit all day.",
  robots: { index: false },
};

export default function GuidePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-10 print:px-0 print:py-0 print:max-w-none">
      {/* Print styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          header, footer, nav, .no-print { display: none !important; }
          .soft-card { border: none !important; box-shadow: none !important; background: white !important; padding: 0 !important; }
          main { padding: 1cm !important; max-width: 100% !important; }
          .page-break { page-break-before: always; }
          body { font-size: 11pt !important; line-height: 1.5 !important; color: #333 !important; }
          h1 { font-size: 24pt !important; }
          h2 { font-size: 18pt !important; }
          h3 { font-size: 14pt !important; }
        }
      `}} />

      {/* COVER */}
      <section className="soft-card p-10 mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#a8687a] font-bold mb-4">DeskReset</p>
        <h1 className="text-5xl text-[#2a1a22] mb-4">The Complete Desk Worker Wellness Guide</h1>
        <p className="text-lg text-[#5a4550] max-w-xl mx-auto mb-6">
          Evidence-based exercises, ergonomic tips, supplement protocols and daily routines for people who sit 8+ hours a day
        </p>
        <div className="flex justify-center gap-4 text-xs text-[#7d5565]">
          <span>📖 30+ pages</span>
          <span>🪑 20 exercises</span>
          <span>🧍 Posture fixes</span>
          <span>💊 11 supplements</span>
        </div>
        <p className="text-[10px] text-[#7d5565] mt-6">© 2025 DeskReset. For personal use only.</p>
      </section>

      {/* TABLE OF CONTENTS */}
      <section className="soft-card p-8 mb-8">
        <h2 className="text-2xl text-[#2a1a22] mb-4">Contents</h2>
        <div className="space-y-2 text-sm text-[#4a3f44]">
          {[
            "1. The Sitting Problem — What Happens to Your Body",
            "2. Foundation Desk Exercises (No Equipment)",
            "3. Breathing Techniques for Stress & Focus",
            "4. Posture Correction Protocol",
            "5. Ergonomic Workspace Setup",
            "6. Complete Supplement Guide with Doses",
            "7. Daily Routine Templates (5, 10, 15 min)",
            "8. Eye Strain Prevention",
            "9. Wrist & Hand RSI Prevention",
            "10. Your 30-Day Action Plan",
          ].map((item) => (
            <p key={item} className="py-1 border-b border-[#f0e3e8]">{item}</p>
          ))}
        </div>
      </section>

      {/* CHAPTER 1 */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">1. The Sitting Problem</h2>
        <p className="text-sm text-[#4a3f44] mb-4">
          Sitting 8+ hours a day is not how the human body was designed to function. Prolonged sitting causes measurable damage — but the good news is it&apos;s largely reversible with consistent, targeted movement.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-sm font-bold text-[#4a3f44] mb-2">Spinal Compression</h3>
            <p className="text-xs text-[#5a4550]">Sitting loads the lumbar spine at 1.5x standing pressure. Discs lose hydration and flexibility over time, leading to chronic back pain.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-sm font-bold text-[#4a3f44] mb-2">Hip Flexor Shortening</h3>
            <p className="text-xs text-[#5a4550]">Hip flexors shorten and tighten when seated, pulling your pelvis forward and creating an anterior tilt that causes lower back pain.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-sm font-bold text-[#4a3f44] mb-2">Forward Head Posture</h3>
            <p className="text-xs text-[#5a4550]">Every inch your head moves forward adds 10 lbs of pressure on your neck. Most desk workers carry their head 2-3 inches forward.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-sm font-bold text-[#4a3f44] mb-2">Circulation & Energy</h3>
            <p className="text-xs text-[#5a4550]">Blood flow decreases 50% after just 1 hour of sitting. This reduces oxygen to muscles and brain, causing fatigue and brain fog.</p>
          </div>
        </div>
        <p className="text-xs text-[#7d5565] italic">The solution: regular micro-breaks, targeted mobility work, and proper ergonomics.</p>
      </section>

      {/* CHAPTER 2 — EXERCISES */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">2. Foundation Desk Exercises</h2>
        <p className="text-sm text-[#4a3f44] mb-6">Start here. These 10 exercises require no equipment, can be done at your desk, and target the most common problems from sitting.</p>

        <div className="space-y-4">
          {[
            { name: "Seated Neck Rolls", time: "1 min", why: "Releases cervical tension from screen work" },
            { name: "Shoulder Shrugs & Rolls", time: "1 min", why: "Releases upper trapezius tension" },
            { name: "Chest Opener Stretch", time: "1 min", why: "Reverses desk hunching, opens pectorals" },
            { name: "Seated Spinal Twist", time: "1.5 min", why: "Decompresses spine, restores thoracic mobility" },
            { name: "Wrist Circles & Extensions", time: "1 min", why: "Prevents RSI and carpal tunnel" },
            { name: "Standing Hip Flexor Stretch", time: "2 min", why: "Counteracts hip shortening from sitting" },
            { name: "Cat-Cow at Desk", time: "1.5 min", why: "Mobilizes entire spine, relieves stiffness" },
            { name: "Chin Tucks", time: "1 min", why: "Corrects forward head posture" },
            { name: "Wall Angels", time: "2 min", why: "Strengthens postural muscles, opens shoulders" },
            { name: "Diaphragmatic Breathing", time: "2 min", why: "Reduces cortisol, improves focus" },
          ].map((ex, i) => (
            <div key={ex.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-[#f0e3e8]">
              <span className="w-7 h-7 rounded-full bg-[#fdf2f5] flex items-center justify-center text-xs text-[#a8687a] font-bold shrink-0">{i + 1}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-[#2a1a22]">{ex.name}</p>
                <p className="text-[10px] text-[#7d5565]">{ex.why}</p>
              </div>
              <span className="text-xs text-[#a8687a] font-medium shrink-0">{ex.time}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#5a4550] mt-4 italic">Total session: ~15 minutes. Do this daily for the first 7 days.</p>
      </section>

      {/* CHAPTER 3 — BREATHING */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">3. Breathing for Stress & Focus</h2>
        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-base font-bold text-[#2a1a22] mb-2">Box Breathing — For Instant Calm</h3>
            <ol className="space-y-1 text-xs text-[#4a3f44]">
              <li>1. Inhale through nose for 4 counts</li>
              <li>2. Hold breath for 4 counts</li>
              <li>3. Exhale slowly for 4 counts</li>
              <li>4. Hold empty for 4 counts</li>
              <li>5. Repeat 6 cycles</li>
            </ol>
            <p className="text-[10px] text-[#7d5565] mt-2 italic">Used by Navy SEALs for stress management. Do before big meetings or after stressful calls.</p>
          </div>

          <div className="p-5 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-base font-bold text-[#2a1a22] mb-2">4-7-8 Breath — For Sleep</h3>
            <ol className="space-y-1 text-xs text-[#4a3f44]">
              <li>1. Inhale through nose for 4 counts</li>
              <li>2. Hold breath for 7 counts</li>
              <li>3. Exhale through mouth with &ldquo;whoosh&rdquo; sound for 8 counts</li>
              <li>4. Repeat 4 cycles</li>
            </ol>
            <p className="text-[10px] text-[#7d5565] mt-2 italic">Acts as a natural tranquilizer after screen-heavy days. Do in bed before sleep.</p>
          </div>

          <div className="p-5 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-base font-bold text-[#2a1a22] mb-2">Energizing Breath — For Afternoon Slump</h3>
            <ol className="space-y-1 text-xs text-[#4a3f44]">
              <li>1. Sit tall, shoulders back</li>
              <li>2. Take 20 short, sharp exhales through the nose (pump-like)</li>
              <li>3. On last exhale, inhale deeply and hold 15 seconds</li>
              <li>4. Exhale slowly. Repeat 3 rounds</li>
            </ol>
            <p className="text-[10px] text-[#7d5565] mt-2 italic">Increases alertness and oxygen flow. Better than another coffee at 3pm.</p>
          </div>
        </div>
      </section>

      {/* CHAPTER 5 — ERGONOMICS */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">5. Ergonomic Workspace Setup</h2>
        <p className="text-sm text-[#4a3f44] mb-6">Good ergonomics prevents problems before they start. Check these key measurements:</p>

        <div className="space-y-3">
          {[
            { area: "Monitor Height", tip: "Top of screen at eye level or slightly below. Arm&apos;s length away (50-75cm).", icon: "🖥️" },
            { area: "Chair Height", tip: "Feet flat on floor. Thighs parallel to ground. Knees at 90-100°.", icon: "🪑" },
            { area: "Keyboard Position", tip: "Elbows at 90-100°. Wrists neutral (not bent up or down). Shoulders relaxed.", icon: "⌨️" },
            { area: "Mouse Placement", tip: "Close to keyboard. Avoid reaching. Consider vertical mouse for wrist relief.", icon: "🖱️" },
            { area: "Back Support", tip: "Lumbar support at lower back curve. Slight recline (100-110°) reduces disc pressure.", icon: "🔙" },
            { area: "Lighting", tip: "No glare on screen. Light source beside monitor, not behind or in front of you.", icon: "💡" },
            { area: "20-20-20 Rule", tip: "Every 20 min, look at something 20 feet away for 20 seconds. Set a timer.", icon: "👁️" },
          ].map((item) => (
            <div key={item.area} className="flex items-start gap-3 p-3 rounded-xl bg-white/60 border border-[#f0e3e8]">
              <span className="text-lg shrink-0">{item.icon}</span>
              <div>
                <p className="text-sm font-medium text-[#2a1a22]">{item.area}</p>
                <p className="text-[10px] text-[#5a4550]">{item.tip}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CHAPTER 6 — SUPPLEMENTS */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">6. Supplement Guide</h2>
        <p className="text-sm text-[#4a3f44] mb-6">Evidence-based recommendations for desk workers. Always consult your doctor before starting.</p>

        <div className="space-y-3">
          {[
            { name: "Vitamin D3", dose: "2,000–4,000 IU", timing: "With breakfast", why: "Essential for indoor workers. Bone health, mood, immune function" },
            { name: "Magnesium Glycinate", dose: "300–400mg", timing: "Before bed", why: "Relaxes tense muscles, improves sleep, reduces cramps" },
            { name: "Omega-3 (EPA/DHA)", dose: "1,000–2,000mg", timing: "With meal", why: "Reduces inflammation, supports brain and eye health" },
            { name: "Lutein + Zeaxanthin", dose: "10mg + 2mg", timing: "With fat-containing meal", why: "Protects eyes from blue light, reduces digital eye fatigue" },
            { name: "Vitamin B Complex", dose: "1 capsule", timing: "With breakfast", why: "Energy, focus, nervous system support" },
            { name: "Ashwagandha", dose: "300–600mg", timing: "Morning/evening", why: "Reduces work stress cortisol by 30%, improves focus" },
            { name: "Coenzyme Q10", dose: "100–200mg", timing: "With breakfast", why: "Cellular energy, reduces brain fog and fatigue" },
            { name: "Curcumin", dose: "500–1,000mg", timing: "With meals", why: "Powerful anti-inflammatory for back/neck pain" },
            { name: "Vitamin C", dose: "500–1,000mg", timing: "With breakfast", why: "Collagen synthesis, connective tissue repair" },
            { name: "Zinc", dose: "15–25mg", timing: "With food", why: "Immune function, cognitive performance" },
            { name: "Vitamin K2 (MK-7)", dose: "100–200mcg", timing: "With Vitamin D", why: "Directs calcium to bones, supports bone health" },
          ].map((s) => (
            <div key={s.name} className="flex items-start gap-3 p-3 rounded-xl bg-white/60 border border-[#f0e3e8]">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#2a1a22]">{s.name}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#fdf2f5] text-[#a8687a] font-bold">{s.dose}</span>
                </div>
                <p className="text-[10px] text-[#5a4550] mt-0.5">{s.why}</p>
              </div>
              <span className="text-[9px] text-[#7d5565] shrink-0">⏰ {s.timing}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CHAPTER 7 — DAILY ROUTINES */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">7. Daily Routine Templates</h2>

        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-base font-bold text-[#2a1a22] mb-3">⚡ 5-Minute Micro-Break (every 2 hours)</h3>
            <ol className="space-y-1 text-xs text-[#4a3f44]">
              <li>1. Neck Rolls (30 sec)</li>
              <li>2. Shoulder Shrugs (30 sec)</li>
              <li>3. Wrist Circles (30 sec)</li>
              <li>4. Standing Hip Flexor Stretch (1 min)</li>
              <li>5. Chest Opener (30 sec)</li>
              <li>6. 5 Deep Breaths (1 min)</li>
            </ol>
          </div>

          <div className="p-5 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-base font-bold text-[#2a1a22] mb-3">🧘 10-Minute Morning Reset</h3>
            <ol className="space-y-1 text-xs text-[#4a3f44]">
              <li>1. Cat-Cow Flow (2 min)</li>
              <li>2. World&apos;s Greatest Stretch (2 min)</li>
              <li>3. Wall Angels (2 min)</li>
              <li>4. Chin Tucks + Neck Release (1.5 min)</li>
              <li>5. Diaphragmatic Breathing (2.5 min)</li>
            </ol>
          </div>

          <div className="p-5 rounded-xl bg-[#fdf2f5] border border-[#f0e3e8]">
            <h3 className="text-base font-bold text-[#2a1a22] mb-3">💪 15-Minute Full Session</h3>
            <ol className="space-y-1 text-xs text-[#4a3f44]">
              <li>1. Gentle March + Arm Swings (1.5 min)</li>
              <li>2. Spinal Twist (1.5 min)</li>
              <li>3. Hip Flexor Stretch (2 min)</li>
              <li>4. Wall Push-Ups (2 min)</li>
              <li>5. Bridge Lift (2 min)</li>
              <li>6. Bird-Dog (2 min)</li>
              <li>7. Wall Angels (2 min)</li>
              <li>8. Breathing Cool-Down (2 min)</li>
            </ol>
          </div>
        </div>
      </section>

      {/* CHAPTER 10 — ACTION PLAN */}
      <section className="soft-card p-8 mb-8 page-break">
        <h2 className="text-3xl text-[#2a1a22] mb-6">10. Your 30-Day Action Plan</h2>
        <div className="space-y-3">
          {[
            { week: "Week 1 (Foundation)", tasks: "Do 5-min micro-breaks 3x daily. Start supplements. Set up ergonomics. Daily check-in." },
            { week: "Week 2 (Build)", tasks: "Add 10-min morning reset. Practice posture awareness. Start 20-20-20 rule for eyes." },
            { week: "Week 3 (Strengthen)", tasks: "Do 15-min full session daily. Add wrist exercises. Track energy and pain levels." },
            { week: "Week 4 (Integrate)", tasks: "Full routine is habit. Review progress. Adjust workspace. Celebrate wins." },
          ].map((w) => (
            <div key={w.week} className="p-4 rounded-xl bg-white/60 border border-[#f0e3e8]">
              <h3 className="text-sm font-bold text-[#2a1a22] mb-1">{w.week}</h3>
              <p className="text-xs text-[#5a4550]">{w.tasks}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="soft-card p-8 text-center no-print">
        <h2 className="text-2xl text-[#2a1a22] mb-3">Want the Full Personalized Program?</h2>
        <p className="text-sm text-[#5a4550] mb-6">
          This guide is just the beginning. Get daily personalized sessions, progress tracking, break reminders and more.
        </p>
        <Link href="/quiz" className="btn-primary px-8 py-3 text-base inline-block">
          Take Free Assessment →
        </Link>
      </section>
    </main>
  );
}

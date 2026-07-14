const SITE_URL = "https://desk-reset.vercel.app";

const posts = [
  {
    title: "Confidence & Posture for Desk Workers",
    slug: "confidence-posture-midlife",
    description: "How posture exercises can rebuild confidence when you sit all day.",
    date: "2025-03-15",
  },
  {
    title: "5 Desk Exercises for Back Tension",
    slug: "exercises-for-hot-flashes",
    description: "Quick movements you can do at your desk that decompress your spine and release tension.",
    date: "2025-03-10",
  },
  {
    title: "Back Pain & Desk Work",
    slug: "joint-pain-menopause",
    description: "Why your back hurts from sitting and gentle exercises that help.",
    date: "2025-03-05",
  },
  {
    title: "Wrist Exercises for RSI Prevention",
    slug: "pelvic-floor-beginners",
    description: "A gentle introduction to wrist and hand exercises for desk workers.",
    date: "2025-02-28",
  },
  {
    title: "Sleep Better After Screen-Heavy Days",
    slug: "sleep-better-after-40",
    description: "Evening routines that counteract blue light and improve sleep quality.",
    date: "2025-02-20",
  },
  {
    title: "Brain-Fuel Meals on a Budget",
    slug: "menopause-meal-plan-budget",
    description: "Healthy eating for under €7/day that supports focus and energy.",
    date: "2025-02-15",
  },
];

export async function GET() {
  const items = posts
    .map(
      (post) => `
    <item>
      <title>${post.title}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <description>${post.description}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <guid>${SITE_URL}/blog/${post.slug}</guid>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DeskReset Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Evidence-based exercises, stretches and wellness tips for desk workers.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

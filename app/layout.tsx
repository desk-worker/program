import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PageTransition from "@/components/PageTransition";
import ClientShell from "@/components/ClientShell";
import PaddleProvider from "@/components/PaddleProvider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://desk-reset.vercel.app"),
  title: {
    default: "DeskReset | Wellness Program for Desk Workers",
    template: "%s | DeskReset",
  },
  description:
    "The complete wellness program for desk workers: posture exercises, stretch routines, ergonomic guidance and daily support for people who sit 8+ hours a day.",
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "desk exercises",
    "office stretches",
    "posture correction",
    "back pain desk worker",
    "neck pain computer",
    "wrist exercises RSI",
    "ergonomic workspace",
    "sitting too long",
    "desk worker wellness",
    "eye strain relief",
  ],
  openGraph: {
    title: "DeskReset | Wellness Program for Desk Workers",
    description:
      "Personalized desk exercises, posture correction and ergonomic guidance for people who sit all day.",
    type: "website",
    locale: "en_US",
    siteName: "DeskReset",
  },
  twitter: {
    card: "summary_large_image",
    title: "DeskReset | Wellness Program for Desk Workers",
    description:
      "Personalized desk exercises, posture routines, eye strain relief. The complete wellness program for desk workers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <link rel="alternate" type="application/rss+xml" title="DeskReset Blog" href="/feed.xml" />
        <link rel="dns-prefetch" href="https://yxzttbqkamyrfabdhgau.supabase.co" />
        <link rel="preconnect" href="https://yxzttbqkamyrfabdhgau.supabase.co" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.paddle.com" />
        <link rel="dns-prefetch" href="https://buy.paddle.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="DeskReset" />
        {/* Dark mode — sprečava flash of light mode */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("darkMode")==="true")document.documentElement.classList.add("dark")}catch(e){}` }} />
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "DeskReset",
              description:
                "The complete wellness program for desk workers: posture exercises, stretch routines, ergonomic guidance and daily support for people who sit 8+ hours a day.",
              url: "https://desk-reset.vercel.app",
              applicationCategory: "HealthApplication",
              operatingSystem: "Web, Android, iOS",
              offers: [
                {
                  "@type": "Offer",
                  name: "Pro Plan",
                  price: "29",
                  priceCurrency: "EUR",
                  description: "30-day desk wellness program",
                },
                {
                  "@type": "Offer",
                  name: "Elite Plan",
                  price: "79",
                  priceCurrency: "EUR",
                  description: "90-day premium desk wellness program",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "DeskReset",
              url: "https://desk-reset.vercel.app",
              logo: "https://desk-reset.vercel.app/icon-512.png",
              sameAs: [],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                url: "https://desk-reset.vercel.app/contact",
              },
            }),
          }}
        />
      </head>
      <body className="text-[#3d2b32]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#d8a7b5] focus:text-white focus:text-sm"
        >
          Skip to content
        </a>
        <div className="min-h-screen relative flex flex-col">
          <div
            className="fixed inset-0 -z-20"
            style={{
              background:
                "linear-gradient(180deg, #f0f4f8 0%, #e8eef4 50%, #e2e8f0 100%)",
            }}
          />
          <div
            className="fixed inset-0 -z-10 opacity-50"
            style={{
              background:
                "radial-gradient(circle at 90% 5%, rgba(37,99,235,.06), transparent 15%), radial-gradient(circle at 5% 85%, rgba(30,64,175,.05), transparent 18%)",
            }}
          />
          <div className="fixed top-10 -left-16 w-48 h-48 rounded-full bg-[#93c5fd] blur-3xl opacity-10 -z-10" />
          <div className="fixed bottom-10 -right-16 w-56 h-56 rounded-full bg-[#60a5fa] blur-3xl opacity-10 -z-10" />

          <Header />

          <noscript>
            <div style={{ padding: "2rem", textAlign: "center", background: "#f0f4f8", borderBottom: "1px solid #e2e8f0" }}>
              <p style={{ color: "#1e293b" }}>JavaScript is required to use DeskReset. Please enable JavaScript in your browser settings.</p>
            </div>
          </noscript>

          <main id="main-content" className="relative z-10 flex-1">
            <PageTransition>
              {children}
            </PageTransition>
          </main>

          <Footer />
          <ClientShell />
          <PaddleProvider />
          {/* Accessibility: live region for dynamic announcements */}
          <div aria-live="polite" aria-atomic="true" className="sr-only" id="a11y-announcer" />
        </div>
      </body>
    </html>
  );
}

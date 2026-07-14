import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plans & Pricing",
  description:
    "Choose your DeskReset plan. Pro (€29/30 days) or Elite (€79/90 days). Personalized desk exercises, posture correction, progress tracking. 30-day money-back guarantee.",
  openGraph: {
    title: "DeskReset — Plans & Pricing",
    description: "Personalized desk wellness programs from €29. 30-day money-back guarantee.",
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "DeskReset",
            description: "Complete desk wellness program with personalized exercises, posture correction and ergonomic guidance.",
            brand: { "@type": "Brand", name: "DeskReset" },
            offers: [
              {
                "@type": "Offer",
                name: "Glow Plan",
                price: "29",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                priceValidUntil: "2027-12-31",
                description: "30-day desk wellness program",
              },
              {
                "@type": "Offer",
                name: "Elite Plan",
                price: "79",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                priceValidUntil: "2027-12-31",
                description: "90-day premium transformation program",
              },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "347",
            },
          }),
        }}
      />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "How to Sell a Coin Collection in Kansas City for Maximum Value | BB Realty & Auctions",
  description: "Selling a coin collection in Kansas City? Learn the best ways to get maximum value, from professional appraisal to auction. BB Realty & Auctions explains the process.",
  alternates: { canonical: "https://busybeever.com/how-to-sell-a-coin-collection-in-kansas-city-for-maximum-value/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="How to Sell a Coin Collection in Kansas City for Maximum Value"
      slug="how-to-sell-a-coin-collection-in-kansas-city-for-maximum-value"
      intro="A coin collection can represent decades of careful accumulation and significant monetary value. Knowing how to sell it correctly — and to the right buyers — makes a substantial difference in what you ultimately receive. Here's how to approach selling a coin collection in the Kansas City area."
      sections={[
        { heading: "Start With a Professional Appraisal", content: "Never sell a coin collection without first understanding what you have. Our CAGA certified appraisers can evaluate your collection and provide realistic current market values. This step alone can prevent you from unknowingly selling rare or high-grade coins far below their actual worth." },
        { heading: "Understand the Difference Between Face Value, Melt Value, and Collector Value", content: "Many coins are worth far more than face value based on rarity, condition, mint marks, and collector demand. Gold and silver coins carry melt value based on metal content. Rare coins in excellent condition can command significant premiums above all other measures." },
        { heading: "Why Auction Often Outperforms Coin Dealers", content: "Coin dealers buy at wholesale to resell at a profit. An auction puts your collection in front of competitive collectors who are willing to pay retail or above for items they want. Competitive bidding can significantly outperform a dealer offer, especially for sought-after coins and collections." },
        { heading: "How to Prepare Your Collection", content: "Do not clean your coins. Cleaning can permanently damage numismatic value. Keep coins in their original holders if possible. Document any receipts, certificates, or provenance information you have. Organization and documentation help appraisers and buyers assess value accurately." },
        { heading: "What to Expect at Auction", content: "Your coin collection will be photographed, cataloged, and marketed to registered buyers with specific interest in coins and currency. Individual high-value coins may be lotted separately to maximize competition. Collections with broad appeal often perform very well through our auction platform." },
      ]}
      relatedLinks={[
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" },
        { label: "Current Sales", href: "/current-sales" },
        { label: "Contact Us", href: "/contact-us" },
      ]}
      ctaTitle="Ready to Get Your Coin Collection Appraised?"
      ctaSubtitle="Our CAGA certified appraisers are experienced with coins, currency, and collectibles. Schedule a free evaluation today."
    />
  );
}

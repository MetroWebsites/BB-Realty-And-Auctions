import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Estate Auction in Kansas City: A Real Q&A Breakdown of a Recent On-Site Sale | BB Realty & Auctions",
  description: "A real Q&A breakdown of a recent on-site estate auction in Kansas City. BB Realty & Auctions walks through every phase of the sale from consultation to settlement.",
  alternates: { canonical: "https://busybeever.com/estate-auction-in-kansas-city-a-real-qa-breakdown-of-a-recent-onsite-sale/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Estate Auction in Kansas City: A Real Q&A Breakdown of a Recent On-Site Sale"
      slug="estate-auction-in-kansas-city-a-real-qa-breakdown-of-a-recent-onsite-sale"
      intro="Sellers who are considering an estate auction often want to know exactly what the experience is like. This Q&A from a recent on-site Kansas City estate auction answers the most common questions based on real events."
      sections={[
        { heading: "Q: How long did it take from first contact to auction day?", content: "Three weeks from the initial consultation to auction day. That included the walkthrough, appraisal, photography, cataloging, and marketing period. For larger or more complex estates, four to six weeks is more common." },
        { heading: "Q: How did you decide what to include in the auction?", content: "The seller told us what they wanted to keep, and we appraised everything else. Items with clear auction value were included in the sale. A few items of sentimental but low market value were set aside at the seller's request." },
        { heading: "Q: How many people showed up?", content: "We had approximately 150 registered bidders attend in person, with an additional 80+ participating online. Turnout was strong across all categories." },
        { heading: "Q: Were there any surprises?", content: "A piece the seller wasn't sure was valuable — an unsigned oil painting in the back bedroom — drew significant competitive bidding and ended up being one of the top-performing lots. This happens more often than people expect." },
        { heading: "Q: How was the seller informed throughout the process?", content: "We communicated at every stage — before, during, and after. The seller received updates on marketing activity before auction day, a brief recap on the day itself, and a complete settlement report within 48 hours of the sale closing." },
        { heading: "Q: Would the seller do it again?", content: "Yes. They told us they'd recommend us to anyone facing a similar situation — and they have since referred two family members to us." }
      ]}
      relatedLinks={[
        { label: "Kansas City Auction Company", href: "/kansas-city-auction-company" },
        { label: "Estate Liquidation Services", href: "/estate-liquidation-services" },
        { label: "About Us", href: "/about-us" }
      ]}
    />
  );
}

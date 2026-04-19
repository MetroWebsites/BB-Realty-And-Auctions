import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "How to Choose a Reliable Auction Company in Kansas City: What to Look For | BB Realty & Auctions",
  description: "What makes an auction company reliable? BB Realty & Auctions explains the key criteria Kansas City sellers should evaluate before hiring an auctioneer.",
  alternates: { canonical: "https://busybeever.com/how-to-choose-a-reliable-auction-company-in-kansas-city-what-to-look-for/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="How to Choose a Reliable Auction Company in Kansas City: What to Look For"
      slug="how-to-choose-a-reliable-auction-company-in-kansas-city-what-to-look-for"
      intro="Choosing a reliable auction company is one of the most consequential decisions you'll make when selling an estate, farm, or business. The company you choose will directly affect how your sale is presented, who attends, and what you ultimately receive. Here's what to look for."
      sections={[
        { heading: "Verifiable Experience With Similar Sales", content: "Ask specifically about experience with your type of sale. An auction company that specializes in antiques may not be the right fit for farm equipment or business liquidations. Look for a company with a broad, documented track record in the Kansas City market." },
        { heading: "Transparent Fee Structures", content: "Before you commit, you should understand the seller's commission, the buyer's premium, what's included in the base service, and any additional charges. A reliable company explains everything clearly and puts it in writing." },
        { heading: "Clear Marketing Plans", content: "Ask how the sale will be promoted. A vague answer ('we'll post it online') isn't sufficient. You should hear about specific platforms, target audiences, timelines, and marketing budgets. Strong marketing drives competitive bidding." },
        { heading: "Responsive Communication", content: "How quickly does the company respond to your initial inquiry? Communication quality during the sales process typically reflects how you'll be treated throughout the engagement. Responsiveness is a strong indicator of professionalism." },
        { heading: "Written Agreements", content: "Every detail of your arrangement should be in a signed contract. This includes commission rates, marketing commitments, timelines, settlement terms, and what happens with unsold items. Never rely on verbal agreements alone." },
        { heading: "References and Reviews", content: "Ask for references from past sellers with similar needs, and review the company's online reputation on Google and the BBB. Look for patterns in feedback, not just individual reviews." }
      ]}
      relatedLinks={[
        { label: "About BB Realty & Auctions", href: "/about-us" },
        { label: "How to Choose an Auction Company", href: "/how-to-choose-the-right-auction-company-in-kansas-city" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}

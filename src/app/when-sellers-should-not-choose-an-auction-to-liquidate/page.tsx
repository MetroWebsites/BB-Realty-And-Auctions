import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "When Sellers Should NOT Choose an Auction to Liquidate | BB Realty & Auctions",
  description: "Honest advice from BB Realty & Auctions: situations where an auction may not be the best liquidation option, and what alternative approaches may serve sellers better.",
  alternates: { canonical: "https://busybeever.com/when-sellers-should-not-choose-an-auction-to-liquidate/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="When Sellers Should NOT Choose an Auction to Liquidate"
      slug="when-sellers-should-not-choose-an-auction-to-liquidate"
      intro="We believe in being honest with clients — even when that honesty means acknowledging that an auction isn't always the right fit. Here are situations where sellers should consider alternatives before committing to an auction."
      sections={[
        {
          heading: "When You Have Very Few Items of Low Value",
          content: "If you only have a handful of everyday household items with limited resale appeal, the cost and time of organizing a proper auction sale may exceed the proceeds. In this case, a donation or estate cleanout service may be more practical.",
        },
        {
          heading: "When Every Item Has a Firm Fixed Price in Mind",
          content: "Auctions work because of competitive bidding and market-driven pricing. If you have specific prices you need to achieve for every item and won't accept anything below those numbers, a direct sale or consignment approach may align better with your expectations.",
        },
        {
          heading: "When There's No Timeline Flexibility",
          content: "A professional auction requires time to catalog, photograph, market, and conduct the sale properly. If you need items sold in 48 hours, a rushed auction is unlikely to produce good results. In urgent situations, other options may better fit your timeline.",
        },
        {
          heading: "When Items Are Highly Specialized With a Narrow Buyer Pool",
          content: "Extremely niche items — rare technical equipment, specialized industrial machinery — may sell better through direct outreach to specific buyers or industry channels rather than a general auction.",
        },
        {
          heading: "Our Honest Recommendation",
          content: "During our free consultations, we'll always give you an honest assessment of whether an auction is right for your situation. If another approach would serve you better, we'll say so. Our goal is to help you make the best decision — not just to book a sale.",
        }
      ]}
      relatedLinks={[
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "We Buy Estates", href: "/our-services/estate-sales/we-buy-estates" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}

import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Q&A With Owner Mary Thiessen: What Every Seller Should Ask Before an Auction | BB Realty & Auctions",
  description: "BB Realty & Auctions owner Mary Thiessen answers the most important questions every seller should ask before hiring an auction company in Kansas City.",
  alternates: { canonical: "https://busybeever.com/qa-with-owner-mary-thiessen-what-every-seller-should-ask-before-an-auction/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Q&A With Owner Mary Thiessen: What Every Seller Should Ask Before an Auction"
      slug="qa-with-owner-mary-thiessen-what-every-seller-should-ask-before-an-auction"
      intro="Mary Thiessen, owner of BB Realty & Auctions, has worked in the auction and liquidation industry since 2009. In this Q&A, she addresses the questions she wishes every seller would ask before signing with an auction company."
      sections={[
        {
          heading: "Q: What's the single most important thing a seller should ask an auction company?",
          content: "Ask about their marketing plan. How are they going to get buyers to your auction? A great marketing strategy is what separates a competitive sale from a slow one. If they can't clearly explain how they'll promote your auction and who they're targeting, that's a red flag.",
        },
        {
          heading: "Q: What should sellers understand about fees before they sign anything?",
          content: "Know the full picture. Ask about the seller's commission, what the buyer's premium is, and whether there are any additional charges for photography, cataloging, marketing, or cleanup. A reputable company will walk you through every fee before you sign. Nothing should be a surprise on settlement day.",
        },
        {
          heading: "Q: How do you handle situations where a seller has unrealistic price expectations?",
          content: "Honestly. Our job is to give accurate valuations based on current market data — not to tell people what they want to hear. If an item is worth $200 at auction, we say that. If we tried to inflate expectations to win business, we'd be setting sellers up for disappointment. That's not how we operate.",
        },
        {
          heading: "Q: What happens if items don't sell?",
          content: "It depends on the item and the format. In live auctions, some items are passed if bidding is too low. In online auctions, unsold items can be relisted or moved to a consignment auction. Anything unsold still belongs to the seller — we don't donate or discard items without permission.",
        },
        {
          heading: "Q: What advice do you give to sellers who are dealing with an emotional situation, like a parent's estate?",
          content: "Take a breath and take your time where you can. You don't have to rush the process. A good auction company will work with your timeline, give you space to make decisions, and be honest with you about what's practical. We've helped a lot of families through difficult situations, and our job is to make the process easier — not add to the stress.",
        },
        {
          heading: "Q: How do you recommend sellers prepare before the auction company arrives?",
          content: "Don't throw anything away. What looks like junk to you might have real value. Set aside anything you want to keep, and leave the rest for the appraisers to evaluate. The more we can see, the better we can advise you.",
        },
      ]}
      relatedLinks={[
        { label: "About Mary Thiessen & BB Realty", href: "/about-us" },
        { label: "Our Services", href: "/our-services" },
        { label: "How to Choose an Auction Company", href: "/how-to-choose-the-right-auction-company-in-kansas-city" },
        { label: "Contact Us", href: "/contact-us" },
      ]}
      ctaTitle="Ready to Talk to Our Team?"
      ctaSubtitle="We give honest answers, transparent pricing, and real results. Let's talk about your situation."
    />
  );
}

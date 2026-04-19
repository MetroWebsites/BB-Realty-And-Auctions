import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Auction Terminology Explained: What Kansas City Sellers Should Know | BB Realty & Auctions",
  description: "New to auctions? Learn common auction terminology — buyer's premium, reserve price, hammer price, soft close, and more — explained for Kansas City sellers and buyers.",
  alternates: { canonical: "https://busybeever.com/auction-terminology-explained-what-kansas-city-sellers-should-know/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Auction Terminology Explained: What Kansas City Sellers Should Know"
      slug="auction-terminology-explained-what-kansas-city-sellers-should-know"
      intro="If you're new to auctions, the terminology can feel unfamiliar at first. Understanding a few key terms will help you feel more confident whether you're selling, buying, or just exploring your options. Here are the most important auction terms explained in plain language."
      sections={[
        {
          heading: "Hammer Price",
          content: "The hammer price is the final accepted bid — the amount the winning bidder agreed to pay before the buyer's premium is added. It's called the hammer price because auctioneers traditionally signal the sale with a gavel strike.",
        },
        {
          heading: "Buyer's Premium",
          content: "The buyer's premium is a percentage added on top of the hammer price. For example, if you win a bid at $100 with a 13% buyer's premium, your total is $113. The buyer's premium is how auction companies earn revenue from buyers as well as sellers.",
        },
        {
          heading: "Reserve Price",
          content: "A reserve price is a minimum selling price set by the seller. If bidding doesn't reach the reserve, the auctioneer is not required to complete the sale. Items without a reserve are called 'no reserve' lots.",
        },
        {
          heading: "Soft Close",
          content: "A soft close extends the auction's closing time when bids are placed in the final minutes. This prevents last-second sniping and ensures all interested bidders have a fair chance to respond to late bids.",
        },
        {
          heading: "Lot",
          content: "A lot is a single item or group of items offered for sale together as one unit. You bid on the lot as a whole.",
        },
        {
          heading: "As-Is, Where-Is",
          content: "This phrase means the item is sold in its current condition, at its current location. No warranties or guarantees are implied. Buyers are responsible for their own due diligence, inspections, and transportation.",
        },
        {
          heading: "Settlement",
          content: "Settlement is the final accounting after an auction — the process of paying sellers the proceeds from their items after deducting the auction company's commission.",
        }
      ]}
      relatedLinks={[
        { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
        { label: "How to Participate in Online Auctions", href: "/how-to-participate-in-kansas-city-online-auctions" },
        { label: "Current Sales", href: "/current-sales" }
      ]}
    />
  );
}

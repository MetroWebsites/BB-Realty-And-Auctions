import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "How Much Do Auction Companies Charge to Liquidate Your Items? | BB Realty & Auctions",
  description: "Learn about auction company fees, buyer's premiums, and commission structures in Kansas City. BB Realty & Auctions explains transparent pricing for estate and business liquidations.",
  alternates: { canonical: "https://busybeever.com/how-much-do-auction-companies-charge-to-liquidate-your-items/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="How Much Do Auction Companies Charge to Liquidate Your Items?"
      slug="how-much-do-auction-companies-charge-to-liquidate-your-items"
      intro="One of the most common questions sellers ask before choosing an auction company is: how much is this going to cost? The answer depends on several factors — the type of sale, the value of the items, how the auction is structured, and what services are included."
      sections={[
        {
          heading: "Standard Commission Structures",
          content: "Most auction companies charge sellers a commission based on the total proceeds of the sale. This percentage varies by company and by the type of assets being sold. Farm equipment, heavy machinery, and high-value real estate often carry lower percentage rates than household goods or lower-value lots.",
        },
        {
          heading: "Buyer's Premiums Explained",
          content: "In addition to seller commissions, most auctions include a buyer's premium — an additional percentage added to the winning bid that the buyer pays. At BB Realty & Auctions, our buyer's premium is 13% for cash and 16% for credit card payments, with different rates for heavy equipment and vehicles.",
        },
        {
          heading: "What's Typically Included in the Fee",
          content: ["Professional photography and cataloging of items", "Marketing and advertising across digital platforms", "Auction day management and staffing", "Payment processing and buyer coordination", "Post-sale settlement and payout to seller"],
        },
        {
          heading: "What Factors Affect the Cost",
          content: "The size of the sale, the types of items, the location, the format (online vs. live), and the amount of preparation required all influence what an auction company may charge. A full estate with hundreds of items may have different pricing than a single vehicle or piece of equipment consigned to an upcoming auction.",
        },
        {
          heading: "The Right Question Isn't Just the Commission Rate",
          content: "A lower commission doesn't always mean a better deal. If an auction company doesn't market effectively or attract serious buyers, lower bidding activity can cost sellers far more than a slightly higher commission with a company that delivers strong results.",
        }
      ]}
      relatedLinks={[
        { label: "Our Services", href: "/our-services" },
        { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
        { label: "Kansas City Auction Company", href: "/kansas-city-auction-company" }
      ]}
    />
  );
}

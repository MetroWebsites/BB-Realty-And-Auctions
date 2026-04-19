import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "What Types of Items Actually Sell Best at Auction (And What Doesn't) | BB Realty & Auctions",
  description: "What sells well at auction and what doesn't? BB Realty & Auctions shares honest insight into which item categories consistently perform strongly and which rarely generate good results.",
  alternates: { canonical: "https://busybeever.com/what-types-of-items-actually-sell-best-at-auction-and-what-doesnt/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="What Types of Items Actually Sell Best at Auction (And What Doesn't)"
      slug="what-types-of-items-actually-sell-best-at-auction-and-what-doesnt"
      intro="Understanding which items sell well at auction helps sellers set realistic expectations and make better decisions about what to include in a sale. Here's an honest, experience-based breakdown."
      sections={[
        { heading: "Consistently Strong Performers", content: "Farm equipment and tractors. Vehicles, trucks, trailers, and motorcycles. Power tools — cordless, air-powered, and shop equipment. Firearms and sporting goods. Coins, currency, and precious metals. Antiques with clear provenance and good condition. Vintage signs and advertising items. Jewelry and watches. Collectibles with established buyer communities." },
        { heading: "Items That Usually Perform Well With Good Marketing", content: "Quality furniture in good condition. Mid-century modern pieces. Vintage kitchenware and glassware. Books (collections of specific genres or authors). Electronics in working order. Outdoor power equipment. Name-brand items in good condition." },
        { heading: "Items That Typically Underperform at Auction", content: "Inexpensive mass-market furniture in poor condition. Heavily worn clothing and textiles. Most everyday kitchen items without vintage value. Standard paperback books in mixed condition. Mattresses and upholstered items with stains or wear. Generic appliances in marginal condition." },
        { heading: "The Role of Presentation", content: "Even items in the 'performs well' category can underperform with poor photography, unclear descriptions, or inadequate marketing. The reverse is also true — good presentation can elevate moderate items into competitive bidding territory." },
        { heading: "Our Honest Assessment Process", content: "During your consultation, we'll give you straightforward feedback on each category of items you have. Our goal is to set realistic expectations so there are no surprises on settlement day." }
      ]}
      relatedLinks={[
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "Estate Liquidation Services", href: "/estate-liquidation-services" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}

import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Estate Auction Q&A: A Full Estate Liquidation in Kearney, MO | BB Realty & Auctions",
  description: "A behind-the-scenes look at a full estate liquidation auction in Kearney, MO. BB Realty & Auctions walks through the real process from consultation to final settlement.",
  alternates: { canonical: "https://busybeever.com/estate-auction-qa-a-full-estate-liquidation-in-kearney-mo/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Estate Auction Q&A: A Full Estate Liquidation in Kearney, MO"
      slug="estate-auction-qa-a-full-estate-liquidation-in-kearney-mo"
      intro="What does a real estate liquidation auction actually look like from start to finish? This Q&A walks through a recent estate auction we conducted in Kearney, MO — giving sellers a clear picture of what to expect."
      sections={[
        { heading: "How Did This Auction Get Started?", content: "The family contacted us after inheriting a large rural property outside Kearney. They had farm equipment, household contents spanning decades, vehicles, tools, and collectibles — more than they could manage privately. They needed a clear, organized plan." },
        { heading: "What Was the Evaluation Process Like?", content: "Our team visited the property and spent several hours walking through everything with the family. We cataloged the major items, provided expected auction value ranges, and discussed the format that made most sense — in this case, an on-site live auction with online bidding available." },
        { heading: "How Did You Market the Sale?", content: "We advertised through our email list of 10,000+ registered buyers, social media, EstateSales.net, and targeted digital advertising. For farm equipment items, we also promoted through agricultural buyer networks. Signage was placed on the road leading to the property." },
        { heading: "How Did Auction Day Go?", content: "We had excellent turnout from both local attendees and online bidders. Competitive bidding on the farm equipment, vehicles, and tools drove prices to strong market-level results. The household contents also generated solid participation from estate sale regulars." },
        { heading: "What Was the Settlement Process?", content: "After the auction, we processed all payments, coordinated pickups, and prepared the final settlement report. The family received their check within the agreed timeframe. They told us afterward that the process was far smoother than they'd anticipated." }
      ]}
      relatedLinks={[
        { label: "Estate Liquidation Services", href: "/estate-liquidation-services" },
        { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" },
        { label: "About Us", href: "/about-us" }
      ]}
    />
  );
}

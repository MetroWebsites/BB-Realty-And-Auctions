import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "How to Value and Sell Antiques and Collectibles in Kansas City | BB Realty & Auctions",
  description: "How to accurately value and sell antiques and collectibles in Kansas City. BB Realty & Auctions explains appraisal, auction preparation, and how to maximize results for rare items.",
  alternates: { canonical: "https://busybeever.com/how-to-value-and-sell-antiques-and-collectibles-in-kansas-city/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="How to Value and Sell Antiques and Collectibles in Kansas City"
      slug="how-to-value-and-sell-antiques-and-collectibles-in-kansas-city"
      intro="Antiques and collectibles represent one of the most nuanced categories at auction. Understanding how to value them correctly — and present them to the right buyers — is the difference between disappointing results and competitive bidding that reflects true market value."
      sections={[
        { heading: "Why Professional Appraisal Is Essential", content: "The antiques market is complex. Values vary significantly based on condition, provenance, maker, period, and current collector demand. What looks ordinary may be genuinely rare. What looks impressive may be a reproduction. CAGA certified appraisers have the expertise and market knowledge to distinguish between the two." },
        { heading: "Common Antique Categories We Appraise and Auction", content: "Furniture (American, period, mission, Victorian). Pottery and ceramics (Roseville, Hull, McCoy, Red Wing). Art glass and pressed glass. Vintage signs and advertising. Coins and currency. Jewelry (fine, costume, vintage). Military memorabilia and collectibles. Sports memorabilia. Native American items. Cast iron and primitives." },
        { heading: "Preparing Antiques for Auction", content: "Do not clean, refinish, or restore antiques without consulting an appraiser. Cleaning and restoration can significantly reduce — or even destroy — the collector value of antique items. Original patina and condition often matter enormously to knowledgeable buyers." },
        { heading: "How Antiques Are Marketed at Our Auctions", content: "High-value antiques receive individual lot listings with detailed photography and accurate descriptions. We promote these items to our network of registered collector-buyers and through platforms with established antique buyer communities including LiveAuctioneers and EstateSales.net." },
        { heading: "Setting Realistic Expectations", content: "Some antiques command extraordinary prices at auction. Others sell at modest amounts even when they're genuinely old. Our appraisers will give you honest market-based expectations so you can decide whether auction, private sale, or another approach best fits your goals for each item." }
      ]}
      relatedLinks={[
        { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" },
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "Current Sales", href: "/current-sales" }
      ]}
    />
  );
}

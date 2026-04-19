import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Past Sale Results | BB Realty & Auctions Kansas City",
  description:
    "View past auction results from BB Realty & Auctions in Kansas City. Estate auctions, farm auctions, business liquidations, vehicles, real estate and more. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/results/" },
};

const pastSales = [
  "Construction Company Liquidations",
  "$50,000 Collection of Firearms & Accessories",
  "Farm Auctions, Estate Auctions, Business Liquidations",
  "Kubota Z411 Mower",
  "Load Trail Dump Trailer",
  "Classic Car Collections",
  "Residential Home Auctions",
  "Commercial Property Auctions",
  "Antique Furniture & Collectibles",
  "Jewelry & Fine Art Auctions",
  "Vintage Toy & Memorabilia Collections",
  "Vehicle & Truck Auctions",
  "Agricultural Equipment & Farm Machinery",
  "Real Estate Auctions in Kansas City",
  "Estate Sale Liquidations",
  "Complete Business Asset Auctions",
  "Heavy Equipment & Construction Machinery",
  "Online & Live Auction Events",
  "Household & Personal Property Liquidations",
];

export default function ResultsPage() {
  return (
    <>
      <PageBanner
        title="Past Sale Results"
        subtitle="See Why Clients Across Kansas and Missouri Choose BB Realty & Auctions"
        breadcrumbs={[{ label: "Results" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="card-dark p-8">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Past Auctions
            </h2>
            <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              See why clients across Kansas and Missouri choose BB Realty and Auctions for estate, farm, and business auctions. From homes and commercial properties to farm equipment, vehicles, and collectibles, our experienced auctioneers and appraisers handle every sale, attract motivated bidders, and help you maximize value.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {pastSales.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 bg-yellow-900/10 border border-yellow-700/15 rounded">
                  <CheckCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/contact-us" className="btn-gold text-sm">
                Free Consultation
              </Link>
            </div>
          </div>

          {/* Past auctions grid */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
              Some of Our Past Sold Items & Sales
            </h2>
            <ul className="space-y-2 mb-6">
              {[
                "Call Us with any questions!",
                "Construction Company Liquidations",
                "$50,000 Collection of Firearms & Accessories",
                "Farm Auctions, Estate Auctions, Business Liquidations",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-white/70 text-sm">
                  <span className="text-yellow-500">–</span> {item}
                </li>
              ))}
            </ul>
            <a href="tel:8168201124" className="btn-outline-gold text-sm inline-flex">
              <Phone size={14} />
              Call (816) 820-1124
            </a>
          </div>

          {/* Recent notable auctions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Osawatomie, KS April Picker Sale",
                href: "/osawatomie-ks-april-picker-sale",
              },
              {
                title: "Huge Picker Sale in Gladstone, MO",
                href: "/huge-picker-sale-in-gladstone-mo",
              },
              {
                title: "The Something for Everyone Online Auction",
                href: "/the-something-for-everyone-online-auction-event",
              },
            ].map((auction, i) => (
              <Link key={i} href={auction.href} className="card-dark p-5 block group">
                <div className="w-full h-32 bg-yellow-900/10 border border-yellow-700/20 rounded mb-4 flex items-center justify-center">
                  <span className="text-yellow-700 text-4xl font-black" style={{ fontFamily: "Georgia, serif" }}>
                    BB
                  </span>
                </div>
                <h3 className="text-white font-bold text-sm mb-2 group-hover:text-yellow-400 transition-colors" style={{ fontFamily: "Georgia, serif" }}>
                  {auction.title}
                </h3>
                <span className="flex items-center gap-1 text-yellow-500 text-xs">
                  Auction Info <ArrowRight size={10} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Like Our Results? We Can Help You Too!"
        subtitle="BB Realty and Auctions offers professional estate, farm, and business auctions in Kansas City. We handle residential, commercial, and farm assets, helping you sell quickly and efficiently."
      />
    </>
  );
}

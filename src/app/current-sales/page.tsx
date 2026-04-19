import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Upcoming Estate Auctions & Sales | BB Realty & Auctions",
  description:
    "View upcoming live and online farm, business, estate, and machinery auctions across the Kansas City area. BB Realty & Auctions — licensed, bonded, and insured. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/current-sales/" },
};

const currentSales = [
  {
    title: "One of a Kind Online Auction",
    dates: "3/11 – 3/16",
    type: "Online Auction",
    items: [
      "Antique & Vintage Military Rifles Collection",
      "Modern Tactical Style Rifles & Firearms Accessories",
      "Magpul Firearm Accessories Package",
      "Louis Vuitton Designer Bag",
      "Truck with Lift (ready for work)",
      "Industrial Tow-Behind Wood Chipper",
      "Premium Spotting Scope (boxed)",
    ],
    href: "/equipment-vehicle-collectible-tool-online-auction",
  },
  {
    title: "Auction Time & Machinery Trader Online Auction",
    dates: "4/13 – 5/6",
    type: "Online Auction",
    items: [
      "1990 Freightliner FLD120 – 12L Detroit – 9 Speed",
      "2001 Ford E450 Super Duty Party Bus – V10 Triton",
      "Commercial Party Bus – Clean, Ready to Use",
      "Much More Coming Soon",
      "Your equipment can be added on consignment — call (816) 820-1124",
    ],
    href: "/auction-time-machinery-trader-online-auction-4-13-5-6",
  },
  {
    title: "Raytown, MO Picker Sale",
    dates: "4/15 – 4/16",
    type: "Live Sale + Real Estate",
    items: [
      "Single-family home in Raytown, MO full of goodies",
      "Real Estate Auction after Picker sale",
      "Large yard with mature trees and open space",
      "Come bid and add to your portfolio or collection",
    ],
    href: "/treasure-hunt-style-picker-sale-in-raytown",
  },
  {
    title: "Osawatomie, KS Picker Sale",
    dates: "4/19 – 4/20",
    type: "Live Sale",
    items: [
      "Golf cart & Zero turn mower (Cub Cadet)",
      "Thousands of items, something for everyone",
      "Cordless drills, impact drivers, reciprocating saw",
      "Circular saw, multi-tool / oscillating tool",
      "Hand tools (hammers, axes, hatchets)",
      "Tool chest / rolling toolbox",
    ],
    href: "/osawatomie-ks-april-picker-sale",
  },
];

export default function CurrentSalesPage() {
  return (
    <>
      <PageBanner
        title="Current Sales"
        subtitle="Upcoming Live & Online Farm, Machinery, Business and Estate Auctions Near Kansas City"
        breadcrumbs={[{ label: "Current Sales" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-white/65 max-w-2xl mx-auto text-sm leading-relaxed">
              Looking for auctions near you? BB Realty and Auctions proudly offers upcoming farm, business, estate, and machinery auctions — live and online — across the Kansas City area. For over 15 years, we've been the trusted choice for Kansas and Missouri auction services, providing certified appraisals and complete liquidation solutions.{" "}
              <Link href="/contact-us" className="text-yellow-400 hover:text-yellow-300 font-medium">
                Get a Free Consultation For Our Services
              </Link>{" "}
              or call{" "}
              <a href="tel:8168201124" className="text-yellow-400 hover:text-yellow-300 font-medium">
                (816) 820-1124
              </a>
            </p>
          </div>

          {/* Past sold summary */}
          <div className="card-dark p-6 mb-10">
            <h2 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>
              See What We've Sold for Our Clients!
            </h2>
            <p className="text-white/50 text-sm mb-4">
              Ready to sell?{" "}
              <Link href="/contact-us" className="text-yellow-400 hover:text-yellow-300">
                Click for a Free Consultation.
              </Link>
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                "Construction Company Liquidations",
                "Farm Liquidations & Estate Auctions",
                "Classic Car Collections",
                "Firearms Collections",
                "Heavy Equipment & Machinery",
                "Business Closeouts & Tools",
                "Vehicles, Trailers & Mowers",
              ].map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-white/60 text-xs">
                  <span className="text-yellow-600">–</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Current Sales Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {currentSales.map((sale, i) => (
              <div key={i} className="card-dark overflow-hidden flex flex-col">
                <div className="bg-gradient-to-br from-yellow-900/30 to-transparent border-b border-yellow-700/20 px-6 py-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-yellow-500 text-xs font-bold uppercase tracking-wider bg-yellow-900/30 px-2 py-0.5 rounded">
                      {sale.type}
                    </span>
                    <div className="flex items-center gap-1.5 text-yellow-400 text-sm">
                      <Calendar size={13} />
                      <span>{sale.dates}</span>
                    </div>
                  </div>
                  <h2 className="text-white font-bold text-lg" style={{ fontFamily: "Georgia, serif" }}>
                    {sale.title}
                  </h2>
                </div>
                <div className="px-6 py-5 flex-1">
                  <ul className="space-y-2">
                    {sale.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-white/65 text-sm">
                        <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 pb-5">
                  <Link
                    href={sale.href}
                    className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-yellow-400 border border-yellow-700/40 rounded hover:bg-yellow-900/20 hover:border-yellow-500 transition-all"
                  >
                    More Information <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Want your own sale */}
          <div className="card-dark p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>
              Want to Have Your Own Sale?
            </h2>
            <div className="gold-divider mx-auto mb-4" />
            <p className="text-white/60 text-sm max-w-xl mx-auto mb-6">
              We specialize in estate, farm, and business auctions in the Kansas City area. We sell residential and commercial belongings, farm equipment, and even entire properties. We can help you liquidate assets efficiently!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact-us" className="btn-gold text-sm">
                Get a Free Consultation
              </Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm">
                <Phone size={14} />
                Call (816) 820-1124
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Licensed, Bonded & Insured Kansas City Auction Company"
        subtitle="We serve Kansas City, Eastern Kansas, and Western Missouri with trusted Business, Farm, and Estate Auctions."
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Equipment Auction Kansas City | BB Realty & Auctions",
  description:
    "Sell heavy equipment, machinery, and construction equipment at auction in Kansas City. BB Realty & Auctions — licensed, bonded & insured. 10,000+ registered buyers. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/auction-services/equipment-auction/" },
};

const equipmentTypes = [
  "Excavators & Trackhoes", "Skid Steers & Track Loaders", "Backhoes",
  "Forklifts & Telehandlers", "Cranes & Boom Lifts", "Bulldozers & Graders",
  "Compactors & Rollers", "Dump Trucks", "Semi-Trucks & Trailers",
  "Concrete Equipment", "Welding Machines & Equipment", "Generators & Compressors",
  "Aerial Work Platforms", "Construction Hand Tools", "Shop Equipment",
  "Hydraulic Equipment", "Pumps & Pressure Washers", "Trailers of All Types",
];

const whyEquipmentAuction = [
  "Access to serious equipment buyers nationwide through AuctionTime and LiveAuctioneers",
  "Competitive bidding maximizes equipment value beyond typical dealer trade-in offers",
  "No need to haul equipment — buyers come to you for on-site auctions",
  "Professional photography and detailed equipment listings attract qualified bidders",
  "Tiered buyer's premium structure keeps selling costs predictable",
  "Secure payment handling and title/title documentation management",
];

const steps = [
  { num: 1, title: "Free Equipment Evaluation", desc: "We assess your machinery and provide honest current market valuations before any commitment is made." },
  { num: 2, title: "Professional Photography & Listing", desc: "Detailed photos from multiple angles, accurate specifications, and compelling descriptions create listings that attract serious bidders." },
  { num: 3, title: "Multi-Platform Marketing", desc: "Your equipment is listed on AuctionTime, Machinery Trader, LiveAuctioneers, and promoted through our email list and social media to reach active buyers." },
  { num: 4, title: "Auction Day Management", desc: "Our licensed auctioneers manage bidding, buyer registration, and transactions — whether live on-site or fully online." },
  { num: 5, title: "Buyer Pickup & Settlement", desc: "Buyers coordinate pickup directly with our team. You receive your settlement within 10 business days." },
];

const buyersPremium = [
  { range: "$0 – $36,000", premium: "10%" },
  { range: "$36,001 – $60,000", premium: "6%" },
  { range: "Over $60,000", premium: "3%" },
];

export default function EquipmentAuctionPage() {
  return (
    <>
      <PageBanner
        title="Equipment Auctions"
        subtitle="Sell Heavy Equipment, Machinery & Construction Assets at Auction"
        breadcrumbs={[
          { label: "Services", href: "/our-services" },
          { label: "Auction Services", href: "/our-services/auction-services" },
          { label: "Equipment Auction" },
        ]}
      />

      {/* Stats */}
      <div className="bg-[#0f0f0f] border-b border-yellow-700/15 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "15+", label: "Years Experience" },
            { num: "10,000+", label: "Registered Buyers" },
            { num: "MO & KS", label: "Licensed" },
            { num: "AuctionTime", label: "Platform Partner" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-yellow-400 font-bold text-xl md:text-2xl" style={{ fontFamily: "Georgia, serif" }}>{stat.num}</div>
              <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Equipment & Machinery Auction Services
              </h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>
                  Selling heavy equipment and machinery presents unique challenges — the items are large, valuable, and require specialized buyers who understand their worth. At BB Realty & Auctions, we connect equipment sellers with qualified buyers across the Kansas City area and nationwide through our established auction platforms.
                </p>
                <p>
                  Whether you're liquidating a construction company, selling surplus equipment from a business closure, or dispersing estate machinery, our team has the experience and the buyer network to achieve competitive prices. We list on AuctionTime, Machinery Trader, and LiveAuctioneers — reaching active buyers who specifically search for construction and heavy equipment.
                </p>
                <p>
                  Our tiered buyer's premium structure for heavy equipment is designed to align incentives and keep your selling costs reasonable regardless of equipment value. Contact us for a free evaluation of your equipment.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="tel:8168201124" className="btn-gold text-sm"><Phone size={14} />Call (816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold text-sm">Free Equipment Evaluation</Link>
              </div>
            </div>

            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-5" style={{ fontFamily: "Georgia, serif" }}>
                Why Sell Your Equipment at Auction?
              </h2>
              <ul className="space-y-3">
                {whyEquipmentAuction.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-white/70 text-sm">
                    <CheckCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Buyer's Premium */}
            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Heavy Equipment Buyer's Premium Structure
              </h2>
              <p className="text-white/60 text-sm mb-5">
                Our buyer's premium for heavy equipment is tiered based on the sale price — keeping costs fair for buyers while supporting competitive bidding:
              </p>
              <div className="space-y-2">
                {buyersPremium.map((tier) => (
                  <div key={tier.range} className="flex items-center justify-between py-3 border-b border-white/5">
                    <span className="text-white/70 text-sm">{tier.range}</span>
                    <span className="text-yellow-400 font-bold text-lg">{tier.premium}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/40 text-xs mt-4">
                Buyer's premium is charged to buyers, not sellers. Seller commission is discussed during your free consultation.
              </p>
              <Link href="/auction-rules-and-terms" className="text-yellow-500 text-sm hover:text-yellow-400 flex items-center gap-1 mt-3">
                View Full Auction Rules & Terms <ArrowRight size={12} />
              </Link>
            </div>

            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Our Equipment Auction Process
              </h2>
              <div className="space-y-5">
                {steps.map((step) => (
                  <div key={step.num} className="flex gap-4">
                    <div className="step-number flex-shrink-0">{step.num}</div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Types of Equipment We Sell
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {equipmentTypes.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/65 text-xs py-1.5">
                    <CheckCircle size={11} className="text-yellow-600 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-dark p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>Sell Your Equipment</h3>
              <p className="text-white/60 text-sm mb-5">Get a free, no-obligation equipment evaluation. We'll assess your machinery and create a plan for your sale.</p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Send a Message</Link>
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Our Auction Platforms</h3>
              <div className="space-y-2 text-white/60 text-sm">
                <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> AuctionTime</div>
                <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> Machinery Trader</div>
                <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> LiveAuctioneers</div>
                <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> On-site live auctions</div>
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Services</h3>
              <ul className="space-y-2">
                {[
                  { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" },
                  { label: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction" },
                  { label: "Business Liquidation", href: "/business-liquidation" },
                  { label: "Farm Liquidation Services", href: "/farm-liquidation-services" },
                  { label: "Current Sales", href: "/current-sales" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-sm transition-colors">
                      <ArrowRight size={11} className="text-yellow-700" />{link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-3">Current Equipment Auction</h3>
              <div className="p-3 bg-yellow-900/10 border border-yellow-700/20 rounded">
                <div className="text-yellow-500 text-xs mb-1">4/13 – 5/6</div>
                <div className="text-white text-xs font-medium">Auction Time & Machinery Trader Online Auction</div>
                <div className="text-white/50 text-xs mt-1">1990 Freightliner, Party Bus, and more</div>
              </div>
              <Link href="/auction-time-machinery-trader-online-auction-4-13-5-6" className="block text-center text-yellow-500 text-xs hover:text-yellow-400 mt-3">
                View Auction Details →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CTASection
        title="Ready to Sell Your Equipment at Auction?"
        subtitle="Our equipment auction specialists will evaluate your machinery, create targeted marketing, and deliver competitive results. Free evaluation — no obligation."
      />
    </>
  );
}

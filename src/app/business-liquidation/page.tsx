import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Business Liquidation Services Kansas City | BB Realty & Auctions",
  description:
    "Professional business liquidation services in Kansas City. We help retail, restaurant, office, warehouse, and commercial businesses sell assets quickly. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/business-liquidation/" },
};

const businessTypes = [
  "Retail store liquidation", "Restaurant and bar liquidation",
  "Office liquidation and furniture sales", "Warehouse liquidation",
  "Contractor and construction business liquidation",
  "Auto shop and mechanic shop liquidation",
  "Machine shop and industrial asset liquidation",
  "Storage and inventory cleanout sales",
  "Business equipment auctions", "Commercial closeout sales",
];

const assetsCommon = [
  "Office furniture and fixtures", "Retail inventory and overstock",
  "Restaurant equipment and kitchen assets", "Commercial equipment and machinery",
  "Tools, shop equipment, and workbenches", "Vehicles, vans, and company trucks",
  "Warehouse equipment and shelving", "Electronics, POS systems, and computers",
  "Display cases, racks, and store fixtures", "Construction materials and business supplies",
];

const faqs = [
  {
    q: "How long does a business liquidation usually take?",
    a: "Most business liquidations take anywhere from a couple of weeks to a month or more depending on the size of the operation, the amount of inventory, and how quickly the assets need to be sold. During your consultation, we can give you a more realistic timeline based on your situation.",
  },
  {
    q: "Can I liquidate only part of a business?",
    a: "Yes. Some clients need to sell an entire operation, while others only need to liquidate extra inventory, equipment, shelving, vehicles, or certain departments. The strategy can be built around a full or partial liquidation.",
  },
  {
    q: "Do you help if I need to sell my business inventory fast?",
    a: "Yes. If speed is important, we can recommend the auction or liquidation format that best fits your timeline while still aiming for strong market-driven results.",
  },
  {
    q: "What determines how much my business assets are worth?",
    a: "Value depends on the condition of the assets, the type of equipment or inventory, market demand, how the assets are grouped, and how effectively the sale is marketed to the right buyers.",
  },
  {
    q: "Do you handle pickups and settlement after the sale?",
    a: "Yes. We handle payment processing, coordinate buyer pickups, and help keep the removal process organized so the closeout is as smooth and efficient as possible.",
  },
];

export default function BusinessLiquidationPage() {
  return (
    <>
      <PageBanner
        title="Business Liquidation Services"
        subtitle="Professional Business Liquidation in Kansas City for Retail, Restaurant, Office, Warehouse & Commercial Assets"
        breadcrumbs={[{ label: "Business Liquidation" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Intro */}
          <div className="card-dark p-8">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Business Liquidation Services in Kansas City
            </h2>
            <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
            <div className="text-white/70 space-y-4 text-sm leading-relaxed">
              <p>
                If you need to sell business assets quickly and professionally, our team provides business liquidation services in Kansas City and throughout the surrounding metro. We help business owners liquidate inventory, fixtures, equipment, tools, vehicles, shelving, office furniture, restaurant assets, and full commercial operations with a strategy built to attract serious buyers and strong bidding activity.
              </p>
              <p>
                At BB Realty & Auctions, we work with companies that are closing, downsizing, relocating, restructuring, or simply trying to clear out excess assets. Whether you are searching for business liquidation services near you, trying to sell your business inventory fast, or looking for a Kansas City auction company that understands commercial liquidation, we make the process straightforward from the first walkthrough to the final settlement.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link href="/contact-us" className="btn-gold text-sm">Get a Free Consultation</Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
            </div>
          </div>

          {/* Types & Assets grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-dark p-7">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Types of Businesses We Help Liquidate
              </h2>
              <ul className="space-y-2">
                {businessTypes.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle size={13} className="text-yellow-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-dark p-7">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Assets Commonly Sold
              </h2>
              <ul className="space-y-2">
                {assetsCommon.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle size={13} className="text-yellow-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why Us */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Why Businesses Choose Our Kansas City Auction Team
            </h2>
            <div className="text-white/70 space-y-3 text-sm leading-relaxed">
              <p>Running a successful business liquidation takes more than posting items online. It requires a clear plan, strong buyer reach, accurate cataloging, and experienced sale management. Our team understands resale value and buyer behavior, and we know how to position commercial assets so they attract qualified bidders instead of casual browsers.</p>
              <p>We professionally photograph and catalog assets, market the sale through targeted buyer networks, manage bidder communication, and coordinate pickup and settlement after the sale. That means business owners do not have to handle every question, every showing, or every detail themselves.</p>
            </div>
          </div>

          {/* FAQ */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-5">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-white/5 pb-5 last:border-0 last:pb-0">
                  <h3 className="text-yellow-400 font-semibold text-sm mb-2">{faq.q}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Areas */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Business Liquidation Services Across the Kansas City Metro
            </h2>
            <p className="text-white/65 text-sm leading-relaxed mb-4">
              We provide business liquidation services throughout Kansas City and the surrounding metro, including Overland Park, Olathe, Lee's Summit, Independence, Blue Springs, Liberty, and other communities throughout the Kansas City region. We also work with business owners across both Missouri and Kansas.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Overland Park, KS", "Olathe, KS", "Lee's Summit, MO", "Independence, MO", "Blue Springs, MO", "Liberty, MO", "Kansas City, MO", "Shawnee, KS", "Lenexa, KS"].map(city => (
                <span key={city} className="text-xs bg-yellow-900/15 border border-yellow-700/25 text-yellow-400 px-3 py-1 rounded-full">{city}</span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-4">
            <Link href="/about-us" className="flex items-center gap-1.5 text-yellow-500 text-sm hover:text-yellow-300"><ArrowRight size={13} />About Our Company</Link>
            <Link href="/contact-us" className="flex items-center gap-1.5 text-yellow-500 text-sm hover:text-yellow-300"><ArrowRight size={13} />Contact Us</Link>
            <Link href="/results" className="flex items-center gap-1.5 text-yellow-500 text-sm hover:text-yellow-300"><ArrowRight size={13} />View Sale Results</Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Work With a Kansas City Business Liquidation Company"
        subtitle="From planning and marketing to cataloging, sale day management, and final payout — we handle the moving parts so you can focus on what comes next."
      />
    </>
  );
}

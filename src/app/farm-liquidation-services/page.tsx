import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Farm Liquidation Services Missouri & Kansas | BB Realty & Auctions",
  description:
    "Farm equipment & machinery auction experts in Missouri & Kansas. BB Realty & Auctions helps farmers sell tractors, implements, and heavy equipment quickly and profitably. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/farm-liquidation-services/" },
};

const steps = [
  { num: 1, title: "Free On-Farm Evaluation", body: "We begin by visiting your property, reviewing your equipment, and understanding your goals. Whether you're liquidating machinery quickly or planning a full farm auction, we help you determine the best strategy based on condition, demand, and timing." },
  { num: 2, title: "Targeted Marketing to Farm Buyers", body: "Your equipment is promoted directly to the agricultural audience that's actively looking to buy. We advertise through online listings, email alerts, social platforms, and our network of verified farm buyers to ensure strong bidding and maximum exposure." },
  { num: 3, title: "Equipment Preparation and Cataloging", body: "Our team handles all staging, cleaning, photography, and catalog organization. We create clear, accurate descriptions so bidders know exactly what they're purchasing. Good descriptions create confident bidders — and confident bidders drive higher competition." },
  { num: 4, title: "Auction Day Management", body: "On auction day — whether live, on-site, or online — our professional auctioneers oversee every detail. We manage bidder communication, pacing, and logistics to keep the event running smoothly and competitively from start to finish." },
  { num: 5, title: "Quick Settlement and Buyer Pickup", body: "After the sale, we process payments, coordinate equipment transportation, and organize buyer pickups. Most sellers receive payment quickly, and we ensure a clean and stress-free closeout every time." },
];

export default function FarmLiquidationPage() {
  return (
    <>
      <PageBanner
        title="Farm Liquidation Services"
        subtitle="Farm Equipment & Machinery Auction Experts in Missouri & Kansas"
        breadcrumbs={[{ label: "Farm Liquidation Services" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Hero intro */}
          <div className="card-dark p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 bg-yellow-900/20 border border-yellow-700/30 text-yellow-400 text-xs px-4 py-1.5 rounded-full mb-3">
                Free Auction Consultation · (816) 820-1124
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Sell Your Farm & Equipment Quickly and Profitably
            </h2>
            <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
            <div className="text-white/70 space-y-4 text-sm leading-relaxed">
              <p>If you need to sell tractors, implements, shop tools, heavy equipment, or a full farm operation, we make it simple. Our team connects your machinery with serious farm buyers who understand value and bid confidently.</p>
              <p>Sell your farm and/or equipment quickly, professionally, and for the strongest possible return.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link href="/contact-us" className="btn-gold text-sm">Free Auction Consultation</Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
            </div>
          </div>

          {/* Why Farmers Choose Us */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Why Farmers Choose Our Auction Team
            </h2>
            <div className="text-white/70 space-y-3 text-sm leading-relaxed">
              <p>Running a successful farm auction takes far more than listing equipment online. It requires proper preparation, accurate descriptions, and strategic marketing that reaches serious agricultural buyers. Our team understands farm machinery, resale value, and how to position your equipment to attract competitive bidding.</p>
              <p>We photograph and catalog every item professionally, promote your sale through targeted regional and national buyer networks, and handle all inquiries so you don't have to. From the first walkthrough to final settlement, we manage the entire process with transparency and efficiency.</p>
            </div>
          </div>

          {/* Steps */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
              We Make the Process Simple
            </h2>
            <div className="space-y-6">
              {steps.map(step => (
                <div key={step.num} className="flex gap-4">
                  <div className="step-number flex-shrink-0">{step.num}</div>
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-1">{step.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-8">
              <Link href="/contact-us" className="btn-gold text-sm">100% Free No-Obligation Consultation</Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
            </div>
          </div>

          {/* Equipment types */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>Farm Equipment We Auction</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {["Tractors (all makes/models)", "Combines & Harvesters", "Plows & Tillage Equipment", "Planters & Drills", "Grain Handling Equipment", "Hay Equipment & Balers", "Irrigation Systems", "Skid Steers & Loaders", "Farm Trucks & Trailers", "Shop Tools & Welders", "Livestock Equipment", "Fencing & Supplies"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/70 text-sm py-1">
                  <CheckCircle size={12} className="text-yellow-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Schedule Your Farm Auction?"
        subtitle="From tractors and combines to full farm liquidations — we bring pre-qualified, motivated buyers directly to you."
      />
    </>
  );
}

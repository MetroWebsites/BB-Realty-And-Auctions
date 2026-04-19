import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Estate Liquidation Services Kansas City | BB Realty & Auctions",
  description:
    "Fast, professional estate & property liquidation services in Kansas City. BB Realty & Auctions handles everything — organization, cataloging, marketing, and the full auction process. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/estate-liquidation-services/" },
};

const steps = [
  { num: 1, title: "Free Walk-Through or Virtual Consultation", body: "Every liquidation begins with understanding your goals. Whether you're clearing out a home, handling an estate, or preparing a business for sale, we review your items and recommend the best auction strategy for your situation. Our team explains timelines, options, and expected outcomes so you know exactly what to expect." },
  { num: 2, title: "Strategic Marketing to Local Buyers", body: "To get strong results, your sale needs visibility. We promote your auction through online listings, targeted ads, email notifications, and active buyer networks. This ensures your items are seen by people who are already looking for household goods, tools, collectibles, furniture, and other general merchandise." },
  { num: 3, title: "Sorting, Staging & Cataloging", body: "We take care of the heavy lifting — organizing your items, staging them attractively, and photographing everything professionally. Each piece receives a clear description so buyers understand condition and value. Good presentation creates confidence, and confident bidders drive higher competition." },
  { num: 4, title: "Auction Day Management", body: "On auction day, our team handles the entire process from start to finish. Whether the sale is online or held on-site, we manage bidder questions, keep the auction running smoothly, and ensure all transactions are recorded correctly." },
  { num: 5, title: "Fast Settlement & Pickups", body: "After the sale closes, we coordinate payments, schedule buyer pickups, and finalize your settlement. Most sellers receive results quickly, and we remain available for any follow-up needs. Our goal is to make your liquidation simple, efficient, and stress-free from beginning to end." },
];

export default function EstateLiquidationPage() {
  return (
    <>
      <PageBanner
        title="Estate Liquidation Services"
        subtitle="Fast, Professional Estate & Property Liquidation Services in Kansas City"
        breadcrumbs={[{ label: "Estate Liquidation Services" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="card-dark p-8">
            <div className="text-center mb-5">
              <div className="inline-flex items-center gap-2 bg-yellow-900/20 border border-yellow-700/30 text-yellow-400 text-xs px-4 py-1.5 rounded-full">
                Free Auction Consultation · (816) 820-1124
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Need to Liquidate a Home, Business, or Personal Property?
            </h2>
            <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
            <div className="text-white/70 space-y-4 text-sm leading-relaxed">
              <p>Our auction team handles everything — organization, cataloging, marketing, and the full auction process — so you can move forward quickly and stress-free. We make selling simple, secure, and profitable.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link href="/contact-us" className="btn-gold text-sm">Free Auction Consultation</Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
            </div>
          </div>

          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Why Clients Choose Our Liquidation Team
            </h2>
            <div className="text-white/70 space-y-3 text-sm leading-relaxed">
              <p>When you've got a house, business, or large amount of belongings to sell, you need a process you can trust. Our team brings the organization, experience, and market reach required to turn your assets into real results.</p>
              <p>We handle every stage — from sorting and cataloging to professional photography and targeted marketing — to attract serious buyers who are ready to compete. Whether you're liquidating an entire estate, downsizing a home, or closing out a business, we provide a smooth, proven system that protects your time, reduces stress, and maximizes your final return.</p>
            </div>
          </div>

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
              <Link href="/contact-us" className="btn-gold text-sm">Free No-Obligation Consultation</Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Start Your Estate Liquidation?"
        subtitle="Our goal is to make your liquidation simple, efficient, and stress-free from beginning to end."
      />
    </>
  );
}

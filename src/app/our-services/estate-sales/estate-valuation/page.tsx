import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Estate Valuation Services Kansas City | BB Realty & Auctions",
  description: "Professional estate valuation services in Kansas City. Our CAGA certified appraisers provide accurate valuations for antiques, collectibles, jewelry, vehicles, and more. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/estate-sales/estate-valuation/" },
};

export default function EstateValuationPage() {
  return (
    <>
      <PageBanner title="Estate Valuation" subtitle="CAGA Certified Appraisers Serving the Kansas City Metro" breadcrumbs={[{ label: "Services", href: "/our-services" }, { label: "Estate Sales", href: "/our-services/estate-sales" }, { label: "Estate Valuation" }]} />
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>Professional Estate Valuation</h2>
              <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>We all hear stories about someone buying something at an estate sale for a few dollars which turns out to be worth many thousands and the seller lost out. Our CAGA certified appraisers do their best to make sure you get the right price for every item.</p>
                <p>Our appraisers specialize in antiques, art, glass, collectibles, tools, jewelry, coins, vehicles and just about every other category of item you may offer for sale. We research each item carefully using current market data and our deep experience with the Kansas City auction market.</p>
                <p>Whether you need a full estate valuation or just an appraisal on a specific item or collection, our team is here to help you understand the true value of what you own.</p>
              </div>
              <div className="mt-6">
                <Link href="/contact-us" className="btn-gold text-sm">Schedule an Appraisal</Link>
              </div>
            </div>
            <div className="card-dark p-8">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>What We Appraise</h3>
              <div className="grid grid-cols-2 gap-2">
                {["Antiques & Furniture", "Art & Paintings", "Jewelry & Watches", "Coins & Currency", "Collectibles & Memorabilia", "Vehicles & Motorcycles", "Farm Equipment", "Tools & Machinery", "Firearms & Sporting", "Estate Contents"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/70 text-sm py-1 border-b border-white/5 last:border-0">
                    <span className="text-yellow-500 text-xs">✓</span> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-5">
            <div className="card-dark p-6">
              <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>Schedule a Valuation</h3>
              <p className="text-white/60 text-sm mb-4">CAGA Certified Appraisers are ready to evaluate your estate items.</p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Free Consultation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection title="Get an Accurate Valuation for Your Estate" subtitle="Our CAGA certified appraisers are ready to help you understand the true value of your belongings." />
    </>
  );
}

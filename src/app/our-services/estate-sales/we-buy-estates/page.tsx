import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "We Buy Estates Kansas City | BB Realty & Auctions",
  description: "BB Realty & Auctions buys entire estates in Kansas City. Sell your belongings the easy way — we make the process simple, fast, and fair. Call (816) 820-1124 for a free evaluation.",
  alternates: { canonical: "https://busybeever.com/our-services/estate-sales/we-buy-estates/" },
};

export default function WeBuyEstatesPage() {
  return (
    <>
      <PageBanner title="We Buy Estates" subtitle="Sell Your Belongings the Easy Way — We Buy Entire Estates!" breadcrumbs={[{ label: "Services", href: "/our-services" }, { label: "Estate Sales", href: "/our-services/estate-sales" }, { label: "We Buy Estates" }]} />
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>We Buy Entire Estates</h2>
              <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>Sometimes the fastest and simplest option is to sell everything at once. BB Realty & Auctions buys entire estates — giving you a fair, straightforward offer so you can move on quickly without the time and effort of organizing a full sale.</p>
                <p>Whether you're dealing with a loved one's estate, downsizing your home, or simply need to clear out a property quickly, we can help evaluate the contents and make you a fair offer for the whole estate or select items.</p>
                <p>Our certified appraisers will walk through the property, evaluate the contents, and give you an honest assessment of what everything is worth. No pressure, no obligation — just straightforward answers.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact-us" className="btn-gold text-sm">Get a Free Estate Evaluation</Link>
                <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
              </div>
            </div>
            <div className="card-dark p-8">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>Why Sell Your Estate to Us?</h3>
              <ul className="space-y-3">
                {[
                  "Fast, hassle-free process from evaluation to payment",
                  "Fair offers based on current market values from certified appraisers",
                  "No need to organize, stage, or manage a sale",
                  "We handle entire estates — furniture, tools, vehicles, collectibles, and more",
                  "Flexible timeline to work with your schedule",
                  "Over 15 years of experience in the Kansas City area",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-white/70 text-sm">
                    <CheckCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-5">
            <div className="card-dark p-6">
              <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>Get a Free Estate Offer</h3>
              <p className="text-white/60 text-sm mb-4">Tell us about your estate and we'll schedule a free walkthrough with no obligation.</p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Send a Message</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection title="Ready to Sell Your Estate the Easy Way?" subtitle="Contact us for a free, no-obligation evaluation. We make the process as simple and stress-free as possible." />
    </>
  );
}

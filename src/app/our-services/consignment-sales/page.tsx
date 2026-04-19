import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Consignment Sales Kansas City | BB Realty & Auctions",
  description: "Consign your items with BB Realty & Auctions in Kansas City. Add items to our next online consignment auction and reach 10,000+ registered buyers. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/consignment-sales/" },
};

export default function ConsignmentSalesPage() {
  return (
    <>
      <PageBanner title="Consignment Sales" subtitle="Consign Your Items with Kansas City's Top Auction Company" breadcrumbs={[{ label: "Services", href: "/our-services" }, { label: "Consignment Sales" }]} />
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>Consignment Sales</h2>
              <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>Want to add your items to our next consignment auction? Consignment is a great way to get your items in front of our 10,000+ registered buyers without the hassle of running your own sale.</p>
                <p>We accept consignment items on an ongoing basis. Whether you have a single high-value item or a group of items you'd like to sell, our consignment auctions provide a convenient, cost-effective way to reach serious buyers across the Kansas City metro and beyond.</p>
                <p>Don't forget — items that don't sell at an estate sale can be placed in our online consignment auctions for additional exposure! Contact us to find out when our next consignment auction is scheduled and how to get your items included.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact-us" className="btn-gold text-sm">Inquire About Consignment</Link>
                <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
              </div>
            </div>
            <div className="card-dark p-8">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>How Consignment Works</h3>
              <div className="space-y-5">
                {[
                  { num: 1, title: "Contact Us", body: "Reach out with a description or photos of the items you'd like to consign. We'll let you know if they're a good fit for our upcoming auction." },
                  { num: 2, title: "Drop Off or Arrange Pickup", body: "Bring your items to our auction house or we can arrange pickup depending on size and quantity." },
                  { num: 3, title: "We Handle Everything", body: "We photograph, catalog, and list your items professionally. We manage all bidder inquiries and auction logistics." },
                  { num: 4, title: "Get Paid", body: "After the auction, we process payments from buyers and issue your settlement check within 10 business days." },
                ].map(step => (
                  <div key={step.num} className="flex gap-4">
                    <div className="step-number flex-shrink-0">{step.num}</div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">{step.title}</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-5">
            <div className="card-dark p-6">
              <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>Add Items to Our Next Auction</h3>
              <p className="text-white/60 text-sm mb-4">Reach 10,000+ registered buyers with your consignment items. Contact us today.</p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Send a Message</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection title="Ready to Consign Your Items?" subtitle="Contact us to find out when our next consignment auction is scheduled and how to get your items included." />
    </>
  );
}

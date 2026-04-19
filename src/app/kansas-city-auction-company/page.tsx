import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, MapPin } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Kansas City Auction Company | BB Realty & Auctions",
  description:
    "Looking for a trusted Auction Company in Kansas City? BB Realty & Auctions specializes in estate, farm, and business auctions across the Kansas City Metro. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/kansas-city-auction-company/" },
};

const steps = [
  {
    num: 1,
    title: "No-Obligation Consultation",
    body: "Selling your assets doesn't have to be overwhelming. As a trusted Auction Company in Kansas City, we start with a free consultation to understand your needs and walk you through the auction process. Our experienced team provides accurate valuations based on current market trends.",
  },
  {
    num: 2,
    title: "Marketing Your Auction",
    body: "Our marketing strategies ensure your items reach the right buyers. We utilize social media, email campaigns, and targeted outreach to attract serious bidders and maximize competition — with a large network of buyers looking for everything from furniture to industrial equipment.",
  },
  {
    num: 3,
    title: "Preparing for Auction Day",
    body: "We handle every detail to ensure a smooth auction experience. Our team double-checks listings, verifies advertising details, and sets up signage to attract bidders, handling all logistics including parking coordination.",
  },
  {
    num: 4,
    title: "Auction Day",
    body: "On the day of the sale, we manage everything from start to finish. We welcome bidders, present your items, and oversee the auction to ensure competitive bidding. With an experienced auctioneer, we help sellers achieve top-dollar results.",
  },
  {
    num: 5,
    title: "Post-Auction Services",
    body: "After your auction, we handle the details so you don't have to. We assist with buyer transactions, coordinate item removal, and provide guidance on any unsold inventory. Within days, we'll finalize your invoice and you'll receive your payment in as little as 10 business days.",
  },
];

export default function KansasCityPage() {
  return (
    <>
      <PageBanner
        title="Kansas City Auction Company"
        subtitle="Liquidation Company Serving Kansas City, MO"
        breadcrumbs={[{ label: "Kansas City, MO" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card-dark p-8">
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Liquidation Company Serving Kansas City
                </h2>
                <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
                <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                  <p>
                    Looking for a trusted way to sell your assets quickly and for the best value? As a leading Auction Company in Kansas City and a top-rated Liquidation Company in Kansas City, we specialize in helping individuals and businesses turn their assets into cash through expertly managed auctions and liquidation sales.
                  </p>
                  <p>
                    Whether you're downsizing, handling an estate, closing a business, or clearing out surplus inventory, we make the process simple, efficient, and stress-free. Our team markets your items to a wide audience of motivated buyers, ensuring competitive bidding that maximizes your returns.
                  </p>
                  <p>
                    Skip the hassle of private sales and let us handle everything from appraisal to final sale. Sell with confidence, knowing you're working with experienced professionals dedicated to getting you the best possible results.
                  </p>
                </div>
                <div className="mt-6">
                  <Link href="/contact-us" className="btn-gold text-sm">
                    Schedule a Free, No-Obligation Consultation
                  </Link>
                </div>
              </div>

              {/* Steps */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  Our Kansas City Auction Process
                </h2>
                <div className="space-y-6">
                  {steps.map((step) => (
                    <div key={step.num} className="flex gap-4">
                      <div className="step-number flex-shrink-0">{step.num}</div>
                      <div>
                        <h3 className="text-white font-semibold text-base mb-1">{step.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Liquidation Specialty */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  We Specialize in Liquidating Businesses!
                </h2>
                <p className="text-white/65 text-sm leading-relaxed mb-5">
                  We will help you with any business liquidation services in Kansas City. From machine shops to retail stores, restaurants to warehouses — we've handled it all.
                </p>
                <Link href="/business-liquidation" className="btn-outline-gold text-sm inline-flex">
                  Learn About Business Liquidation
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Past Auctions */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Past KC Auctions
                </h2>
                <p className="text-white/60 text-sm mb-4">
                  View our past sale results to see the kinds of results we achieve for Kansas City clients.
                </p>
                <Link href="/results" className="btn-outline-gold text-sm inline-flex">
                  View All Past Results
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "Georgia, serif" }}>
                  Get a Free Consultation
                </h3>
                <p className="text-white/60 text-sm mb-5">
                  Selling through auction is one of the easiest and most effective ways to turn assets into cash. Contact us today.
                </p>
                <div className="space-y-3">
                  <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm">
                    (816) 820-1124
                  </a>
                  <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">
                    Send a Message
                  </Link>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-4">
                  Our Services
                </h3>
                <ul className="space-y-2">
                  {[
                    { label: "Estate Auctions", href: "/our-services/auction-services/estate-auction" },
                    { label: "Real Estate Auctions", href: "/our-services/auction-services/real-estate-auction" },
                    { label: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction" },
                    { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" },
                    { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" },
                    { label: "Business Liquidation", href: "/business-liquidation" },
                    { label: "Estate Sales", href: "/our-services/estate-sales" },
                    { label: "Consignment Sales", href: "/our-services/consignment-sales" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex items-center gap-1.5 text-white/65 hover:text-yellow-400 text-sm transition-colors">
                        <ArrowRight size={11} className="text-yellow-700" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-4">
                  <MapPin size={13} className="inline mr-1" />
                  Our Locations
                </h3>
                <div className="space-y-3 text-white/55 text-xs">
                  <div>23208 East US 24 HWY - Building 6<br />Independence, MO 64056</div>
                  <div>8101 College Blvd Suite 100<br />Overland Park, KS 66210</div>
                  <div>3809 NW 73 St<br />Kansas City, MO 64151</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Your Trusted Kansas City Auction Company"
        subtitle="We make selling assets simple, profitable, and stress-free. Discover how we can make the process hassle-free!"
      />
    </>
  );
}

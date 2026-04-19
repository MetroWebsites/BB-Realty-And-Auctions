import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Gavel, Home, Car, Tractor, Briefcase, Building, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Our Services | BB Realty & Auctions",
  description:
    "BB Realty & Auctions offers estate sales, real estate auctions, vehicle auctions, equipment auctions, farm auctions, and business liquidations across Kansas City, Missouri and Kansas.",
  alternates: { canonical: "https://busybeever.com/our-services/" },
};

const services = [
  {
    title: "Estate Sales & Auctions",
    description:
      "BB Realty and Auctions specializes in liquidating estates to help our clients move on to the next chapter in life. We'll meet with you to discuss your goals, timeline, the items you want to sell and present our plan to move forward. Our professional appraisers will carefully evaluate each item. You choose what to sell — we handle the rest.",
    href: "/our-services/estate-sales",
    icon: <Home size={24} />,
  },
  {
    title: "Real Estate Auctions",
    description:
      "Selling real estate? An auction is one of the fastest and most effective ways to sell your property in Kansas City. Our real estate auctions attract pre-qualified, motivated buyers who compete to purchase your property as-is, often achieving higher sale prices. Avoid endless showings and buyer demands.",
    href: "/our-services/auction-services/real-estate-auction",
    icon: <Building size={24} />,
  },
  {
    title: "Vehicle Auctions",
    description:
      "Whether you have a single vehicle or an entire collection, an auction is a great way to ensure you get the most value possible through a competitive bidding process. Our certified appraisers evaluate your vehicles and we market auctions across the region to attract as many pre-qualified bidders as possible.",
    href: "/our-services/auction-services/vehicle-auction",
    icon: <Car size={24} />,
  },
  {
    title: "Equipment Auctions",
    description:
      "Selling used equipment at auction is a great way to attract lots of potential buyers and get the best sale price possible. Whether you're liquidating your entire stock or just need to sell a few pieces to upgrade your inventory, an auction is a great way to get the most value possible.",
    href: "/our-services/auction-services/equipment-auction",
    icon: <Gavel size={24} />,
  },
  {
    title: "Farm Auctions",
    description:
      "Farm auctions are a great way to sell used equipment to unlock capital or completely liquidate a farm that's been sold. Our professional, certified appraisers evaluate items and provide expected auction sale prices. Auctioning farm equipment brings pre-qualified, motivated buyers all at once.",
    href: "/our-services/auction-services/farm-auction",
    icon: <Tractor size={24} />,
  },
  {
    title: "Estate Sales",
    description:
      "BB Realty and Auctions has been helping clients liquidate estates for over 15 years. We help our clients transition to the next chapter of life. Organizing an estate sale can cause a lot of stress — our goal is to make your sale as painless and easy as possible.",
    href: "/our-services/estate-sales",
    icon: <Home size={24} />,
  },
  {
    title: "Consignment Sales",
    description:
      "Want to add your items to our next consignment auction? Consignment is a great way to get your items in front of our 10,000+ registered buyers without the hassle of running your own sale. Contact us to find out when our next consignment auction is scheduled.",
    href: "/our-services/consignment-sales",
    icon: <Briefcase size={24} />,
  },
  {
    title: "Business Liquidation",
    description:
      "We help business owners liquidate inventory, fixtures, equipment, tools, vehicles, and full commercial operations with a strategy built to attract serious buyers. Whether you're closing, downsizing, or restructuring — we make the process straightforward.",
    href: "/business-liquidation",
    icon: <Briefcase size={24} />,
  },
];

export default function OurServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Complete Auction & Liquidation Services in Kansas City, MO & Kansas"
        breadcrumbs={[{ label: "Our Services" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-white/65 max-w-2xl mx-auto text-sm leading-relaxed">
              BB Realty & Auctions is one of the top-rated auction companies in Kansas City. We offer an easy and effective way to liquidate your property and possessions in a way that's quick and profitable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <div key={i} className="card-dark p-7 flex gap-5">
                <div className="w-12 h-12 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 flex-shrink-0">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-white font-bold text-xl mb-3" style={{ fontFamily: "Georgia, serif" }}>
                    {service.title}
                  </h2>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{service.description}</p>
                  <Link href={service.href} className="flex items-center gap-1.5 text-yellow-500 text-sm font-semibold hover:text-yellow-300 transition-colors group">
                    Learn More
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-14 px-4 bg-[#111] border-t border-yellow-700/15">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
            BBB Accredited & CAGA Appraiser Certified
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-white/60 text-sm mb-8">
            People love us on BBB, and our appraisers are certified by CAGA.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { name: "Better Business Bureau", desc: "We have an A- Rating with the BBB." },
              { name: "CAGA Certified Appraisers", desc: "We have CAGA Appraisers on staff." },
              { name: "EstateSales.net", desc: "Find us on one of the most visited auction websites." },
              { name: "Proxibid", desc: "Join our auctions on Proxibid marketplace." },
              { name: "LiveAuctioneers", desc: "Discover our auctions on LiveAuctioneers." },
              { name: "Google Reviews", desc: "See what our clients have to say on Google." },
            ].map((cert) => (
              <div key={cert.name} className="card-dark p-4 text-center">
                <h3 className="text-yellow-500 font-bold text-xs mb-1">{cert.name}</h3>
                <p className="text-white/50 text-xs">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Contact Us For A Free No-Obligation Consultation"
        subtitle="Call us or fill out our form and we will come up with an action plan for your liquidation needs!"
      />
    </>
  );
}

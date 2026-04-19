import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Auction Services Kansas City | BB Realty & Auctions",
  description:
    "BB Realty & Auctions offers estate auctions, real estate auctions, vehicle auctions, equipment auctions, and farm auctions in Kansas City, MO and Kansas. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/auction-services/" },
};

const auctionTypes = [
  {
    title: "Estate Sales & Auctions",
    desc: "BB Realty and Auctions specializes in liquidating estates to help our clients can move on to the next chapter in life. Figuring out where to start when liquidating an estate can be very overwhelming. We're one of the best estate sale companies in town and go the extra mile to make the process as easy as possible.",
    href: "/our-services/auction-services/estate-auction",
  },
  {
    title: "Real Estate Auctions",
    desc: "Selling real estate? An auction is one of the fastest and most effective ways to sell your property in Kansas City. Our real estate auctions attract pre-qualified, motivated buyers who compete to purchase your property as-is, often achieving higher sale prices.",
    href: "/our-services/auction-services/real-estate-auction",
  },
  {
    title: "Vehicle Auctions",
    desc: "Whether you have a single vehicle to sell, or an entire collection, an auction is a great way to ensure you get the most value possible through a competitive bidding process. Our certified appraisers evaluate your vehicles and we market auctions across the region.",
    href: "/our-services/auction-services/vehicle-auction",
  },
  {
    title: "Equipment Auctions",
    desc: "Selling used equipment at auction is a great way to attract lots of potential buyers and get the best sale price possible. Our certified appraisers will meet with you to evaluate your inventory and discuss what you'd like to get out of your used equipment.",
    href: "/our-services/auction-services/equipment-auction",
  },
  {
    title: "Farm Auctions",
    desc: "Farm auctions are a great way to sell used equipment to unlock capital to upgrade your machines, or completely liquidate a farm that's been sold. Auctioning farm equipment brings pre-qualified, motivated buyers to you all at once.",
    href: "/our-services/auction-services/farm-auction",
  },
];

export default function AuctionServicesPage() {
  return (
    <>
      <PageBanner
        title="Auction Services"
        subtitle="Live & Online Auction Services Across Kansas City and the Entire Metro"
        breadcrumbs={[{ label: "Our Services", href: "/our-services" }, { label: "Auction Services" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="card-dark p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              BB Realty And Auctions Services
            </h2>
            <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Here at BB Realty & Auctions, one of the top rated auction companies in Kansas City, we have Online and In-Person auctions in Kansas City and throughout the whole metro! We offer an easy and effective way to liquidate your property and possessions in a way that's quick and profitable.
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              Auctions are difficult to pull off by yourself, but with the help of our professional auctioneers in the Kansas City, MO area, it's an absolute breeze for both buyers and sellers!
            </p>
            <div className="flex gap-3 mt-6">
              <Link href="/contact-us" className="btn-gold text-sm">
                Book A Free Consultation
              </Link>
              <a href="tel:8168201124" className="btn-outline-gold text-sm">
                Call (816) 820-1124
              </a>
            </div>
          </div>

          <div className="space-y-6">
            {auctionTypes.map((type, i) => (
              <div key={i} className="card-dark p-7">
                <h2 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>
                  {type.title}
                </h2>
                <p className="text-white/65 text-sm leading-relaxed mb-4">{type.desc}</p>
                <Link href={type.href} className="flex items-center gap-1.5 text-yellow-500 text-sm font-semibold hover:text-yellow-300 transition-colors group">
                  Learn More
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
              BBB Accredited and CAGA Appraiser Certified
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Better Business Bureau — A- Rating",
                "CAGA Certified Appraisers on Staff",
                "Listed on EstateSales.net",
                "Available on Proxibid",
                "On LiveAuctioneers",
                "Verified Google Reviews",
              ].map((cert) => (
                <div key={cert} className="flex items-start gap-2 text-white/65 text-xs">
                  <CheckCircle size={13} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Contact Us For A Free No-Obligation Consultation"
        subtitle="Specializing in estate, farm, and business auctions, we sell homes, commercial assets, farm equipment, and more throughout Kansas City."
      />
    </>
  );
}

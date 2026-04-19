import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Award, Users, Star, Shield, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About BB Realty & Auctions | Kansas City Auction Company",
  description:
    "Learn about BB Realty & Auctions — Kansas City's trusted auction company. 15+ years of experience, CAGA certified appraisers, and over 200 years of combined team experience. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/about-us/" },
};

const whyChooseUs = [
  {
    title: "Experience and Expertise",
    body: "With over 15 years in the business, BB Realty and Auctions is well-equipped to handle even the most complex liquidations. Our full-time staff includes specialists in art, jewelry, and vehicle appraisal. Backed by industry knowledge and a wealth of auction experience, we can provide you with expert advice and service.",
  },
  {
    title: "Integrity and Trust",
    body: "We operate with integrity and prioritize our clients' interests. Our goal is to provide honest, transparent solutions you can depend on. We communicate openly throughout every step of the process and never leave you wondering what comes next.",
  },
  {
    title: "Personalized Service",
    body: "Every client is unique, and we tailor our services to meet specific needs. Whether you are moving, downsizing, or managing an estate, we are here to help. We let you be as involved as you'd like — from the first consultation through sale day.",
  },
];

const credentials = [
  { label: "A- Rating With the BBB", icon: <Shield size={16} /> },
  { label: "CAGA Certified Appraisers on Staff", icon: <Award size={16} /> },
  { label: "Highly Rated on Angie's List", icon: <Star size={16} /> },
  { label: "222+ Google Reviews", icon: <Star size={16} /> },
  { label: "10,000+ Registered Buyers", icon: <Users size={16} /> },
  { label: "Licensed in Missouri & Kansas", icon: <CheckCircle size={16} /> },
];

const services = [
  {
    title: "Auctions",
    body: "We specialize in farm auctions and conduct estate and property auctions. Our team ensures that each item is appraised accurately and marketed effectively.",
    href: "/our-services/auction-services",
  },
  {
    title: "Estate Sales",
    body: "We assist clients in swiftly and efficiently liquidating their estates. Our goal is to empty the home by the end of the sale while maximizing the value of the items sold.",
    href: "/our-services/estate-sales",
  },
  {
    title: "Realty Services",
    body: "We guide our clients through every step of the process, from setting a fair market value to understanding all necessary documents and procedures.",
    href: "/realty",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <PageBanner
        title="About BB Realty & Auctions"
        subtitle="Trusted Auctioneers Serving Missouri & Kansas"
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Main intro */}
          <div className="card-dark p-8">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Trusted Auctioneers Serving Missouri & Kansas
            </h2>
            <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
            <div className="text-white/70 space-y-4 text-sm leading-relaxed">
              <p>
                BB Realty & Auctions is a company that provides auction, estate sale, and realty services in Missouri and Kansas. Our team has over 200 years of combined experience and includes certified appraisers and experienced auctioneers, all dedicated to ensuring your needs are met promptly and professionally.
              </p>
              <p>
                Whether you're moving, liquidating your assets, or selling an estate, you can rely on us for expert guidance and support.
              </p>
              <p>
                At BB Realty and Auctions, we are more than just an auction company. We are your trusted partner in managing and liquidating your assets. Let us help you navigate the process with ease and confidence.
              </p>
            </div>
            <div className="mt-6">
              <Link href="/contact-us" className="btn-gold text-sm">
                Contact Us for a Free Consultation
              </Link>
            </div>
          </div>

          {/* What We Do */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
              What We Do
            </h2>
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              At BB Realty and Auctions, our primary focus is on helping clients in the Kansas City metro area and surrounding regions with their liquidation needs, whether large or small. Among our clients, we are known for our reliability, integrity, and exceptional service. Bargain lovers recognize us as an excellent source of great deals on everything from jewelry to motorhomes.
            </p>
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              We operate our own auction house, providing a convenient and efficient way to connect sellers with buyers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {services.map((s) => (
                <div key={s.title} className="bg-yellow-900/10 border border-yellow-700/20 rounded-lg p-5">
                  <h3 className="text-yellow-500 font-bold text-sm mb-2">{s.title}</h3>
                  <p className="text-white/60 text-xs leading-relaxed mb-3">{s.body}</p>
                  <Link href={s.href} className="flex items-center gap-1 text-yellow-500 text-xs font-semibold hover:text-yellow-300">
                    Learn More <ArrowRight size={10} />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Meet the Owner */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
              Meet The Owner
            </h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-900/40 to-yellow-800/20 border-2 border-yellow-700/40 flex items-center justify-center">
                  <span className="text-5xl font-black text-yellow-600" style={{ fontFamily: "Georgia, serif" }}>
                    MT
                  </span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-2xl mb-1" style={{ fontFamily: "Georgia, serif" }}>
                  Mary Thiessen
                </h3>
                <div className="text-yellow-500 text-sm font-semibold mb-4">Owner, BB Realty & Auctions</div>
                <div className="text-white/70 space-y-3 text-sm leading-relaxed">
                  <p>
                    Mary Thiessen is the owner of BB Realty & Auctions and has worked in the auction and liquidation industry since 2009. A graduate of the All American School of Auctioneering, she is a licensed auctioneer in the state of Missouri with hands-on experience across a wide range of auction and liquidation services.
                  </p>
                  <p>
                    Mary built BB Realty & Auctions with a focus on structure, professionalism, and clear processes. She works closely with families, estates, and businesses to simplify what can often be an overwhelming situation, providing organized solutions for estate liquidations, business liquidations, equipment auctions, and property-related auctions.
                  </p>
                  <p>
                    Known for her direct and practical approach, Mary prioritizes communication, transparency, and follow-through in every sale. She oversees each project from start to finish, ensuring every detail is planned, managed, and executed in a clear and orderly manner.
                  </p>
                  <p>
                    Under her leadership, BB Realty & Auctions has steadily expanded throughout Missouri and the Kansas City area by focusing on consistency, accountability, and doing things the right way for every client.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="card-dark p-8">
            <h2 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>
              Why Choose Us
            </h2>
            <div className="flex flex-wrap gap-3 mb-6">
              {credentials.map((c) => (
                <div key={c.label} className="flex items-center gap-2 bg-yellow-900/15 border border-yellow-700/25 rounded-full px-4 py-1.5 text-yellow-300 text-xs">
                  <span className="text-yellow-500">{c.icon}</span>
                  {c.label}
                </div>
              ))}
            </div>
            <p className="text-white/60 text-sm mb-6">
              Choosing BB Realty and Auctions means partnering with a company that genuinely cares about your needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {whyChooseUs.map((item) => (
                <div key={item.title}>
                  <h3 className="text-yellow-500 font-bold text-sm mb-2">{item.title}</h3>
                  <p className="text-white/60 text-xs leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="We'd Love to Tell You More About Us!"
        subtitle="From estate sales to farm and business auctions, we help Kansas City clients sell belongings, equipment, and properties with ease."
      />
    </>
  );
}

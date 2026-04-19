import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
}

function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  return (
    <div className="card-dark p-6 flex flex-col h-full">
      {icon && (
        <div className="w-12 h-12 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: 'Georgia, serif' }}>
        {title}
      </h3>
      <p className="text-white/60 text-sm leading-relaxed flex-1 mb-4">{description}</p>
      <Link
        href={href}
        className="flex items-center gap-2 text-yellow-500 text-sm font-semibold hover:text-yellow-300 transition-colors group"
      >
        Learn More
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}

const services = [
  {
    title: "Estate Sales & Auctions",
    description:
      "Our mission is to help our clients liquidate estates so they can move on to the next chapter of life. We handle everything from appraisal to final sale. You choose what to sell — we handle the rest.",
    href: "/our-services/estate-sales",
  },
  {
    title: "Real Estate Auctions",
    description:
      "An auction is a very effective way of selling real estate through a competitive bidding process. No endless showings or negotiations — our professional auctioneers handle every detail.",
    href: "/our-services/auction-services/real-estate-auction",
  },
  {
    title: "Vehicle Auctions",
    description:
      "Whether you have a single vehicle or an entire collection, an auction ensures you get maximum value. No tire-kickers, low-ballers, or no-shows — just serious, competitive bidders.",
    href: "/our-services/auction-services/vehicle-auction",
  },
  {
    title: "Equipment Auctions",
    description:
      "Selling used equipment at auction is a great way to attract lots of potential buyers and get the best sale price possible. We market your equipment regionally for maximum exposure.",
    href: "/our-services/auction-services/equipment-auction",
  },
  {
    title: "Farm Auctions",
    description:
      "Farm auctions are a great way to sell used equipment to unlock capital or completely liquidate a farm. Our certified appraisers bring pre-qualified, motivated buyers right to you.",
    href: "/our-services/auction-services/farm-auction",
  },
  {
    title: "Business Liquidation",
    description:
      "We help business owners liquidate inventory, fixtures, equipment, tools, vehicles, and full commercial operations with a strategy built to attract serious buyers and strong bidding activity.",
    href: "/business-liquidation",
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-[#111]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            What We Offer
          </span>
          <h2 className="section-title mb-2">
            Our Estate Auction <span>Company's Services</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/our-services" className="btn-gold">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { Award, Shield, Star, Users } from 'lucide-react';

const partners = [
  {
    name: "National Auction Association",
    desc: "We're honored to be a member of the National Auction Association.",
    href: "https://www.auctioneers.org",
  },
  {
    name: "CAGA Certified Appraisers",
    desc: "We have CAGA Appraisers on staff. We look forward to appraising your items!",
    href: "#",
  },
  {
    name: "EstateSales.net",
    desc: "Find us on one of the most visited auction websites in Kansas City.",
    href: "https://www.estatesales.net",
  },
  {
    name: "AuctionTime",
    desc: "We are partnered with AuctionTime.com. Check out our current inventory.",
    href: "https://www.auctiontime.com",
  },
  {
    name: "LiveAuctioneers",
    desc: "Discover our auctions. We specialize in liquidations in Kansas City. Bid live!",
    href: "https://www.liveauctioneers.com",
  },
  {
    name: "Better Business Bureau",
    desc: "We have an A- Rating with the BBB. Leave us a review to help us get back to A+!",
    href: "https://www.bbb.org",
  },
];

const stats = [
  { value: "15+", label: "Years Experience", icon: <Award size={22} /> },
  { value: "10,000+", label: "Registered Buyers", icon: <Users size={22} /> },
  { value: "222+", label: "5-Star Reviews", icon: <Star size={22} /> },
  { value: "A-", label: "BBB Rating", icon: <Shield size={22} /> },
];

export default function PartnersSection() {
  return (
    <>
      {/* Stats */}
      <section className="py-14 px-4 bg-gradient-to-r from-yellow-950/30 via-yellow-900/20 to-yellow-950/30 border-y border-yellow-700/20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="flex justify-center mb-2 text-yellow-500">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-black text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                {stat.value}
              </div>
              <div className="text-white/50 text-xs uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="section-padding bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Our Certifications & Partners
            </span>
            <h2 className="section-title mb-2">
              Trusted <span>Certifications & Partnerships</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto text-sm mt-2">
              We love being partnered with wonderful companies that empower us to be your go-to estate auction company in KC.
            </p>
            <div className="gold-divider mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {partners.map((p, i) => (
              <a
                key={i}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-dark p-5 block"
              >
                <div className="w-8 h-8 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 mb-3">
                  <Award size={16} />
                </div>
                <h3 className="text-white font-bold text-sm mb-1.5">{p.name}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{p.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

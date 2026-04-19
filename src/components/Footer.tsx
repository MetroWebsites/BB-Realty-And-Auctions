'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowRight, ExternalLink } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Current Sales', href: '/current-sales' },
  { label: 'Past Results', href: '/results' },
  { label: 'Auction Services', href: '/our-services/auction-services' },
  { label: 'Estate Sales', href: '/our-services/estate-sales' },
  { label: 'Business Liquidation', href: '/business-liquidation' },
  { label: 'Farm Liquidation', href: '/farm-liquidation-services' },
  { label: 'Realty', href: '/realty' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact Us', href: '/contact-us' },
];

const serviceLinks = [
  { label: 'Estate Auction', href: '/our-services/auction-services/estate-auction' },
  { label: 'Real Estate Auction', href: '/our-services/auction-services/real-estate-auction' },
  { label: 'Vehicle Auction', href: '/our-services/auction-services/vehicle-auction' },
  { label: 'Equipment Auction', href: '/our-services/auction-services/equipment-auction' },
  { label: 'Farm Auction', href: '/our-services/auction-services/farm-auction' },
  { label: 'Consignment Sales', href: '/our-services/consignment-sales' },
  { label: 'Auction Rules', href: '/auction-rules-and-terms' },
  { label: 'Privacy Policy', href: '/privacy-policy-2' },
];

const locations = [
  'Kansas City, MO', 'Overland Park, KS', 'Independence, MO',
  'Liberty, MO', 'Olathe, KS', "Lee's Summit, MO",
  'Blue Springs, MO', 'Shawnee, KS', 'Leawood, KS',
  'Lenexa, KS', 'Smithville, MO', 'Prairie Village, KS',
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-yellow-700/20">
      {/* CTA Strip */}
      <div className="bg-gradient-to-r from-yellow-900/30 via-yellow-800/20 to-yellow-900/30 border-b border-yellow-700/20 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h3 className="text-white font-bold text-xl mb-1" style={{ fontFamily: 'Georgia, serif' }}>
              Ready to Sell? Get a Free Consultation
            </h3>
            <p className="text-white/60 text-sm">
              Licensed, Bonded & Insured — Serving Kansas City Metro & Surrounding Areas
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:8168201124" className="btn-gold whitespace-nowrap">
              <Phone size={15} />
              (816) 820-1124
            </a>
            <Link href="/contact-us" className="btn-outline-gold whitespace-nowrap">
              Free Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div>
          <Link href="/" className="flex items-center gap-3 mb-5 group">
            <div className="relative w-14 h-14 flex-shrink-0">
              <Image
                src="/images/logo.svg"
                alt="BB Realty & Auctions"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-white font-bold text-base" style={{ fontFamily: 'Georgia, serif' }}>
                BB Realty & Auctions
              </div>
              <div className="text-yellow-500 text-xs">Kansas City's Auction Experts</div>
            </div>
          </Link>
          <p className="text-white/55 text-sm leading-relaxed mb-5">
            Licensed, Bonded, and Insured Auction Company serving Kansas City, Eastern Kansas, and Western Missouri with trusted Business, Farm, and Estate Auctions.
          </p>
          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/busybeeverauctions"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-yellow-900/20 border border-yellow-700/30 rounded flex items-center justify-center text-yellow-500 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a
              href="https://www.instagram.com/busybeeverauctions"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-yellow-900/20 border border-yellow-700/30 rounded flex items-center justify-center text-yellow-500 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a
              href="https://twitter.com/busybeeverauctions"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-yellow-900/20 border border-yellow-700/30 rounded flex items-center justify-center text-yellow-500 hover:bg-sky-600 hover:text-white hover:border-sky-600 transition-all"
              aria-label="X (Twitter)"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-yellow-500 font-bold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/55 hover:text-yellow-400 text-sm flex items-center gap-1.5 transition-colors group"
                >
                  <ArrowRight size={11} className="text-yellow-700 group-hover:text-yellow-400 transition-colors" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-yellow-500 font-bold text-sm uppercase tracking-widest mb-5">Our Services</h4>
          <ul className="space-y-2">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/55 hover:text-yellow-400 text-sm flex items-center gap-1.5 transition-colors group"
                >
                  <ArrowRight size={11} className="text-yellow-700 group-hover:text-yellow-400 transition-colors" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-yellow-500 font-bold text-sm uppercase tracking-widest mb-5">Contact Info</h4>
          <ul className="space-y-4">
            <li>
              <a href="tel:8168201124" className="flex items-start gap-3 text-white/55 hover:text-yellow-400 transition-colors group">
                <Phone size={16} className="mt-0.5 text-yellow-600 group-hover:text-yellow-400 flex-shrink-0" />
                <span className="text-sm">(816) 820-1124</span>
              </a>
            </li>
            <li>
              <a href="mailto:bbrealtyandauctionsllc@gmail.com" className="flex items-start gap-3 text-white/55 hover:text-yellow-400 transition-colors group">
                <Mail size={16} className="mt-0.5 text-yellow-600 group-hover:text-yellow-400 flex-shrink-0" />
                <span className="text-sm break-all">bbrealtyandauctionsllc@gmail.com</span>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-white/55">
                <MapPin size={16} className="mt-0.5 text-yellow-600 flex-shrink-0" />
                <div className="text-sm space-y-1">
                  <div>23208 East US 24 HWY - Building 6</div>
                  <div>Independence, MO 64056</div>
                </div>
              </div>
            </li>
            <li>
              <div className="flex items-start gap-3 text-white/55">
                <MapPin size={16} className="mt-0.5 text-yellow-600 flex-shrink-0" />
                <div className="text-sm space-y-1">
                  <div>8101 College Blvd Suite 100</div>
                  <div>Overland Park, KS 66210</div>
                </div>
              </div>
            </li>
            <li>
              <div className="flex items-start gap-3 text-white/55">
                <MapPin size={16} className="mt-0.5 text-yellow-600 flex-shrink-0" />
                <div className="text-sm space-y-1">
                  <div>3809 NW 73 St</div>
                  <div>Kansas City, MO 64151</div>
                </div>
              </div>
            </li>
          </ul>

          {/* Sign Up */}
          <div className="mt-6">
            <h5 className="text-white text-sm font-semibold mb-2">Sign Up For Sale Alerts!</h5>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 text-sm py-2 px-3"
                style={{ background: '#1a1a1a', border: '1px solid rgba(200,168,75,0.3)', color: '#fff', borderRadius: '4px' }}
              />
              <button type="submit" className="btn-gold py-2 px-3 text-xs">Go</button>
            </form>
          </div>
        </div>
      </div>

      {/* Locations bar */}
      <div className="border-t border-yellow-700/10 py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-white/40 text-xs text-center mb-3 uppercase tracking-wider">Areas We Serve</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {locations.map((loc) => (
              <span key={loc} className="text-white/35 text-xs">{loc}</span>
            ))}
            <span className="text-white/35 text-xs">& Many More</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-yellow-700/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/30">
          <span>Copyright © 2026 – BB Realty and Auctions LLC. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/auction-rules-and-terms" className="hover:text-yellow-500 transition-colors">Rules & Terms</Link>
            <Link href="/privacy-policy-2" className="hover:text-yellow-500 transition-colors">Privacy Policy</Link>
            <a href="/sitemap.xml" className="hover:text-yellow-500 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ChevronDown, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/our-services',
    children: [
      { label: 'Auction Services', href: '/our-services/auction-services' },
      { label: 'Estate Sales', href: '/our-services/estate-sales' },
      { label: 'Consignment Sales', href: '/our-services/consignment-sales' },
      { label: 'Estate Auction', href: '/our-services/auction-services/estate-auction' },
      { label: 'Real Estate Auction', href: '/our-services/auction-services/real-estate-auction' },
      { label: 'Vehicle Auction', href: '/our-services/auction-services/vehicle-auction' },
      { label: 'Equipment Auction', href: '/our-services/auction-services/equipment-auction' },
      { label: 'Farm Auction', href: '/our-services/auction-services/farm-auction' },
    ],
  },
  { label: 'Current Sales', href: '/current-sales' },
  { label: 'Results', href: '/results' },
  { label: 'Realty', href: '/realty' },
  {
    label: 'Liquidation',
    href: '/business-liquidation',
    children: [
      { label: 'Business Liquidation', href: '/business-liquidation' },
      { label: 'Farm Liquidation', href: '/farm-liquidation-services' },
      { label: 'Estate Liquidation', href: '/estate-liquidation-services' },
    ],
  },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact', href: '/contact-us' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-black-medium border-b border-yellow-700/20 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <div className="flex items-center gap-6 text-white/60">
            <a href="tel:8168201124" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Phone size={13} />
              <span>(816) 820-1124</span>
            </a>
            <a href="mailto:bbrealtyandauctionsllc@gmail.com" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Mail size={13} />
              <span>bbrealtyandauctionsllc@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-white/50 text-xs">
            <span>Licensed · Bonded · Insured</span>
            <span className="text-yellow-600">|</span>
            <span>Missouri & Kansas Auctioneers</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/98 shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-md'
            : 'bg-black/95 backdrop-blur-sm'
        } border-b border-yellow-700/20`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-16 h-16 flex-shrink-0">
              <Image
                src="/images/logo.svg"
                alt="BB Realty & Auctions Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-lg leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                BB Realty & Auctions
              </div>
              <div className="text-yellow-500 text-xs font-medium tracking-wider uppercase">
                Kansas City's Auction Experts
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/80 hover:text-yellow-400 transition-colors rounded"
                >
                  {item.label}
                  {item.children && <ChevronDown size={13} className="mt-0.5" />}
                </Link>

                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-[#111] border border-yellow-700/30 rounded-lg shadow-2xl overflow-hidden z-50 animate-slide-down">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-white/75 hover:text-yellow-400 hover:bg-yellow-900/20 transition-colors border-b border-white/5 last:border-0"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:8168201124"
              className="hidden md:flex items-center gap-2 btn-gold text-xs py-2.5 px-4"
            >
              <Phone size={14} />
              Call Now
            </a>
            <button
              className="lg:hidden text-white/80 hover:text-yellow-400 p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#111] border-t border-yellow-700/20 max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              <a href="tel:8168201124" className="flex items-center gap-2 text-yellow-400 font-bold text-base mb-4">
                <Phone size={16} />
                (816) 820-1124
              </a>
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="block py-2.5 px-3 text-white/80 hover:text-yellow-400 font-medium border-b border-white/5"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 border-l border-yellow-700/20 ml-3 mt-1 mb-2 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block py-2 text-sm text-white/60 hover:text-yellow-400"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}

import Link from 'next/link';
import { Phone } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  btnLabel?: string;
  btnHref?: string;
  showPhone?: boolean;
}

export default function CTASection({
  title = "Ready to Sell? Get a Free Consultation",
  subtitle = "Call or fill out our form for a free consultation. We'll come up with an action plan for your liquidation needs!",
  btnLabel = "Get Free Consultation",
  btnHref = "/contact-us",
  showPhone = true,
}: CTASectionProps) {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-[#0f0f0f] via-[#111] to-[#0f0f0f] border-t border-yellow-700/15">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-block bg-yellow-900/20 border border-yellow-700/30 rounded-full px-4 py-1 text-yellow-500 text-xs font-semibold uppercase tracking-widest mb-4">
          Free Consultation
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
          {title}
        </h2>
        <div className="gold-divider mx-auto mb-5" />
        <p className="text-white/60 text-base mb-8 leading-relaxed">{subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={btnHref} className="btn-gold text-sm">
            {btnLabel}
          </Link>
          {showPhone && (
            <a href="tel:8168201124" className="btn-outline-gold text-sm">
              <Phone size={15} />
              (816) 820-1124
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

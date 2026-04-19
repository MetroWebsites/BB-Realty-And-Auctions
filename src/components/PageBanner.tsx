import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  bgImage?: string;
}

export default function PageBanner({ title, subtitle, breadcrumbs, bgImage }: PageBannerProps) {
  return (
    <section
      className="relative py-16 px-4 overflow-hidden"
      style={{
        background: bgImage
          ? `linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.7)), url(${bgImage}) center/cover no-repeat`
          : 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)',
      }}
    >
      {/* Decorative gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-600 to-transparent opacity-40" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-yellow-800/30 to-transparent" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center justify-center gap-1.5 text-sm text-white/40 mb-4 flex-wrap">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={13} className="text-yellow-700/50" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-yellow-400 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/60">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <h1
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {title}
        </h1>

        {subtitle && (
          <p className="text-white/65 text-base md:text-lg max-w-2xl mx-auto mt-2">{subtitle}</p>
        )}

        <div className="gold-divider mt-5" />
      </div>
    </section>
  );
}

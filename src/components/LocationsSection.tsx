import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';

const locationGroups = [
  {
    region: "Kansas City Core",
    locations: [
      { name: "Kansas City, MO", href: "/kansas-city-auction-company" },
      { name: "Independence, MO", href: "/independence-mo" },
      { name: "Raytown, MO", href: "/raytown-mo" },
      { name: "Overland Park, KS", href: "/overland-park-ks" },
    ],
  },
  {
    region: "NW KC Metro",
    locations: [
      { name: "Liberty, MO", href: "/liberty-mo" },
      { name: "Smithville, MO", href: "/smithville-mo" },
      { name: "Platte City, MO", href: "/platte-city-mo" },
      { name: "Parkville, MO", href: "/parkville-mo" },
    ],
  },
  {
    region: "Eastern KC / MO",
    locations: [
      { name: "Blue Springs, MO", href: "/blue-springs-mo" },
      { name: "Grain Valley, MO", href: "/grain-valley-mo" },
      { name: "Lee's Summit, MO", href: "/lees-summit-mo" },
      { name: "Excelsior Springs, MO", href: "/excelsior-springs-mo" },
    ],
  },
  {
    region: "Johnson County, KS",
    locations: [
      { name: "Olathe, KS", href: "/olathe-ks" },
      { name: "Lenexa, KS", href: "/lenexa-ks" },
      { name: "Shawnee, KS", href: "/shawnee-ks" },
      { name: "Leawood, KS", href: "/leawood-ks" },
    ],
  },
];

export default function LocationsSection() {
  return (
    <section className="section-padding bg-[#111]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            Service Areas
          </span>
          <h2 className="section-title mb-2">
            Select Your City <span>For a Free Quote</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {locationGroups.map((group, i) => (
            <div key={i} className="card-dark p-5">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={14} className="text-yellow-500" />
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider">{group.region}</h3>
              </div>
              <ul className="space-y-2">
                {group.locations.map((loc) => (
                  <li key={loc.href}>
                    <Link
                      href={loc.href}
                      className="flex items-center gap-1.5 text-white/65 hover:text-yellow-400 text-sm transition-colors group"
                    >
                      <ArrowRight size={11} className="text-yellow-700 group-hover:text-yellow-400" />
                      {loc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/40 text-sm mb-4">
            We serve the entire Kansas City Metro and surrounding areas in Missouri and Kansas.
          </p>
          <Link href="/kansas-city-auction-company" className="btn-outline-gold text-sm">
            View All Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}

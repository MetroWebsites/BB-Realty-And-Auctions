#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const locations = [
  { city: "Liberty", state: "MO", slug: "liberty-mo" },
  { city: "Smithville", state: "MO", slug: "smithville-mo" },
  { city: "Platte City", state: "MO", slug: "platte-city-mo" },
  { city: "Parkville", state: "MO", slug: "parkville-mo" },
  { city: "Blue Springs", state: "MO", slug: "blue-springs-mo" },
  { city: "Grain Valley", state: "MO", slug: "grain-valley-mo" },
  { city: "Lee's Summit", state: "MO", slug: "lees-summit-mo" },
  { city: "Lenexa", state: "KS", slug: "lenexa-ks" },
  { city: "Olathe", state: "KS", slug: "olathe-ks" },
  { city: "Overland Park", state: "KS", slug: "overland-park-ks" },
  { city: "St. Joseph", state: "MO", slug: "st-joseph-mo" },
  { city: "Lansing", state: "KS", slug: "lansing-ks" },
  { city: "Lawrence", state: "KS", slug: "lawrence-ks" },
  { city: "Louisburg", state: "KS", slug: "louisburg-ks" },
  { city: "Prairie Village", state: "KS", slug: "prairie-village-ks" },
  { city: "Shawnee", state: "KS", slug: "shawnee-ks" },
  { city: "Ottawa", state: "KS", slug: "ottawa-ks" },
  { city: "Leawood", state: "KS", slug: "leawood-ks" },
  { city: "Atchison", state: "KS", slug: "atchison-ks" },
  { city: "Gardner", state: "KS", slug: "gardner-ks" },
  { city: "Paola", state: "KS", slug: "paola-ks" },
  { city: "Bonner Springs", state: "KS", slug: "bonner-springs-ks" },
  { city: "Cleveland", state: "MO", slug: "cleveland-mo" },
  { city: "Merriam", state: "KS", slug: "merriam-ks" },
  { city: "Independence", state: "MO", slug: "independence-mo" },
  { city: "Odessa", state: "MO", slug: "odessa-mo" },
  { city: "Raytown", state: "MO", slug: "raytown-mo" },
  { city: "Pleasant Hill", state: "MO", slug: "pleasant-hill-mo" },
  { city: "Harrisonville", state: "MO", slug: "harrisonville-mo" },
  { city: "Holden", state: "MO", slug: "holden-mo" },
  { city: "Lone Jack", state: "MO", slug: "lone-jack-mo" },
  { city: "Greenwood", state: "MO", slug: "greenwood-mo" },
  { city: "Excelsior Springs", state: "MO", slug: "excelsior-springs-mo" },
  { city: "Buckner", state: "MO", slug: "buckner-mo" },
  { city: "Richmond", state: "MO", slug: "richmond-mo" },
  { city: "Holt", state: "MO", slug: "holt-mo" },
  { city: "Orrick", state: "MO", slug: "orrick-mo" },
];

const metroPages = [
  { name: "NW KC Metro", slug: "nw-kc-metro", region: "Northwest Kansas City Metro" },
  { name: "SW KC Metro", slug: "sw-kc-metro", region: "Southwest Kansas City Metro" },
  { name: "NE KC Metro", slug: "ne-kc-metro", region: "Northeast Kansas City Metro" },
  { name: "SE KC Metro", slug: "se-kc-metro", region: "Southeast Kansas City Metro" },
];

// Generate regular location pages
locations.forEach(({ city, state, slug }) => {
  const dir = path.join('/home/user/webapp/src/app', slug);
  fs.mkdirSync(dir, { recursive: true });
  
  const content = `import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "${city}",
  state: "${state}",
  slug: "${slug}",
});

export default function Page() {
  return (
    <LocationPage
      cityName="${city}"
      state="${state}"
      slug="${slug}"
    />
  );
}
`;
  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
  console.log(`Created: ${slug}/page.tsx`);
});

// Generate metro area pages
metroPages.forEach(({ name, slug, region }) => {
  const dir = path.join('/home/user/webapp/src/app', slug);
  fs.mkdirSync(dir, { recursive: true });
  
  const content = `import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "${name}",
  state: "Area",
  slug: "${slug}",
  metaDescription: "BB Realty & Auctions provides professional auction and liquidation services throughout the ${region}. Estate auctions, farm auctions, vehicle auctions & business liquidations. Call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="${name}"
      state="Area"
      slug="${slug}"
      intro="If you're in the ${region} and need a professional, reliable way to sell property or business assets, our team is here to help. As a trusted Kansas City auction company, we specialize in everything from estate sales and farm auctions to online auctions and business liquidations throughout this region."
    />
  );
}
`;
  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
  console.log(`Created: ${slug}/page.tsx`);
});

console.log('Done! Generated', locations.length + metroPages.length, 'location pages.');

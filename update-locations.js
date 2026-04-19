const fs = require('fs');
const path = require('path');

const locationData = [
  {
    file: 'liberty-mo',
    cityName: 'Liberty',
    state: 'MO',
    intro: "Liberty, MO is one of the Kansas City metro's most vibrant communities, and BB Realty & Auctions is proud to serve it with professional auction and liquidation services. Whether you're managing a family estate, selling farm equipment, or liquidating a business, our licensed auctioneers and certified appraisers deliver results you can count on.",
    specialty: "Liberty has a strong agricultural heritage and is surrounded by farms and rural properties. Our team has experience with both residential estate sales and rural farm auctions in the Clay County area, giving us unique insight into what buyers in this market are looking for.",
    nearbyAreas: ["Kearney, MO", "Smithville, MO", "Excelsior Springs, MO", "Holt, MO", "Kansas City, MO", "North Kansas City, MO", "Gladstone, MO", "Platte City, MO"],
  },
  {
    file: 'smithville-mo',
    cityName: 'Smithville',
    state: 'MO',
    intro: "Smithville, MO sits just north of Liberty in Clay County — a growing community surrounded by farms, lakes, and established neighborhoods. BB Realty & Auctions provides full-service auction and liquidation services for Smithville residents and businesses, handling everything from estate auctions to farm equipment sales.",
    specialty: "The Smithville Lake area attracts both rural and suburban property owners, and our auctions reflect that mix — from antique farm equipment and tools to modern household estates. We've conducted multiple successful auctions in the Smithville area and know how to connect sellers with the right buyers.",
    nearbyAreas: ["Liberty, MO", "Kearney, MO", "Platte City, MO", "Holt, MO", "Excelsior Springs, MO", "Gladstone, MO", "Kansas City, MO"],
  },
  {
    file: 'platte-city-mo',
    cityName: 'Platte City',
    state: 'MO',
    intro: "Platte City is the county seat of Platte County, MO — a growing area northwest of Kansas City with a mix of residential neighborhoods and agricultural land. BB Realty & Auctions serves Platte City with professional estate auctions, farm auctions, vehicle sales, and business liquidations.",
    specialty: "Platte County has seen significant growth in recent years, and we serve both longtime area residents managing family estates and newer residents who need efficient liquidation services. Our knowledge of the local market ensures accurate valuations and strong buyer turnout.",
    nearbyAreas: ["Parkville, MO", "Riverside, MO", "Smithville, MO", "Liberty, MO", "Kansas City, MO", "Leavenworth, KS", "Lansing, KS"],
  },
  {
    file: 'parkville-mo',
    cityName: 'Parkville',
    state: 'MO',
    intro: "Parkville, MO — known for its charming downtown, Park University, and beautiful Missouri River views — is a community with strong character and distinctive character. BB Realty & Auctions serves Parkville and Platte County with full-service estate auctions, business liquidations, and specialty item sales.",
    specialty: "Parkville's mix of historic properties and modern homes often yields estate sales rich with antiques, collectibles, and quality home furnishings. Our certified appraisers are experienced in identifying high-value items that might be overlooked without professional assessment.",
    nearbyAreas: ["Platte City, MO", "Kansas City, MO", "North Kansas City, MO", "Riverside, MO", "Weston, MO", "Leavenworth, KS"],
  },
  {
    file: 'blue-springs-mo',
    cityName: 'Blue Springs',
    state: 'MO',
    intro: "Blue Springs, MO is a thriving Kansas City suburb in Jackson County — home to over 50,000 residents and a strong community spirit. BB Realty & Auctions provides professional auction and liquidation services for Blue Springs families and businesses.",
    specialty: "Blue Springs has a strong mix of residential estates and established businesses. Our experience in Jackson County gives us unique insight into the Blue Springs market, helping sellers connect with buyers who are actively looking in this area.",
    nearbyAreas: ["Independence, MO", "Lee's Summit, MO", "Grain Valley, MO", "Buckner, MO", "Raytown, MO", "Kansas City, MO"],
  },
  {
    file: 'grain-valley-mo',
    cityName: 'Grain Valley',
    state: 'MO',
    intro: "Grain Valley, MO — one of eastern Jackson County's fastest-growing communities — is a blend of small-town character and modern suburban development. BB Realty & Auctions serves Grain Valley with professional estate sales, farm auctions, and business liquidation services.",
    nearbyAreas: ["Blue Springs, MO", "Independence, MO", "Odessa, MO", "Buckner, MO", "Lee's Summit, MO"],
  },
  {
    file: 'lees-summit-mo',
    cityName: "Lee's Summit",
    state: 'MO',
    intro: "Lee's Summit is one of Kansas City's most prosperous suburbs, with a strong economy, excellent schools, and thriving community. BB Realty & Auctions provides professional estate auctions, business liquidations, and vehicle sales for Lee's Summit residents and businesses.",
    specialty: "The high-income demographics in Lee's Summit often mean estate sales with quality furnishings, art, jewelry, and collectibles that command strong auction prices. Our certified appraisers ensure these items receive the attention and proper valuation they deserve.",
    nearbyAreas: ["Blue Springs, MO", "Independence, MO", "Raytown, MO", "Greenwood, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Kansas City, MO"],
  },
  {
    file: 'lenexa-ks',
    cityName: 'Lenexa',
    state: 'KS',
    intro: "Lenexa, KS is a thriving Johnson County city with a strong business community, excellent neighborhoods, and convenient access to the entire Kansas City metro. BB Realty & Auctions has extensive experience conducting auctions in Lenexa and throughout Johnson County.",
    specialty: "Lenexa's growing business community creates frequent opportunities for business liquidations, equipment sales, and commercial asset auctions. We've hosted multiple successful online auctions serving Lenexa buyers and sellers.",
    nearbyAreas: ["Overland Park, KS", "Shawnee, KS", "Olathe, KS", "Merriam, KS", "Prairie Village, KS", "Kansas City, KS"],
  },
  {
    file: 'olathe-ks',
    cityName: 'Olathe',
    state: 'KS',
    intro: "Olathe — the county seat of Johnson County, KS — is one of the fastest-growing cities in the Kansas City metro. BB Realty & Auctions serves Olathe with professional estate auctions, farm auctions, vehicle auctions, and business liquidations.",
    specialty: "As the county seat, Olathe has a diverse mix of residential, commercial, and light industrial properties. Our team has experience in all these asset types and can manage auctions of virtually any scale in the Olathe area.",
    nearbyAreas: ["Overland Park, KS", "Lenexa, KS", "Shawnee, KS", "Gardner, KS", "Edgerton, KS", "Merriam, KS", "Kansas City, KS"],
  },
  {
    file: 'leawood-ks',
    cityName: 'Leawood',
    state: 'KS',
    intro: "Leawood, KS is one of the wealthiest communities in the Kansas City metro — an affluent suburb in Johnson County with beautiful homes, established neighborhoods, and discerning buyers. BB Realty & Auctions provides premium estate auction services for Leawood clients.",
    specialty: "Leawood estates often feature high-quality antiques, jewelry, artwork, designer furnishings, and collectibles. Our CAGA-certified appraisers specialize in accurately valuing premium items to ensure Leawood sellers receive maximum value at auction.",
    nearbyAreas: ["Prairie Village, KS", "Overland Park, KS", "Shawnee Mission, KS", "Mission Hills, KS", "Stilwell, KS", "Lenexa, KS"],
  },
  {
    file: 'shawnee-ks',
    cityName: 'Shawnee',
    state: 'KS',
    intro: "Shawnee, KS is a large, established Johnson County suburb with a diverse mix of long-time residents, growing families, and active businesses. BB Realty & Auctions serves Shawnee with professional estate auctions, business liquidations, and vehicle sales.",
    nearbyAreas: ["Lenexa, KS", "Overland Park, KS", "Merriam, KS", "Olathe, KS", "Kansas City, KS", "Prairie Village, KS"],
  },
  {
    file: 'prairie-village-ks',
    cityName: 'Prairie Village',
    state: 'KS',
    intro: "Prairie Village is one of Johnson County's most established and beloved communities — known for its tree-lined streets, strong sense of community, and long-time residents. BB Realty & Auctions provides professional estate auctions for Prairie Village families and businesses.",
    specialty: "Prairie Village estates frequently include mid-century antiques, collectibles, and quality household furnishings accumulated over decades. Our team has extensive experience valuing and selling items from established Prairie Village homes.",
    nearbyAreas: ["Leawood, KS", "Overland Park, KS", "Shawnee Mission, KS", "Mission Hills, KS", "Merriam, KS"],
  },
  {
    file: 'raytown-mo',
    cityName: 'Raytown',
    state: 'MO',
    intro: "Raytown, MO is a southeastern Kansas City suburb with deep roots and a strong sense of community. BB Realty & Auctions has conducted multiple successful auctions in Raytown and serves the area with professional estate auctions, picker sales, and business liquidations.",
    specialty: "Raytown is known for its treasure-hunt-style picker sales and established estate auctions. Our most recent Raytown picker sale attracted hundreds of bidders looking for tools, antiques, collectibles, and household goods. We know this market well.",
    nearbyAreas: ["Independence, MO", "Lee's Summit, MO", "Blue Springs, MO", "Grandview, MO", "Kansas City, MO"],
  },
  {
    file: 'st-joseph-mo',
    cityName: 'St. Joseph',
    state: 'MO',
    intro: "St. Joseph, MO — located in northwest Missouri — has a rich history and a strong agricultural tradition. BB Realty & Auctions serves St. Joseph and Buchanan County with professional estate auctions, farm auctions, business liquidations, and equipment sales.",
    specialty: "The St. Joseph area is rich with farm estates, historical antiques, and agricultural equipment. Our team has experience conducting auctions in rural northwest Missouri and understands what buyers in this region are looking for.",
    nearbyAreas: ["Atchison, KS", "Leavenworth, KS", "Kansas City, MO", "Liberty, MO", "Excelsior Springs, MO", "Cameron, MO"],
  },
  {
    file: 'lawrence-ks',
    cityName: 'Lawrence',
    state: 'KS',
    intro: "Lawrence, KS — home to the University of Kansas — is a vibrant city with a unique mix of academic, agricultural, and arts culture. BB Realty & Auctions serves Lawrence and Douglas County with professional estate auctions, business liquidations, and farm equipment sales.",
    nearbyAreas: ["Topeka, KS", "Olathe, KS", "Ottawa, KS", "Eudora, KS", "Lecompton, KS", "Kansas City, KS"],
  },
  {
    file: 'louisburg-ks',
    cityName: 'Louisburg',
    state: 'KS',
    intro: "Louisburg, KS is a charming small city in Miami County, KS — surrounded by farms and rural properties. BB Realty & Auctions has conducted successful estate auctions in Louisburg and serves the area with professional farm auctions, estate sales, and liquidation services.",
    specialty: "The Louisburg area has strong agricultural roots, and our farm auction expertise is well-matched for Miami County clients. We've helped Louisburg-area families liquidate both residential estates and rural farm operations.",
    nearbyAreas: ["Paola, KS", "Olathe, KS", "Overland Park, KS", "Spring Hill, KS", "Ottawa, KS", "Osawatomie, KS"],
  },
  {
    file: 'lansing-ks',
    cityName: 'Lansing',
    state: 'KS',
    intro: "Lansing, KS is a growing community in Leavenworth County, just across the Missouri River from the Kansas City metro. BB Realty & Auctions serves Lansing and Leavenworth County with professional estate auctions, vehicle sales, and business liquidations.",
    nearbyAreas: ["Leavenworth, KS", "Bonner Springs, KS", "Atchison, KS", "Kansas City, KS", "Kansas City, MO"],
  },
  {
    file: 'harrisonville-mo',
    cityName: 'Harrisonville',
    state: 'MO',
    intro: "Harrisonville — the county seat of Cass County, MO — sits just south of the Kansas City metro, surrounded by farmland and rural properties. BB Realty & Auctions serves Harrisonville and Cass County with farm auctions, estate liquidations, and business sales.",
    specialty: "Cass County has a strong agricultural identity, and our team regularly conducts farm and estate auctions in the Harrisonville area. Whether you're selling farm equipment, a residential estate, or a rural property, we understand the Cass County market.",
    nearbyAreas: ["Pleasant Hill, MO", "Peculiar, MO", "Belton, MO", "Raymore, MO", "Grandview, MO", "Lee's Summit, MO"],
  },
  {
    file: 'odessa-mo',
    cityName: 'Odessa',
    state: 'MO',
    intro: "Odessa, MO is a growing city in Lafayette County, east of the Kansas City metro. BB Realty & Auctions serves Odessa with estate auctions, farm sales, and business liquidations — connecting local sellers with buyers across the broader Kansas City region.",
    nearbyAreas: ["Independence, MO", "Grain Valley, MO", "Blue Springs, MO", "Buckner, MO", "Lexington, MO"],
  },
  {
    file: 'pleasant-hill-mo',
    cityName: 'Pleasant Hill',
    state: 'MO',
    intro: "Pleasant Hill, MO sits in Cass County just south of Lee's Summit, offering a small-town atmosphere with close proximity to the Kansas City metro. BB Realty & Auctions serves Pleasant Hill with estate auctions, farm equipment sales, and business liquidations.",
    nearbyAreas: ["Lee's Summit, MO", "Harrisonville, MO", "Lone Jack, MO", "Raymore, MO", "Kansas City, MO"],
  },
  {
    file: 'ottawa-ks',
    cityName: 'Ottawa',
    state: 'KS',
    intro: "Ottawa — the county seat of Franklin County, KS — is a historic city with strong agricultural roots and a vibrant community. BB Realty & Auctions serves Ottawa and Franklin County with farm auctions, estate sales, and business liquidations.",
    nearbyAreas: ["Paola, KS", "Osawatomie, KS", "Louisburg, KS", "Lawrence, KS", "Topeka, KS"],
  },
  {
    file: 'atchison-ks',
    cityName: 'Atchison',
    state: 'KS',
    intro: "Atchison, KS — birthplace of Amelia Earhart and home to Benedictine College — is a historic city on the Missouri River. BB Realty & Auctions serves Atchison and Atchison County with estate auctions, farm equipment sales, and antique liquidations.",
    specialty: "Atchison's deep historical roots often produce estate auctions rich with antiques, collectibles, and historic items. Our certified appraisers have experience identifying and properly valuing historically significant items.",
    nearbyAreas: ["Leavenworth, KS", "Lansing, KS", "St. Joseph, MO", "Hiawatha, KS"],
  },
  {
    file: 'gardner-ks',
    cityName: 'Gardner',
    state: 'KS',
    intro: "Gardner, KS is one of Johnson County's fastest-growing cities, located along the I-35 corridor southwest of Kansas City. BB Realty & Auctions serves Gardner and surrounding communities with estate auctions, business liquidations, and vehicle sales.",
    nearbyAreas: ["Olathe, KS", "Spring Hill, KS", "Edgerton, KS", "Overland Park, KS", "Louisburg, KS"],
  },
  {
    file: 'paola-ks',
    cityName: 'Paola',
    state: 'KS',
    intro: "Paola — the county seat of Miami County, KS — is a charming small city surrounded by farmland and rural properties. BB Realty & Auctions serves Paola and Miami County with farm auctions, estate sales, and business liquidations.",
    nearbyAreas: ["Osawatomie, KS", "Louisburg, KS", "Ottawa, KS", "Olathe, KS", "Spring Hill, KS"],
  },
  {
    file: 'bonner-springs-ks',
    cityName: 'Bonner Springs',
    state: 'KS',
    intro: "Bonner Springs, KS — located in Wyandotte County along the Kansas River — is a community rich with history and character. BB Realty & Auctions serves Bonner Springs with estate auctions, antique sales, and business liquidations.",
    nearbyAreas: ["Leavenworth, KS", "Lansing, KS", "Kansas City, KS", "Merriam, KS", "Kansas City, MO"],
  },
  {
    file: 'cleveland-mo',
    cityName: 'Cleveland',
    state: 'MO',
    intro: "Cleveland, MO — located in Cass County — is a small community surrounded by farmland and rural properties. BB Realty & Auctions serves Cleveland and the surrounding Cass County area with farm auctions and estate sales.",
    nearbyAreas: ["Harrisonville, MO", "Peculiar, MO", "Belton, MO", "Raymore, MO", "Kansas City, MO"],
  },
  {
    file: 'merriam-ks',
    cityName: 'Merriam',
    state: 'KS',
    intro: "Merriam, KS is a centrally located Johnson County city — just a short drive from Kansas City, Overland Park, and Shawnee. BB Realty & Auctions serves Merriam with professional estate auctions, business liquidations, and vehicle sales.",
    nearbyAreas: ["Shawnee, KS", "Prairie Village, KS", "Overland Park, KS", "Lenexa, KS", "Mission, KS"],
  },
  {
    file: 'holden-mo',
    cityName: 'Holden',
    state: 'MO',
    intro: "Holden, MO — located in Johnson County, MO, east of Kansas City — is a small community surrounded by farm country. BB Realty & Auctions serves Holden and Johnson County, MO with farm auctions, estate sales, and equipment liquidations.",
    nearbyAreas: ["Warrensburg, MO", "Harrisonville, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Lee's Summit, MO"],
  },
  {
    file: 'lone-jack-mo',
    cityName: 'Lone Jack',
    state: 'MO',
    intro: "Lone Jack, MO — a rural community in Jackson County — sits in the heart of farmland east of Lee's Summit. BB Realty & Auctions serves Lone Jack with farm equipment auctions, estate sales, and rural property liquidations.",
    nearbyAreas: ["Lee's Summit, MO", "Pleasant Hill, MO", "Greenwood, MO", "Independence, MO", "Harrisonville, MO"],
  },
  {
    file: 'greenwood-mo',
    cityName: 'Greenwood',
    state: 'MO',
    intro: "Greenwood, MO is a small community in Jackson County known for its rural character and close proximity to Lee's Summit. BB Realty & Auctions serves Greenwood with estate auctions, farm sales, and property liquidations.",
    nearbyAreas: ["Lee's Summit, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Raymore, MO", "Blue Springs, MO"],
  },
  {
    file: 'excelsior-springs-mo',
    cityName: 'Excelsior Springs',
    state: 'MO',
    intro: "Excelsior Springs, MO — known for its historic mineral springs and beautifully preserved architecture — is a community rich with history and character. BB Realty & Auctions serves Excelsior Springs with estate auctions, antique sales, and farm equipment liquidations.",
    specialty: "Excelsior Springs has some of the most interesting estate contents we encounter — with homes that have been in families for generations, often featuring genuine antiques, historic items, and quality collectibles.",
    nearbyAreas: ["Kearney, MO", "Liberty, MO", "Holt, MO", "Richmond, MO", "Buckner, MO"],
  },
  {
    file: 'buckner-mo',
    cityName: 'Buckner',
    state: 'MO',
    intro: "Buckner, MO — located in Jackson County along the Missouri River — is a small community with strong agricultural roots. BB Realty & Auctions serves Buckner with estate auctions, farm equipment sales, and business liquidations.",
    nearbyAreas: ["Independence, MO", "Blue Springs, MO", "Odessa, MO", "Grain Valley, MO", "Excelsior Springs, MO"],
  },
  {
    file: 'richmond-mo',
    cityName: 'Richmond',
    state: 'MO',
    intro: "Richmond — the county seat of Ray County, MO — is a historic small city in northwest Missouri. BB Realty & Auctions serves Richmond and Ray County with estate auctions, farm equipment sales, and business liquidations.",
    nearbyAreas: ["Excelsior Springs, MO", "Kearney, MO", "Liberty, MO", "Holt, MO", "Lexington, MO"],
  },
  {
    file: 'holt-mo',
    cityName: 'Holt',
    state: 'MO',
    intro: "Holt, MO — located in Clay County just north of the Kansas City metro — sits in the heart of Missouri farm country. BB Realty & Auctions serves Holt with estate auctions, farm equipment sales, and rural property liquidations.",
    nearbyAreas: ["Liberty, MO", "Smithville, MO", "Excelsior Springs, MO", "Kearney, MO", "Richmond, MO"],
  },
  {
    file: 'orrick-mo',
    cityName: 'Orrick',
    state: 'MO',
    intro: "Orrick, MO — a small community in Ray County along the Missouri River — is surrounded by fertile farmland and rural properties. BB Realty & Auctions serves Orrick and the surrounding area with farm auctions and estate liquidations.",
    nearbyAreas: ["Richmond, MO", "Excelsior Springs, MO", "Buckner, MO", "Lexington, MO", "Kearney, MO"],
  },
];

// Generate each location page
locationData.forEach(({ file, cityName, state, intro, specialty, nearbyAreas }) => {
  const nearbyAreasStr = nearbyAreas 
    ? `nearbyAreas={[${nearbyAreas.map(a => `"${a}"`).join(', ')}]}`
    : '';
  
  const content = `import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "${cityName}",
  state: "${state}",
  slug: "${file}",
});

export default function Page() {
  return (
    <LocationPage
      cityName="${cityName}"
      state="${state}"
      slug="${file}"
      ${intro ? `intro="${intro.replace(/"/g, '\\"')}"` : ''}
      ${specialty ? `specialty="${specialty.replace(/"/g, '\\"')}"` : ''}
      ${nearbyAreasStr}
    />
  );
}
`;

  const filePath = path.join(__dirname, 'src/app', file, 'page.tsx');
  fs.writeFileSync(filePath, content);
  console.log(`Updated: ${file}`);
});

console.log(`\nDone! Updated ${locationData.length} location pages.`);

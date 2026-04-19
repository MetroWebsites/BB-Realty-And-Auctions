#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const remaining = [
  {
    slug: "making-the-most-of-leftover-stuff-the-journey-of-unsold-items-after-auctions",
    title: "Making the Most of Leftover Stuff: The Journey of Unsold Items After Auctions",
    desc: "What happens to items that don't sell at auction? BB Realty & Auctions explains the options for unsold items after estate sales and auctions in Kansas City.",
    intro: "Not everything sells at every auction. Understanding what happens to unsold items — and how to handle them — helps sellers plan effectively and avoid surprises after the sale concludes.",
    sections: [
      ["What Happens to Unsold Items at a Live Auction?", "At a live auction, items that don't receive bids above the seller's reserve (if one exists) are 'passed' — meaning they remain unsold. In a no-reserve auction, all items receive a bid and sell. After a live auction, unsold items remain the property of the seller and must be addressed."],
      ["Online Consignment Auctions as a Second Chance", "One of the best options for items that didn't sell at a primary auction is placing them in an online consignment auction. Our ongoing online auctions give items additional exposure to buyers who may not have attended the original event."],
      ["Donation and Estate Cleanout Options", "Items that aren't worth the cost of additional auction exposure may be best donated to local charities, thrift organizations, or sold to estate cleanout services. We can coordinate with independent cleanup companies to help clear the property after a sale."],
      ["What NOT to Do With Unsold Items", "Avoid throwing away items without professional guidance. Many sellers have discarded items that had significant value because they didn't know what they had. Always consult with your appraiser before deciding what to discard."],
      ["Planning Ahead for a Cleaner Outcome", "Discussing unsold item strategies before the auction — rather than after — helps everyone set clear expectations and make informed decisions. We encourage all sellers to address this during the initial consultation."],
    ],
    related: [{ label: "Our Services", href: "/our-services" }, { label: "Estate Sales", href: "/our-services/estate-sales" }, { label: "Consignment Sales", href: "/our-services/consignment-sales" }],
  },
  {
    slug: "the-art-of-bidding-strategies-for-winning-auctions",
    title: "The Art of Bidding: Strategies for Winning Auctions",
    desc: "Smart bidding strategies for winning at auctions in Kansas City. BB Realty & Auctions shares practical tips for buyers — from setting limits to timing your bids.",
    intro: "Winning at auction isn't purely about having the deepest pockets. Smart strategy, preparation, and discipline give buyers a real advantage. Here are practical approaches to bidding more effectively at live and online auctions.",
    sections: [
      ["Do Your Research Before Bidding", "Know the approximate market value of items you're interested in before the auction starts. Check recently sold listings online, consult price guides, or ask an appraiser. Setting an informed maximum bid prevents you from overpaying in the heat of competition."],
      ["Set a Firm Maximum and Stick to It", "Before every auction, decide the maximum you're willing to pay for each item — and commit to it. Auction excitement can push buyers to bid beyond rational limits. Your pre-set maximum is your anchor."],
      ["Understand the Total Cost", "Your winning bid is not your total cost. Add the buyer's premium (13% for cash, 16% for credit at our auctions) to calculate what you'll actually pay. Always bid with the all-in total cost in mind."],
      ["Timing Your Bids", "In live auctions, early bids can signal interest and deter casual competitors. In online auctions with soft-close formats, placing your maximum bid early avoids the rush of last-minute bidding. The soft-close system extends time if bids come in late, so sniping is less effective anyway."],
      ["Inspect Before You Bid", "All items are sold as-is. For significant purchases — vehicles, equipment, jewelry, collectibles — attend preview periods and inspect items in person. Ask questions before the sale, not after. Knowledge removes uncertainty and helps you bid with confidence."],
    ],
    related: [{ label: "Current Sales", href: "/current-sales" }, { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" }, { label: "How to Participate in Online Auctions", href: "/how-to-participate-in-kansas-city-online-auctions" }],
  },
  {
    slug: "estate-auction-qa-a-full-estate-liquidation-in-kearney-mo",
    title: "Estate Auction Q&A: A Full Estate Liquidation in Kearney, MO",
    desc: "A behind-the-scenes look at a full estate liquidation auction in Kearney, MO. BB Realty & Auctions walks through the real process from consultation to final settlement.",
    intro: "What does a real estate liquidation auction actually look like from start to finish? This Q&A walks through a recent estate auction we conducted in Kearney, MO — giving sellers a clear picture of what to expect.",
    sections: [
      ["How Did This Auction Get Started?", "The family contacted us after inheriting a large rural property outside Kearney. They had farm equipment, household contents spanning decades, vehicles, tools, and collectibles — more than they could manage privately. They needed a clear, organized plan."],
      ["What Was the Evaluation Process Like?", "Our team visited the property and spent several hours walking through everything with the family. We cataloged the major items, provided expected auction value ranges, and discussed the format that made most sense — in this case, an on-site live auction with online bidding available."],
      ["How Did You Market the Sale?", "We advertised through our email list of 10,000+ registered buyers, social media, EstateSales.net, and targeted digital advertising. For farm equipment items, we also promoted through agricultural buyer networks. Signage was placed on the road leading to the property."],
      ["How Did Auction Day Go?", "We had excellent turnout from both local attendees and online bidders. Competitive bidding on the farm equipment, vehicles, and tools drove prices to strong market-level results. The household contents also generated solid participation from estate sale regulars."],
      ["What Was the Settlement Process?", "After the auction, we processed all payments, coordinated pickups, and prepared the final settlement report. The family received their check within the agreed timeframe. They told us afterward that the process was far smoother than they'd anticipated."],
    ],
    related: [{ label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" }, { label: "About Us", href: "/about-us" }],
  },
  {
    slug: "how-to-choose-a-reliable-auction-company-in-kansas-city-what-to-look-for",
    title: "How to Choose a Reliable Auction Company in Kansas City: What to Look For",
    desc: "What makes an auction company reliable? BB Realty & Auctions explains the key criteria Kansas City sellers should evaluate before hiring an auctioneer.",
    intro: "Choosing a reliable auction company is one of the most consequential decisions you'll make when selling an estate, farm, or business. The company you choose will directly affect how your sale is presented, who attends, and what you ultimately receive. Here's what to look for.",
    sections: [
      ["Verifiable Experience With Similar Sales", "Ask specifically about experience with your type of sale. An auction company that specializes in antiques may not be the right fit for farm equipment or business liquidations. Look for a company with a broad, documented track record in the Kansas City market."],
      ["Transparent Fee Structures", "Before you commit, you should understand the seller's commission, the buyer's premium, what's included in the base service, and any additional charges. A reliable company explains everything clearly and puts it in writing."],
      ["Clear Marketing Plans", "Ask how the sale will be promoted. A vague answer ('we'll post it online') isn't sufficient. You should hear about specific platforms, target audiences, timelines, and marketing budgets. Strong marketing drives competitive bidding."],
      ["Responsive Communication", "How quickly does the company respond to your initial inquiry? Communication quality during the sales process typically reflects how you'll be treated throughout the engagement. Responsiveness is a strong indicator of professionalism."],
      ["Written Agreements", "Every detail of your arrangement should be in a signed contract. This includes commission rates, marketing commitments, timelines, settlement terms, and what happens with unsold items. Never rely on verbal agreements alone."],
      ["References and Reviews", "Ask for references from past sellers with similar needs, and review the company's online reputation on Google and the BBB. Look for patterns in feedback, not just individual reviews."],
    ],
    related: [{ label: "About BB Realty & Auctions", href: "/about-us" }, { label: "How to Choose an Auction Company", href: "/how-to-choose-the-right-auction-company-in-kansas-city" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "real-estate-auctions-in-kansas-city-how-they-work-and-why-more-sellers-are-choosing-auctions",
    title: "Real Estate Auctions in Kansas City: How They Work and Why More Sellers Are Choosing Auctions",
    desc: "Real estate auctions are growing in popularity in Kansas City. Learn how the process works, who benefits, and why more sellers are choosing auctions over traditional listings.",
    intro: "The real estate auction market in Kansas City has grown significantly as sellers discover a faster, more transparent alternative to traditional listings. Here's a clear look at how real estate auctions work and why they're increasingly popular.",
    sections: [
      ["How a Real Estate Auction Works", "In a real estate auction, the property is marketed to pre-qualified buyers for a set period before auction day. On auction day, registered bidders compete for the property — online, in person, or both. The highest bid wins, and the sale is typically completed quickly with limited contingencies."],
      ["Key Advantages Over Traditional Listings", "No endless showings or open house scheduling. No price negotiations that drag on for weeks. Pre-qualified buyers only — no tire-kickers. Defined sale timeline so you can plan your next move. Competitive bidding that can exceed expected list price."],
      ["What Types of Properties Sell Well at Auction?", "Estate properties, investment properties, commercial real estate, rural land and acreage, and properties that need to sell quickly are all excellent candidates. As-is sales are common and fully accepted in the auction format."],
      ["The Role of the Reserve Price in Real Estate Auctions", "Most real estate auctions include a reserve price — a minimum the seller must receive. This protects against below-market results while the competitive environment pushes bidding as high as possible. Sellers set the floor; buyers determine the ceiling."],
      ["How BB Realty & Auctions Handles Real Estate Sales", "We work with sellers to set a realistic opening price, market the property extensively before auction day, coordinate inspections and disclosures, and manage the entire bidding process. Our goal is a fast, clean sale at the strongest possible price."],
    ],
    related: [{ label: "Real Estate Auction Services", href: "/our-services/auction-services/real-estate-auction" }, { label: "Realty Services", href: "/realty" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "business-liquidation-auctions-in-kansas-city-how-they-work-and-why-businesses-choose-auctions",
    title: "Business Liquidation Auctions in Kansas City: How They Work",
    desc: "How do business liquidation auctions work in Kansas City? BB Realty & Auctions explains the process from initial walkthrough to final settlement for commercial liquidations.",
    intro: "Business liquidation auctions are a structured, effective way to convert commercial assets into cash. Whether you're closing a retail store, winding down a restaurant, or liquidating a construction company, understanding how the process works helps you make informed decisions.",
    sections: [
      ["Step 1: Consultation and Asset Assessment", "Every business liquidation begins with a walkthrough. Our team catalogs all assets — inventory, equipment, furniture, vehicles, fixtures — and provides a realistic picture of what each is worth at auction. This assessment shapes the recommended auction format and timeline."],
      ["Step 2: Choosing the Right Auction Format", "Depending on the type of business and assets involved, we may recommend an on-site live auction, an online auction, or a combination. Equipment and vehicles often perform well online due to regional buyer reach. Retail inventory and fixtures may work better in a live format."],
      ["Step 3: Marketing to the Right Buyers", "Business liquidations require targeted marketing. Equipment buyers, retail resellers, restaurant suppliers, and contractors all have different acquisition behaviors. We market to the specific buyer communities most likely to generate competitive bidding on your assets."],
      ["Step 4: Managing the Sale", "On auction day, our team handles everything — bidder registration, auction management, transaction processing, and buyer coordination. You don't have to be present to manage the process."],
      ["Step 5: Settlement and Closeout", "After the sale, we coordinate buyer pickups, process payments, and issue your settlement report. The facility is cleared as buyers collect their purchases, and any remaining items can be addressed through secondary channels or cleanout services."],
    ],
    related: [{ label: "Business Liquidation Services", href: "/business-liquidation" }, { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "how-estate-liquidation-works-a-real-auction-story-from-kearney-mo",
    title: "How Estate Liquidation Works: A Real Auction Story from Kearney, MO",
    desc: "A real story of estate liquidation from Kearney, MO. BB Realty & Auctions walks through how a family handled a large estate sale with professional auction services.",
    intro: "Estate liquidation can feel overwhelming when you're standing inside a house full of decades worth of belongings and don't know where to start. This real story from Kearney, MO illustrates how the process unfolds when you work with a professional auction company.",
    sections: [
      ["The Situation", "A family in Kearney reached out after losing their father. The property included a farmhouse full of furniture and collectibles, an outbuilding with tools and shop equipment, and several vehicles and trailers. The family lived out of state and needed everything handled efficiently."],
      ["The Consultation", "Our team visited the property within the week. We walked through every room and outbuilding with the family representative, cataloged the major items, and explained what we could realistically expect at auction. We answered every question the family had before discussing next steps."],
      ["The Preparation", "Over the following week, our staff returned to photograph and catalog items professionally. High-value pieces were identified, cleaned for photography, and described accurately. The auction was listed across multiple platforms with clear photos and detailed descriptions."],
      ["Auction Day", "The live auction drew strong attendance from local buyers, collectors, and farm equipment buyers from across the region. An online bidding component extended reach to buyers who couldn't attend in person. Several pieces drew competitive bidding that exceeded the family's initial expectations."],
      ["Settlement", "Within the agreed timeframe, we provided the family with a complete settlement report and issued payment. The property was cleared of sold items by buyers, and the family was able to move forward with the property sale knowing the estate had been handled with care and professionalism."],
    ],
    related: [{ label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "About Us", href: "/about-us" }],
  },
  {
    slug: "whats-the-fastest-way-for-a-small-business-to-liquidate-equipment-locally",
    title: "What's the Fastest Way for a Small Business to Liquidate Equipment Locally?",
    desc: "Need to liquidate small business equipment fast in Kansas City? BB Realty & Auctions explains the fastest and most effective local options for selling commercial equipment.",
    intro: "Small business owners facing closure, equipment upgrades, or relocation often need to move equipment fast. Here's a practical look at the fastest options available in the Kansas City area.",
    sections: [
      ["Option 1: Add to an Upcoming Consignment Auction", "If we have an online auction scheduled in the near future, consigning your equipment is one of the fastest paths. Your items get professional photography, catalog listings, and exposure to our active buyer network — often within a week or two of contacting us."],
      ["Option 2: Dedicated Equipment Auction", "For larger quantities of equipment, a dedicated auction provides focused marketing and buyer outreach. With proper preparation, we can move from consultation to auction in two to four weeks."],
      ["Option 3: Live Picker Sale", "For businesses with a mix of equipment, tools, and inventory, a picker-style live sale can liquidate everything in a single weekend event. These events attract buyers actively searching for exactly the kinds of items small businesses typically have."],
      ["What Slows Down the Process", "Poor preparation, unclear ownership documentation, unrealistic pricing expectations, and inadequate marketing are the main factors that slow liquidations. Working with experienced professionals from the start avoids most of these pitfalls."],
      ["The First Step", "Call us. A brief conversation about what you have, where it's located, and your timeline is all we need to recommend the right approach. We can often give you a preliminary sense of your options on the same call."],
    ],
    related: [{ label: "Business Liquidation Services", href: "/business-liquidation" }, { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" }, { label: "Consignment Sales", href: "/our-services/consignment-sales" }],
  },
  {
    slug: "strategic-auctions-in-kansas-city-maximize-sales-reach-buyers",
    title: "Strategic Auctions in Kansas City: Maximize Sales & Reach Buyers",
    desc: "How strategic auction planning in Kansas City maximizes sales results and buyer reach. BB Realty & Auctions explains the key elements of a well-planned, high-performing auction.",
    intro: "A well-planned auction consistently outperforms a poorly planned one — not because of luck, but because of strategy. Here's how thoughtful auction planning translates into stronger results for Kansas City sellers.",
    sections: [
      ["Timing the Sale Correctly", "Auction performance is affected by timing. Farm equipment auctions near planting or harvest season see stronger agricultural buyer participation. Estate auctions in spring and fall typically draw higher attendance than winter or peak summer. Understanding seasonal buyer behavior helps maximize results."],
      ["Grouping Items for Maximum Impact", "How items are lotted and grouped affects bidding behavior. Similar items grouped together create convenience for targeted buyers. Unique or high-value pieces often perform better as individual lots where they receive full bidding attention."],
      ["Photography and Presentation", "Items with clear, well-lit, detailed photographs receive more bidding activity — particularly in online auctions where buyers can't inspect in person. Professional presentation signals quality and creates buyer confidence."],
      ["Marketing Reach and Targeting", "Broad general advertising reaches casual browsers. Targeted advertising reaches motivated buyers. The most effective auction marketing combines both — general exposure for items with broad appeal and targeted outreach to specific buyer communities for specialized assets."],
      ["The Day-Of Experience", "For live auctions, the auction day experience matters. Good crowd management, clear signage, organized item placement, and an experienced auctioneer who builds momentum all contribute to stronger bidding energy and better results."],
    ],
    related: [{ label: "Our Services", href: "/our-services" }, { label: "Current Sales", href: "/current-sales" }, { label: "About Us", href: "/about-us" }],
  },
  {
    slug: "buying-at-auction-in-kansas-city-how-bidding-works-online-options-fees-and-what-happens-after-you-win",
    title: "Buying at Auction in Kansas City: How Bidding Works, Online Options, Fees & What Happens After You Win",
    desc: "A complete guide to buying at auction in Kansas City. Learn how to bid, what fees to expect, online auction options, and what happens after you win a lot.",
    intro: "Buying at auction is one of the best ways to find great deals on estate items, equipment, vehicles, antiques, and more in the Kansas City area. If you're new to bidding, here's everything you need to know.",
    sections: [
      ["How to Register as a Bidder", "To bid at our auctions, you'll need to create a bidder account and register for the specific auction you want to participate in. Registration requires a valid ID and a payment method on file. Online registration can be completed through our auction platforms."],
      ["How Bidding Works at Live Auctions", "At a live auction, our professional auctioneer calls bids from the floor. Raise your bidder card or number to indicate a bid. The auctioneer acknowledges the highest bid and calls for more. When no higher bids come in, the gavel falls and the item is sold."],
      ["How Online Bidding Works", "Online auctions allow you to bid from anywhere. You can set a maximum bid and our platform will auto-bid on your behalf up to your limit. Most platforms use a soft-close that extends the timer if bids come in near the end — giving everyone a fair shot."],
      ["Understanding the Buyer's Premium", "Your winning bid is not your final cost. A buyer's premium is added on top. At BB Realty & Auctions, the standard premium is 13% for cash payments and 16% for credit cards. Heavy equipment and vehicles may have different rates. Always calculate your all-in cost before bidding."],
      ["Payment and Pickup", "Payment is due promptly after the auction closes — typically within 24-48 hours. Once paid, you'll schedule pickup at the designated location and time. All items are sold as-is, so inspect before buying when possible. Items not picked up within the specified window may be forfeited or stored at your expense."],
    ],
    related: [{ label: "Current Sales", href: "/current-sales" }, { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" }, { label: "How to Participate in Online Auctions", href: "/how-to-participate-in-kansas-city-online-auctions" }],
  },
  {
    slug: "equipment-vehicle-auctions-in-kansas-city-where-to-buy-trucks-trailers-heavy-equipment-and-farm-machinery",
    title: "Equipment & Vehicle Auctions in Kansas City: Where to Buy Trucks, Trailers, Heavy Equipment & Farm Machinery",
    desc: "Looking to buy trucks, trailers, heavy equipment, or farm machinery at auction in Kansas City? BB Realty & Auctions explains where to find the best equipment auctions.",
    intro: "Kansas City and the surrounding region is a strong market for equipment and vehicle auctions. Whether you're a contractor looking for a work truck, a farmer needing implements, or a buyer seeking commercial equipment, auctions offer competitive prices and real selection.",
    sections: [
      ["Why Auctions Are a Smart Way to Buy Equipment", "Equipment auctions typically offer prices below dealer retail because buyers are competing against each other — not a dealer's fixed margin. As-is sales mean no dealer prep fees, and the variety at any given auction often includes items you wouldn't find at a dealership."],
      ["Where to Find Equipment Auctions Near Kansas City", "BB Realty & Auctions regularly lists equipment and vehicle auctions on our website, through AuctionTime.com, and through Machinery Trader. Signing up for our sale alerts ensures you're notified as soon as new listings are available."],
      ["What Types of Equipment We Regularly Auction", "Our equipment auctions include commercial trucks and trailers, construction equipment, farm tractors and implements, forklifts and material handling equipment, shop tools and welding equipment, utility vehicles and specialty machines, and more."],
      ["Tips for Buyers at Equipment Auctions", "Inspect items during preview periods before bidding. Research current market values for equipment you're interested in. Calculate buyer's premium into your maximum bid. Arrange transportation before the sale so you can move equipment promptly after payment."],
      ["How to Get Notified of Upcoming Equipment Auctions", "Sign up for our email sale alerts on our website. Follow us on social media for early announcements. Check our current sales page regularly for updates on upcoming equipment and vehicle auction events."],
    ],
    related: [{ label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" }, { label: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction" }, { label: "Current Sales", href: "/current-sales" }],
  },
  {
    slug: "online-auctions-vs-live-auctions-which-gets-better-results-in-kansas-city",
    title: "Online Auctions vs. Live Auctions: Which Gets Better Results in Kansas City?",
    desc: "Online auctions vs. live auctions in Kansas City — which delivers better results for sellers? BB Realty & Auctions compares performance, buyer reach, and item types.",
    intro: "Sellers frequently ask whether an online auction or live auction will produce better results. The honest answer: it depends on your assets, your timeline, and your goals. Here's a practical comparison based on real Kansas City auction experience.",
    sections: [
      ["Live Auction Strengths", "Live auctions create energy and urgency that online formats can't fully replicate. When multiple bidders are physically present and competing in real time, momentum builds in ways that consistently drive prices on household goods, antiques, and general estate content. Live events also allow buyers to inspect items in person, which increases confidence and willingness to bid higher."],
      ["Online Auction Strengths", "Online auctions dramatically expand your buyer pool. A piece of farm equipment or a specialty vehicle marketed online reaches buyers from across Missouri, Kansas, and neighboring states — far beyond the local attendance of a live event. For specialty items with regional or national demand, online consistently outperforms live."],
      ["Items That Typically Perform Better Live", "General household contents, everyday furniture and décor, bulk tools, and items where in-person inspection significantly affects buyer confidence often perform better in live formats with strong local turnout."],
      ["Items That Often Perform Better Online", "Vehicles, tractors, equipment, specialty collectibles, firearms, and high-value items with identifiable demand beyond the local market frequently attract stronger competition through online platforms with extended bidding windows."],
      ["The Hybrid Approach", "Many of our auctions combine both — a live event for general estate content with an online component that extends reach to regional buyers for key items. This hybrid approach often produces the best overall results and is worth discussing during your consultation."],
    ],
    related: [{ label: "Our Services", href: "/our-services" }, { label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "estate-auction-help-in-liberty-missouri-helping-a-family-through-an-overwhelming-situation",
    title: "Estate Auction Help in Liberty, Missouri: Helping a Family Through an Overwhelming Situation",
    desc: "A real story of how BB Realty & Auctions helped a Liberty, Missouri family navigate a full estate auction with professionalism, care, and strong results.",
    intro: "When a Liberty, Missouri family reached out to us after losing their mother, they were facing what many families face: a house full of belongings, no clear plan, and the added weight of grief making every decision harder. Here's how we helped.",
    sections: [
      ["The Family's Situation", "The family lived in different states and couldn't coordinate an in-person effort to manage the estate. The home in Liberty was full of furniture, collectibles, jewelry, tools, and decades of accumulated belongings. They needed someone to take the lead."],
      ["Our Approach", "We scheduled a consultation at the home and walked through everything systematically. Rather than overwhelm the family with decisions, we gave them a clear picture of what would be auctioned, what the expected value ranges were, and what the entire timeline looked like — start to finish."],
      ["The Marketing and Preparation", "Over the following week, our team cataloged and photographed the estate contents professionally. We promoted the auction through our buyer network, email list, and online platforms. The Liberty location attracted strong local buyer interest."],
      ["The Auction Results", "The sale drew competitive bidding across nearly every category — furniture, jewelry, tools, and collectibles all found motivated buyers. The family received a settlement that exceeded their initial expectations."],
      ["What the Family Said Afterward", "They told us the most valuable thing we provided wasn't just the financial result — it was the peace of mind of knowing everything was handled professionally and with respect for their mother's belongings. That feedback means a great deal to us."],
    ],
    related: [{ label: "Liberty, MO Auction Services", href: "/liberty-mo" }, { label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "About Us", href: "/about-us" }],
  },
  {
    slug: "a-louisburg-kansas-estate-auction-story-helping-a-family-through-a-difficult-time",
    title: "A Louisburg, Kansas Estate Auction Story: Helping a Family Through a Difficult Time",
    desc: "How BB Realty & Auctions helped a Louisburg, Kansas family liquidate an estate with care, efficiency, and strong results through a professional estate auction.",
    intro: "Estate auctions often happen in the context of a family transition — a loss, a move, or a major life change. This story from Louisburg, Kansas illustrates how a professionally managed auction can make a genuinely difficult situation more manageable.",
    sections: [
      ["The Background", "A Louisburg family inherited a property from an elderly relative. The home contained antique furniture, collectibles, farm implements, vintage tools, and personal property accumulated over 60+ years. They had no idea where to start."],
      ["The First Call", "When they called us, we listened more than we talked. Understanding what the family was going through — emotionally and logistically — shaped how we approached the consultation. We set clear expectations, answered every question, and gave them time to make decisions without pressure."],
      ["Preparing the Estate", "Our team sorted, cataloged, and photographed the estate contents over several days. Items were researched for accurate descriptions. The home was staged for optimal auction presentation, and high-value antiques were identified and marketed separately to collectors."],
      ["The Auction", "The Louisburg auction drew both local buyers and online bidders. The antiques and collectibles attracted particularly competitive bidding from collectors who'd discovered the sale through our targeted marketing. The farm implements also found motivated buyers from the surrounding agricultural community."],
      ["Moving Forward", "With the estate cleared and the settlement complete, the family was able to move forward with the property. They later told us the process felt manageable in large part because they knew they had an experienced team handling every detail."],
    ],
    related: [{ label: "Louisburg, KS Auction Services", href: "/louisburg-ks" }, { label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "the-executors-guide-to-managing-an-estate-sale-in-kansas",
    title: "The Executor's Guide to Managing an Estate Sale in Kansas",
    desc: "A practical guide for executors managing estate sales in Kansas. BB Realty & Auctions explains the executor's responsibilities, timeline, and how professional help makes the process easier.",
    intro: "Being named executor of an estate is an honor — and a significant responsibility. When the estate includes personal property that needs to be liquidated, the process can feel complex. This guide helps Kansas executors understand their role and options.",
    sections: [
      ["The Executor's Responsibilities Regarding Personal Property", "As executor, you are responsible for inventorying estate assets, having items appraised as needed, making decisions about disposition of property, and distributing proceeds according to the will. Personal property liquidation is typically one component of the broader estate settlement process."],
      ["Working With Beneficiaries", "Before liquidating estate property, confirm that all beneficiaries have had the opportunity to claim items of sentimental or personal value. Document what is kept by each beneficiary and what is to be sold. Transparency with all parties prevents conflicts later."],
      ["Why Professional Appraisal Matters for Executors", "As executor, you have a fiduciary duty to get fair value for estate assets. Professional appraisals — particularly for antiques, jewelry, coins, art, and vehicles — protect you legally by demonstrating that you pursued market-rate results."],
      ["How an Auction Company Simplifies the Process", "An experienced estate auction company handles the entire liquidation process: appraisal, cataloging, marketing, conducting the sale, processing payments, and issuing a detailed settlement report. This documentation is valuable for estate accounting and beneficiary records."],
      ["Kansas-Specific Considerations", "Kansas probate law governs how estate assets are handled when there's a will or when the estate goes through the court process. Consult with your probate attorney regarding any court approvals required before liquidating estate property. Our team works regularly with executors and attorneys and is familiar with the documentation requirements."],
    ],
    related: [{ label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "can-you-have-an-auction-for-a-modern-home-full-of-newer-items",
    title: "Can You Have an Auction for a Modern Home Full of Newer Items?",
    desc: "Can newer, modern items sell well at auction? BB Realty & Auctions explains which modern household items perform at auction and when an estate auction makes sense for contemporary homes.",
    intro: "A common question we receive is whether newer, modern items can sell well at auction — or whether auctions are only effective for antiques and vintage goods. The answer may surprise you.",
    sections: [
      ["Modern Items That Sell Very Well at Auction", "Power tools and hand tools, electronics and audio/visual equipment, outdoor power equipment (mowers, blowers, etc.), exercise equipment, kitchen appliances, office furniture, vehicles, trailers, and recreational items all consistently attract competitive bidding regardless of age."],
      ["Why Condition Matters More Than Age", "At auction, buyers respond to condition and utility — not just age. A well-maintained five-year-old tractor may attract stronger bidding than a neglected antique. Buyers want things that work, and modern items that work well find motivated bidders."],
      ["What Doesn't Sell as Well", "Mass-market fast furniture (particleboard furniture from discount stores), heavily worn or damaged everyday items, and inexpensive décor items without vintage or design value tend to perform weakly at auction. These categories are better suited to donation or estate cleanout."],
      ["How We Approach Modern Estates", "When a modern home comes up for auction, we focus on the categories with strongest buyer demand — tools, electronics, outdoor equipment, vehicles — and ensure those items receive the most prominent marketing and presentation. Everything else is folded into the broader sale."],
      ["The Bottom Line", "Yes, you can absolutely have a successful auction for a modern home. The key is having an experienced team that understands buyer demand, presents the right items to the right audiences, and manages expectations honestly about what will and won't generate strong results."],
    ],
    related: [{ label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "What Types of Items Sell Best at Auction", href: "/what-types-of-items-actually-sell-best-at-auction-and-what-doesnt" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "what-to-expect-on-the-day-of-your-estate-sale-in-leawood-ks",
    title: "What to Expect on the Day of Your Estate Sale in Leawood, KS",
    desc: "A detailed walkthrough of what estate sale day looks like in Leawood, KS. BB Realty & Auctions explains the timeline, what sellers should do, and how to prepare.",
    intro: "Sale day is when all of the preparation comes together. For sellers experiencing their first estate sale, knowing what to expect helps you feel calm and confident. Here's a detailed look at how sale day typically unfolds.",
    sections: [
      ["Early Morning Preparation (4:30 AM – 8:00 AM)", "Our staff arrives early — typically around 4:30 AM — to verify all advertising, check signage, and confirm everything is in order. We place signs directing buyers to the address. We handle any last-minute staging questions and staff key areas of the sale for crowd management and security."],
      ["Before the Doors Open", "Before opening time, a crowd of early buyers typically forms outside. Our team talks with the crowd, explains what's inside, and answers questions. This creates a positive, organized atmosphere before the rush begins."],
      ["The Sale in Progress", "Once the doors open, our staff positions throughout the property to assist buyers, answer questions, and monitor valuable items. We handle all transactions, manage the checkout area, and keep the loading zone clear for heavy item removal."],
      ["Handling Questions and Pricing", "Our staff is empowered to negotiate on appropriately priced items. If an item is clearly overpriced relative to interest, we may adjust in real time. Our goal is to sell — not to hold firm on pricing that prevents transactions."],
      ["What Sellers Should Do on Sale Day", "Take the day off. Seriously. Sellers who walk the sale during peak hours can unintentionally create awkward dynamics. Buyers feel more relaxed when the previous owner isn't watching. Let us manage the day — that's what you hired us for. We'll give you a full update after."],
      ["After the Sale", "Once the doors close, our team tallies transactions, coordinates with remaining buyers for large item pickup, and begins the post-sale cleanup process. You'll receive your settlement report and check within the agreed timeframe."],
    ],
    related: [{ label: "Leawood, KS Auction Services", href: "/leawood-ks" }, { label: "Estate Sales Process", href: "/our-services/estate-sales" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "what-types-of-items-actually-sell-best-at-auction-and-what-doesnt",
    title: "What Types of Items Actually Sell Best at Auction (And What Doesn't)",
    desc: "What sells well at auction and what doesn't? BB Realty & Auctions shares honest insight into which item categories consistently perform strongly and which rarely generate good results.",
    intro: "Understanding which items sell well at auction helps sellers set realistic expectations and make better decisions about what to include in a sale. Here's an honest, experience-based breakdown.",
    sections: [
      ["Consistently Strong Performers", "Farm equipment and tractors. Vehicles, trucks, trailers, and motorcycles. Power tools — cordless, air-powered, and shop equipment. Firearms and sporting goods. Coins, currency, and precious metals. Antiques with clear provenance and good condition. Vintage signs and advertising items. Jewelry and watches. Collectibles with established buyer communities."],
      ["Items That Usually Perform Well With Good Marketing", "Quality furniture in good condition. Mid-century modern pieces. Vintage kitchenware and glassware. Books (collections of specific genres or authors). Electronics in working order. Outdoor power equipment. Name-brand items in good condition."],
      ["Items That Typically Underperform at Auction", "Inexpensive mass-market furniture in poor condition. Heavily worn clothing and textiles. Most everyday kitchen items without vintage value. Standard paperback books in mixed condition. Mattresses and upholstered items with stains or wear. Generic appliances in marginal condition."],
      ["The Role of Presentation", "Even items in the 'performs well' category can underperform with poor photography, unclear descriptions, or inadequate marketing. The reverse is also true — good presentation can elevate moderate items into competitive bidding territory."],
      ["Our Honest Assessment Process", "During your consultation, we'll give you straightforward feedback on each category of items you have. Our goal is to set realistic expectations so there are no surprises on settlement day."],
    ],
    related: [{ label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "a-successful-independence-missouri-household-and-farm-auction-planning-staging-and-liquidation-in-the-kansas-city-area",
    title: "A Successful Independence, Missouri Household and Farm Auction",
    desc: "Behind the scenes of a successful household and farm auction in Independence, MO. BB Realty & Auctions walks through planning, staging, and execution of a major Kansas City area liquidation.",
    intro: "Independence, Missouri has been the location of many of our most successful auctions. This account walks through a combined household and farm auction that illustrated how careful planning and strong execution translate into excellent results for sellers.",
    sections: [
      ["The Property and Assets", "The Independence property included a large farmhouse with generations of household contents, two outbuildings with farm implements and shop equipment, multiple vehicles and trailers, and a significant tool collection. The estate was managed by a family who needed a clean, organized liquidation."],
      ["Planning the Sale Format", "After the walkthrough, we recommended a hybrid approach: a live on-site auction for household contents and small farm items, with online bidding available for vehicles and major equipment. This format maximized both local attendance and regional buyer reach for the high-value items."],
      ["The Staging Process", "Our team spent three days on-site organizing, cleaning, photographing, and cataloging. Large equipment was positioned for easy viewing. Household contents were arranged by category. High-value items were identified and featured prominently in the marketing materials."],
      ["Marketing Results", "The auction attracted 200+ registered bidders. Online bidding for the vehicles and equipment drew buyers from across Missouri and Kansas. The marketing package included social media, our email list, EstateSales.net, and targeted digital advertising."],
      ["Auction Day and Settlement", "The live auction ran smoothly with two concurrent work areas managing household items and equipment simultaneously. Competitive bidding drove strong results across nearly every category. The family received their settlement within the agreed window and reported complete satisfaction with both the process and the results."],
    ],
    related: [{ label: "Independence, MO Auction Services", href: "/independence-mo" }, { label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "Farm Liquidation Services", href: "/farm-liquidation-services" }],
  },
  {
    slug: "estate-auction-in-kansas-city-a-real-qa-breakdown-of-a-recent-onsite-sale",
    title: "Estate Auction in Kansas City: A Real Q&A Breakdown of a Recent On-Site Sale",
    desc: "A real Q&A breakdown of a recent on-site estate auction in Kansas City. BB Realty & Auctions walks through every phase of the sale from consultation to settlement.",
    intro: "Sellers who are considering an estate auction often want to know exactly what the experience is like. This Q&A from a recent on-site Kansas City estate auction answers the most common questions based on real events.",
    sections: [
      ["Q: How long did it take from first contact to auction day?", "Three weeks from the initial consultation to auction day. That included the walkthrough, appraisal, photography, cataloging, and marketing period. For larger or more complex estates, four to six weeks is more common."],
      ["Q: How did you decide what to include in the auction?", "The seller told us what they wanted to keep, and we appraised everything else. Items with clear auction value were included in the sale. A few items of sentimental but low market value were set aside at the seller's request."],
      ["Q: How many people showed up?", "We had approximately 150 registered bidders attend in person, with an additional 80+ participating online. Turnout was strong across all categories."],
      ["Q: Were there any surprises?", "A piece the seller wasn't sure was valuable — an unsigned oil painting in the back bedroom — drew significant competitive bidding and ended up being one of the top-performing lots. This happens more often than people expect."],
      ["Q: How was the seller informed throughout the process?", "We communicated at every stage — before, during, and after. The seller received updates on marketing activity before auction day, a brief recap on the day itself, and a complete settlement report within 48 hours of the sale closing."],
      ["Q: Would the seller do it again?", "Yes. They told us they'd recommend us to anyone facing a similar situation — and they have since referred two family members to us."],
    ],
    related: [{ label: "Kansas City Auction Company", href: "/kansas-city-auction-company" }, { label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "About Us", href: "/about-us" }],
  },
  {
    slug: "buying-houses-at-auction-in-kansas-city-a-real-world-guide-for-first-time-buyers",
    title: "Buying Houses at Auction in Kansas City: A Real-World Guide for First-Time Buyers",
    desc: "A practical guide to buying real estate at auction in Kansas City. BB Realty & Auctions explains the process, risks, and strategies for first-time buyers at property auctions.",
    intro: "Real estate auctions offer genuine opportunities for buyers willing to do their homework. But the process is different enough from traditional home buying that first-timers should understand what they're getting into before raising a bidder card.",
    sections: [
      ["How Property Auctions Work", "At a property auction, the home is marketed to pre-qualified buyers for several weeks before auction day. Registered bidders compete in real time. The highest bid above the reserve price (if one exists) wins the property. Contracts are typically signed immediately after the auction."],
      ["Do Your Due Diligence Before Bidding", "This is the most important piece of advice for any auction buyer: research the property thoroughly before auction day. Review any available disclosures, arrange a pre-auction inspection if permitted, research comparable sales in the area, and understand any liens, back taxes, or title issues."],
      ["As-Is Means As-Is", "Real estate sold at auction is typically sold as-is. There are no repair contingencies or renegotiations after the sale. What you see is what you get. Factor repair and renovation costs into your maximum bid before auction day — not after."],
      ["Financing at Auction", "Cash buyers have the clearest path at property auctions. If you're financing, confirm that your lender is comfortable with auction purchases and that you have pre-approval in place before bidding. Some auctions require proof of funds or pre-qualification at registration."],
      ["Setting Your Maximum Bid", "Calculate your all-in number: purchase price, buyer's premium, estimated repair costs, closing costs, and carrying costs until you can occupy or rent the property. Your maximum bid should reflect this total, not just the price you want to pay for the house."],
      ["After You Win", "Expect to sign a purchase agreement immediately or shortly after the auction. Deposit requirements vary — review the specific auction terms. The timeline to closing is typically faster than a traditional sale."],
    ],
    related: [{ label: "Real Estate Auctions", href: "/our-services/auction-services/real-estate-auction" }, { label: "Realty Services", href: "/realty" }, { label: "Contact Us", href: "/contact-us" }],
  },
  {
    slug: "what-goes-into-preparing-a-large-farm-auction-a-real-look-at-a-smithville-missouri-estate-auction",
    title: "What Goes Into Preparing a Large Farm Auction: A Real Look at a Smithville, MO Estate Auction",
    desc: "Behind the scenes of a large farm auction in Smithville, MO. BB Realty & Auctions shares the preparation process, marketing strategy, and results of a major Missouri estate auction.",
    intro: "Large farm auctions don't happen overnight. What looks like a single day event on auction day represents weeks of preparation, research, and logistical coordination. Here's a real look at what went into preparing a large estate farm auction in Smithville, Missouri.",
    sections: [
      ["The Initial Walkthrough", "The Smithville property included a large equipment barn with tractors, implements, grain handling equipment, and shop tools — plus a farmhouse with personal property spanning several decades. The walkthrough took half a day to cover everything properly."],
      ["Cataloging Over 200 Lots", "Our team returned over three days to photograph and catalog over 200 individual lots. Every piece of equipment was identified by make, model, year, and condition. Shop tools were organized and grouped. Household contents were inventoried room by room."],
      ["Research and Description Writing", "Accurate descriptions matter enormously — especially for online bidders who can't inspect in person. Each equipment item was researched for specifications, maintenance history where available, and known issues. Honest descriptions build buyer trust and prevent post-sale disputes."],
      ["Marketing the Sale", "Marketing began two weeks before auction day. We promoted through AuctionTime.com, Machinery Trader, our email buyer list, social media, and targeted digital advertising to agricultural buyers in Missouri, Kansas, Iowa, and Nebraska. Several pieces attracted bidders from outside the region."],
      ["Auction Day Logistics", "On-site logistics for a large farm auction are significant. Equipment was arranged for easy access and viewing. Parking was organized for the expected attendance. Two auction teams managed simultaneous work areas to keep the sale moving efficiently."],
      ["Results", "The Smithville auction attracted over 300 registered bidders and ran for nearly six hours. Major equipment pieces, including two late-model tractors and a combine, drew competitive bidding from buyers across multiple states. The family received a settlement exceeding their initial projections."],
    ],
    related: [{ label: "Smithville, MO Auction Services", href: "/smithville-mo" }, { label: "Farm Liquidation Services", href: "/farm-liquidation-services" }, { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" }],
  },
  {
    slug: "what-happens-during-an-estate-auction-pickup",
    title: "What Happens During an Estate Auction Pickup?",
    desc: "What should buyers expect during estate auction pickup? BB Realty & Auctions explains the pickup process, payment requirements, and what sellers should know about item removal.",
    intro: "Auction pickup day is the final step in the sale process — for both buyers who've won items and sellers watching the property get cleared. Here's exactly what happens and what everyone involved should expect.",
    sections: [
      ["Payment First, Then Pickup", "At BB Realty & Auctions, items are not released until payment is confirmed. Buyers who won items online must pay their invoice before arriving for pickup. Cash and credit cards are accepted. Checks are accepted only for heavy equipment and vehicles, and items are held until the check clears."],
      ["The Pickup Window", "Each auction specifies a pickup window — typically the day of the auction and the following day. Buyers who miss the pickup window may have their items forfeited or stored at their expense. If you need to make alternate arrangements, contact us as soon as possible."],
      ["Bringing Help for Large Items", "Buyers are responsible for loading their own items. We will assist when possible, but we cannot guarantee loading help will be available for every buyer simultaneously. For large equipment, vehicles, or heavy furniture, bring appropriate equipment and extra hands."],
      ["What Sellers Experience During Pickup", "If you're the seller, pickup day means watching your property get cleared — which can feel strange or emotional, especially for an estate. Most sellers find it helpful to not be present during this phase. Our team manages the entire process, and you don't need to be there."],
      ["After Pickup Is Complete", "Once all items have been collected and the pickup window has closed, we conduct a final accounting. Any items not picked up are addressed according to our published terms. Settlement reports are finalized and payments to sellers are issued on schedule."],
    ],
    related: [{ label: "Auction Rules & Terms", href: "/auction-rules-and-terms" }, { label: "Current Sales", href: "/current-sales" }, { label: "How to Participate in Online Auctions", href: "/how-to-participate-in-kansas-city-online-auctions" }],
  },
  {
    slug: "how-do-you-handle-a-large-estate-sale-in-kansas-city",
    title: "How Do You Handle a Large Estate Sale in Kansas City?",
    desc: "Managing a large estate sale in Kansas City? BB Realty & Auctions explains how to handle hundreds of items, coordinate logistics, and ensure the best possible results.",
    intro: "Large estate sales — those involving hundreds of items, multiple outbuildings, vehicles, or high-value collectibles — require a fundamentally different approach than a small household cleanout. Here's how we handle large estate sales in the Kansas City area.",
    sections: [
      ["Start With a Thorough Assessment", "For large estates, we spend more time on the initial walkthrough — often an entire day or more. Every room, every outbuilding, every storage area gets reviewed. We want to understand the full scope before making any recommendations about format, timeline, or expected results."],
      ["Assemble the Right Team", "Large estates require more staff — additional appraisers, catalogers, and photographers. For estates with specialized categories (coins, firearms, fine art, farm equipment), we bring in specialists with specific expertise in those areas."],
      ["Consider Multiple Sale Formats", "For very large estates, a single auction may not be the most effective approach. We sometimes recommend a combination: a live auction for general estate content, an online auction for specialty items or equipment, and consignment channels for items with niche buyer markets."],
      ["Marketing Must Match the Inventory", "A large, diverse estate needs a marketing strategy that reaches multiple buyer communities simultaneously — collectors, farmers, equipment buyers, antique enthusiasts, and general shoppers. One-size marketing misses significant portions of your potential audience."],
      ["Post-Sale Management", "After a large estate sale, the property needs to be cleared and cleaned. We coordinate with independent cleanup services to manage remaining items, arrange donation pickups where appropriate, and help sellers get the property ready for its next use."],
    ],
    related: [{ label: "Estate Liquidation Services", href: "/estate-liquidation-services" }, { label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "Kansas City Auction Company", href: "/kansas-city-auction-company" }],
  },
  {
    slug: "how-to-value-and-sell-antiques-and-collectibles-in-kansas-city",
    title: "How to Value and Sell Antiques and Collectibles in Kansas City",
    desc: "How to accurately value and sell antiques and collectibles in Kansas City. BB Realty & Auctions explains appraisal, auction preparation, and how to maximize results for rare items.",
    intro: "Antiques and collectibles represent one of the most nuanced categories at auction. Understanding how to value them correctly — and present them to the right buyers — is the difference between disappointing results and competitive bidding that reflects true market value.",
    sections: [
      ["Why Professional Appraisal Is Essential", "The antiques market is complex. Values vary significantly based on condition, provenance, maker, period, and current collector demand. What looks ordinary may be genuinely rare. What looks impressive may be a reproduction. CAGA certified appraisers have the expertise and market knowledge to distinguish between the two."],
      ["Common Antique Categories We Appraise and Auction", "Furniture (American, period, mission, Victorian). Pottery and ceramics (Roseville, Hull, McCoy, Red Wing). Art glass and pressed glass. Vintage signs and advertising. Coins and currency. Jewelry (fine, costume, vintage). Military memorabilia and collectibles. Sports memorabilia. Native American items. Cast iron and primitives."],
      ["Preparing Antiques for Auction", "Do not clean, refinish, or restore antiques without consulting an appraiser. Cleaning and restoration can significantly reduce — or even destroy — the collector value of antique items. Original patina and condition often matter enormously to knowledgeable buyers."],
      ["How Antiques Are Marketed at Our Auctions", "High-value antiques receive individual lot listings with detailed photography and accurate descriptions. We promote these items to our network of registered collector-buyers and through platforms with established antique buyer communities including LiveAuctioneers and EstateSales.net."],
      ["Setting Realistic Expectations", "Some antiques command extraordinary prices at auction. Others sell at modest amounts even when they're genuinely old. Our appraisers will give you honest market-based expectations so you can decide whether auction, private sale, or another approach best fits your goals for each item."],
    ],
    related: [{ label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" }, { label: "Estate Sales Services", href: "/our-services/estate-sales" }, { label: "Current Sales", href: "/current-sales" }],
  },
];

remaining.forEach(({ slug, title, desc, intro, sections, related }) => {
  const dir = path.join('/home/user/webapp/src/app', slug);
  fs.mkdirSync(dir, { recursive: true });

  const escapedTitle = title.replace(/"/g, '\\"');
  const escapedDesc = desc.replace(/"/g, '\\"');
  const escapedIntro = intro.replace(/"/g, '\\"');

  const sectionsCode = sections.map(([heading, content]) => {
    const escapedHeading = heading.replace(/"/g, '\\"');
    const escapedContent = content.replace(/"/g, '\\"');
    return `        { heading: "${escapedHeading}", content: "${escapedContent}" }`;
  }).join(',\n');

  const relatedCode = related.map(r => `        { label: "${r.label}", href: "${r.href}" }`).join(',\n');

  const content = `import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "${escapedTitle} | BB Realty & Auctions",
  description: "${escapedDesc}",
  alternates: { canonical: "https://busybeever.com/${slug}/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="${escapedTitle}"
      slug="${slug}"
      intro="${escapedIntro}"
      sections={[
${sectionsCode}
      ]}
      relatedLinks={[
${relatedCode}
      ]}
    />
  );
}
`;
  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
  console.log(`Created: ${slug}`);
});

console.log(`\nDone! Generated ${remaining.length} remaining article pages.`);

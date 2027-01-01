export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  heroImage?: string;
  heroAlt?: string;
  supportPage: {
    label: string;
    href: string;
  };
  keywords: string[];
  intro: string;
  takeaways: string[];
  sections: BlogSection[];
  relatedSlugs: string[];
  faqs?: FAQItem[];
  sources?: { label: string; url: string }[];
  imageCaption?: string;
};

const blogPosts: BlogPost[] = [
  {
    slug: "us-apparel-duty-checks-january-2027",
    title: "US Apparel Imports: January 2027 Duty Checks for Four Origins",
    excerpt: "Recheck US apparel quotes from Rwanda, South Africa, Nicaragua and Haiti before approving landed costs for January entries.",
    category: "News",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    supportPage: { label: "Plan a US apparel order", href: "/usa-canada-apparel-sourcing" },
    keywords: ["US apparel tariffs January 2027", "AGOA apparel eligibility", "Nicaragua apparel duties"],
    intro: "If a January shipment was priced using December duty assumptions, ask your customs broker to check the entry date and the preference claimed for each style. A December 30, 2026 US proclamation changes eligibility for Rwanda and South Africa. A separate, previously scheduled duty increase affects certain goods from Nicaragua.",
    takeaways: [
      "Rwanda and South Africa lose African Growth and Opportunity Act (AGOA) beneficiary status on January 1, 2027.",
      "For covered Nicaraguan goods, the additional Section 301 duty rises from zero to 10% on January 1.",
      "The proclamation extends specified apparel provisions for eligible African countries and Haiti through December 31, 2028.",
    ],
    sections: [
      {
        heading: "Rwanda and South Africa lose AGOA eligibility",
        paragraphs: [
          "Remove the AGOA saving from the working estimate for a January entry from either country. Ask the broker to confirm the garment classification, origin and applicable duty before accepting a revised quote. A December purchase order or sailing date alone does not establish eligibility.",
          "For other eligible countries, the regional apparel and third-country fabric programmes continue through December 31, 2028. Check the particular country, garment, fabric origin and any applicable limits. The extension does not restore eligibility for Rwanda or South Africa.",
          "For Haiti, the proclamation separately extends the period for the apparel provision and percentage limits in Chapter 98, subchapter XX, US note 6(g)(i). Confirm the applicable provision and remaining allowance before budgeting for relief.",
        ],
      },
      {
        heading: "Nicaragua has a separate origin test",
        paragraphs: [
          "The US Trade Representative announced this phased increase in December 2025. The 2027 US tariff schedule lists the additional 10% under heading 9903.89.01 for covered Nicaraguan products subject to column 1 general rates. The duty applies to covered entries for consumption or withdrawals from warehouse for consumption from January 1, 2027.",
          "Goods that originate under the Dominican Republic–Central America–United States Free Trade Agreement (CAFTA-DR) are excluded from this particular duty. Ask for the origin analysis and supporting records. A shipping address in Nicaragua does not establish whether a garment meets the agreement's rules.",
          "Have the broker check the Chapter 98 exceptions and all other applicable duties separately. The 10% is an additional charge on covered goods, not a total landed duty rate.",
        ],
      },
      {
        heading: "What to send your broker before release",
        paragraphs: [
          "Match each cost line to a style, manufacturing origin, fibre composition, construction, customs value and expected entry date. Request a dated calculation showing the base duty, each additional charge and the evidence for any preference. For goods already in a bonded warehouse, include the planned withdrawal date.",
        ],
      },
    ],
    relatedSlugs: ["usa-canada-apparel-sourcing-guide", "knit-vs-woven-vs-denim"],
    sources: [
      { label: "White House proclamation, December 30, 2026, clauses 1–7", url: "https://www.whitehouse.gov/presidential-actions/2026/12/to-take-certain-actions-under-the-african-growth-and-opportunity-act-and-for-other-purposes/" },
      { label: "Proclamation annexes I and II, January 1, 2027 effective dates", url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/2026AGOA.EndofYear.prc_.ANNEXES.pdf" },
      { label: "USITC 2027 Basic Edition, Chapter 99, subchapter III, US note 29", url: "https://hts.usitc.gov/reststop/file?release=2027HTSBasic&filename=Chapter%2099" },
      { label: "US Trade Representative, Nicaragua Section 301 notice, December 2025", url: "https://ustr.gov/sites/default/files/files/Press/Releases/2025/Nicaragua%20Section%20301%20Notice%20of%20Action%20FRN%2012-10-2025%20Signed.pdf" },
    ],
  },
  {
    slug: "garment-inspection-report-checklist",
    title: "Garment Inspection Report Checklist for Buyers",
    excerpt: "Check which garments the inspector sampled, reconcile AQL counts and decide what to hold before releasing a clothing order.",
    category: "Production",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    supportPage: { label: "Plan garment quality inspections and sorting", href: "/quality" },
    keywords: ["garment inspection report checklist", "apparel AQL inspection report", "final garment inspection"],
    intro: "An inspection report says “Pass” for a sample of 80 shirts. Your order is for 1,200. Can you release it? Start by finding the quantity those 80 shirts represent. If the factory presented only the navy shirts, the result tells you nothing about the white shirts still on the sewing line.",
    takeaways: [
      "Match the inspected lot to the order and packing list before reading the verdict.",
      "Identify whether the plan counts faulty garments or individual faults.",
      "Resolve missing measurements and other open checks before signing a release.",
    ],
    sections: [
      {
        heading: "1. Match the report to the shipment",
        paragraphs: [
          "Suppose your purchase order lists 900 navy shirts and 300 white shirts. The report lists 900 navy shirts as the lot presented. The inspector drew 80 pieces from that lot. Agree how to inspect the 300 white shirts before releasing them. If you planned one inspection for the whole order, ask why the scope changed.",
          "Compare the report with the packing list and the approved sample. Ask for the carton numbers and the method used to draw the sample. If the factory chose the pieces in advance, ask the inspector to explain how the selection met your plan.",
        ],
        bullets: [
          "Order number, style, colour, size range, factory and inspection date",
          "Quantity ordered, quantity presented, quantity packed and quantity sampled",
          "Cartons selected, sample identifiers and any stock unavailable for inspection",
          "Approved sample reference, measurement chart revision and defect definitions",
        ],
      },
      {
        heading: "2. Reconcile the AQL result with the photos",
        paragraphs: [
          "An acceptance quality limit (AQL) helps select a sampling plan. Ask for the standard and edition, inspection level, sampling method, sample size and acceptance and rejection numbers for each defect class. The AQL value alone cannot tell you how many pieces may fail.",
          "In this example, the parties agreed to a single sample of 80 shirts. The plan counts garments with major faults. It accepts up to two such garments and rejects the lot at three. These numbers illustrate the decision only. Use the actual plan for your order.",
        ],
        bullets: [
          "Shirt 14 has an open side seam and a broken button. Both are major faults under this example specification.",
          "Shirt 37 has an open cuff seam, also classified as major.",
          "The photos show three major faults on two shirts. The major-fault count passes this particular plan. If a third shirt has a major fault, the lot fails that check.",
        ],
        callout: "If your plan counts individual faults, use its own limits. When photos lack piece numbers, ask for a corrected report before accepting the count.",
      },
      {
        heading: "3. Check the measurements separately",
        paragraphs: [
          "The buyer's size M chart specifies a half-chest width of 54 cm with a tolerance of 1 cm either way. The acceptable range is 53 to 55 cm. A reading of 52.5 cm falls outside it. Ask for the piece number, the measurement method and a photo showing the tape against the agreed points.",
          "Check whether the chart applies before or after washing. Then ask how the inspector recorded the result under your plan. If the reading belongs to a third shirt and the specification treats it as a major fault in the same sample, the count rises to three. If measurements have a separate acceptance rule, apply that rule instead.",
        ],
      },
      {
        heading: "4. Record the release decision by lot",
        paragraphs: [
          "A passing sample can still contain faulty pieces. Ask how the factory repaired or replaced those pieces and how the inspector verified the work. Check labels, packing, required test reports and any open safety issues against the terms of your order.",
          "For a failed lot, ask the supplier to identify the affected stock, document sorting or rework and arrange the agreed reinspection. Keep the original result with the new report. If only the navy lot qualifies for release, confirm that your order allows a split shipment and that the packing list identifies those cartons.",
        ],
        callout: "Example hold note — 900 navy shirts pending measurement review. Keep 300 white shirts separate until inspected. Send the numbered photos, corrected tally and revised packing list before booking collection.",
      },
      {
        heading: "Before you request a production quote",
        paragraphs: [
          "Include the style, quantity by colour, measurement chart, defect criteria and delivery window in your sourcing brief. Ask the supplier to price the inspection, state who pays for repeat visits and identify who can authorise release.",
        ],
      },
    ],
    relatedSlugs: ["apparel-sampling-approval-process", "woven-apparel-tech-pack-checklist"],
    sources: [
      { label: "NIST Engineering Statistics Handbook, section 6.2.2, single and multiple sampling plans", url: "https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc22.htm" },
      { label: "J.Crew vendor quality manual, April 2023, appendix C, example buyer report", url: "https://www.jcrewimports.com/FileDownloads/2022/JCREW_VENDOR_QUALITY_MANAGEMENT_APRIL_2023.pdf#page=56" },
    ],
  },
  {
    slug: "canada-indonesia-apparel-tariffs-2026",
    title: "Canada’s Indonesia tariff for apparel buyers: January 2027 rates",
    excerpt: "Canada’s January tariff tables show lower Indonesia rates for some garments. Compare two outerwear items and check the rate before approving a quote.",
    category: "News",
    readTime: "2 min read",
    publishedAt: "2026-12-16",
    updatedAt: "2027-01-01",
    heroImage: "/images/home/capability-woven.jpg",
    heroAlt: "Woven apparel",
    supportPage: { label: "Plan a Canadian apparel order", href: "/usa-canada-apparel-sourcing" },
    keywords: ["Canada Indonesia apparel tariffs", "IDT", "Canadian apparel sourcing"],
    intro: "If you priced an Indonesian outerwear order for Canada in December, check the duty allowance again before approving the quote. Canada’s tariff schedule effective 1 January 2027 lists a lower Indonesia Tariff (IDT) rate for some garments. Two outerwear items now show 15.5%, down from 16.5% in December.",
    takeaways: [
      "Check each garment against the Canadian tariff schedule in force on the import date.",
      "Verify origin separately from the shipping address.",
      "Keep a duty estimate in your cost comparison until your broker confirms the claim.",
    ],
    sections: [
      {
        heading: "Two outerwear rates changed on 1 January 2027",
        paragraphs: [
          "The Canada–Indonesia Comprehensive Economic Partnership Agreement took effect on 1 December 2026. Customs Notice 26-31 describes broad duty relief for qualifying imports, yet the December and January tables both list positive IDT rates for the items below. Ask your broker to reconcile the notice with the tariff item for your shipment before relying on a duty-free quote.",
          "For a hypothetical C$10,000 value for duty, the change from 16.5% to 15.5% reduces the duty estimate from C$1,650 to C$1,550 if the listed IDT rate applies. That C$100 difference excludes taxes and other charges. Check the construction, fibre content and full tariff description for each style.",
        ],
        bullets: [
          "6101.20.00 covers specified men’s or boys’ knitted or crocheted cotton outerwear.",
          "6201.20.00 covers specified men’s or boys’ outerwear of wool or fine animal hair, other than knitted or crocheted garments.",
        ],
      },
      {
        heading: "What to request before placing the order",
        paragraphs: [
          "Ask the supplier for the production location and supporting origin records. Check the applicable Chapter 3 origin rule and obtain the declaration of origin for a preferential claim. A shipment leaving Indonesia alone does not establish eligibility.",
          "When comparing Indonesian and Bangladeshi offers, give both suppliers the same product specification, order quantity and delivery terms. Record freight and estimated duty separately for each origin. The Indonesia tariff cannot be applied to a Bangladeshi-origin garment.",
        ],
        bullets: ["Record the style, tariff item and import date.", "Ask the broker to confirm the treatment, rate and supporting document for each style.", "Save the dated tariff reference with the quote so the calculation can be checked before shipment."],
      },
    ],
    relatedSlugs: ["usa-canada-apparel-sourcing-guide", "knit-vs-woven-vs-denim"],
    sources: [
      { label: "CBSA Customs Notice 26-31", url: "https://www.cbsa-asfc.gc.ca/publications/cn-ad/cn26-31-eng.html" },
      { label: "CBSA Customs Notice 26-33, tariff effective 1 January 2027", url: "https://www.cbsa-asfc.gc.ca/publications/cn-ad/cn26-33-eng.html" },
      { label: "January 2027 tariff, Chapter 61, item 6101.20.00", url: "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2027/html/00/ch61-eng.html" },
      { label: "January 2027 tariff, Chapter 62, item 6201.20.00", url: "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2027/html/00/ch62-eng.html" },
      { label: "December 2026 tariff, Chapter 61, item 6101.20.00", url: "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch61-eng.html" },
      { label: "December 2026 tariff, Chapter 62, item 6201.20.00", url: "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch62-eng.html" },
    ],
  },
  {
    slug: "eu-ecommerce-import-product-identifiers-apparel-2026",
    title: "EU E-commerce Imports: Product Identifiers for Apparel Sellers",
    excerpt: "Check which product identifiers to declare and how the €2 EU handling fee affects qualifying apparel orders sold at a distance.",
    category: "News",
    readTime: "4 min read",
    publishedAt: "2026-11-27",
    updatedAt: "2026-12-17",
    heroImage: "/images/blog/eu-import-identifiers.svg",
    heroAlt: "Illustration of a garment, product label and parcel",
    imageCaption: "Illustration: product information and an imported parcel; not an official EU document.",
    supportPage: { label: "Discuss an apparel sourcing brief", href: "/inquiry" },
    keywords: ["EU ecommerce imports product identifiers", "apparel customs product identifiers", "EU distance sales apparel"],
    intro: "From 1 November 2026, EU customs requires product identifiers for qualifying goods sold at a distance and imported to EU buyers. The European Commission's detailed guidance focuses on consignments with an intrinsic value not exceeding EUR 150. Apparel brands shipping directly to EU customers should check how their sales and declarations are handled.",
    takeaways: [
      "The change concerns qualifying distance sales of imported goods; ordinary business-to-business flows are in principle outside the scope described in Commission guidance.",
      "A customs declaration can require the seller's product reference and the manufacturer's model or style reference, plus a standardised identifier when one exists.",
      "The customs declarant needs the information: confirm responsibilities with your platform, logistics provider or customs representative.",
      "Since 1 November 2026, qualifying imports sold at a distance also incur a €2 handling fee per customs item, including consignments above €150."
    ],
    sections: [
      { heading: "Who should check the change?", paragraphs: ["The Commission describes the requirement as mainly affecting goods imported to customers in the EU through distance sales. Its October guidance says it applies to qualifying imported goods in consignments with an intrinsic value of no more than EUR 150 and that B2B flows are in principle not concerned. Confirm the treatment of your own transaction with your customs representative; do not assume every wholesale shipment is covered."] },
      { heading: "Which identifiers are involved?", paragraphs: ["The merchant product identifier is the reference used for the product on the seller's website or marketplace. The non-standardised manufacturer identifier links the item to its manufacturer and model, such as a style number. The standardised manufacturer identifier follows an international format, such as an EAN or UPC, when the product has one.", "The Commission says that when a standardised identifier does not exist, the declaration must indicate this using the applicable exemption code. Existing information may already appear in listings, invoices or packaging; check it for each item rather than assuming a new barcode is always required."] },
      { heading: "Budget for the €2 Union handling fee", paragraphs: ["The EU began applying a €2 handling fee per customs item on 1 November 2026 when qualifying imported goods sold at a distance are released for free circulation. The fee can also apply to consignments above €150. The separate temporary €3 customs duty, introduced on 1 July 2026, applies to qualifying low-value imports.", "Before quoting a delivered price, ask your platform or customs representative how it groups items for the fee, who pays it and where it appears in the landed-cost calculation."] },
      { heading: "What apparel sellers can do now", paragraphs: ["Map the product references used by the store, manufacturer and customs declarant. Make sure the right references travel with order data, and agree who resolves missing or inconsistent information. Ask the platform, carrier or customs representative how they collect and declare it for each qualifying shipment.", "This customs reporting change is separate from the EU Digital Product Passport. Textile-specific passport requirements are still being developed; see our related update for the distinction."] },
      { heading: "Planning a sourcing order", paragraphs: ["Share your target market, product specifications, expected sales and distribution model, and documentation needs when discussing an order. Confirm the information and commercial terms available for the particular project."] }
    ],
    sources: [
      { label: "European Commission: Product identifiers for e-commerce imports, 3 November 2026", url: "https://taxation-customs.ec.europa.eu/news/product-identifiers-e-commerce-imports-mandatory-1-november-2026-2026-11-03_en" },
      { label: "European Commission: Guidance for Member States and Trade, October 2026", url: "https://taxation-customs.ec.europa.eu/document/download/053e5b4e-f0be-4f20-9a23-3e3b659a6676_en?filename=Guidance_5_October_2026.pdf" },
      { label: "EUR-Lex: Delegated Regulation (EU) 2026/2152 on the Union handling fee", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R2152" }
    ],
    relatedSlugs: ["eu-digital-product-passport-registry-textile-buyers-2026", "european-apparel-sourcing-compliance-guide"]
  },
  {
    slug: "eu-digital-product-passport-registry-textile-buyers-2026",
    title: "EU Digital Product Passport Registry: What Apparel Buyers Should Know",
    excerpt: "The EU registry is live and the textile ecodesign consultation is open until 9 March 2027. Here is what apparel buyers can prepare.",
    category: "News",
    readTime: "4 min read",
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-19",
    heroImage: "/images/blog/dpp-illustration.svg",
    heroAlt: "Illustration of a garment and a digital product information record",
    imageCaption: "Illustration: a garment and digital product information. This is not a photograph of an EU system or a factory.",
    supportPage: { label: "Discuss an apparel sourcing brief", href: "/inquiry" },
    keywords: ["EU digital product passport textiles", "apparel sourcing traceability", "textile DPP registry"],
    intro: "On 20 July 2026, the European Commission announced that its Digital Product Passport registry and testing environment were live. For apparel buyers, the infrastructure milestone does not itself establish a current textile-specific passport deadline or a final list of required garment data.",
    takeaways: [
      "The registry and its testing environment are live; textile-specific requirements remain subject to a future delegated act.",
      "Apparel businesses can submit feedback on proposed textile ecodesign requirements until 9 March 2027.",
      "The Commission's indicative target for adopting the textile act is Q4 2027 and may change.",
      "Buyers can map their product information and supplier records now, while checking future official rules before setting compliance deadlines."
    ],
    sections: [
      { heading: "What changed", paragraphs: ["The Commission says the registry provides infrastructure to register unique product identifiers and associated metadata, while product data is stored in a decentralised manner. A secure interface and an API are available. The registry will support product groups covered by the Ecodesign for Sustainable Products Regulation and other applicable legislation.", "The registry launch is a system milestone, not a declaration that every apparel product must already carry a passport."] },
      { heading: "What remains to be decided for apparel", paragraphs: ["Textile apparel is a priority under the 2025–2030 ecodesign working plan. The Commission says the textile-specific passport requirements will be defined in the future delegated act, alongside ecodesign requirements. Its indicative adoption target is the fourth quarter of 2027; this is a target, not a final compliance date.", "The Commission lists possible information such as product identification, fibre composition, care, origin and economic operators. The exact requirements depend on the final legislation and technical specifications. Do not assume that every item on this illustrative list is already mandatory for all garments."] },
      { heading: "December 2026 update: textile consultation open", paragraphs: ["On 15 December 2026, the European Commission opened a public consultation and call for evidence on future textile ecodesign requirements under the ESPR. Businesses, researchers and other stakeholders can contribute until 9 March 2027 through the Commission’s Have Your Say portal.", "Apparel brands, importers and suppliers can gather evidence on material traceability, durability, repairability and the availability of reliable product records, then share practical implementation concerns through the survey. This is a feedback deadline. The delegated act and its eventual compliance dates are still to be determined."] },
      { heading: "A practical preparation checklist", paragraphs: ["Brands and importers can use the development period to locate reliable information and identify gaps, without treating a preliminary checklist as legal compliance."], bullets: ["Map the product, material and supplier records you already maintain, including who can provide supporting evidence.", "Ask the proposed production partners which documentation they can supply for the specific order and how changes will be recorded.", "Agree responsibility for maintaining information and resolving missing or inconsistent records across the supply chain.", "Monitor the Commission's textile page and seek advice for the final rules applicable to your products and business role."] },
      { heading: "Discuss a sourcing brief", paragraphs: ["When discussing a garment project, share the product type, material specifications, destination market, approximate quantities and documentation needs. SourceLoom can discuss the proposed development and factory arrangement for the particular brief; any documentation and commercial terms should be confirmed for that order."] }
    ],
    sources: [
      { label: "European Commission: Digital Product Passport Registry launch, 20 July 2026", url: "https://single-market-economy.ec.europa.eu/news/digital-product-passport-registry-now-live-2026-07-20_en" },
      { label: "European Commission: Textile ecodesign consultation, 15 December 2026", url: "https://environment.ec.europa.eu/news/commission-seeks-input-build-more-circular-textile-sector-2026-12-15_en" },
      { label: "Have Your Say: textile consultation and call for evidence", url: "https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16116-Ecodesign-requirements-for-sustainable-and-circular-apparel-textiles_en" },
      { label: "European Commission: Textile apparel and the Digital Product Passport", url: "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en" }
    ],
    relatedSlugs: ["european-apparel-sourcing-compliance-guide", "apparel-compliance-checklist"]
  },
  {
    slug: "how-to-choose-bangladesh-apparel-manufacturer",
    title: "How to Choose a Bangladesh Apparel Manufacturer for Your Brand",
    excerpt:
      "A buyer guide to selecting a Bangladesh apparel manufacturer, evaluating MOQ, compliance, quality, and long-term fit before production starts.",
    category: "Sourcing",
    readTime: "9 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-11-25",
    heroImage: "/images/home/factory2.jpeg",
    heroAlt: "Bangladesh garment factory production floor",
    supportPage: {
      label: "Start a sourcing inquiry",
      href: "/inquiry",
    },
    keywords: [
      "Bangladesh apparel manufacturer",
      "clothing manufacturer Bangladesh",
      "how to choose garment factory Bangladesh",
      "Bangladesh knit woven denim manufacturer",
      "low MOQ Bangladesh manufacturer",
    ],
    intro:
      "Bangladesh is a major apparel sourcing market, but factories and sourcing partners differ in their products, processes and capacity. Before ordering, compare relevant experience, verify facility documents, agree on samples and confirm the commercial terms for your specific product.",
    takeaways: [
      "Compare product fit, documented quality controls and the full delivered cost before choosing a partner.",
      "Low MOQ does not mean low standards—look for factories with compliance certifications and transparent QC.",
      "The right manufacturer communicates clearly, meets lead times consistently, and treats smaller orders as seriously as larger ones.",
    ],
    sections: [
      {
        heading: "Why Bangladesh is the go-to for apparel manufacturing",
        paragraphs: [
          "Bangladesh has an established apparel industry with a range of factory types. Product specialisation, order minimums, quality controls and available capacity differ by facility; verify each against your requirements.",
          "However, scale comes with variation. A factory with 50 production lines that specializes in knit garments operates very differently from a smaller shop doing contract work for larger brands. The factory that handles 500-unit orders with care is not the same as one that only wants 5,000-unit minimums.",
        ],
        bullets: [
          "Specify the product, fabric, quantities and destination market before requesting a quotation.",
          "Request current audit or certification evidence for the actual facility and process.",
          "Agree a dated schedule for fabric procurement, sampling, approvals, production and shipment.",
          "Confirm fabric origin, availability and any minimums before setting a delivery date.",
        ],
      },
      {
        heading: "Understand the factory structure and specialization",
        paragraphs: [
          "Before evaluating a specific factory, know what category of operation it is. Some Bangladesh factories are vertically integrated (they manage yarn, fabric, dyeing, and finished garments in-house). Others focus only on garment construction and source fabric from mills or traders. Some operate their own washing facilities for denim; others send finished denim to specialized wash partners.",
          "The type of factory you choose depends on your product. If you are sourcing basics (t-shirts, polos) in consistent fabrics, you have more flexibility. If you need advanced wash effects, custom dyes, or specialized finishes, you need a factory with in-house capabilities or a proven track record with those vendors.",
        ],
        bullets: [
          "Fully integrated: Yarn → fabric → garment → finish (more control, higher minimums).",
          "Fabric suppliers: Buy finished fabric and focus on garment construction and QC.",
          "Specialized finishers: Expert in dyeing, washing, embroidery, or other post-production.",
          "Ask the factory directly: What steps do you handle in-house, and what do you outsource? Transparency here tells you a lot.",
        ],
      },
      {
        heading: "Evaluate MOQ and production capability realistically",
        paragraphs: [
          "MOQ is often the first question, but it should not be the only one. A factory that quotes 500 units per style sounds good, but can they handle it without cutting corners? Will they produce 500 units of your exact specifications, or will they batch similar styles together and hope it works? For deeper guidance on managing MOQ decisions, review our full guide on how MOQ affects your product launch timeline and cost structure.",
          "The right question is not just 'What is your MOQ?' but 'How do you manage my specific MOQ, and what quality standards apply at that volume?' A factory that has managed dozens of low-MOQ orders from other startups has the process down. One that rarely goes below 2,000 units is likely to struggle with your 500-unit order.",
        ],
        bullets: [
          "Ask for references from other brands at your minimum order size.",
          "Request to see production schedules or timelines for orders at your planned volume.",
          "Confirm whether MOQ includes all colorways and sizes, or if it is per SKU.",
          "Understand the sampling process: Is the first sample free? What is included in approval samples?",
          "Check whether the factory offers flexible payment on small orders or if they require deposit upfront.",
        ],
      },
      {
        heading: "Verify compliance certifications and audit history",
        paragraphs: [
          "Compliance is not optional if you sell into North American or European markets. Buyers in these regions increasingly require proof of ethical manufacturing, safe working conditions, and environmental responsibility. The right Bangladesh factory will have current certifications and be transparent about their audit history. Learn about what compliance standards actually protect your supply chain and your brand reputation.",
          "Different buyers request different evidence. amfori BSCI and SMETA are audit approaches, Sedex is a data platform, and WRAP and ISO schemes can involve certification. Ask for the relevant report or certificate, facility name, scope, validity and any corrective actions; verify directly with the issuer where possible.",
        ],
        callout:
          "A factory that refuses to share compliance documents, or that claims compliance without recent audit proof, is a red flag. Real certifications require regular audits. If they cannot show documentation, they likely do not have current compliance.",
        bullets: [
          "amfori BSCI: An approach to assessing social performance in supply chains.",
          "WRAP: Focuses on responsible manufacturing and ethical production.",
          "Sedex: A platform for sharing supply chain data; SMETA is an audit methodology.",
          "ISO certifications: Add credibility but are not substitutes for social/ethical compliance.",
        ],
      },
      {
        heading: "Assess fabric sourcing, dyeing, and finishing capabilities",
        paragraphs: [
          "What the factory can produce depends heavily on what fabrics and finishes they can access or create. Some buyers need custom dyes (specific Pantone matches, colorfast standards). Others need advanced washing effects (vintage fading, stonewashed, over-dyed). Some require specialized finishes like softening or performance treatments. Understanding whether a factory offers knit, woven, denim, or multi-category capabilities helps you align products with production strengths.",
          "A factory with in-house dyeing and washing teams can deliver faster, more consistent results. A factory that outsources these steps to partners needs strong relationships with those partners and clear QC checkpoints built into the process. Either can work, but you need to know which one you are dealing with and plan accordingly.",
        ],
        bullets: [
          "Knit suppliers: Ask about jersey types (single, double, interlock), GSM ranges, and access to sustainable fabrics.",
          "Woven suppliers: Confirm cotton sourcing, availability of blends, fabric weights, and finishing capabilities (softening, wrinkle-free, etc.).",
          "Denim specialists: Verify wash techniques, custom dye capabilities, shrinkage standards, and lead time for wash samples.",
          "Dyeing and finishing: If outsourced, ask for the factory's quality control process and how they manage timeline pressure.",
        ],
      },
      {
        heading: "Test their communication and responsiveness",
        paragraphs: [
          "A manufacturing partnership is a communication partnership. Before you commit to production, test how responsive and clear the factory is during the inquiry and sampling phase. This is where you will see their real working style.",
          "Send a detailed inquiry with specific questions and a timeline. Does the factory respond within 24 hours? Are the answers thorough, or do they avoid details? Do they ask clarifying questions, or do they just quote a price? A factory that communicates clearly in the early stage is more likely to keep you informed during production.",
        ],
        callout:
          "Red flag: If a factory is vague, slow to respond, or dismissive during sampling, they will likely be the same or worse during production when your order is being made. Do not ignore poor early communication.",
      },
      {
        heading: "Ask the hard questions before sampling",
        paragraphs: [
          "Before you approve a first sample, sit down and ask the factory a structured set of questions. Their willingness and ability to answer these questions tells you whether they are serious about your business and whether they understand your standards.",
        ],
        bullets: [
          "Production timeline: From order placement to shipment, what is the realistic schedule?",
          "Quality control: How many inspection points happen before finished goods are packed?",
          "Revision process: If we see issues in approval samples, how many revision rounds are included? What is the cost of extra revisions?",
          "Lead time variability: Do you have peak and off-peak seasons? Which months can you guarantee faster turnaround?",
          "Fabric sourcing: If a specific fabric is unavailable, do you suggest alternatives or do we have to find new suppliers?",
          "Payment terms: Are you flexible on payment structure for first-time orders?",
          "Communication protocol: Who is my main contact? What is the escalation path if issues arise during production?",
          "References: Can you provide contact information for three other brands at a similar order size?",
        ],
      },
      {
        heading: "Recognize red flags before it is too late",
        paragraphs: [
          "Some issues signal that a factory may not be a good long-term fit. Watch for these warning signs during the inquiry, sampling, and early production phase.",
        ],
        bullets: [
          "Extremely low pricing on bulk orders (may indicate quality cuts or hidden fees later).",
          "Vague answers about certifications or QC processes.",
          "Unwillingness to share compliance documentation or audit reports.",
          "Slow communication or missed deadlines during sampling (predictor of production issues).",
          "Pressure to commit production without proper sampling or approval.",
          "No clear process for handling bulk orders or managing multiple styles in one shipment.",
          "Factory focuses only on price; does not ask about your brand standards or customer expectations.",
        ],
      },
      {
        heading: "Build a trial relationship before scaling",
        paragraphs: [
          "The first order is your test. Start with a single style at your minimum MOQ, or even slightly above, so the factory has enough volume to produce it without rushing. Use this order to evaluate their adherence to timeline, quality standards, and communication during production.",
          "If the first order goes smoothly, you have a strong signal to proceed with larger orders or more complex styles. If there are issues, you have learned valuable lessons without risking a large shipment. Poor first orders should change your decision about whether to continue with that factory.",
          "Once you have a factory you trust, the real partnership begins. Consistent orders, clear communication, and realistic expectations make the factory more invested in your success. That investment translates into better quality, faster turnaround, and more flexibility as your brand grows.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the typical lead time for apparel from Bangladesh?",
        answer: "There is no single reliable lead time. Ask for a written schedule covering fabric availability, sample revisions, approvals, production, inspection and shipment for your specific order.",
      },
      {
        question: "Do I need to visit a Bangladesh factory before ordering?",
        answer: "A factory visit is valuable for larger orders or long-term partnerships, but not always necessary for first-time sourcing. Strong communication during sampling, verified compliance documentation, and reference calls with other buyers can build confidence. Many successful brands start remotely and visit only after a few successful orders.",
      },
      {
        question: "What is the minimum MOQ for small brands?",
        answer: "Minimums depend on the product, fabric, colours and facility. Share your planned quantities and ask the supplier to confirm garment and fabric minimums, pricing and quality checks for that order.",
      },
      {
        question: "How do I know if a factory is compliant and ethical?",
        answer: "Ask for current audit reports and certifications (BSCI, WRAP, SEDEX, ISO). Request specific documentation from the last 12 months—do not accept certification names alone. Ask for references from other buyers and clarify how the factory handles working conditions, Environmental Standards, and labor practices. A reputable, compliant factory will provide transparent documentation.",
      },
      {
        question: "What should I do if my approval samples don't meet expectations?",
        answer: "Clear communication with your factory is key. Document specific issues, request revision samples on a clear timeline, and agree upfront on how many revision rounds are included. If the factory is unresponsive or dismissive, it is a red flag—this is your chance to switch before bulk production starts. Quality concerns in sampling will likely worsen in production.",
      },
      {
        question: "Can manufacturers handle custom dyes and wash effects?",
        answer: "Many Bangladesh factories have in-house dyeing and washing capabilities, or strong partnerships with specialized vendors. Before ordering, confirm whether the factory handles these processes and ask to see examples of previous custom dyes and washes. Lead time and cost will vary based on complexity and whether outsourcing is involved.",
      },
      {
        question: "What if I need to change styles or sizes mid-production?",
        answer: "Changes mid-production are costly and risky. Before production starts, confirm the exact specifications, color, size mix, and quantities in writing. Once production begins, inform your factory immediately of any needed changes and expect additional costs and delays. This is why clarity in sampling and PO specifications is so critical.",
      },
      {
        question: "How do I manage payment and payment terms with a new factory?",
        answer: "Payment terms vary. Agree the deposit, balance, inspection and shipment conditions in writing before committing. Consider independent advice and suitable payment protections for a new relationship.",
      },
    ],
    relatedSlugs: [
      "moq-for-apparel-production",
      "apparel-production-capacity-guide",
      "apparel-compliance-checklist",
      "knit-vs-woven-vs-denim",
    ],
  },
  {
    slug: "moq-for-apparel-production",
    title: "How to Choose an Apparel Minimum Order Quantity",
    excerpt:
      "Learn how to set practical minimum order quantities, balance launch risk, and choose a clothing manufacturer that supports small-batch apparel production.",
    category: "MOQ",
    readTime: "5 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-05-06",
    heroImage: "/images/home/capability-knit.jpg",
    heroAlt: "Knit garment production and fabric handling",
    supportPage: {
      label: "Explore low MOQ apparel production",
      href: "/low-moq-clothing-manufacturer",
    },
    keywords: [
      "apparel MOQ guide",
      "minimum order quantity clothing",
      "low MOQ apparel manufacturer",
      "small batch apparel production",
      "clothing manufacturer low MOQ",
    ],
    intro:
      "MOQ should not be treated as a random factory rule. It is a planning tool that tells you whether a style is ready for launch, whether the margin works, and how much complexity the factory has to absorb.",
    takeaways: [
      "Use MOQ to check launch risk before you sample.",
      "More complex styles usually need higher MOQ to stay efficient.",
      "The right MOQ is the one that protects quality and pricing together.",
    ],
    sections: [
      {
        heading: "Start with product complexity",
        paragraphs: [
          "A simple tee and a structured jacket do not belong in the same MOQ conversation. More pattern pieces, trims, wash processes, and finishing steps all raise the operational load on the factory.",
          "If you are launching a new style, compare the construction effort against your expected sell-through. That gives you a more realistic MOQ target than asking for the lowest possible number.",
        ],
        bullets: [
          "Basic knit basics can usually support lower starting quantities.",
          "Woven garments often require more planning because of fit and finishing complexity.",
          "Denim and washed products need extra allowance for shrinkage, wash trials, and quality control.",
        ],
      },
      {
        heading: "Use MOQ as a financial filter",
        paragraphs: [
          "MOQ should reflect the smallest quantity that still keeps production efficient. If the quantity is too low, your unit cost rises and the factory may struggle to maintain consistency.",
          "A practical MOQ protects both sides. You get a more stable quote, and the factory can schedule the work without cutting corners on materials or finishing.",
        ],
        callout:
          "If a style can only work at a higher quantity, that is a useful answer. It tells you whether to simplify the design, bundle the style into a larger order, or defer the launch.",
      },
      {
        heading: "What to ask before you commit",
        paragraphs: [
          "Before you approve a sample, ask the factory to explain the MOQ in the context of fabric availability, machine setup, and styling complexity. You want a number that can actually be produced, not just quoted.",
        ],
        bullets: [
          "What is the MOQ by color and by style?",
          "Does sampling change the final MOQ or lead time?",
          "What happens if you combine multiple colors or sizes?",
          "Is the MOQ different for knit, woven, and denim constructions?",
        ],
      },
    ],
    relatedSlugs: ["apparel-compliance-checklist", "apparel-production-capacity-guide"],
  },
  {
    slug: "apparel-production-capacity-guide",
    title: "How to Read a Garment Factory Capacity Sheet",
    excerpt:
      "Understand lines, output, seasonality, and lead times before you confirm an order.",
    category: "Capacity",
    readTime: "6 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-05-06",
    heroImage: "/images/home/factory2.jpeg",
    heroAlt: "Garment factory production floor",
    supportPage: {
      label: "See production capacity",
      href: "/capacity",
    },
    keywords: [
      "garment factory capacity",
      "apparel production planning",
      "lead time factory guide",
    ],
    intro:
      "Capacity is more than a monthly output number. A strong capacity sheet shows how the factory handles peak periods, how production is split by product type, and how realistic the promised lead time is.",
    takeaways: [
      "Look at capacity by style, not only by total monthly output.",
      "Lead time should be read together with sampling and bulk planning.",
      "Ask whether the quoted capacity is peak, average, or reserved.",
    ],
    sections: [
      {
        heading: "Read the line count and output together",
        paragraphs: [
          "A factory can have many lines, but the real question is how those lines are allocated. Some may handle knit, some woven, and some may be reserved for finishing or specialized runs.",
          "When you compare capacity sheets, ask how the production lines are distributed and whether the output reflects normal operating conditions or a peak estimate.",
        ],
        bullets: [
          "Production lines tell you how much parallel work can happen at once.",
          "Monthly output should be broken down by category if possible.",
          "Different garment types will have different real throughput.",
        ],
      },
      {
        heading: "Check seasonality and bottlenecks",
        paragraphs: [
          "The best capacity sheet also tells you when the factory slows down. Fabric delays, wash loading, and inspection queues can all affect the true start date.",
          "If a factory gives you one fixed number without context, you are probably not seeing the full production picture. A more useful answer explains where the bottlenecks usually appear.",
        ],
        callout:
          "Good capacity planning reduces surprises. It helps you know whether the factory can absorb your order without pushing other buyers off schedule.",
      },
      {
        heading: "Ask the right planning questions",
        paragraphs: [
          "A buyer should not only ask, 'Can you make it?' The better question is, 'Can you make it within my target window without changing the quality standard?'",
        ],
        bullets: [
          "How much of your capacity is already booked?",
          "What is the lead time for my specific category?",
          "Do wash or finishing processes extend the schedule?",
          "How do you manage sample and bulk overlap?",
        ],
      },
    ],
    relatedSlugs: ["moq-for-apparel-production", "knit-vs-woven-vs-denim"],
  },
  {
    slug: "apparel-compliance-checklist",
    title: "Buyer’s Compliance Checklist for Apparel Manufacturing",
    excerpt:
      "The certifications, audit documents, and quality controls buyers should verify before production.",
    category: "Compliance",
    readTime: "5 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-05-06",
    heroImage: "/images/home/compliance-audit.png",
    heroAlt: "Factory compliance audit and quality documentation review",
    supportPage: {
      label: "Review compliance and certifications",
      href: "/compliance",
    },
    keywords: [
      "apparel compliance checklist",
      "BSCI compliant factory",
      "WRAP certified garment manufacturer",
    ],
    intro:
      "Compliance is not just a badge on a webpage. It is the proof trail that shows the factory can support your market, your customers, and your internal sourcing standards.",
    takeaways: [
      "Ask for evidence, not just certification names.",
      "Quality control documents matter as much as audit logos.",
      "The right compliance checklist protects your brand before production starts.",
    ],
    sections: [
      {
        heading: "Verify the document trail",
        paragraphs: [
          "A strong compliance review starts with asking for recent audit reports, factory registration details, and any current certification status. If those documents are current and consistent, you know the factory has a real operating system behind the claims.",
        ],
        bullets: [
          "Audit reports or certification summaries",
          "Factory registration and legal entity details",
          "Quality control workflow and inspection records",
          "Lab test or material verification documents when needed",
        ],
      },
      {
        heading: "Match compliance to the market",
        paragraphs: [
          "Different buyers need different proof points. A brand selling into Europe may care about one mix of standards while a U.S. buyer may focus more heavily on social compliance and supplier transparency.",
          "That is why compliance should be matched to the market, not copied from a generic checklist.",
        ],
        callout:
          "When compliance is tied to your destination market, it becomes a sourcing filter, not just a paperwork exercise.",
      },
      {
        heading: "Use compliance to lower order risk",
        paragraphs: [
          "A compliant factory is easier to onboard, easier to audit, and easier to trust at scale. That reduces friction during sampling, production, and shipment.",
        ],
        bullets: [
          "Confirm social compliance before the first purchase order.",
          "Review whether quality checks happen inline and at final inspection.",
          "Ask how non-conforming goods are isolated and reworked.",
        ],
      },
    ],
    relatedSlugs: ["moq-for-apparel-production", "apparel-production-capacity-guide"],
  },
  {
    slug: "knit-vs-woven-vs-denim",
    title: "Knit vs Woven vs Denim: Which Product Route Fits Your Order?",
    excerpt:
      "A comparison guide for sourcing teams deciding where a style belongs and how to plan sampling.",
    category: "Product Mix",
    readTime: "6 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-05-06",
    heroImage: "/images/home/capability-woven.jpg",
    heroAlt: "Woven garment manufacturing in factory",
    supportPage: {
      label: "Compare manufacturing capabilities",
      href: "/capabilities",
    },
    keywords: [
      "knit vs woven vs denim",
      "garment product selection guide",
      "apparel manufacturing categories",
    ],
    intro:
      "Choosing the right product route early saves time, sampling cost, and unnecessary rework. Knit, woven, and denim products behave differently during development, so the best manufacturing plan starts with the construction type.",
    takeaways: [
      "Knit items usually favor flexibility and faster development.",
      "Woven garments need tighter planning around fit and finishing.",
      "Denim requires special attention to wash, shade, and shrinkage.",
    ],
    sections: [
      {
        heading: "Knit garments are built for flexibility",
        paragraphs: [
          "Knit fabrics stretch and recover, which makes them a strong fit for basics, casualwear, and high-volume programs. They are also easier to adapt when you need a cleaner development path or lower MOQ.",
        ],
        bullets: [
          "T-shirts, polos, hoodies, and sweatshirts",
          "Great for launch programs and repeat basics",
          "Often easier to scale once fit is approved",
        ],
      },
      {
        heading: "Woven garments need tighter planning",
        paragraphs: [
          "Woven products often involve more structure, more pattern accuracy, and more finishing detail. That makes them ideal for shirts, pants, and jackets where fit and presentation matter more than stretch.",
        ],
        callout:
          "If the style is structured, polished, or detail-heavy, woven is often the right route.",
      },
      {
        heading: "Denim needs wash and finish discipline",
        paragraphs: [
          "Denim programs are shaped by shade consistency, wash effect, and shrinkage control. That is why denim order planning should include wash approval and test development from the beginning.",
        ],
        bullets: [
          "Confirm wash style before bulk quotation",
          "Check whether the factory handles rigid and stretch denim differently",
          "Plan for shrinkage, shade variation, and finishing tolerances",
        ],
      },
    ],
    relatedSlugs: ["moq-for-apparel-production", "apparel-production-capacity-guide"],
  },
  {
    slug: "low-moq-factory-sourcing",
    title: "Low MOQ Clothing Manufacturing: How to Compare Factory Quotes",
    excerpt:
      "Does the minimum apply per style, per color or across the order? Use a 300-shirt example to compare small-batch quotes, fabric minimums and setup costs.",
    category: "Sourcing",
    readTime: "3 min read",
    publishedAt: "2026-05-05",
    updatedAt: "2026-12-15",
    heroImage: "/images/home/capability-knit.jpg",
    heroAlt: "Knit apparel production",
    supportPage: {
      label: "Prepare a small-batch quote request",
      href: "/low-moq-clothing-manufacturer",
    },
    keywords: [
      "low MOQ apparel manufacturer",
      "small batch clothing quotes",
      "minimum order quantity by color",
    ],
    intro:
      "MOQ means minimum order quantity. A factory might quote a minimum for each style while the fabric mill requires a separate minimum for each dyed color. Before comparing unit prices, send both suppliers the same breakdown of styles, colors and sizes and ask which quantities they can quote.",
    takeaways: [
      "Ask what counts toward each minimum and which sizes can share it.",
      "Compare the total cost for the quantities you plan to sell, including unused materials and one-time charges.",
      "Get the approved sample, inspection criteria and reorder terms in writing.",
    ],
    sections: [
      {
        heading: "Can you split 300 shirts across three colors?",
        paragraphs: [
          "Suppose you want one shirt in navy, white and olive, with 100 pieces of each. Factory A quotes 300 pieces per style and allows 100 per color. Your proposed split meets both conditions. Factory B quotes 150 per color. To use all three colors with that supplier, you would need 450 pieces.",
          "If you want to stay at 300 pieces, ask Factory B to quote two colors at 150 each. Check whether the same restrictions apply to the fabric, labels, buttons and packaging before choosing.",
        ],
        callout:
          "These quantities illustrate how to read a quote. Ask the proposed factory to confirm its minimums for your design.",
      },
      {
        heading: "Compare what you would actually pay",
        paragraphs: [
          "Ask each supplier to quote the same fabric weight, construction, print, labels, packaging and delivery terms. List one-time charges separately so you can compare the first order with a repeat order.",
          "For example, a $90 print setup charge adds $0.30 per shirt to a 300-piece run. If the supplier includes setup in the unit price, leave it out of your separate cost calculation.",
        ],
        bullets: [
          "Will the mill charge for unused fabric, and can you reserve it for a reorder?",
          "Would a stock color or shared fabric reduce the minimum? Can you approve a swatch first?",
          "Are sampling, testing, inspection and freight included? Which charges repeat for each color?",
        ],
      },
      {
        heading: "Check the sample and reorder terms",
        paragraphs: [
          "Request a sample in the proposed fabric and compare its measurements, shrinkage after washing, shade and finishing with your brief. Mark any corrections and agree which version the factory will use as the production reference.",
          "Ask when the delivery clock starts. A supplier quoting from sample approval may have a different shipping date from one quoting from fabric arrival. Confirm the date for your first run, then ask whether a reorder of just the best-selling color would qualify at the same quantity and price.",
        ],
      },
    ],
    relatedSlugs: ["moq-for-apparel-production", "apparel-compliance-checklist"],
  },
  {
    slug: "usa-canada-apparel-sourcing-guide",
    title: "USA & Canada Apparel Sourcing Guide for Buyers",
    excerpt:
      "A practical guide to sourcing apparel from the USA and Canada, including lead times, compliance, MOQ trade-offs, and when nearshoring makes sense.",
    category: "Sourcing",
    readTime: "6 min read",
    publishedAt: "2026-05-04",
    updatedAt: "2026-12-22",
    heroImage: "/images/home/factory2.jpeg",
    heroAlt: "North American apparel manufacturing facility",
    supportPage: {
      label: "Explore USA and Canada sourcing",
      href: "/usa-canada-apparel-sourcing",
    },
    keywords: [
      "apparel manufacturing USA Canada",
      "nearshoring clothing production",
      "domestic apparel manufacturer",
    ],
    intro:
      "USA and Canada manufacturers are viable for many brands, especially those prioritizing fast feedback, shorter lead times, and supply chain transparency. The cost premium is real, but so are the business advantages for certain product categories and market segments.",
    takeaways: [
      "Nearshoring works best for basics, essentials, and reorders with fast turnaround.",
      "Lead times are shorter and supply transparency is clearer.",
      "Production minimums may differ, but the trade-off is often worth it for smaller brands.",
    ],
    sections: [
      {
        heading: "When nearshoring makes economic sense",
        paragraphs: [
          "USA and Canada manufacturing typically costs 30–50% more per unit than offshore production. That premium is only sensible if you gain something concrete: faster time-to-market, better communication, supply chain security, or a marketing advantage.",
          "Nearshoring is most profitable for products with thin, seasonal windows or high-velocity basics where the speed and flexibility justify the higher COGS.",
        ],
        bullets: [
          "Seasonal styles with tight launch windows (2–4 weeks)",
          "Basics that sell quickly and need repeat orders",
          "Test orders for new styles before offshore scaling",
          "Small launches or capsule collections aimed at domestic consumers",
        ],
      },
      {
        heading: "The supply chain advantage",
        paragraphs: [
          "Sourcing closer to home reduces logistics complexity, shortens lead times, and often allows tighter communication with production. Problems are visible faster. Changes can be implemented without crossing time zones.",
          "For brands concerned with supply chain transparency or those building narrative around domestic manufacturing, nearshoring is also a storytelling asset.",
        ],
        callout:
          "The real value of USA and Canada sourcing is agility, not just speed. If your business model depends on inventory turns and responsive production, nearshoring often pays for itself.",
      },
      {
        heading: "Structure orders for USA/Canada success",
        paragraphs: [
          "Because lead times are shorter and minimums may be tighter, structure orders carefully. Plan further ahead than you would for overseas production, lock in fabric early, and confirm delivery windows well in advance.",
          "Nearshoring manufacturers often expect clearer specs and tighter communication because the turnaround is faster.",
        ],
        bullets: [
          "Confirm MOQ and lead time by category before committing to design specs.",
          "Lock fabric and notions at least 6–8 weeks before bulk shipment.",
          "Set up a regular communication cadence during production.",
          "Plan for a slightly longer sampling phase to refine details upfront.",
        ],
      },
      {
        heading: "US customs: confirm who will import your order from January 2027",
        paragraphs: [
          "If an apparel order will enter the United States with a foreign importer of record, check the customs arrangements before agreeing to duty-paid delivery. US Customs and Border Protection (CBP) announced transitional guidance on 11 December 2026 for its interim final rule effective 5 January 2027.",
          "From 5 January, importers of record must declare whether they qualify as a US or foreign importer. CBP says its Automated Commercial Environment will issue warnings during phased enforcement through 5 May 2027. Foreign importers may temporarily use a licensed broker that is either CTPAT-certified or CTPAT-validated; CBP will announce the cutoff for broker applications to qualify for this flexibility.",
        ],
        bullets: [
          "Confirm the legal entity that will act as importer of record for each US shipment, including duty-paid orders.",
          "Ask your US customs broker to confirm the importer classification, broker eligibility and entry data needed before 5 January 2027.",
          "Check CBP's latest guidance before shipment, particularly the announced transition and broker application cutoff.",
        ],
      },
    ],
    relatedSlugs: ["moq-for-apparel-production", "apparel-compliance-checklist"],
    sources: [
      { label: "US Customs and Border Protection, 11 December 2026 implementation guidance for foreign importers of record", url: "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/436119e" },
    ],
  },
  {
    slug: "apparel-sampling-approval-process",
    title: "How to Manage Apparel Sampling and Build an Approval Workflow",
    excerpt:
      "A step-by-step guide to sampling clarity, approval gates, and avoiding costly revisions before bulk production.",
    category: "Production",
    readTime: "6 min read",
    publishedAt: "2026-05-03",
    updatedAt: "2026-05-03",
    heroImage: "/images/home/capability-knit.jpg",
    heroAlt: "Apparel sample approval and production planning",
    supportPage: {
      label: "See manufacturing capabilities",
      href: "/capabilities",
    },
    keywords: [
      "apparel sampling process",
      "sample approval workflow",
      "garment production samples",
    ],
    intro:
      "Sampling is the bridge between design concept and production reality. A clear sampling workflow saves time, prevents costly revisions, and builds confidence before bulk orders commit.",
    takeaways: [
      "A documented approval process prevents misaligned expectations.",
      "Be specific about what you are approving at each sample stage.",
      "Agree on revision limits upfront to avoid endless cycles.",
    ],
    sections: [
      {
        heading: "Define sample stages and approval gates",
        paragraphs: [
          "Most sampling processes include first sample, approval sample, and production sample stages. Each stage should have a clear purpose and decision gate. First sample establishes fit and basic construction. Approval sample confirms color, finish, and all trims. Production sample is the final check before bulk launch.",
          "Without clear gates, sampling drifts and costs spiral. A strong workflow sets expectations at each stage and requires sign-off before moving forward.",
        ],
        bullets: [
          "First sample: fit check, construction proof, basic approval",
          "Approval sample: color, trims, finish, labeling",
          "Production sample: final verification before bulk cut",
          "Set turnaround expectations for each stage in advance",
        ],
      },
      {
        heading: "Build a clear approval criteria checklist",
        paragraphs: [
          "Before samples arrive, your team should agree on what passes and what requires revision. This checklist keeps evaluations consistent and prevents scope creep.",
          "Share this checklist with the factory so they understand your standards and can plan revisions efficiently.",
        ],
        callout:
          "Approval clarity eliminates back-and-forth rework. When both sides know exactly what is being evaluated and why, samples move through cycles faster.",
      },
      {
        heading: "Set revision limits and move dates",
        paragraphs: [
          "Unlimited revisions destroy timelines and budgets. Establish upfront how many revision rounds are included and what happens if changes go beyond that. Most factories include one revision in the sampling fee; extra revisions are quoted separately.",
          "Pair revision limits with hard move dates. When you hit the limit or the date, you decide: approve, redesign for the next order, or scale back scope.",
        ],
        bullets: [
          "Included revisions: typically one round per sample stage",
          "Timeline: set a hard move date (e.g., approve by Day X or defer)",
          "Major vs. minor changes: agree on what counts as each",
          "Cost: clarify who pays for revisions beyond the standard allowance",
        ],
      },
    ],
    relatedSlugs: ["moq-for-apparel-production", "apparel-compliance-checklist"],
  },
  {
    slug: "why-source-apparel-bangladesh-not-domestic",
    title: "Why Brands Source Apparel from Bangladesh Instead of Domestic Manufacturing",
    excerpt:
      "A comparison of Bangladesh vs. USA/Canada/Europe manufacturing: cost structure, lead times, complexity capacity, and when each makes sense for your brand.",
    category: "Sourcing",
    readTime: "7 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-05-06",
    heroImage: "/images/home/factory2.jpeg",
    heroAlt: "Global apparel manufacturing comparison",
    supportPage: {
      label: "Explore Bangladesh manufacturing",
      href: "/factory",
    },
    keywords: [
      "Bangladesh apparel manufacturing vs USA",
      "where to manufacture clothes",
      "apparel sourcing comparison",
      "nearshoring vs offshore manufacturing",
      "best country for clothing manufacturing",
    ],
    intro:
      "The decision to source from Bangladesh, USA/Canada, Europe, or elsewhere is not just about cost. It is about lead time, capacity flexibility, complexity handling, and long-term supply chain scalability. Most global brands use multiple sourcing regions for different product types. This guide explains the trade-offs and helps you decide which regions align with your business.",
    takeaways: [
      "Bangladesh excels at high volume, complex styles, and established supply chains—but requires longer lead times.",
      "USA/Canada offers fast feedback, transparency, and shorter lead times—at 2–4x the per-unit cost.",
      "Europe is strong for premium/sustainable segments but often requires higher MOQ and longer timelines.",
      "The best strategy uses multiple regions: Bangladesh for bulk, domestic for testing or fast-moving essentials.",
    ],
    sections: [
      {
        heading: "Cost structure: Bangladesh advantage is real but not absolute",
        paragraphs: [
          "Bangladesh labor costs are 60–70% lower than USA/Canada and 50–60% lower than Europe. This translates to final garment costs that are typically 40–50% cheaper for basics and 25–35% cheaper for complex items. However, shipping, compliance, and sampling add overhead that narrows the gap for very small orders.",
          "For your first 500 units of a style, the Bangladesh cost advantage may be marginal. For your tenth reorder of 5,000 units, the advantage becomes substantial. That is why smart brands often test locally and scale offshore.",
        ],
        bullets: [
          "Basic knit T-shirt: Bangladesh ~$2.50–3.50 vs. USA ~$5.50–7.00",
          "Structured woven shirt: Bangladesh ~$4.50–6.50 vs. USA ~$10–14",
          "Denim jeans: Bangladesh ~$6–8 vs. USA ~$14–18",
          "Costs vary by factory, style complexity, and order volume.",
        ],
      },
      {
        heading: "Lead time is a trade-off, not a dealbreaker",
        paragraphs: [
          "Bangladesh production typically takes 30–45 days after order confirmation. USA/Canada is 10–21 days. The Bangladesh timeline is longer, but planning around it is possible—and increasingly necessary in competitive markets.",
          "For most apparel brands, one season's production plan is set 8–12 weeks in advance. That timeline accommodates Bangladesh sourcing for core/seasonal items easily. For fast-moving basics or urgent reorders, domestic is the only option.",
        ],
        bullets: [
          "Bangladesh: 5–7 day samples, 30–45 day bulk (depending on complexity)",
          "USA/Canada: 3–5 day samples, 10–21 day bulk",
          "Europe: 7–10 day samples, 20–35 day bulk",
          "Planning window is more important than raw lead time.",
        ],
      },
      {
        heading: "Complexity and style flexibility favor Bangladesh",
        paragraphs: [
          "Bangladesh factories have spent 30+ years perfecting complex garments: detailed wash effects on denim, intricate embroidery, custom dyes, mixed-fabric constructions. USA and European factories are strong on basics and premium items, but specialized complexity often favors Bangladesh expertise.",
          "If you design a 5-piece garment with custom dyeing, hand-binding, and specialty trims, Bangladesh offers more factories equipped to handle it. If you just need a rock-solid basic tee, domestic can match quality at higher cost.",
        ],
        bullets: [
          "Denim wash effects: Bangladesh has stronger specialist base",
          "Custom dyeing and advanced finishes: Bangladesh advantage",
          "Basic knits and wovens: Competitive across regions",
          "Sustainable/organic production: Growing strength in Bangladesh, strong in Europe",
        ],
      },
      {
        heading: "Supply chain resilience and transparency",
        paragraphs: [
          "USA/Canada sourcing offers direct factory relationships, easier audits, and faster communication. Bangladesh requires working through agents or larger suppliers, which adds a layer of complexity but also provides buffers during logistics disruptions.",
          "Post-COVID, many brands discovered that sole-sourcing any region created risk. A portfolio approach—core production in Bangladesh, fast-turn production domestically—manages risk while optimizing cost.",
        ],
        bullets: [
          "Transparency ranking: USA > Europe > Bangladesh (due to supply chain agents)",
          "Disruption recovery time: USA fastest, Bangladesh requires planning",
          "Supplier viability: Bangladesh offers more scale, USA offers more flexibility",
          "A balanced approach hedges risk while managing cost.",
        ],
      },
      {
        heading: "MOQ and order volume thresholds",
        paragraphs: [
          "Bangladesh factories efficiently handle orders from 300 units all the way to 100,000+ units per style. USA/Canada factories often optimize for specific volume bands: some prefer orders under 1,000 units, others want 2,000–5,000 minimum.",
          "For tiny test orders (100–300 units), neither option is ideal, but Bangladesh agents often bundle small orders together. For mid-range orders (500–2,000), both regions work. For scale (10,000+), Bangladesh becomes the obvious choice.",
        ],
        bullets: [
          "Tiny orders (100–500): Bangladesh via agents or sample specialists",
          "Mid-range (500–5,000): Both regions work; choose by timeline and cost",
          "Large-scale (10,000+): Bangladesh advantage widens due to efficiency and cost",
        ],
      },
      {
        heading: "Building a multi-region sourcing strategy",
        paragraphs: [
          "Most successful growing brands use a combination: Bangladesh for core seasonal/bulk production, USA/Canada for small fast-turn tests and best-sellers, maybe Europe for premium or sustainability-focused lines.",
          "Start by mapping your SKU mix by volume and timeline needs. High-volume/planned: Bangladesh. Test/urgent/best-sellers: Domestic. Premium/compliance-critical: Region-specific.",
        ],
        bullets: [
          "Core production (80% of volume): Bangladesh, 1–2 factories for redundancy",
          "Fast-turn production (15% of volume): USA/Canada or local agent",
          "Premium or specialty (5% of volume): Region matched to product story",
          "Rebalance annually as business scales and product mix shifts.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Bangladesh apparel manufacturing safe and compliant with US/EU standards?",
        answer: "Yes, major Bangladesh factories operating for international brands carry BSCI, WRAP, SEDEX, and even ISO certifications. The industry learned hard lessons in the 2010s and now invests heavily in compliance. That said, due diligence is required—audit the factory's certification status and ask for references from other brands.",
      },
      {
        question: "What happens if I have quality issues with a Bangladesh order?",
        answer: "Working through agents or suppliers can create delays in issue resolution, but most reputable factories stand behind their work. Build into your timeline 5–7 days for issue escalation and revised samples if needed. Establish clear quality standards and inspection checkpoints before bulk production starts.",
      },
      {
        question: "Can I switch suppliers mid-season if Bangladesh production is delayed?",
        answer: "Switching suppliers is disruptive and expensive. The better approach is to plan 8–12 weeks ahead and build buffer time into your schedule. If a crisis happens, having a secondary supplier (or a domestic backup for critical items) is your safety net. Plan ahead rather than improvise.",
      },
      {
        question: "Is nearshoring (USA/Canada) worth the premium for my brand?",
        answer: "It depends on your market and product. Nearshoring makes sense if: you sell to brands that value 'Made in USA' stories, you need frequent feedback cycles, or your products are high-volume fast-movers (reorders). For most small–mid-size brands, a hybrid approach (nearshoring for tests, Bangladesh for scale) is optimal.",
      },
      {
        question: "How do I manage a multi-region sourcing strategy without losing consistency?",
        answer: "Keep detailed specifications, reference samples, and QC standards documented. Build relationships with multiple factories and visit them periodically. Use the same third-party compliance auditors across regions. Consistency comes from process discipline, not single-source loyalty.",
      },
    ],
    relatedSlugs: [
      "how-to-choose-bangladesh-apparel-manufacturer",
      "apparel-compliance-checklist",
      "apparel-production-capacity-guide",
    ],
  },
  {
    slug: "european-apparel-sourcing-compliance-guide",
    title: "EU Apparel Manufacturing Compliance: A Buyer Checklist",
    excerpt: "A practical starting point for EU apparel buyers: fibre labels, German label approval, supplier evidence, due diligence and developing digital product passport rules.",
    category: "Compliance",
    readTime: "5 min read",
    publishedAt: "2026-05-06",
    updatedAt: "2026-12-23",
    heroImage: "/images/home/compliance-audit.png",
    heroAlt: "Illustration of apparel compliance documentation",
    supportPage: { label: "Discuss your sourcing requirements", href: "/inquiry" },
    keywords: ["apparel manufacturing compliance", "EU apparel sourcing", "textile labelling", "supplier due diligence"],
    intro: "EU apparel buyers need to distinguish legal product requirements from the evidence a particular retailer requests. This checklist helps buyers frame questions for a proposed supplier and check current official guidance for their products and markets.",
    takeaways: [
      "Check fibre composition labelling for the product and each intended EU market.",
      "An audit or certification can support due diligence, but no single named audit is a universal EU requirement.",
      "Textile-specific digital product passport requirements are still being developed.",
      "Confirm documents, factory details and commercial terms for the specific order."
    ],
    sections: [
      { heading: "Start with the product and its destination", paragraphs: ["For textile products sold in the EU, fibre composition labelling rules apply, with specific provisions and exceptions. Check the product category, permitted fibre names, relevant language requirements and any non-textile parts of animal origin against official guidance. Other rules may apply depending on the product and the market.", "Specify the garment, fabric composition, intended countries, age group and end use in your sourcing brief. Agree who will check the label and the final product before it is placed on the market."] },
      {
        heading: "What should I approve before ordering labels for Germany?",
        paragraphs: [
          "For garments within the scope of the textile labelling rules, Germany requires fibre composition information in German, including for online retail offers. Additional languages are permitted. Section 4 of the German Textile Labelling Act allows qualifying supply-chain transactions to use accompanying commercial documents, subject to the EU rules. Check applicable exceptions with the importer before consumer sale.",
          "Before approving bulk labels for a Germany-bound order, agree the required artwork and product listing text with the importer or responsible manufacturer."
        ],
        bullets: [
          "Request the actual fabric and component composition and the records supporting it.",
          "Check authorised fibre names, percentages in descending order where applicable, legibility and any required non-textile animal-origin indication on the garment label.",
          "Approve German or multilingual label artwork and the German fibre composition text for the online listing before ordering labels.",
          "Agree who signs off on the artwork, check a pre-production label against the approved version and confirm the final lot matches. Record any changes and corrections."
        ]
      },
      { heading: "Request evidence for the actual production facility", paragraphs: ["Ask who will make and process the order, which facilities are involved and which documents can be supplied. Compare facility names, scope and validity dates with the proposed work. A buyer may request social audit reports, corrective action plans or certificates, but requirements depend on the buyer, product and applicable rules.", "An audit describes an assessment at a point in time; it does not by itself guarantee ongoing compliance. Ask how findings are corrected and verified, and verify any certificate with its issuer where possible."], bullets: ["Identify sewing, washing, printing and other relevant facilities.", "Request recent applicable reports and follow-up on unresolved findings.", "Confirm material claims and the chain of supporting documents for the specific order."] },
      { heading: "Understand due diligence and future passport rules", paragraphs: ["The EU corporate sustainability due diligence directive applies to companies within its defined scope; it is not a blanket requirement for every apparel buyer to hold a particular factory audit. The Commission says the directive was amended in 2026, with national measures to be applied from 26 July 2029, subject to the stated reporting exception. Check current law and your company's circumstances.", "Textile apparel is a priority under the EU ecodesign framework. The Commission says textile-specific digital product passport requirements will be defined in a future delegated act. Mapping product and supplier records now can help preparation, but the final textile data requirements and compliance dates should not be assumed."] },
      { heading: "Prepare a useful request for a supplier", paragraphs: ["Share a technical pack or product description, fabrics, estimated quantities, destination markets, target delivery window and any retailer-specific documentation. Ask the proposed supplier to identify gaps and confirm which facilities and evidence are relevant before agreeing production.", "SourceLoom can discuss product development and factory arrangements for a particular brief. Facility documents, order size, price and timing should be confirmed for that project."] }
    ],
    faqs: [
      { question: "Does EU law require every apparel factory to have a BSCI audit?", answer: "No single named audit is a universal EU requirement for every apparel factory. Individual customers may require particular audit evidence, and legal obligations depend on the product, company and applicable law." },
      { question: "Are EU textile digital product passport requirements final?", answer: "The Commission says textile-specific requirements will be set in a future delegated act. Check its current textile guidance for developments." },
      { question: "What information should I include in a sourcing enquiry?", answer: "Include the garment type, fabric composition, quantities, destination countries, target dates and any buyer-specific testing, audit or documentation needs." }
    ],
    sources: [
      { label: "Your Europe: Textile labelling requirements", url: "https://europa.eu/youreurope/business/product-rules-compliance/textiles-and-footwear/textile-label/index_en.htm" },
      { label: "Germany: Textile Labelling Act, Section 4", url: "https://www.gesetze-im-internet.de/textilkennzg_2016/__4.html" },
      { label: "European Commission: Textile labelling rules", url: "https://transition-pathways.europa.eu/textiles/library-and-support-resources/textile-labelling-rules" },
      { label: "European Commission: Corporate sustainability due diligence", url: "https://commission.europa.eu/topics/business-and-industry/company-law-and-corporate-governance/corporate-sustainability-due-diligence_en" },
      { label: "European Commission: Textile apparel and the digital product passport", url: "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en" }
    ],
    relatedSlugs: ["eu-ecommerce-import-product-identifiers-apparel-2026", "eu-digital-product-passport-registry-textile-buyers-2026", "apparel-compliance-checklist", "how-to-choose-bangladesh-apparel-manufacturer"]
  },

  {
    slug: "woven-apparel-tech-pack-checklist",
    title: "Woven Apparel Tech Pack Checklist: What to Confirm Before Sampling",
    excerpt: "A practical pre-sampling checklist for small woven-apparel orders: lock the construction, label data, testing needs and approval gates before requesting a final quote.",
    category: "Sourcing",
    readTime: "8 min read",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    heroImage: "/images/home/capability-woven.jpg",
    heroAlt: "Woven apparel production",
    imageCaption: "Existing SourceLoom site image; used as a general woven-apparel illustration, not as proof of a specific order or facility.",
    supportPage: { label: "Explore woven apparel sourcing for the U.S.", href: "/woven-apparel-manufacturer-usa" },
    keywords: [
      "woven apparel tech pack checklist",
      "woven garment manufacturer",
      "small order woven clothing",
      "woven apparel sampling",
      "apparel sourcing checklist"
    ],
    intro: "A woven garment can look simple while hiding costly decisions: fabric construction, shrinkage, seam details, closures, labels and testing all affect the sample and the landed cost. Give a manufacturer one controlled brief before sampling so a small order is quoted against the same product definition.",
    takeaways: [
      "Define the garment, fabric and construction before comparing quotes.",
      "Separate confirmed requirements from items that still need a sample or lab result.",
      "Keep destination-market label and safety checks in the brief without treating a supplier statement as compliance proof.",
      "Approve a dated sample and measurement record before bulk fabric or production is released."
    ],
    sections: [
      {
        heading: "1. Lock the product definition",
        paragraphs: [
          "Start with one style number, product name and intended market. Add front and back flats, a measurement chart with tolerances, size range, colourways, order quantity by size and packing method. State whether the garment is a shirt, trouser, jacket, overshirt or another construction; 'woven' alone is not enough to price the work.",
          "Record the fabric composition, weight or target weight, weave or construction, finish, colour standard and whether the fabric is buyer-supplied or factory-sourced. If the fabric is not final, mark the field as provisional and ask for a revised quote after the swatch or lab result is approved."
        ],
        bullets: [
          "Style number and revision date",
          "Fabric composition, construction, weight and finish",
          "Bill of materials: shell, lining, interlining, buttons, zip, labels and packaging",
          "Measurement chart, tolerances and grading responsibility",
          "Quantity by colour and size, with acceptable substitutions clearly identified"
        ]
      },
      {
        heading: "2. Add woven-specific construction notes",
        paragraphs: [
          "Woven sampling needs more than a sketch. Mark seam type, stitch details, seam allowance, topstitch width, reinforcement points, pocket construction, placket or fly sequence, collar and cuff shape, closures, button placement and any fusing or lining requirement. Show the inside where it changes manufacturing or inspection.",
          "Ask the manufacturer to flag operations that change the quote or lead time, such as garment washing, special finishing, embroidery, print placement, metal trims or outsourced processes. A low unit price is not comparable if one quote excludes these operations."
        ]
      },
      {
        heading: "3. Put market checks beside the product data",
        paragraphs: [
          "For EU sales, textile products placed on the market must meet the applicable textile-labelling rules; confirm the fibre-composition and language requirements for the countries where the product will be sold. For U.S. sales, the FTC describes fibre content, country of origin and responsible-business identification rules, and its Care Labeling Rule requires care instructions for covered apparel.",
          "For U.S. adult apparel, ask the importer to record the fabric and the basis for any testing exemption under 16 CFR 1610.1(d). The garment must still meet the flammability standard. CPSC says it will not enforce the General Certificate of Conformity requirement for adult apparel that qualifies for this exemption. For covered adult apparel without an exemption, the importer needs a certificate based on testing or a reasonable testing program. Check children's garments separately.",
          "For imports that require a CPSC certificate, confirm the entry route with the broker. Electronic filing of certificate data began on 8 July 2026 for most imports. For goods withdrawn from a U.S. Foreign Trade Zone for consumption or warehousing, the requirement starts on 8 January 2027. Before booking shipment, agree who will supply the certificate data to the importer for filing at entry."
        ],
        bullets: [
          "Destination countries and sales channel",
          "Fibre-content, origin and care-label data owner",
          "Required test plan and the style/colour/size sample covered by each result",
          "Responsible importer or compliance contact",
          "Documents to retain with the approved style file"
        ]
      },
      {
        heading: "4. Use a five-gate sample approval",
        paragraphs: [
          "For a small order, approve in stages so a missing detail is found before bulk material is committed. Gate 1 is the paper brief and quote. Gate 2 is fabric, trim and colour approval. Gate 3 is the first sample for construction and fit. Gate 4 is a revised or size-set sample with measurement results. Gate 5 is the pre-production sample and final packing or label review.",
          "Write the decision, date, revision and open points after every gate. If a change affects measurements, fabric consumption, trims, testing or packaging, require the manufacturer to re-cost and re-date the affected line instead of relying on an old quote."
        ],
        bullets: [
          "No bulk release while a critical fit, fabric or label point is open.",
          "Keep photos and measurement tables tied to the same style revision.",
          "Define who pays for re-sampling caused by a buyer change or a production error.",
          "Record the accepted tolerance and the inspection method before production."
        ]
      },
      {
        heading: "5. Compare small-order quotes on the same worksheet",
        paragraphs: [
          "Ask each supplier to return the same fields: sample charge, sample lead time, unit price at each quantity, fabric minimum, colour minimum, trim minimum, testing cost, inspection arrangement, packing, freight basis, payment terms and quote validity. Separate one-time development costs from recurring unit costs.",
          "Do not describe a quantity as 'low MOQ' without writing the actual minimum by style, colour and fabric. A supplier may accept a small total order but require a larger fabric or trim minimum. If the first run is limited, ask whether colours can share fabric, whether a stock fabric is acceptable and what compromises that creates."
        ]
      },
      {
        heading: "A ready-to-send brief",
        paragraphs: [
          "Send the style number, destination, target quantity by colour and size, tech-pack revision, fabric and trim requirements, label data, testing questions, sample deadline and delivery window. Ask the manufacturer to return assumptions, exclusions, minimums and the next approval date in writing.",
          "For a sourcing discussion, include the product type, fabric target, quantity, destination market and documentation needs in the inquiry. The final capability, price, lead time and documents should be confirmed for the particular brief."
        ]
      }
    ],
    relatedSlugs: ["low-moq-factory-sourcing", "apparel-sampling-approval-process", "apparel-compliance-checklist"],
    faqs: [
      {
        question: "What should I send a woven apparel manufacturer before asking for a quote?",
        answer: "Send a style number, flats, measurement chart, fabric and trim details, quantity by colour and size, destination market, label requirements, sample deadline and any testing or inspection needs. Mark provisional fields clearly."
      },
      {
        question: "Can a small woven apparel order use a low MOQ?",
        answer: "Possibly, but check the minimum separately for the style, colour, fabric and trims. A small total order can still trigger a fabric or trim minimum, so ask for the actual quantity assumptions in the quote."
      },
      {
        question: "Does a factory certificate prove my garment is compliant?",
        answer: "Not by itself. Compliance depends on the product, destination, importer role, applicable rule and evidence for the specific style. Confirm the required tests, labels and documents with the responsible importer or adviser."
      }
    ],
    sources: [
      { label: "European Commission: Labelling and packaging / textile products", url: "https://trade.ec.europa.eu/access-to-markets/en/content/labelling-and-packaging" },
      { label: "U.S. FTC: Apparel and labeling", url: "https://www.ftc.gov/news-events/topics/tools-consumers/apparel-labeling" },
      { label: "U.S. FTC: Clothes Captioning and Care Labeling Rule", url: "https://www.ftc.gov/business-guidance/resources/clothes-captioning-complying-care-labeling-rule" },
      { label: "U.S. CPSC: Clothing FAQ and flammability standard", url: "https://www.cpsc.gov/FAQ/Clothing" },
      { label: "U.S. CPSC: Certificate filing dates and Foreign Trade Zone entries", url: "https://www.cpsc.gov/FAQ/eFiling-Frequently-Asked-Questions-FAQ" }
    ]
  },

];

export function getBlogPosts() {
  return [...blogPosts].sort((left, right) => {
    return new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime();
  });
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function buildFAQSchema(post: BlogPost) {
  if (!post.faqs || post.faqs.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

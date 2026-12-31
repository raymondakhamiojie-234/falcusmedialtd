// Single source of truth for verifiable company facts and published results.
// Every figure here comes from Falcus Media Ltd's own 2026 books or from
// Meta's earnings dashboard (screenshots in /public/proof). Keep it that way:
// do not add a number here that cannot be backed by a record.

export const COMPANY = {
  name: "Falcus Media Ltd",
  legalName: "FALCUS MEDIA LTD",
  rcNumber: "7022717",
  registry: "Corporate Affairs Commission (CAC), Nigeria",
  incorporated: "20 June 2023",
  incorporatedIso: "2023-06-20",
  law: "Companies and Allied Matters Act (CAMA) 2020",
  registeredOffice: "2 Ekezue Street, Off Eziokpor Road, Obiaruku, Ukwuani LGA, Delta State, Nigeria",
  address: {
    streetAddress: "2 Ekezue Street, Off Eziokpor Road",
    addressLocality: "Obiaruku",
    addressRegion: "Delta State",
    addressCountry: "NG"
  },
  directors: [
    { name: "Praise Ebube Uzu", role: "Chief Executive Officer" },
    { name: "Marvelous Chukwubuikem Uzu", role: "Director" },
    { name: "Mount-Zion Uzu", role: "Marketing Director" }
  ],
  taxNote: "Registered for tax with a Joint Tax Board (JTB) Tax Identification Number, issued 15 March 2024.",
  metaStatus: "Meta-verified business (business verification completed December 2026)",
  metaPartnerNote: "We are a Meta-verified business. We are not listed as an official Meta Business Partner.",
  cacSearchUrl: "https://search.cac.gov.ng",
  email: "support@falcusmedia.com",
  whatsapp: "+2349035250086",
  whatsappDisplay: "+234 903 525 0086",
  website: "https://falcusmedia.com/",
  facebookPage: "https://web.facebook.com/p/Falcus-Media-Ltd-100080158770131/"
};

// Headline results (from the company's own books).
export const RESULTS = [
  {
    value: "US$261K+",
    label: "Facebook creator earnings managed",
    detail: "Gross creator earnings we managed for client Pages, Jan–Oct 2026 (US$261,201.89)."
  },
  {
    value: "US$179.8K+",
    label: "Paid out to creators",
    detail: "Creator payouts made Jan–Oct 2026 (US$179,803.48)."
  },
  {
    value: "≈247",
    label: "Creator Facebook Pages managed",
    detail: "Pages from Nigeria and other African countries."
  },
  {
    value: "₦549M+",
    label: "Passed through to creators in 2025",
    detail: "Creator monetization received and passed through to creators, Jan–Aug 2025."
  }
];

export const RESULTS_FOOTNOTE =
  "Figures come from Falcus Media Ltd's own 2026 and 2025 records. November 2026 alone: about US$22,000 in creator earnings managed. Creator earnings vary and are never guaranteed.";

// Proof of earnings screenshots (Meta Business Suite earnings dashboard).
export const PROOF_GALLERY = [
  {
    src: "/proof/laff-nation-2026.webp",
    page: "Laff Nation",
    caption: "Laff Nation – approx. US$31.6K earned Jan 1 – Dec 12, 2026"
  },
  {
    src: "/proof/viraltv-adventures-2026.webp",
    page: "ViralTV Adventures",
    caption: "ViralTV Adventures – approx. US$3,007.77 earned Jan 1 – Dec 12, 2026"
  },
  {
    src: "/proof/promises-world-2026.webp",
    page: "Promise's World",
    caption: "Promise's World – approx. US$1.7K earned Jan 1 – Dec 12, 2026"
  },
  {
    src: "/proof/krazemama-fam-2026.webp",
    page: "Krazemama FAM",
    caption: "Krazemama FAM – approx. US$932.28 earned Jan 1 – Dec 12, 2026"
  },
  {
    src: "/proof/i-am-aura-2026.webp",
    page: "I Am Aura",
    caption: "I Am Aura – approx. US$590.32 earned Jan 1 – Dec 12, 2026"
  }
];

export const PROOF_SUMMARY =
  "Combined, 24 Pages on one of our manager profiles earned about US$39.4K from Jan 1 to Dec 12, 2026.";

export const PROOF_NOTE =
  "Figures are approximate earnings shown in Meta's earnings dashboard (Meta Business Suite); shared with creators' permission. Results vary; no earnings are guaranteed.";

// Real, public creator Pages we work with. Only add a Page with a verified URL.
export const CREATOR_PAGES = [
  {
    name: "Edith Hanson Tv",
    url: "https://www.facebook.com/profile.php?id=100075841222785",
    platform: "Facebook Page"
  },
  {
    name: "Bazz Blog",
    url: "https://www.facebook.com/bazzyblogtv",
    platform: "Facebook Page"
  }
];

export const CREATOR_STORIES = [
  {
    title: "Petermic1 earned his first US$10,000 on Facebook",
    text: "Petermic1, a comedian from Cameroon, earned his first US$10,000 on Facebook while working with Falcus Media."
  },
  {
    title: "Earning where Facebook monetization isn't available",
    text: "Creators in countries where Facebook monetization isn't available yet, such as Cameroon, Zambia and Zimbabwe, earn through our Nigeria-based Page management. A typical revenue share lets the creator keep 75–80%."
  }
];

// Honest FAQs, shared by the Services page and the FAQPage JSON-LD in index.html.
// If you change these, update the JSON-LD in index.html to match.
export const TRUST_FAQS = [
  {
    q: "Is Falcus Media Ltd a registered company?",
    a: "Yes. FALCUS MEDIA LTD is registered with the Corporate Affairs Commission (CAC), Nigeria, RC 7022717, incorporated on 20 June 2023 under CAMA 2020. You can check us on the CAC public search at search.cac.gov.ng."
  },
  {
    q: "Are you an official Meta partner?",
    a: "We are a Meta-verified business (business verification completed December 2026). We are not listed as an official Meta Business Partner, and we have no special escalation line inside Meta; appeals go through the same channels available to every business."
  },
  {
    q: "Do you ask for my password?",
    a: "No. We never ask for your personal password. Access is only through Meta Business portfolio roles that you control and can remove at any time."
  },
  {
    q: "Can you guarantee my account or monetization will be restored?",
    a: "No. We audit the issue, prepare evidence and file appeals through Meta's standard appeal and support channels. Outcomes are decided by Meta and are never guaranteed."
  },
  {
    q: "How do you charge for recovery work, and what is your refund policy?",
    a: "Recovery fees are milestone-based and set out in a written agreement before work starts. If we cannot start work, you get a full refund. Fees for work already submitted are non-refundable only where the signed agreement says so."
  },
  {
    q: "How much have creators earned with Falcus Media?",
    a: "From January to October 2026 we managed over US$261,000 in Facebook creator earnings for client Pages and paid out over US$179,800 to creators. In 2025 (January–August) over ₦549 million in creator monetization was received and passed through to creators. Earnings vary and are not guaranteed."
  },
  {
    q: "Can creators outside Nigeria work with you?",
    a: "Yes. Creators in countries where Facebook monetization isn't available yet, such as Cameroon, Zambia and Zimbabwe, earn through our Nigeria-based Page management, typically keeping 75–80% of earnings."
  },
  {
    q: "Can I speak to a creator you work with?",
    a: "Yes. Ask us and we'll connect you with one of our creators."
  }
];

// Client protection commitments (Company page, Services FAQ, Terms).
export const CLIENT_PROTECTION = [
  "We never ask for your personal password. Access is only through Meta Business portfolio roles you control and can remove at any time.",
  "No guaranteed outcomes on appeals or recoveries. We audit the issue, prepare evidence and file appeals through Meta's standard appeal and support channels; Meta decides the outcome.",
  "Fees for recovery work are milestone-based and agreed in writing before work starts.",
  "If we cannot start work, you get a full refund. Recovery fees for work already submitted are non-refundable only if the signed agreement says so."
];

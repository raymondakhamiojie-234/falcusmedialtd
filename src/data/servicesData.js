export const WHATSAPP_NUMBER = "+2349035250086";
export const SUPPORT_EMAIL = "support@falcusmedia.com";

// Interactive service options per platform.
// Only services we actually provide, within platform rules. We do not sell
// accounts, followers, views, watch hours or verification badges, and we do
// not offer WhatsApp automation.
export const PLATFORM_SERVICES = {
  Facebook: {
    color: "from-blue-600 to-indigo-600",
    badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    icon: "Facebook",
    options: [
      "Creator Page Monetization Management",
      "Monetization Eligibility Review",
      "Demonetization & Payout Restriction Appeal",
      "Disabled Page / Account Appeal Support",
      "Content Strategy for Reels & Long Videos"
    ]
  },
  Instagram: {
    color: "from-purple-600 via-pink-600 to-orange-500",
    badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    icon: "Instagram",
    options: [
      "Disabled Account Appeal Support",
      "Content & Reels Strategy",
      "Profile & Policy Compliance Review"
    ]
  },
  YouTube: {
    color: "from-red-500 to-red-600",
    badgeBg: "bg-red-500/10 text-red-400 border-red-500/20",
    icon: "Youtube",
    options: [
      "Channel Growth & Content Strategy",
      "YouTube Partner Program Readiness Review",
      "Copyright Claim & Strike Guidance"
    ]
  },
  TikTok: {
    color: "from-pink-500 via-rose-500 to-purple-600",
    badgeBg: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    icon: "Music",
    options: [
      "Short-Form Content Strategy",
      "Account Restriction Appeal Guidance"
    ]
  },
  Promotion: {
    color: "from-indigo-600 to-purple-700",
    badgeBg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    icon: "TrendingUp",
    options: [
      "Meta Ad Campaign Management",
      "Google Ads Campaign Management",
      "Influencer Campaign Management"
    ]
  }
};

// 9-card checkerboard visual grid for "Who We Are, What We Do".
// Stock photos are illustrative only; the proof tile is a real dashboard screenshot.
export const CHECKERBOARD_ITEMS = [
  {
    type: "image",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    alt: "Illustrative photo: a team planning social media content",
    tag: "Creative Strategy"
  },
  {
    type: "card",
    theme: "purple",
    title: "Creator Page Monetization Management",
    description: "We manage Facebook creator Pages and their monetization, then pay creators their share. Jan–Oct 2026: over US$261K in creator earnings managed and over US$179.8K paid out to creators.",
    linkText: "Read More",
    icon: "Compass"
  },
  {
    type: "image",
    imageUrl: "/proof/proof-1.webp",
    alt: "Real proof: a comedy Page we manage, approx. US$31.6K earned Jan 1 – Dec 12, 2026 (Meta Business Suite)",
    tag: "Real Earnings Proof"
  },
  {
    type: "card",
    theme: "dark",
    title: "Content Creation & Short-Form Video",
    description: "Content planning, hooks and editing guidance for Reels, long videos, TikTok and YouTube Shorts, built around what Meta's monetization programmes reward.",
    linkText: "Read More",
    icon: "Video"
  },
  {
    type: "image",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    alt: "Illustrative photo: a creator reviewing analytics on a laptop",
    tag: "Creator Growth"
  },
  {
    type: "card",
    theme: "purple",
    title: "Paid Social Advertising (Meta & Google)",
    description: "Meta and Google ad campaigns set up and managed to turn viewers into leads and customers, with clear reporting on what your budget achieved.",
    linkText: "Read More",
    icon: "Target"
  },
  {
    type: "image",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    alt: "Illustrative photo: reviewing campaign dashboards",
    tag: "Performance Data"
  },
  {
    type: "card",
    theme: "dark",
    title: "Account Appeals & Compliance",
    description: "We audit suspended Pages, demonetization, policy strikes and payout restrictions, prepare evidence and file appeals through Meta's standard appeal and support channels. Meta decides the outcome; we never guarantee it.",
    linkText: "Read More",
    icon: "ShieldCheck"
  },
  {
    type: "image",
    imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
    alt: "Illustrative photo: a client consultation",
    tag: "Client Support"
  }
];

export const generateWhatsAppLink = (platform, service) => {
  const text = encodeURIComponent(
    `FALCUS MEDIA SERVICE INQUIRY\n\n` +
    `Hello! I am on the Falcus Media website and would like to ask about:\n` +
    `• Platform: ${platform}\n` +
    `• Service: ${service}\n\n` +
    `Please share pricing, timelines and next steps.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${text}`;
};

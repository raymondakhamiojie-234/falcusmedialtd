// Blog posts. A full article = an entry with a `slug` + src/content/blog/<slug>.md (body only, no H1)
// + cover images in public/blog/<slug>/cover-1200.webp and cover-400.webp.
// The /blog/:slug page, its prerendered head, JSON-LD and the sitemap entry are driven from here.
// Entries without a slug are short summaries shown in a pop-up on /blog.
export const BLOG_POSTS = [
  {
    id: 8,
    slug: "youtube-partner-program-requirements-2027",
    title: "What Are the New YouTube Partner Program Requirements From 1 February 2027?",
    metaTitle: "YouTube Partner Program Requirements 2027: New Rules",
    description: "Learn the new YouTube Partner Program requirements from 1 February 2027, including 8,000 watch hours, Shorts monetization rules and the January deadline.",
    excerpt: "From 1 February 2027 new YPP applicants need 1,000 subscribers plus 8,000 qualified watch hours or 20 million Shorts views, and existing partners must accept the updated terms by 31 January.",
    category: "YouTube",
    author: "Falcus Media",
    date: "1 January 2027",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    readTime: "7 min read",
    image: "/blog/youtube-partner-program-requirements-2027/cover-1200.webp",
    imageSmall: "/blog/youtube-partner-program-requirements-2027/cover-400.webp",
    imageWidth: 1200,
    imageHeight: 670,
    imageAlt: "Photo of a hand holding a smartphone showing the YouTube mobile site, beside the YouTube logo and the title YouTube Partner Program: the new rules from 1 February 2027 (photo: Deepanker Verma on Pexels)",
    imageCredit: { name: "Deepanker Verma", source: "Pexels", url: "https://www.pexels.com/photo/close-up-of-youtube-app-on-smartphone-screen-41056712/" },
    tags: ["YouTube Partner Program", "YPP 2027", "Shorts"]
  },
  {
    id: 7,
    slug: "tiktok-creator-rewards-nigeria",
    title: "How Does the TikTok Creator Rewards Program Work, and Can Nigerian Creators Join?",
    metaTitle: "TikTok Creator Rewards Program: Nigeria & Eligibility",
    description: "Learn how the TikTok Creator Rewards Program works, its eligibility requirements, supported countries and how Nigerian creators can prepare for monetization.",
    excerpt: "How TikTok calculates Creator Rewards, the follower and view requirements, what counts as original, and why creators based in Nigeria can't join from Nigeria yet.",
    category: "TikTok",
    author: "Falcus Media",
    date: "1 January 2027",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    readTime: "8 min read",
    image: "/blog/tiktok-creator-rewards-nigeria/cover-1200.webp",
    imageSmall: "/blog/tiktok-creator-rewards-nigeria/cover-400.webp",
    imageWidth: 1200,
    imageHeight: 670,
    imageAlt: "Photo of a smartphone on a wooden table showing the TikTok logo, beside the TikTok logo and the title TikTok Creator Rewards: can Nigerian creators join? (photo: BM Amaro on Pexels)",
    imageCredit: { name: "BM Amaro", source: "Pexels", url: "https://www.pexels.com/photo/tik-tok-logo-on-smartphone-20716653/" },
    tags: ["TikTok", "Creator Rewards", "Nigeria"]
  },
  {
    id: 1,
    title: "How Facebook Content Monetization Works for African Creators",
    excerpt: "What Meta's content monetization programme pays for, what slows earnings down, and how creators in markets without direct access can still earn through a registered Nigerian manager.",
    category: "Meta",
    author: "Falcus Media",
    date: "December 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
    tags: ["Facebook", "Monetization", "Creator Tips"]
  },
  {
    id: 2,
    title: "Your Page Was Restricted or Disabled: What You Can Actually Do",
    excerpt: "How to read the enforcement notice, gather evidence and file an appeal through Meta's standard channels, and why nobody can honestly guarantee the outcome.",
    category: "Meta",
    author: "Falcus Media",
    date: "December 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    tags: ["Account Appeals", "Policy Compliance", "Security"]
  },
  {
    id: 3,
    title: "How to Spot a Fake 'Meta Partner' or Account Recovery Scam",
    excerpt: "Anyone asking for your password, or promising a guaranteed recovery through a 'direct line to Meta', is a red flag. Here is how to check who you are dealing with.",
    category: "General",
    author: "Falcus Media",
    date: "December 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=800&q=80",
    tags: ["Security", "Scam Awareness", "Business Verification"]
  },
  {
    id: 4,
    title: "Growing a YouTube Channel Toward the Partner Program",
    excerpt: "Audience retention, consistent uploads and search-friendly titles: the honest, slower path to the YouTube Partner Program, with no bought watch hours.",
    category: "YouTube",
    author: "Falcus Media",
    date: "January 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80",
    tags: ["YouTube Partner", "Video SEO", "Retention"]
  },
  {
    id: 5,
    title: "Short-Form Video Hooks That Keep Viewers Watching",
    excerpt: "Practical structures for the first three seconds of a Reel or TikTok, and how watch time feeds into both reach and earnings.",
    category: "TikTok",
    author: "Falcus Media",
    date: "January 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=800&q=80",
    tags: ["Reels", "TikTok", "Content Strategy"]
  },
  {
    id: 6,
    title: "Meta & Google Ads: Stop Paying for Vanity Metrics",
    excerpt: "Measure results against what you actually want: leads, sales or sign-ups. How tracking, audiences and creative testing make ad budgets go further.",
    category: "Meta",
    author: "Falcus Media",
    date: "December 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Performance Ads", "ROAS", "Google Ads"]
  }
];

export const BLOG_CATEGORIES = [
  "All",
  "Meta",
  "Instagram",
  "TikTok",
  "YouTube",
  "General"
];

export const FULL_POSTS = BLOG_POSTS.filter((p) => p.slug);
export const postBySlug = (slug) => FULL_POSTS.find((p) => p.slug === slug);

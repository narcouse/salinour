export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  metrics: string;
  benefits: string[];
  ctaText: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: "Web" | "Marketing" | "Branding" | "SEO" | "Content";
  imageUrl: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  tags: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatarUrl: string;
  };
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export const SERVICES_DATA: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    shortDescription: "High-performance, bespoke web platforms engineered for maximum conversion, built with modern React & Headless architecture.",
    detailedDescription: "We engineer lightning-fast digital assets using React, Next.js, and advanced cloud architectures. Our websites offer flawless performance, robust responsiveness, and premium intuitive flows that turn traffic into dedicated clients.",
    metrics: "99+ Lighthouse performance scores guaranteed.",
    benefits: [
      "Custom UI/UX styled exactly to your identity",
      "Headless CMS integration for dynamic management",
      "Optimized for high traffic & rapid checkout flow",
      "Full offline fallback & advanced local caching"
    ],
    ctaText: "Request Technical Audit"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Multi-channel expansion strategies utilizing high-conversion campaigns, user funnel mapping, and programmatic optimization.",
    detailedDescription: "Accelerate your customer acquisition across paid acquisition networks, retargeting pools, and automated marketing funnels. We base budgets on direct ROI statistics, matching customer acquisition cost to user lifetime value perfectly.",
    metrics: "Average 4.3x ROI scale across campaigns.",
    benefits: [
      "Programmatic ROI tracking dashboards",
      "Dynamic multi-tiered ad placement engines",
      "Audience custom cohort split testing",
      "Direct API integrations with lead storage"
    ],
    ctaText: "Launch Growth Campaign"
  },
  {
    id: "seo-optimization",
    title: "SEO Optimization",
    shortDescription: "Strategic technical audits, semantic keyword frameworks, and editorial authority engineering to unlock organic lead sources.",
    detailedDescription: "SEO is not a mystery—it is precise engineering. We restructure your site's semantic HTML, design speed-optimized schemas, and formulate backlink generation campaigns that put you in front of clients actively searching for your solutions.",
    metrics: "Average +120% organic traffic in 6 months.",
    benefits: [
      "Technical Core Web Vitals refinement",
      "Dense semantic crawl-budget engineering",
      "Localized state and region citation networks",
      "Competitive keyword moat creation"
    ],
    ctaText: "Get Enterprise SEO Audit"
  },
  {
    id: "branding-identity",
    title: "Branding & Identity",
    shortDescription: "Couture brand frameworks including distinct brand messaging, elite typography, custom guidelines, and sensory design assets.",
    detailedDescription: "We craft elite identities for progressive brands. Our designs transcend average templates by establishing custom color psychology, typography hierarchy, and a strong visual language that immediately establishes authority.",
    metrics: "Brand equity designed to command absolute premium pricing.",
    benefits: [
      "Full vector asset design & design system guidelines",
      "Tailor-made brand storytelling books",
      "Packaging, collateral & corporate asset suites",
      "Dynamic logo assets engineered for digital usage"
    ],
    ctaText: "Design Your Brand Identity"
  },
  {
    id: "content-creation",
    title: "Content Creation",
    shortDescription: "Elite, authoritative educational material, interactive product guides, copywrited landing pages, and long-form visual research.",
    detailedDescription: "Connect with high-value leaders by publishing high-fidelity, thoroughly researched content. From copywrited lead magnet landing pages to educational columns and visual newsletters, our team delivers value that breeds client devotion.",
    metrics: "Over 87% increase in readers engagement time.",
    benefits: [
      "Expert-written executive columns & blogs",
      "High-converting landing page copywriting",
      "Custom diagrams & interactive whitepapers",
      "Email marketing copy sequences aligned to launch"
    ],
    ctaText: "Acquire High-Value Readers"
  },
  {
    id: "growth-strategy",
    title: "Business Growth Strategy",
    shortDescription: "End-to-end consulting combining product-market fit analysis, monetization mapping, and high-level conversion rate improvements.",
    detailedDescription: "We act as your dedicated strategic partner. By mapping your existing user funnels, analyzing product monetization loops, and optimizing CTA placements, we uncover hidden revenue channels inside your existing platform.",
    metrics: "+32% average checkout completion rate uplift.",
    benefits: [
      "Comprehensive digital ecosystem evaluation",
      "Monetization and pricing structure design",
      "Lead generation system automation",
      "Direct advisory lines for continuous execution"
    ],
    ctaText: "Schedule Strategy Call"
  }
];

export const PROJECTS_DATA: PortfolioProject[] = [
  {
    id: "lux-stay",
    title: "Vesper Elite - Luxury Hospitality Platform",
    client: "Vesper Hospitality",
    category: "Web",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description: "Architected a custom rental experience for global premium villas, establishing sleek real-time booking interfaces and dynamic filter engines.",
    metricLabel: "Conversion Rate Increase",
    metricValue: "42%",
    tags: ["React & Tailwind", "Custom Reservation System", "Dynamic Asset Filtering", "Premium UX"]
  },
  {
    id: "fintech-scale",
    title: "Artemis Capital - Institutional Growth Funnels",
    client: "Artemis Group LLC",
    category: "Marketing",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    description: "Designed multi-tier acquisition channels and audience funnel structures targets high-net-worth investors, maximizing lead pre-qualifications.",
    metricLabel: "Capital Under Management Sourced",
    metricValue: "$18.4M",
    tags: ["Campaign Optimization", "User Experience Audit", "CRM Architecture", "High-End Asset Creation"]
  },
  {
    id: "medical-authority",
    title: "Apex Spine Clinic - Enterprise Search Position",
    client: "Apex Health Partners",
    category: "SEO",
    imageUrl: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    description: "Re-engineered core semantic schema elements and localization citation architecture to target local authority medical keywords.",
    metricLabel: "Inbound Monthly Bookings",
    metricValue: "310%",
    tags: ["Technical Audit", "Structured SEO Data", "Content Clustering", "Authority Backlink Campaign"]
  },
  {
    id: "vanguard-retail",
    title: "Elysian - High-Fashion Rebrand & Visual System",
    client: "Elysian House",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    description: "Formulated a comprehensive visual system including wordmarks, customized fonts, premium packaging design, and a complete high-contrast style guide.",
    metricLabel: "Average Brand Value Uplift",
    metricValue: "65%",
    tags: ["Identity System", "Premium Typography", "Creative Direction", "Luxury Packaging"]
  },
  {
    id: "tech-auth",
    title: "Synthetix AI - Strategic Authority Marketing",
    client: "Synthetix Software Inc",
    category: "Content",
    imageUrl: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80",
    description: "Crafted deep technical whitepapers, animated product diagrams, and developer blogs explaining machine learning pipelines concisely.",
    metricLabel: "Reader Session Duration Boost",
    metricValue: "4.5m",
    tags: ["Whitepaper Writing", "Technical Infographics", "Inbound Lead Funnel", "Social Distribution"]
  }
];

export const BLOG_DATA: BlogArticle[] = [
  {
    id: "headless-future-2026",
    title: "The Headless Web in 2026: Why Tradional Monoliths are Bleeding Inbound Leads",
    slug: "headless-future-2026",
    excerpt: "Lighthouse core web scores now directly influence ad costs and seo rank. Learn how headless React platforms salvage lost traffic by serving web pages in under 120ms.",
    content: "The landscape of internet commerce has evolved past standard templated monoliths. Search ranking parameters have introduced severe programmatic limits. Now, websites that fail to output page states in under 150ms are down-ranked silently, and their paid click rates are penalized with higher CPC rates.\n\nAt Salinour LLC, we build with headless architectures. By decoupling the interface from the backend processes, your global users download only static pre-rendered layouts paired with blazing fast component hydration. This not only scales user happiness but directly increases visual conversion by over 30%. In this comprehensive study, we detail actionable steps you can apply immediately to verify your site performance.",
    category: "Technology",
    author: {
      name: "Alex Vlasic",
      role: "Head of Engineering",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishedAt: "May 24, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    tags: ["Headless CMS", "React", "Core Web Vitals", "Speed Audit"]
  },
  {
    id: "high-ticket-conversion-ux",
    title: "Conversion Psychology: Aesthetic Cues that Attract Premium Corporate Clients",
    slug: "high-ticket-conversion-ux",
    excerpt: "Premium buyers interact differently. High-ticket conversions require precise whitespace configurations, subtle micro-motion cues, and layout confidence.",
    content: "When selling premium services or products, the design rules of standard e-commerce projects do not apply. Low-end sites rely on flashy, gamified banners, urgency widgets and massive colored pop-ups. High-end clients find this visual noise repelling.\n\nTo attract a luxury or institutional buyer, your visual style must communicate structural maturity, attention to detail, and a confident use of negative space. We call this 'confident restraint.' This article discusses the exact layout techniques, typographical tracking settings, and premium visual feedback patterns designed to make enterprise buyers pick up the phone with minimal friction.",
    category: "UX/UX Design",
    author: {
      name: "Isabella Cruz",
      role: "Creative Director",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishedAt: "May 18, 2026",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1542744095-291853a49531?auto=format&fit=crop&w=800&q=80",
    tags: ["Brand Psychology", "User Experience", "Enterprise Design", "Luxury Style"]
  },
  {
    id: "seo-semantic-mastery",
    title: "Beyond Keyword Density: Semantic Cluster Strategies to Own Organic Searches",
    slug: "seo-semantic-mastery",
    excerpt: "Modern search crawlers evaluate logical topical authority, not text density. Learn Salinour's proprietary structure designed to establish topical supremacy.",
    content: "Search engines are no longer simplistic string matching tools. They are knowledge networks powered by semantic matching engines that analyze context, author authority, and structural cohesion. If you are still stuffing repetitive keywords into your articles, your organic ranking is in serious jeopardy.\n\nWe design SEO systems based on Semantic Cluster Architecture. Instead of optimizing individual blog posts, we build a tightly integrated network of informational pillars, sub-pages, and local semantic nodes linked with highly structured JSON-LD schemes. This tells search crawlers that you are a definitive topical authority, elevating all your core business pages globally.",
    category: "SEO & Growth",
    author: {
      name: "Marcus Thorne",
      role: "Director of SEO",
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishedAt: "May 05, 2026",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["SEO Architecture", "Semantic Matching", "Inbound Marketing", "Organic Leads"]
  }
];

export const WHY_CHOOSE_US_DATA = [
  {
    title: "Creative Approach",
    description: "We don't repeat tired templates. Every asset is customized to create distinct separation between you and your direct competitors."
  },
  {
    title: "Expert Developer Team",
    description: "Our engineers are elite full-stack experts who prioritize performance, reliable code architectures, and modern styling solutions."
  },
  {
    title: "Custom Solutions",
    description: "Every organization is unique. We provide custom integrations, bespoke funnels, and systems optimized for your unique model."
  },
  {
    title: "Modern Technology",
    description: "Leverage advanced tools like React 19, Tailwind v4, headless content nodes, and optimized global CDN distributions."
  },
  {
    title: "Reliable Support",
    description: "Enjoy direct access to your dedicated project engineer, weekly visual reports, and continuous performance optimization audits."
  },
  {
    title: "Growth-Focused Strategy",
    description: "We align coding outputs directly to customer acquisition goals, turning design features into real revenue drivers."
  }
];

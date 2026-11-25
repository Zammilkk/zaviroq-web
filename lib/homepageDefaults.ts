export interface HeroStat {
  /** A number animates as a counter (e.g. 120 + "+"); text is shown as-is (e.g. "Free"). */
  value: number | string;
  suffix?: string;
  label: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  accentTitle: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  stats: HeroStat[];
}

export interface ClientItem {
  id: number;
  logo: string;
  name?: string;
  bg?: string;
}

export interface ClientsContent {
  eyebrow: string;
  title: string;
  titleAccent: string;
  items: ClientItem[];
}

export interface ApproachStep {
  num: string;
  title: string;
  desc: string;
}

export interface ApproachContent {
  eyebrow: string;
  headline: string;
  highlightText: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  steps: ApproachStep[];
}

export interface WhyChooseCard {
  num: string;
  title: string;
  desc: string;
  footerText: string;
}

export interface WhyChooseContent {
  eyebrow: string;
  headline: string;
  accent: string;
  description: string;
  posterUrl: string;
  videoUrl: string;
  cards: WhyChooseCard[];
}

export interface ServiceItem {
  id: number;
  title: string;
  desc: string;
  link?: string;
}

export interface ServicesContent {
  eyebrow: string;
  headline: string;
  description: string;
  items: ServiceItem[];
}

export interface PlatformItem {
  name: string;
  icon: string;
}

export interface PlatformsContent {
  eyebrow: string;
  title: string;
  titleAccent: string;
  items: PlatformItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  eyebrow: string;
  headline: string;
  description: string;
  mockupImage: string;
  items: FaqItem[];
}

export interface SeoContent {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  businessName: string;
  phone: string;
  email: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
}

export interface ImagesContent {
  logoDark: string;
  logoLight: string;
  approachImage: string;
  whyChoosePoster: string;
  whyChooseVideo: string;
  faqMockup: string;
  ogImage: string;
}

export interface HomepageFullData {
  hero: HeroContent;
  clients_section: ClientsContent;
  approach: ApproachContent;
  services_section: ServicesContent;
  why_choose: WhyChooseContent;
  platforms_section: PlatformsContent;
  faqs: FaqContent;
  seo: SeoContent;
  images: ImagesContent;
}

export const defaultHomepageData: HomepageFullData = {
  hero: {
    eyebrow: "PERFORMANCE-DRIVEN STRATEGY & GROWTH",
    title: "Digital Marketing Agency",
    accentTitle: "in Mangalore.",
    description: "Zaviroq is an ROI-driven digital marketing agency in Mangalore delivering custom website development, performance marketing, and organic search acceleration across Karnataka, India, and the GCC.",
    primaryCtaText: "Start Your Project",
    primaryCtaLink: "/contact",
    secondaryCtaText: "Our Services",
    secondaryCtaLink: "/services",
    stats: [
      { value: "Free", label: "Strategy Consultation" },
      { value: "Monthly", label: "Clear Reporting" },
      { value: "All-in-One", label: "Web, SEO & Ads" },
      { value: "Mangaluru", label: "Based In" }
    ]
  },
  clients_section: {
    eyebrow: "TRUSTED BY AMBITIOUS BRANDS",
    title: "Ambitious Brands in",
    titleAccent: "Mangalore & Beyond",
    items: [
      { id: 1, logo: "/partners/1.webp", name: "Partner 1" },
      { id: 2, logo: "/partners/2.webp", name: "Partner 2" },
      { id: 3, logo: "/partners/3.webp", name: "Partner 3" },
      { id: 4, logo: "/partners/4.webp", name: "Partner 4", bg: "black" },
      { id: 5, logo: "/partners/5.webp", name: "Partner 5" },
      { id: 6, logo: "/partners/6.webp", name: "Partner 6" },
      { id: 7, logo: "/partners/7.webp", name: "Partner 7" },
      { id: 8, logo: "/partners/8.webp", name: "Partner 8" },
      { id: 9, logo: "/partners/9.webp", name: "Partner 9" }
    ]
  },
  approach: {
    eyebrow: "OUR APPROACH",
    headline: "Strategy First.",
    highlightText: "Mangalore Businesses.",
    description: "As an experienced SEO company and website development company in Mangalore, we combine search strategy, modern UI/UX design, and ROI-focused ad campaigns tailored to local market dynamics.",
    ctaText: "Let's Build Together",
    ctaLink: "/contact",
    image: "/OUR-APPROACH.avif",
    steps: [
      {
        num: "01",
        title: "UNDERSTAND",
        desc: "We learn about your business, audience, market and goals to find the right opportunities."
      },
      {
        num: "02",
        title: "STRATEGIZE",
        desc: "We create a tailored roadmap that aligns with your specific growth and revenue targets."
      },
      {
        num: "03",
        title: "CREATE",
        desc: "Our design, development and marketing teams bring ideas to life with precision and speed."
      },
      {
        num: "04",
        title: "GROW",
        desc: "We analyze data, measure KPIs, optimize conversions, and scale your brand in Mangalore."
      }
    ]
  },
  services_section: {
    eyebrow: "OUR SERVICES",
    headline: "What We Do",
    description: "High-performing digital marketing and technology solutions engineered for growth.",
    items: [
      { 
        id: 1, 
        title: "Website Design", 
        desc: "High-performing, custom UI/UX websites and landing pages built to convert visitors into loyal clients.",
        link: "/services/website-design"
      },
      { 
        id: 2, 
        title: "SEO Optimization", 
        desc: "Local search dominance, technical SEO audits, and high-authority backlinks to improve Google search visibility.",
        link: "/services/seo"
      },
      { 
        id: 3, 
        title: "Paid Advertising", 
        desc: "Targeted Google Search, Meta ads, and precision PPC campaigns that drive profitable client acquisition.",
        link: "/services/paid-advertising"
      },
      { 
        id: 4, 
        title: "Social Media Marketing", 
        desc: "Viral Reels, organic audience growth, and strategic community management across Instagram and LinkedIn.",
        link: "/services/social-media-marketing"
      },
      { 
        id: 5, 
        title: "Website Development", 
        desc: "Modern Next.js, React, and WordPress architectures engineered for ultra-fast sub-second speeds.",
        link: "/services/website-development"
      },
      { 
        id: 6, 
        title: "E-Commerce Solutions", 
        desc: "Custom Shopify and WooCommerce storefronts with secure payment gateways and checkout optimization.",
        link: "/services/ecommerce-development"
      },
      { 
        id: 7, 
        title: "Branding & Identity", 
        desc: "Distinctive logo design, brand guideline manuals, and high-impact marketing collateral.",
        link: "/services/branding"
      },
      { 
        id: 8, 
        title: "AI & Automation", 
        desc: "Custom AI chatbots, Zapier workflow pipelines, and automated customer lead capture systems.",
        link: "/services/ai-automation"
      },
      { 
        id: 9, 
        title: "Business Software", 
        desc: "Bespoke hotel ERPs, executive KPI dashboards, and tailored internal management software.",
        link: "/services/business-software"
      }
    ]
  },
  why_choose: {
    eyebrow: "WHY",
    headline: "Why Choose",
    accent: "ZAVIROQ?",
    description: "We combine strategy, creativity, and technology to help businesses grow — no matter where you are. With a fully remote team, we deliver high-quality solutions at a more affordable cost, without compromising on excellence.",
    posterUrl: "/assets/images/why-img.avif",
    videoUrl: "/assets/images/zaviroq-videos.mp4",
    cards: [
      {
        num: "01",
        title: "Remote-First Advantage",
        desc: "Our fully remote setup helps us stay efficient and cost-effective — so you get premium solutions at affordable prices.",
        footerText: "MORE VALUE, LESS OVERHEAD"
      },
      {
        num: "02",
        title: "Expert Team",
        desc: "Work with a skilled team of designers, developers, and marketers who are experts in their fields and passionate about your success.",
        footerText: "SPECIALISTS YOU CAN TRUST"
      },
      {
        num: "03",
        title: "Always Here for You",
        desc: "Time zone is not a barrier. Our team is available whenever you need support, updates, or guidance.",
        footerText: "REAL SUPPORT. ANYTIME."
      },
      {
        num: "04",
        title: "Focused on Your Growth",
        desc: "We don't just deliver services — we become your growth partner, aligned with your long-term goals and success.",
        footerText: "YOUR GROWTH OUR PRIORITY"
      }
    ]
  },
  platforms_section: {
    eyebrow: "PERFORMANCE ECOSYSTEM",
    title: "Platforms",
    titleAccent: "We Work Across",
    items: [
      { name: "Google Ads", icon: "https://cdn.simpleicons.org/googleads/4285F4" },
      { name: "Meta Ads", icon: "https://cdn.simpleicons.org/meta/0668E1" },
      { name: "LinkedIn Ads", icon: "https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg" },
      { name: "Microsoft Advertising", icon: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
      { name: "Google Analytics", icon: "https://cdn.simpleicons.org/googleanalytics/F9AB00" },
      { name: "Search Console", icon: "https://cdn.simpleicons.org/googlesearchconsole/4285F4" },
      { name: "Tag Manager", icon: "https://cdn.simpleicons.org/googletagmanager/246FDB" }
    ]
  },
  faqs: {
    eyebrow: "FAQ",
    headline: "Got Questions? We've Got Answers.",
    description: "Everything you need to know about working with Zaviroq. Still have a question? We're just a message away.",
    mockupImage: "/assets/images/faq-mockup.png",
    items: [
      {
        question: "What services does Zaviroq offer?",
        answer: "We offer website design, SEO, graphic design, and advertising solutions to help businesses build a strong digital presence and grow online."
      },
      {
        question: "How does your remote working model work?",
        answer: "We operate entirely online, collaborating via advanced project management tools and video conferencing to deliver seamless global service."
      },
      {
        question: "Why are your services affordable?",
        answer: "By maintaining a distributed remote team and minimizing corporate overhead, we pass on those cost savings directly to our clients without compromising quality."
      },
      {
        question: "How long does it take to complete a website?",
        answer: "Most custom corporate websites take 4 to 8 weeks depending on complexity, features, and the speed of feedback cycles."
      },
      {
        question: "Do you provide ongoing support?",
        answer: "Yes, we offer comprehensive maintenance and retainer packages to ensure your digital assets remain secure and up-to-date."
      },
      {
        question: "Can I request custom services?",
        answer: "Absolutely. We specialize in custom-tailored solutions engineered specifically for your unique business architecture."
      },
      {
        question: "How can I get started?",
        answer: "Simply reach out via our contact form or book a free consultation call. We'll audit your current setup and propose a strategic roadmap."
      },
      {
        question: "Do you work with international clients?",
        answer: "Yes, we partner with businesses worldwide, including India, the UAE, Saudi Arabia, and beyond, with seamless remote collaboration and timezone-aligned support."
      }
    ]
  },
  seo: {
    title: "Digital Marketing Agency in Mangalore | Zaviroq",
    description: "Zaviroq is an ROI-driven digital marketing agency in Mangalore delivering custom website development, performance marketing, and organic search acceleration.",
    canonicalUrl: "https://www.zaviroq.com/",
    ogTitle: "Digital Marketing Agency in Mangalore | Zaviroq",
    ogDescription: "Zaviroq is an ROI-driven digital marketing agency in Mangalore delivering custom website development, performance marketing, and organic search acceleration.",
    ogImage: "/og-image.png",
    businessName: "Zaviroq - Digital Marketing Agency in Mangalore",
    phone: "+917483830582",
    email: "info@zaviroq.com",
    addressLocality: "Mangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN"
  },
  images: {
    logoDark: "/logo.svg",
    logoLight: "/zaviroq-logo-white.png",
    approachImage: "/OUR-APPROACH.avif",
    whyChoosePoster: "/assets/images/why-img.avif",
    whyChooseVideo: "/assets/images/zaviroq-videos.mp4",
    faqMockup: "/assets/images/faq-mockup.png",
    ogImage: "/og-image.png"
  }
};

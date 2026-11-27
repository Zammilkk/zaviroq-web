import { getServiceSupabase } from './supabaseServer';
import newBlogPosts from "@/data/blogPosts.json";

export interface BlogBullet {
  title: string;
  desc: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  content: string[];
  bullets?: BlogBullet[];
  quote?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  authorBio?: string;
  image: string;
  featured?: boolean;
  tags: string[];
  lead?: string;
  sections?: BlogSection[];
  content: string[];
}

const basePosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'how-seo-can-grow-your-business-in-2026',
    title: 'How SEO Can Grow Your Business in 2026',
    excerpt: 'SEO is one of the most cost-effective ways to get found by customers online. Here is how to use it in 2026 for real business growth.',
    category: 'Digital Marketing',
    date: 'Nov 20, 2026',
    readTime: '6 min read',
    author: 'Muzammil Zammil',
    authorRole: 'Founder & Digital Strategist at Zaviroq',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'Muzammil is a digital marketing expert with over 5 years of experience in SEO, performance marketing, and business growth strategies. He helps brands build a strong and profitable online presence.',
    image: '/assets/images/digital-marketing-laptop-3d.png',
    featured: false,
    tags: ['SEO', 'Digital Marketing', 'Business Growth', 'Online Visibility'],
    lead: 'SEO continues to be one of the most powerful and cost-effective ways to get more visibility, traffic, and customers online. Here’s how you can leverage it in 2026 for real business growth.',
    sections: [
      {
        id: 'why-seo-still-matters',
        heading: 'Why SEO Still Matters in 2026',
        content: [
          'With more businesses moving online, competition for attention is higher than ever. SEO helps your website rank on search engines, attract the right audience, and build long-term credibility for your brand.',
          'While paid ads require recurring budget to maintain impressions, organic search delivers compounding equity. When prospects search for solutions to high-stakes problems, appearing at the top of organic results signals immediate authority and trustworthiness that paid placements rarely match.',
          'Search engines have evolved from keyword-matching directories into semantic answer engines. Modern search algorithms evaluate experience, expertise, authoritativeness, and trustworthiness (E-E-A-T), rewarding websites that prioritize user experience and technical precision.'
        ]
      },
      {
        id: 'key-seo-strategies',
        heading: 'Key SEO Strategies to Focus On',
        content: [
          'Winning in organic search today demands a unified strategy spanning keyword intent, content depth, technical health, and digital authority. Here are the core pillars that drive measurable pipeline revenue:'
        ],
        bullets: [
          {
            title: 'Right Keywords',
            desc: 'Target what your customers are actually searching for with high commercial intent.'
          },
          {
            title: 'High-Quality Content',
            desc: 'Create useful, relevant, and trustworthy content that directly answers buyer inquiries.'
          },
          {
            title: 'Strong Website Structure',
            desc: 'Make your site fast, mobile-friendly, accessible, and frictionless to navigate.'
          },
          {
            title: 'Build Authority',
            desc: 'Earn quality backlinks, brand citations, and industry trust across your niche.'
          }
        ],
        quote: "SEO isn't just about ranking — it's about being found by the right people, at the right time, with the right message."
      },
      {
        id: 'real-impact-on-business',
        heading: 'The Real Impact on Your Business',
        content: [
          'A strong SEO strategy brings in consistent, high-intent traffic, qualified leads, and sustained conversions. It also reduces your dependency on escalating paid ad costs, making it a predictable growth engine for the long term.',
          'When technical performance is aligned with user expectations, bounce rates plummet and session duration increases. This algorithmic feedback loop informs search engines that your domain satisfies customer demands better than competitor alternatives.'
        ]
      },
      {
        id: 'final-thoughts',
        heading: 'Final Thoughts',
        content: [
          'In 2026, SEO is not just an optional tactic — it is a foundational growth necessity. With strategic execution, continuous optimization, and technical discipline, your business can capture market share, attract higher-value clients, and outpace competitors.',
          'The businesses that thrive tomorrow are those investing today in sustainable digital infrastructure, verified expertise, and flawless user experiences.'
        ]
      }
    ],
    content: [
      'SEO continues to be one of the most powerful and cost-effective ways to get more visibility, traffic, and customers online. Here’s how you can leverage it in 2026 for real business growth.',
      'With more businesses moving online, competition for attention is higher than ever. SEO helps your website rank on search engines, attract the right audience, and build long-term credibility for your brand.',
      'Winning in organic search today demands a unified strategy spanning keyword intent, content depth, technical health, and digital authority.',
      'A strong SEO strategy brings in consistent, high-intent traffic, leads, and sales. It also reduces your dependency on paid ads, making it a sustainable growth channel for the long term.'
    ]
  },
  {
    id: 'post-2',
    slug: 'why-a-professional-website-still-matters-in-the-ai-era',
    title: 'Why a Professional Website Still Matters in the AI Era',
    excerpt: 'Discover how a well-built, human-centered website builds credibility, improves visibility, and drives real business growth even in the age of AI.',
    category: 'Web Development',
    date: 'Nov 20, 2026',
    readTime: '6 min read',
    author: 'Zaviroq Team',
    authorRole: 'Web Architecture & UX Engineers',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'The Zaviroq engineering team designs and crafts enterprise Next.js applications, custom e-commerce infrastructure, and bespoke web platforms.',
    image: '/assets/images/service-web-dev-card.png',
    featured: true,
    tags: ['Web Development', 'UI/UX', 'AI Era', 'Branding'],
    lead: 'In an era where AI can generate templates in seconds, why are forward-thinking businesses doubling down on bespoke, engineered web platforms?',
    sections: [
      {
        id: 'first-impressions',
        heading: 'The Power of First Impressions & Brand Equity',
        content: [
          'Your website is the single digital surface you truly own. While social platforms throttle organic reach and algorithmic feeds change weekly, your primary domain remains your flagship headquarters.',
          'Generic AI-generated sites all share identical aesthetics, sluggish bundles, and hollow messaging. Custom architecture communicates craft, stability, and longevity, reassuring enterprise buyers that you are an established industry leader.'
        ]
      },
      {
        id: 'speed-and-conversion',
        heading: 'Speed, Accessibility, and Conversion Engineering',
        content: [
          'Conversion rate optimization is an engineering discipline. Every millisecond of delay costs revenue. Custom Next.js frontends built with static generation, edge caching, and server-side streaming ensure your pages load instantly across mobile devices.',
          'By tailoring checkout funnels, interactive configurators, and customer portals specifically to your buyer journeys, you eliminate friction and maximize lifetime customer value.'
        ],
        quote: 'A website is not an online brochure — it is your most reliable 24/7 sales representative and customer conversion engine.'
      },
      {
        id: 'future-proof',
        heading: 'Future-Proofing Your Digital Stack',
        content: [
          'Modern headless architectures allow you to swap backends, integrate AI automation pipelines, and expand globally without rebuilding from scratch. A bespoke digital foundation scales alongside your business.'
        ]
      }
    ],
    content: [
      'Discover how a well-built, human-centered website builds credibility, improves visibility, and drives real business growth even in the age of AI.',
      'Your website is the single digital surface you truly own. While social platforms throttle organic reach and algorithmic feeds change weekly, your primary domain remains your flagship headquarters.',
      'Custom architecture communicates craft, stability, and longevity, reassuring enterprise buyers that you are an established industry leader.'
    ]
  },
  {
    id: 'post-3',
    slug: 'complete-seo-checklist-for-business-websites-2026',
    title: 'A Complete SEO Checklist for Business Websites in 2026',
    excerpt: 'A practical, up-to-date SEO checklist to improve rankings, drive organic traffic, and grow your business online.',
    category: 'SEO',
    date: 'Nov 18, 2026',
    readTime: '8 min read',
    author: 'Muzammil Zammil',
    authorRole: 'Founder & Digital Strategist at Zaviroq',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'Muzammil is a digital marketing expert with over 5 years of experience in SEO, performance marketing, and business growth strategies.',
    image: '/assets/images/service-seo-card.png',
    featured: false,
    tags: ['SEO', 'Technical SEO', 'Checklist', 'Rankings'],
    lead: 'Search algorithms have grown more sophisticated. Use this authoritative checklist to audit technical health, content resonance, and indexation.',
    sections: [
      {
        id: 'technical-seo',
        heading: '1. Technical Foundation & Core Web Vitals',
        content: [
          'Verify clean canonical links, proper Schema.org JSON-LD structured data, responsive viewports, and rapid Largest Contentful Paint (LCP) times under 2.5 seconds.',
          'Ensure XML sitemaps exclude noindex and thin utility routes, and maintain a streamlined robots.txt directing bot budgets toward high-value landing pages.'
        ]
      },
      {
        id: 'on-page-optimization',
        heading: '2. On-Page Search Intent Architecture',
        content: [
          'Map single primary target keywords per URL to eliminate internal cannibalization. Craft compelling title tags under 60 characters and meta descriptions under 160 characters.',
          'Structure content with semantic H1, H2, and H3 hierarchies that answer direct user queries concisely before elaborating with deep authoritative analysis.'
        ],
        quote: 'Google doesn’t reward keyword repetition — it rewards comprehensive topic resolution and frictionless user satisfaction.'
      }
    ],
    content: [
      'A practical, up-to-date SEO checklist to improve rankings, drive organic traffic, and grow your business online.',
      'Verify clean canonical links, proper Schema.org JSON-LD structured data, responsive viewports, and rapid Largest Contentful Paint (LCP) times.',
      'Map single primary target keywords per URL to eliminate internal cannibalization and structure content with semantic hierarchies.'
    ]
  },
  {
    id: 'post-4',
    slug: 'meta-ads-vs-google-ads-which-works-best',
    title: 'Meta Ads vs Google Ads: Which Works Best for Your Business?',
    excerpt: 'A clear comparison of Meta Ads and Google Ads to help you choose the right platform for better leads and ROI.',
    category: 'Digital Marketing',
    date: 'Nov 15, 2026',
    readTime: '7 min read',
    author: 'Zaviroq Team',
    authorRole: 'Paid Performance Architects',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'The Zaviroq performance marketing team manages high-ROAS ad budgets across Meta, Google Search, and YouTube.',
    image: '/assets/images/service-performance-card.png',
    featured: false,
    tags: ['Google Ads', 'Meta Ads', 'Paid Advertising', 'ROI'],
    lead: 'Should you invest in high-intent search capture or visual demand generation? Here is how to allocate your paid acquisition capital for maximum return.',
    sections: [
      {
        id: 'google-ads-intent',
        heading: 'Google Ads: Capturing Active High-Intent Demand',
        content: [
          'When potential buyers actively search for a solution (e.g., "SEO agency in Mangalore" or "custom CRM developers"), Google Search Ads intercept them at the moment of intent.',
          'Cost-per-click can be higher, but conversion velocity is unmatched because the customer already acknowledges their problem and is evaluating providers.'
        ]
      },
      {
        id: 'meta-ads-discovery',
        heading: 'Meta Ads: Generating Latent Demand Through Visual Storytelling',
        content: [
          'Instagram and Facebook excel at introducing products to buyers who didn’t know they existed. By leveraging rich video creatives, interactive carousels, and lookalike audiences, Meta cultivates new interest.',
          'The winning formula for high-growth brands is a hybrid flywheel: use Meta Ads to generate brand awareness and social proof, and Google Ads + SEO to capture the resulting search demand.'
        ],
        quote: 'Google captures existing market demand; Meta creates new market desire. The most profitable campaigns harmonize both.'
      }
    ],
    content: [
      'A clear comparison of Meta Ads and Google Ads to help you choose the right platform for better leads and ROI.',
      'When potential buyers actively search for a solution, Google Search Ads intercept them at the moment of intent.',
      'Instagram and Facebook excel at introducing products to buyers through rich video creatives, interactive carousels, and lookalike audiences.'
    ]
  },
  {
    id: 'post-5',
    slug: 'how-ai-automation-can-save-time-and-grow-your-business',
    title: 'How AI Automation Can Save Time and Grow Your Business',
    excerpt: 'Explore practical ways to use AI automation in marketing, content, and operations to work smarter and scale faster.',
    category: 'AI & Automation',
    date: 'Nov 12, 2026',
    readTime: '6 min read',
    author: 'Zaviroq Team',
    authorRole: 'AI & Systems Specialists',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'Engineers designing autonomous workflow agents, CRM data enrichment, and intelligent customer routing pipelines.',
    image: '/assets/images/service-branding-card.png',
    featured: false,
    tags: ['AI Automation', 'Productivity', 'Operations', 'Growth'],
    lead: 'Automation is no longer reserved for Fortune 500 corporations. Discover how modern AI pipelines streamline repetitive workflows.',
    sections: [
      {
        id: 'operational-efficiency',
        heading: 'Automating Lead Triage & Customer Qualification',
        content: [
          'Instant response times dramatically improve closing rates. By connecting inbound form webhooks to intelligent LLM classification agents, inquiries are scored and routed to account executives within seconds.',
          'Automated data enrichment pulls company size, tech stack, and budget indicators, giving your sales reps full context before jumping on a discovery call.'
        ]
      },
      {
        id: 'content-workflows',
        heading: 'Supercharging Marketing & Reporting Operations',
        content: [
          'AI tools should never replace strategic thinking, but they drastically accelerate research, data aggregation, and performance synthesis. Marketing teams can summarize cross-channel metrics into weekly executive dashboards automatically.'
        ]
      }
    ],
    content: [
      'Explore practical ways to use AI automation in marketing, content, and operations to work smarter and scale faster.',
      'Instant response times dramatically improve closing rates by routing inquiries to account executives within seconds.',
      'AI tools accelerate research, data aggregation, and performance synthesis, empowering teams to operate with lean efficiency.'
    ]
  },
  {
    id: 'post-6',
    slug: 'custom-website-vs-template-whats-right-for-you',
    title: 'Custom Website vs Template: What’s Right for You?',
    excerpt: 'Understand the key differences, pros, and cons to choose the best website approach for your business goals.',
    category: 'Web Development',
    date: 'Nov 10, 2026',
    readTime: '5 min read',
    author: 'Zaviroq Team',
    authorRole: 'Full Stack Engineers',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'Specialists in custom frontend performance, headless CMS integration, and scalable web platforms.',
    image: '/assets/images/card1.png',
    featured: false,
    tags: ['Web Development', 'Next.js', 'WordPress', 'Custom Sites'],
    lead: 'Should you deploy a pre-made template or invest in custom engineered architecture? We break down the real trade-offs in speed, security, and ROI.',
    sections: [
      {
        id: 'template-tradeoffs',
        heading: 'When Templates Make Sense — And Where They Fail',
        content: [
          'For pre-seed validation, templates offer quick setup. However, they carry bloated CSS/JS libraries, vulnerability risks from unmaintained plugins, and rigid design constraints that dilute brand uniqueness.',
          'As soon as your business scales, modifying template code becomes an expensive maintenance burden that hurts search rankings and customer experience.'
        ]
      },
      {
        id: 'custom-advantage',
        heading: 'The Enterprise Custom Advantage',
        content: [
          'Custom Next.js platforms ship zero unused JavaScript, achieve 90+ mobile performance scores, and implement bespoke conversion funnels tailored precisely to your buyers.',
          'Security is inherently superior because there are no vulnerable third-party plugins exposed to public exploit databases.'
        ]
      }
    ],
    content: [
      'Understand the key differences, pros, and cons to choose the best website approach for your business goals.',
      'For pre-seed validation, templates offer quick setup, but carry bloated code, security vulnerabilities, and rigid design constraints.',
      'Custom Next.js platforms ship zero unused code, achieve superior performance, and safeguard brand equity.'
    ]
  },
  {
    id: 'post-7',
    slug: 'digital-marketing-for-hotels-direct-bookings',
    title: 'Digital Marketing for Hotels: Get More Direct Bookings',
    excerpt: 'Proven digital strategies to increase hotel visibility, get more direct bookings, and build a stronger brand online.',
    category: 'Industry Insights',
    date: 'Nov 08, 2026',
    readTime: '7 min read',
    author: 'Muzammil Zammil',
    authorRole: 'Founder & Digital Strategist at Zaviroq',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'Muzammil advises hospitality groups, luxury boutique properties, and resorts across the GCC and South India on direct guest acquisition.',
    image: '/assets/images/card2.png',
    featured: false,
    tags: ['Hotels', 'Hospitality', 'Direct Bookings', 'Local SEO'],
    lead: 'Online Travel Agencies (OTAs) charge 15-25% commissions on every stay. Learn how modern hospitality brands claw back direct bookings.',
    sections: [
      {
        id: 'local-seo-hotels',
        heading: 'Google Business Profile & Geo-Intent Dominance',
        content: [
          'Travelers search for accommodations based on precise locations and amenities. Optimizing Google Maps listings with 360 virtual tours, high-resolution photography, and automated review response workflows secures prime placement in local 3-packs.'
        ]
      },
      {
        id: 'direct-booking-engines',
        heading: 'Frictionless Direct Booking UX',
        content: [
          'If your website checkout takes longer than booking on an OTA, guests will leave. Offering clear direct-booking incentives (free breakfast, early check-in, flexible cancellation) and a mobile-optimized 2-step reservation flow dramatically lifts margins.'
        ]
      }
    ],
    content: [
      'Proven digital strategies to increase hotel visibility, get more direct bookings, and build a stronger brand online.',
      'Optimizing Google Maps listings with virtual tours, verified amenities, and automated review responses secures prime local placement.',
      'A frictionless mobile-optimized reservation flow with exclusive direct-booking incentives protects profit margins.'
    ]
  },
  {
    id: 'post-8',
    slug: '5-digital-strategies-to-grow-your-business-in-2026',
    title: '5 Digital Strategies to Grow Your Business in 2026',
    excerpt: 'Actionable and result-driven strategies to boost your online presence, generate quality leads, and increase revenue.',
    category: 'Business Growth',
    date: 'Nov 05, 2026',
    readTime: '6 min read',
    author: 'Muzammil Zammil',
    authorRole: 'Founder & Digital Strategist at Zaviroq',
    authorAvatar: '/assets/images/zaviroq-founder.png',
    authorBio: 'Muzammil is a digital marketing expert with over 5 years of experience in SEO, performance marketing, and business growth strategies.',
    image: '/assets/images/card3.png',
    featured: false,
    tags: ['Business Growth', 'Strategy', 'Digital Presence', 'Revenue'],
    lead: 'Digital commerce is shifting rapidly. Here are five non-negotiable growth pillars that separate high-growth scaleups from stagnant competitors.',
    sections: [
      {
        id: 'omnichannel-authority',
        heading: '1. Build an Omnichannel Authority Hub',
        content: [
          'Do not rely solely on one acquisition channel. Distribute educational, high-value insights across search, LinkedIn, YouTube, and targeted email nurture sequences to capture buyers at every stage of consideration.'
        ]
      },
      {
        id: 'retention-flywheel',
        heading: '2. Focus on Customer Retention & LTV Expansion',
        content: [
          'Acquiring new customers is 5x more costly than retaining existing ones. Implement automated onboarding sequences, customer health monitoring, and proactive satisfaction check-ins to build brand advocates.'
        ]
      }
    ],
    content: [
      'Actionable and result-driven strategies to boost your online presence, generate quality leads, and increase revenue.',
      'Distribute educational insights across search, social, and email nurture sequences to capture buyers at every stage of consideration.',
      'Implement automated onboarding sequences and proactive retention touchpoints to maximize lifetime customer value.'
    ]
  }
];

// Newer posts (added with scripts/add-blog-posts.mjs) come first.
export const allBlogPosts: BlogPost[] = [...(newBlogPosts as BlogPost[]), ...basePosts];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return allBlogPosts.find((p) => p.slug === slug || p.id === slug);
}

let memoryCache: BlogPost[] | null = null;
let lastCacheFetchTime = 0;
const CACHE_TTL_MS = 5000; // 5 seconds in-memory cache to prevent duplicate queries per render while keeping data live

export async function getLiveBlogPostsAsync(forceRefresh = false): Promise<BlogPost[]> {
  const now = Date.now();
  if (!forceRefresh && memoryCache && memoryCache.length > 0 && (now - lastCacheFetchTime < CACHE_TTL_MS)) {
    return memoryCache;
  }

  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      const { data, error } = await supabase
        .from('homepage_content')
        .select('data')
        .eq('key', 'blog_posts_bundle')
        .maybeSingle();

      if (!error && data && data.data && Array.isArray(data.data.posts) && data.data.posts.length > 0) {
        memoryCache = data.data.posts;
        lastCacheFetchTime = now;
        return memoryCache as BlogPost[];
      }
    }
  } catch (e) {
    console.error('Error fetching blog posts from Supabase:', e);
  }

  if (memoryCache && memoryCache.length > 0) {
    return memoryCache;
  }

  memoryCache = allBlogPosts;
  lastCacheFetchTime = now;
  return memoryCache;
}

export async function getLiveBlogPostBySlugAsync(slug: string): Promise<BlogPost | undefined> {
  const posts = await getLiveBlogPostsAsync();
  return posts.find((p) => p.slug === slug || p.id === slug);
}

export async function saveLiveBlogPostsAsync(posts: BlogPost[]): Promise<boolean> {
  memoryCache = posts;
  lastCacheFetchTime = Date.now();
  try {
    const supabase = getServiceSupabase();
    if (supabase) {
      const { error } = await supabase
        .from('homepage_content')
        .upsert(
          {
            key: 'blog_posts_bundle',
            data: { posts, updatedAt: new Date().toISOString() },
          },
          { onConflict: 'key' }
        );

      if (error) {
        console.error('Error saving blog posts to Supabase:', error);
      }
    }
    return true;
  } catch (e) {
    console.error('Error in saveLiveBlogPostsAsync:', e);
    return false;
  }
}

export async function addLiveBlogPostAsync(post: BlogPost): Promise<BlogPost> {
  const posts = await getLiveBlogPostsAsync();
  const updated = [post, ...posts];
  await saveLiveBlogPostsAsync(updated);
  return post;
}

export async function updateLiveBlogPostAsync(post: BlogPost): Promise<BlogPost> {
  const posts = await getLiveBlogPostsAsync();
  const updated = posts.map((p) => (p.id === post.id || p.slug === post.slug ? post : p));
  await saveLiveBlogPostsAsync(updated);
  return post;
}

export async function deleteLiveBlogPostAsync(idOrSlug: string): Promise<boolean> {
  const posts = await getLiveBlogPostsAsync();
  const updated = posts.filter((p) => p.id !== idOrSlug && p.slug !== idOrSlug);
  await saveLiveBlogPostsAsync(updated);
  return true;
}


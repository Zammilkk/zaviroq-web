import { IntroSplit, IndexList, type IndexItem } from '../about/Editorial';
import { Timeline, FaqSplit } from '../about/AboutStory';
import s from '../about/AboutStory.module.css';

/** Server-rendered overview for /services: intro, all-services index, process and FAQs. */

const services: IndexItem[] = [
  { name: 'SEO Services', href: '/services/seo', desc: 'Local SEO, technical SEO, on-page SEO and link building so you rank on Google search and Google Maps.' },
  { name: 'Google Ads & Paid Advertising', href: '/services/paid-advertising', desc: 'Google Ads, Meta Ads and YouTube campaigns with call, WhatsApp and lead tracking from day one.' },
  { name: 'Website Design', href: '/services/website-design', desc: 'Mobile-first business, corporate and landing page designs, plus redesigns that protect your rankings.' },
  { name: 'Website Development', href: '/services/website-development', desc: 'Custom, WordPress, React and Next.js websites, web applications and ongoing maintenance.' },
  { name: 'E-commerce Development', href: '/services/ecommerce-development', desc: 'Shopify, WooCommerce and custom online stores with UPI, COD, shipping and GST set up properly.' },
  { name: 'Social Media Marketing', href: '/services/social-media-marketing', desc: 'Social media management and Instagram marketing with Reels, posts and replies to your community.' },
  { name: 'Digital Marketing', href: '/services/digital-marketing', desc: 'Content marketing, lead generation and online reputation management to win and convert more enquiries.' },
  { name: 'Branding & Design', href: '/services/branding', desc: 'Logos, brand identity, company profiles and packaging that make your business look consistent.' },
  { name: 'Video Production', href: '/services/video-production', desc: 'Promotional videos, corporate films and video editing for ads, Reels and YouTube.' },
  { name: 'Email Marketing', href: '/services/email-marketing', desc: 'Newsletters, automated drip sequences and B2B cold email outreach done responsibly.' },
  { name: 'AI Automation', href: '/services/ai-automation', desc: 'AI chatbots for your website and WhatsApp, and workflow automation that removes repetitive tasks.' },
  { name: 'Business Software', href: '/services/business-software', desc: 'Custom business software, dashboards and hotel ERP systems built around how you work.' },
];

const steps = [
  { title: 'Free consultation', desc: 'We learn about your business, goals and current website or marketing, and tell you honestly what will help most.' },
  { title: 'Clear proposal', desc: 'You get a plan with scope, timeline and price. Nothing starts until you approve it.' },
  { title: 'Delivery', desc: 'We do the work and keep you updated, sharing drafts and previews for your feedback.' },
  { title: 'Reporting and support', desc: 'Ongoing services get a monthly report; projects get training, handover and support after launch.' },
];

const faqs = [
  { q: 'Which service do I need?', a: "It depends on your goal. If people can't find you on Google, start with SEO or Google Ads. If your website looks outdated or doesn't bring enquiries, start with website design. Book a free consultation and we'll recommend the right starting point." },
  { q: 'Can I combine several services?', a: 'Yes, and it often works better. For example, a new website with SEO and Google Ads means your pages, rankings and ads are planned together instead of by different vendors.' },
  { q: 'Do you work with small businesses?', a: 'Yes. Most of our clients are small and medium businesses. We scope work to your budget and start with what will make the biggest difference.' },
  { q: 'How does pricing work?', a: 'Projects like websites get a fixed quote. Ongoing services like SEO, ads and social media run on monthly plans. We quote after a free consultation, and GST is added to invoices as required.' },
  { q: 'Do I have to sign a long contract?', a: "No. Ongoing services run month to month with 30 days' written notice, so you stay because the work is good." },
];

export default function ServicesOverview() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <IntroSplit
        id="services-intro-title"
        title="Digital Marketing & Web Services Under One Roof"
        lead="Zaviroq helps businesses in Mangaluru and beyond get found online, look professional and turn visitors into enquiries, with websites, SEO, advertising, social media and automation from one team."
        paragraphs={[
          "When your website, search rankings and ads are handled by different people, they rarely work together. We plan them as one: the website is built to rank and convert, SEO targets the searches your customers make, and ads send people to pages designed to turn clicks into calls.",
          "You can start with a single service or combine several. Every engagement begins with a free consultation, a clear proposal, and honest monthly reporting for ongoing work.",
        ]}
      />
      <IndexList id="services-all-title" title="All Our Services" intro="Choose a service to see what's included, how it works and common questions." items={services} />
      <Timeline id="services-how-title" title="How Working With Us Works" steps={steps} />
      <FaqSplit id="services-faq-title" title="Services FAQs" intro="Common questions before choosing a service." faqs={faqs} />
    </div>
  );
}

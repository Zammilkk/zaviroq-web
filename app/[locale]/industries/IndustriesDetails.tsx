import { IntroSplit, IndexList, type IndexItem } from '../about/Editorial';
import { FaqSplit } from '../about/AboutStory';
import s from '../about/AboutStory.module.css';

/** Server-rendered detail for /industries: what we do for each industry, with links to the relevant services. */

const industries: IndexItem[] = [
  {
    name: 'Real estate & builders',
    desc: 'Buyers research projects online long before a site visit. We build project websites and landing pages, run Google and Meta campaigns for enquiries, and help you rank for searches like "flats in Mangalore".',
    links: [{ label: 'Google Ads', href: '/services/paid-advertising/google-ads' }, { label: 'Landing pages', href: '/services/website-design/landing-page-design' }, { label: 'Local SEO', href: '/services/seo/local-seo' }],
  },
  {
    name: 'Travel & tourism',
    desc: 'Travellers compare options across Google, Instagram and booking sites. We create booking-ready websites, social content that shows your experiences, and campaigns that reach people planning trips.',
    links: [{ label: 'Website design', href: '/services/website-design' }, { label: 'Instagram marketing', href: '/services/social-media-marketing/instagram-marketing' }, { label: 'Meta Ads', href: '/services/paid-advertising/meta-ads' }],
  },
  {
    name: 'Hotels, resorts & homestays',
    desc: 'Every booking through an OTA costs commission. We help you win more direct bookings with a fast booking website, strong Google Maps presence and review management, and can build hotel management software.',
    links: [{ label: 'Local SEO', href: '/services/seo/local-seo' }, { label: 'Hotel ERP', href: '/services/business-software/hotel-erp-system' }, { label: 'Reputation management', href: '/services/digital-marketing/online-reputation-management' }],
  },
  {
    name: 'Healthcare & clinics',
    desc: 'Patients search "doctor near me" and read reviews before booking. We optimise your Google Business Profile, build clear service pages with appointment booking, and help you collect genuine patient reviews.',
    links: [{ label: 'Local SEO', href: '/services/seo/local-seo' }, { label: 'Website design', href: '/services/website-design' }, { label: 'Reputation management', href: '/services/digital-marketing/online-reputation-management' }],
  },
  {
    name: 'Industrial & manufacturing',
    desc: 'B2B buyers want specifications, capabilities and proof before they send an RFQ. We build product and capability websites, rank you for the products buyers search for, and run targeted outreach.',
    links: [{ label: 'Corporate websites', href: '/services/website-design/corporate-website-design' }, { label: 'SEO', href: '/services/seo' }, { label: 'B2B cold email', href: '/services/email-marketing/b2b-cold-email' }],
  },
  {
    name: 'E-commerce & retail',
    desc: 'Online shoppers expect fast pages, easy checkout and trusted payments. We build Shopify and WooCommerce stores with UPI and COD, improve product SEO, and run Shopping and Meta campaigns.',
    links: [{ label: 'Shopify', href: '/services/ecommerce-development/shopify-development' }, { label: 'E-commerce SEO', href: '/services/seo/ecommerce-seo' }, { label: 'Meta Ads', href: '/services/paid-advertising/meta-ads' }],
  },
  {
    name: 'Education & training',
    desc: 'Students and parents compare institutes online during admission season. We build course and admission pages, run lead campaigns at the right times, and grow your presence on social media.',
    links: [{ label: 'Lead generation', href: '/services/digital-marketing/lead-generation' }, { label: 'Google Ads', href: '/services/paid-advertising/google-ads' }, { label: 'Social media', href: '/services/social-media-marketing/social-media-management' }],
  },
  {
    name: 'Corporate & B2B services',
    desc: 'Decision-makers judge your credibility from your website and LinkedIn. We create professional corporate websites, publish useful content, and help you reach the right companies with outreach.',
    links: [{ label: 'Corporate websites', href: '/services/website-design/corporate-website-design' }, { label: 'Content marketing', href: '/services/digital-marketing/content-marketing' }, { label: 'B2B cold email', href: '/services/email-marketing/b2b-cold-email' }],
  },
];

const faqs = [
  { q: 'Do you only work with these industries?', a: "No. These are industries where digital marketing makes a big difference and where we often focus. If your industry isn't listed, contact us; the same principles of being found, trusted and easy to contact apply to most businesses." },
  { q: 'Will you understand my industry?', a: 'We start every project by learning how your customers search, compare and decide, and we ask you about the details that matter in your market before recommending anything.' },
  { q: 'Which service should a local business start with?', a: 'For most local businesses, a clear mobile-friendly website and an optimised Google Business Profile come first, because that is where nearby customers find and judge you. Ads can then bring faster enquiries.' },
  { q: 'Do you work with businesses outside Mangaluru?', a: 'Yes. We work with businesses across Dakshina Kannada and Udupi, and remotely with clients across India, the UAE and Saudi Arabia.' },
];

export default function IndustriesDetails() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <IntroSplit
        id="industries-intro-title"
        title="Digital Marketing Built Around Your Industry"
        lead="Customers in every industry search, compare and decide differently. We plan your website, search and advertising around how your customers actually choose, not a one-size-fits-all package."
        paragraphs={[
          'A hotel needs direct bookings, a clinic needs patients who trust it, and a manufacturer needs qualified RFQs. The tools overlap, but the priorities, keywords and messages are different. Here is what we focus on for each industry we commonly work with.',
        ]}
      />
      <IndexList id="industries-list-title" title="What We Do for Each Industry" intro="Each industry links to the services that usually matter most." items={industries} />
      <FaqSplit id="industries-faq-title" title="Industries FAQs" intro="Common questions from businesses in different sectors." faqs={faqs} />
    </div>
  );
}

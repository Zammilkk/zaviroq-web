import s from '../about/AboutStory.module.css';
import { Timeline, FaqSplit } from '../about/AboutStory';
import { BUSINESS } from '@/lib/businessInfo';

/**
 * Server-rendered Contact page details: office, hours, next steps and FAQs.
 * Rendered from the contact layout so search engines see it without running JavaScript.
 */
const steps = [
  { title: 'Send your enquiry', desc: 'Use the form, call, WhatsApp or email us with a few details about your business and what you need.' },
  { title: 'We reply', desc: 'We usually reply within one working day to ask any questions and arrange a call or meeting.' },
  { title: 'Free consultation', desc: 'We discuss your goals, review your current website or marketing, and recommend the right approach.' },
  { title: 'Clear proposal', desc: 'You get a proposal with scope, timeline and price. Nothing starts until you approve it.' },
];

const faqs = [
  { q: 'Is the first consultation free?', a: "Yes. The first consultation is free and there's no obligation. We'll learn about your business and recommend what will help most." },
  { q: 'How quickly will you reply?', a: 'We usually reply within one working day. For anything urgent, call or WhatsApp us during office hours.' },
  { q: 'Do I need to visit your office?', a: "No. You're welcome to visit our office in Konaje, Mangaluru, but most projects run smoothly over video calls, email and WhatsApp." },
  { q: 'Do you work with clients outside Mangaluru?', a: 'Yes. We work with businesses across Dakshina Kannada and Udupi, and remotely with clients across India, the UAE and Saudi Arabia.' },
  { q: 'What should I prepare before we talk?', a: "Just a short description of your business, what you want to achieve, your website if you have one, and any timeline or budget in mind. We'll guide you through the rest." },
];

export default function ContactDetails() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const a = BUSINESS.address;

  return (
    <div className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className={s.band} aria-labelledby="contact-office-title">
        <div className={s.inner}>
          <div className={s.side}>
            <h2 id="contact-office-title" className={s.title}>Our Office in Mangaluru</h2>
            <aside className={s.card} aria-label="Contact details">
              <dl className={s.cardRows}>
                <div className={s.cardRow}><dt>Address</dt><dd>{a.streetAddress}, {a.addressLocality}, {a.addressRegion} {a.postalCode}</dd></div>
                <div className={s.cardRow}><dt>Hours</dt><dd>{BUSINESS.hoursDisplay}</dd></div>
                <div className={s.cardRow}><dt>Phone</dt><dd>{BUSINESS.telephoneDisplay} (call or WhatsApp)</dd></div>
                <div className={s.cardRow}><dt>Email</dt><dd>{BUSINESS.email}</dd></div>
              </dl>
              <div className={s.cardActions}>
                <a href={BUSINESS.mapsLink} className={s.cardBtn} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
                <a href={BUSINESS.whatsappLink} className={s.cardBtnGhost} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </div>
            </aside>
          </div>
          <div className={s.prose}>
            <p className={s.lead}>
              Zaviroq is based in Konaje, Mangaluru, close to Deralakatte and Mangalore University. Visit us during office hours, or
              reach us by phone, WhatsApp or email.
            </p>
            <p className={s.para}>
              We work with businesses across Dakshina Kannada and Udupi, and remotely with clients across India, the UAE and Saudi
              Arabia. Most projects run smoothly over video calls and WhatsApp, so you don&apos;t need to be nearby to work with us.
            </p>
            <p className={s.para}>
              Whether you need a new website, better Google rankings, more leads from ads or help with social media, tell us a little
              about your business and we&apos;ll suggest the right next step, with no obligation.
            </p>
          </div>
        </div>
      </section>

      <Timeline id="contact-next-title" title="What Happens After You Contact Us" steps={steps} />

      <FaqSplit id="contact-faq-title" title="Contact FAQs" intro="Common questions before getting in touch." faqs={faqs} />
    </div>
  );
}

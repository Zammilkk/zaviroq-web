import s from '../about/AboutStory.module.css';
import { BUSINESS } from '@/lib/businessInfo';

/**
 * Server-rendered Contact page details: office, hours, next steps, areas served and FAQs.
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
  { q: 'What should I prepare before we talk?', a: 'Just a short description of your business, what you want to achieve, your website if you have one, and any timeline or budget in mind. We\'ll guide you through the rest.' },
];

export default function ContactDetails() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className={s.story} aria-labelledby="contact-office-title">
        <div className={s.storyText}>
          <span className={s.badge}>Visit or call us</span>
          <h2 id="contact-office-title" className={s.title}>Our Office in Mangaluru</h2>
          <p className={s.para}>
            Zaviroq is based in Konaje, Mangaluru, close to Deralakatte and Mangalore University. You can visit us during office hours,
            or reach us by phone, WhatsApp or email. We work with businesses across Dakshina Kannada and Udupi, and remotely with
            clients across India, the UAE and Saudi Arabia.
          </p>
          <p className={s.para}>
            Whether you need a new website, better Google rankings, more leads from ads or help with social media, tell us a little
            about your business and we&apos;ll suggest the right next step, with no obligation.
          </p>
        </div>

        <aside className={s.founder} aria-label="Contact details">
          <div>
            <h3 className={s.founderName}>Zaviroq</h3>
            <p className={s.founderRole}>Digital Marketing &amp; Web Development</p>
          </div>
          <p className={s.founderBio}>
            <strong>Address:</strong> {BUSINESS.address.streetAddress}, {BUSINESS.address.addressLocality}, {BUSINESS.address.addressRegion} {BUSINESS.address.postalCode}
            <br />
            <strong>Hours:</strong> {BUSINESS.hoursDisplay}
            <br />
            <strong>Phone &amp; WhatsApp:</strong> {BUSINESS.telephoneDisplay}
            <br />
            <strong>Email:</strong> {BUSINESS.email}
          </p>
          <a href={BUSINESS.mapsLink} className={s.founderLink} target="_blank" rel="noopener noreferrer">Open in Google Maps →</a>
          <a href={BUSINESS.whatsappLink} className={s.founderLink} target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a>
        </aside>
      </section>

      <section className={s.section} aria-labelledby="contact-next-title">
        <h2 id="contact-next-title" className={s.title}>What Happens After You Contact Us</h2>
        <ol className={s.steps}>
          {steps.map((st, i) => (
            <li key={i} className={s.step}>
              <span className={s.stepNum}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={s.stepTitle}>{st.title}</h3>
              <p className={s.stepDesc}>{st.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section} aria-labelledby="contact-faq-title">
        <h2 id="contact-faq-title" className={s.title}>Contact FAQs</h2>
        <div className={s.faqs}>
          {faqs.map((f, i) => (
            <details key={i} className={s.faq}>
              <summary className={s.faqQ}>{f.q}</summary>
              <p className={s.faqA}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

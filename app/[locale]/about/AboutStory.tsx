import s from './AboutStory.module.css';
import { BUSINESS } from '@/lib/businessInfo';

/**
 * Optional About-page sections: agency story, founder, how we work, FAQs.
 * Stored under `story` in the About page content. Each block renders only when it has content.
 * Also emits Person + FAQPage structured data.
 */
export interface AboutStoryData {
  badge?: string;
  title?: string;
  paragraphs?: string[];
  founder?: { name?: string; role?: string; bio?: string; image?: string; linkedin?: string };
  howWeWork?: Array<{ title: string; desc: string }>;
  faqs?: Array<{ q: string; a: string }>;
}

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export function Timeline({ id, title, steps }: { id: string; title: string; steps: Array<{ title: string; desc: string }> }) {
  return (
    <section className={s.band} aria-labelledby={id}>
      <div className={s.innerStack}>
        <h2 id={id} className={s.title}>{title}</h2>
        <ol className={s.steps}>
          {steps.map((st, i) => (
            <li key={i} className={s.step}>
              <span className={s.stepNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={s.stepTitle}>{st.title}</h3>
              <p className={s.stepDesc}>{st.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FaqSplit({ id, title, intro, faqs }: { id: string; title: string; intro?: string; faqs: Array<{ q: string; a: string }> }) {
  return (
    <section className={s.band} aria-labelledby={id}>
      <div className={s.inner}>
        <div className={s.side}>
          <h2 id={id} className={s.title}>{title}</h2>
          {intro ? <p className={s.sideIntro}>{intro}</p> : null}
        </div>
        <div className={s.faqs}>
          {faqs.map((f, i) => (
            <details key={i} className={s.faq}>
              <summary className={s.faqQ}>{f.q}</summary>
              <p className={s.faqA}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutStory({ story }: { story?: AboutStoryData }) {
  if (!story) return null;
  const paragraphs = (story.paragraphs || []).filter(Boolean);
  const founder = story.founder?.name ? story.founder : undefined;
  const steps = (story.howWeWork || []).filter((x) => x.title);
  const faqs = (story.faqs || []).filter((f) => f.q && f.a);
  if (!paragraphs.length && !founder && !steps.length && !faqs.length) return null;

  const jsonLd: any[] = [];
  if (founder) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: founder.name,
      jobTitle: founder.role,
      description: founder.bio,
      ...(founder.image ? { image: founder.image } : {}),
      ...(founder.linkedin ? { sameAs: [founder.linkedin] } : {}),
      worksFor: { '@id': BUSINESS.orgId, name: BUSINESS.name },
    });
  }
  if (faqs.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  return (
    <div className={s.wrap}>
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      {(paragraphs.length > 0 || founder) && (
        <section className={s.band} aria-labelledby="about-story-title">
          <div className={s.inner}>
            <div className={s.side}>
              <h2 id="about-story-title" className={s.title}>{story.title || 'About Zaviroq'}</h2>
              {founder && (
                <aside className={s.card} aria-label="Founder">
                  <div className={s.cardHead}>
                    {founder.image
                      ? <img src={founder.image} alt={founder.name} className={s.avatar} />
                      : <span className={s.monogram} aria-hidden="true">{initials(founder.name || '')}</span>}
                    <div>
                      <h3 className={s.cardName}>{founder.name}</h3>
                      {founder.role ? <p className={s.cardRole}>{founder.role}</p> : null}
                    </div>
                  </div>
                  {founder.bio ? <p className={s.cardText}>{founder.bio}</p> : null}
                  {founder.linkedin ? (
                    <a href={founder.linkedin} className={s.cardBtn} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
                  ) : null}
                </aside>
              )}
            </div>
            <div className={s.prose}>
              {paragraphs.map((p, i) => <p key={i} className={i === 0 ? s.lead : s.para}>{p}</p>)}
            </div>
          </div>
        </section>
      )}

      {steps.length > 0 && <Timeline id="about-how-title" title="How We Work" steps={steps} />}

      {faqs.length > 0 && (
        <FaqSplit id="about-faq-title" title="Questions About Zaviroq" intro="Quick answers about who we are and how we work." faqs={faqs} />
      )}
    </div>
  );
}

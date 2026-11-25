import s from './AboutStory.module.css';
import { BUSINESS } from '@/lib/businessInfo';

/**
 * Optional About-page sections: agency story, founder, how we work, FAQs.
 * Stored under `story` in the About page content (Admin → Pages → About / page:about).
 * Each block renders only when it has content. Also emits Person + FAQPage structured data.
 */
export interface AboutStoryData {
  badge?: string;
  title?: string;
  paragraphs?: string[];
  founder?: { name?: string; role?: string; bio?: string; image?: string; linkedin?: string };
  howWeWork?: Array<{ title: string; desc: string }>;
  faqs?: Array<{ q: string; a: string }>;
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
        <section className={s.story} aria-labelledby="about-story-title">
          <div className={s.storyText}>
            {story.badge ? <span className={s.badge}>{story.badge}</span> : null}
            <h2 id="about-story-title" className={s.title}>{story.title || 'About Zaviroq'}</h2>
            {paragraphs.map((p, i) => <p key={i} className={s.para}>{p}</p>)}
          </div>

          {founder && (
            <aside className={s.founder} aria-label="Founder">
              {founder.image ? <img src={founder.image} alt={founder.name} className={s.founderImg} /> : null}
              <div>
                <h3 className={s.founderName}>{founder.name}</h3>
                {founder.role ? <p className={s.founderRole}>{founder.role}</p> : null}
              </div>
              {founder.bio ? <p className={s.founderBio}>{founder.bio}</p> : null}
              {founder.linkedin ? (
                <a href={founder.linkedin} className={s.founderLink} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn →
                </a>
              ) : null}
            </aside>
          )}
        </section>
      )}

      {steps.length > 0 && (
        <section className={s.section} aria-labelledby="about-how-title">
          <h2 id="about-how-title" className={s.title}>How We Work</h2>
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
      )}

      {faqs.length > 0 && (
        <section className={s.section} aria-labelledby="about-faq-title">
          <h2 id="about-faq-title" className={s.title}>Questions About Zaviroq</h2>
          <div className={s.faqs}>
            {faqs.map((f, i) => (
              <details key={i} className={s.faq}>
                <summary className={s.faqQ}>{f.q}</summary>
                <p className={s.faqA}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

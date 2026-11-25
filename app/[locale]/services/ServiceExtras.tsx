import Link from 'next/link';
import {
  ServiceExtras as Extras,
  hasPricing,
  hasCaseStudies,
  hasIndustries,
  hasAreas,
} from '@/lib/serviceExtras';
import s from './ServiceExtras.module.css';

export interface SectionHeaderClasses {
  sectionHeader: string;
  eyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  gradient: string;
}

interface Props {
  extras?: Extras;
  /** From serviceNames(): name = "SEO Services", topic = "SEO" */
  names: { name: string; topic: string };
  /** Kept for API compatibility; these sections use their own 1600px editorial header. */
  header?: SectionHeaderClasses;
  /** "top": pricing + results (after the service list). "bottom": industries + areas (before FAQs). */
  slot: 'top' | 'bottom';
}

function SplitHeader({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <header className={s.head}>
      <h2 id={id} className={s.headTitle}>{title}</h2>
      {intro ? <p className={s.headIntro}>{intro}</p> : null}
    </header>
  );
}

const isHomeBase = (a: string) => /konaje/i.test(a);
const isRemote = (a: string) => /remote|rest of india|worldwide|other cities|uae|saudi/i.test(a);

export default function ServiceExtras({ extras, names, slot }: Props) {
  if (!extras) return null;

  if (slot === 'top') {
    const pricing = extras.pricing;
    const plans = (pricing?.plans || []).filter((p) => p.name && p.price);
    const cases = (extras.caseStudies || []).filter((c) => c.title && c.result);
    if (!hasPricing(extras) && !hasCaseStudies(extras)) return null;

    return (
      <>
        {plans.length > 0 && (
          <section id="pricing" className={s.band} aria-labelledby="pricing-title">
            <div className={s.inner}>
              <SplitHeader id="pricing-title" title={pricing?.heading || `${names.topic} Pricing in Mangalore`} intro={pricing?.intro} />
              <div className={s.sheet} style={{ ['--cols' as string]: String(plans.length) }}>
                {plans.map((plan, i) => (
                  <article key={i} className={`${s.plan} ${plan.highlight ? s.planFeatured : ''}`}>
                    <div className={s.planTop}>
                      <h3 className={s.planName}>{plan.name}</h3>
                      {plan.highlight ? <span className={s.planFlag}>Most popular</span> : null}
                    </div>
                    <p className={s.planPrice}>
                      {plan.price}
                      {plan.period ? <span className={s.planPeriod}> {plan.period}</span> : null}
                    </p>
                    {plan.features?.length > 0 && (
                      <ul className={s.planList}>
                        {plan.features.filter(Boolean).map((f, j) => (
                          <li key={j}>{f}</li>
                        ))}
                      </ul>
                    )}
                    <Link href="/contact" className={s.planCta}>Get a quote</Link>
                  </article>
                ))}
              </div>
              {pricing?.note ? <p className={s.note}>{pricing.note}</p> : null}
            </div>
          </section>
        )}

        {cases.length > 0 && (
          <section id="results" className={s.band} aria-labelledby="results-title">
            <div className={s.inner}>
              <SplitHeader id="results-title" title={`${names.topic} Results for Our Clients`} />
              <div className={s.cases}>
                {cases.map((c, i) => (
                  <article key={i} className={s.case}>
                    <p className={s.caseResult}>{c.result}</p>
                    <h3 className={s.caseTitle}>{c.title}</h3>
                    {c.industry ? <p className={s.caseIndustry}>{c.industry}</p> : null}
                    {c.desc ? <p className={s.caseDesc}>{c.desc}</p> : null}
                    {c.link ? <Link href={c.link} className={s.caseLink}>See the project</Link> : null}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </>
    );
  }

  // slot === 'bottom'
  const industries = (extras.industries || []).filter((i) => i.name);
  const areas = (extras.areasServed?.areas || []).filter(Boolean);
  if (!hasIndustries(extras) && !hasAreas(extras)) return null;

  return (
    <>
      {industries.length > 0 && (
        <section id="industries" className={s.band} aria-labelledby="industries-title">
          <div className={s.inner}>
            <SplitHeader id="industries-title" title={`Industries We Serve With ${names.name}`} />
            <ul className={s.industries}>
              {industries.map((ind, i) => (
                <li key={i} className={s.industry}>
                  <h3 className={s.industryName}>{ind.name}</h3>
                  {ind.desc ? <p className={s.industryDesc}>{ind.desc}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {areas.length > 0 && (
        <section id="areas" className={s.band} aria-labelledby="areas-title">
          <div className={s.inner}>
            <SplitHeader id="areas-title" title={`${names.name} Across Mangalore & Nearby`} intro={extras.areasServed?.intro} />
            <div>
              <ul className={s.areas}>
                {areas.map((a, i) => (
                  <li key={i} className={`${s.area} ${isHomeBase(a) ? s.areaHome : isRemote(a) ? s.areaRemote : ''}`}>
                    {a}{isHomeBase(a) ? <span className={s.areaTag}> · our office</span> : null}
                  </li>
                ))}
              </ul>
              <p className={s.legend}>
                <span className={`${s.legendKey} ${s.legendHome}`} aria-hidden="true" /> Office
                <span className={`${s.legendKey} ${s.legendLocal}`} aria-hidden="true" /> On-site and remote
                <span className={`${s.legendKey} ${s.legendRemote}`} aria-hidden="true" /> Remote
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

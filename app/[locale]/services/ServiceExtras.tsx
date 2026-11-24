import Link from 'next/link';
import { Check, MapPin, Building2, Trophy, Tag, ArrowRight } from 'lucide-react';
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
  header: SectionHeaderClasses;
  /** "top": pricing + results (after the service list). "bottom": industries + areas (before FAQs). */
  slot: 'top' | 'bottom';
}

function Header({ header, icon, eyebrow, title, accent, subtitle }: {
  header: SectionHeaderClasses;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  accent: string;
  subtitle?: string;
}) {
  return (
    <div className={header.sectionHeader}>
      <div className={header.eyebrow}>
        {icon}
        <span>{eyebrow}</span>
      </div>
      <h2 className={header.sectionTitle}>
        {title}{' '}
        <span className={header.gradient}>{accent}</span>
      </h2>
      {subtitle ? <p className={header.sectionSubtitle}>{subtitle}</p> : null}
    </div>
  );
}

export default function ServiceExtras({ extras, names, header, slot }: Props) {
  if (!extras) return null;

  if (slot === 'top') {
    const pricing = extras.pricing;
    const plans = (pricing?.plans || []).filter((p) => p.name && p.price);
    const cases = (extras.caseStudies || []).filter((c) => c.title && c.result);
    if (!hasPricing(extras) && !hasCaseStudies(extras)) return null;

    return (
      <>
        {plans.length > 0 && (
          <section id="pricing">
            <Header
              header={header}
              icon={<Tag size={14} />}
              eyebrow="PRICING"
              title={pricing?.heading ? '' : `${names.topic}`}
              accent={pricing?.heading || 'Pricing in Mangalore'}
              subtitle={pricing?.intro}
            />
            <div className={s.block}>
              <div className={s.planGrid}>
                {plans.map((plan, i) => (
                  <article key={i} className={`${s.plan} ${plan.highlight ? s.planHighlight : ''}`}>
                    {plan.highlight && <span className={s.planBadge}>Most popular</span>}
                    <h3 className={s.planName}>{plan.name}</h3>
                    <p className={s.planPrice}>
                      {plan.price}
                      {plan.period ? <span className={s.planPeriod}>{plan.period}</span> : null}
                    </p>
                    {plan.features?.length > 0 && (
                      <ul className={s.planFeatures}>
                        {plan.features.filter(Boolean).map((f, j) => (
                          <li key={j}>
                            <Check size={16} className={s.check} aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href="/contact" className={s.planCta}>
                      <span>Get a quote</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
              {pricing?.note ? <p className={s.note}>{pricing.note}</p> : null}
            </div>
          </section>
        )}

        {cases.length > 0 && (
          <section id="results">
            <Header
              header={header}
              icon={<Trophy size={14} />}
              eyebrow="CLIENT RESULTS"
              title={`${names.topic}`}
              accent="Results for Our Clients"
            />
            <div className={s.block}>
              <div className={s.caseGrid}>
                {cases.map((c, i) => (
                  <article key={i} className={s.case}>
                    {c.industry ? <span className={s.caseIndustry}>{c.industry}</span> : null}
                    <p className={s.caseResult}>{c.result}</p>
                    <h3 className={s.caseTitle}>{c.title}</h3>
                    {c.desc ? <p className={s.caseDesc}>{c.desc}</p> : null}
                    {c.link ? (
                      <Link href={c.link} className={s.caseLink}>See the project →</Link>
                    ) : null}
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
        <section id="industries">
          <Header
            header={header}
            icon={<Building2 size={14} />}
            eyebrow="INDUSTRIES"
            title="Industries We Serve With"
            accent={names.name}
          />
          <div className={s.block}>
            <div className={s.industryGrid}>
              {industries.map((ind, i) => (
                <div key={i} className={s.industry}>
                  <h3>{ind.name}</h3>
                  {ind.desc ? <p>{ind.desc}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {areas.length > 0 && (
        <section id="areas">
          <Header
            header={header}
            icon={<MapPin size={14} />}
            eyebrow="AREAS WE SERVE"
            title={names.name}
            accent="Across Mangalore & Nearby"
            subtitle={extras.areasServed?.intro}
          />
          <div className={s.block}>
            <ul className={s.areaList}>
              {areas.map((a, i) => (
                <li key={i}>
                  <MapPin size={14} className={s.pin} aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

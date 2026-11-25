import Link from 'next/link';
import s from './AboutStory.module.css';

/**
 * Reusable editorial sections in the site's 1600px split layout
 * (sticky title left, content right). Used on Services and Industries.
 * Timeline and FaqSplit live in ./AboutStory.
 */

export function IntroSplit({ id, title, lead, paragraphs = [] }: { id: string; title: string; lead: string; paragraphs?: string[] }) {
  return (
    <section className={s.band} aria-labelledby={id}>
      <div className={s.inner}>
        <div className={s.side}>
          <h2 id={id} className={s.title}>{title}</h2>
        </div>
        <div className={s.prose}>
          <p className={s.lead}>{lead}</p>
          {paragraphs.map((p, i) => <p key={i} className={s.para}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}

export interface IndexItem {
  name: string;
  desc: string;
  href?: string;
  links?: Array<{ label: string; href: string }>;
}

export function IndexList({ id, title, intro, items }: { id: string; title: string; intro?: string; items: IndexItem[] }) {
  return (
    <section className={s.band} aria-labelledby={id}>
      <div className={s.inner}>
        <div className={s.side}>
          <h2 id={id} className={s.title}>{title}</h2>
          {intro ? <p className={s.sideIntro}>{intro}</p> : null}
        </div>
        <ul className={s.index}>
          {items.map((it, i) => (
            <li key={i} className={s.indexItem}>
              <h3 className={s.indexName}>
                {it.href ? <Link href={it.href} className={s.indexLink}>{it.name}</Link> : it.name}
              </h3>
              <p className={s.indexDesc}>{it.desc}</p>
              {it.links?.length ? (
                <p className={s.indexChips}>
                  {it.links.map((l, j) => (
                    <Link key={j} href={l.href} className={s.chip}>{l.label}</Link>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

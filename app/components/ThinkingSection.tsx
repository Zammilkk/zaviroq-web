import React from 'react';
import styles from './ThinkingSection.module.css';
import RevealOnScroll from './RevealOnScroll';
import { ArrowRight, Lightbulb, Cpu, Compass } from 'lucide-react';
import { Link } from '@/i18n/routing';

export interface ThinkingData {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  visualImage?: string;
  pillars?: Array<{ title: string; desc?: string; tag?: string }>;
}

export default function ThinkingSection({ content }: { content?: ThinkingData }) {
  const eyebrow = content?.eyebrow || "THE THINKING BEHIND ZAVIROQ";
  const title = content?.title || "Different Perspectives. One Vision. Building What’s Next.";
  const description = content?.description || "Zaviroq brings strategy, creativity and technology together to help ambitious brands build a stronger digital presence and achieve meaningful growth.";
  const ctaText = content?.ctaText || "Explore Our Vision";
  const ctaLink = content?.ctaLink || "/services";
  const visualImage = content?.visualImage || "/assets/images/thinking-3d-visual.webp";

  const defaultPillars = [
    { title: "Strategy-led Thinking" },
    { title: "Creative Collaboration" },
    { title: "Technology with Purpose" }
  ];

  const pillars = content?.pillars && content.pillars.length > 0 ? content.pillars : defaultPillars;

  return (
    <section className={styles.section} id="vision">
      <div className={styles.container}>
        {/* Ambient wave layers matching visual artwork */}
        <div className={styles.bgWaveTop}></div>
        <div className={styles.bgWaveBottom}></div>
        <div className={styles.bgGlowOrb}></div>

        <div className={styles.cardWrapper}>
          {/* TOP GRID: LEFT CONTENT + RIGHT 3D VISUAL */}
          <div className={styles.mainGrid}>
            
            {/* LEFT CONTENT */}
            <div className={styles.leftCol}>
              <RevealOnScroll>
                <div className={styles.eyebrow}>
                  <span className={styles.eyebrowDash}></span>
                  <span className={styles.eyebrowText}>{eyebrow}</span>
                </div>

                <h2 className={styles.title}>
                  {title}
                </h2>

                <p className={styles.description}>
                  {description}
                </p>

                <div className={styles.ctaRow}>
                  <Link href={ctaLink} className={styles.btnVision}>
                    <span>{ctaText}</span>
                    <ArrowRight size={17} className={styles.btnArrow} />
                  </Link>
                  <div className={styles.ctaLine}></div>
                </div>
              </RevealOnScroll>
            </div>

            {/* RIGHT 3D VISUAL */}
            <div className={styles.rightCol}>
              <RevealOnScroll delay={150}>
                <div className={styles.visualContainer}>
                  <div className={styles.visualGlow}></div>
                  <img
                    src={visualImage}
                    alt={title}
                    className={styles.visualImg}
                  />
                </div>
              </RevealOnScroll>
            </div>

          </div>

          {/* BOTTOM FEATURE BAR (3 PILLARS) */}
          <RevealOnScroll delay={250}>
            <div className={styles.pillarsBar}>
              {pillars.slice(0, 3).map((pil, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <div className={styles.pillarDivider}></div>}
                  <div className={styles.pillarItem}>
                    <div className={styles.pillarIconBox}>
                      {idx === 0 && <Compass size={24} strokeWidth={1.8} className={styles.pillarSvg} />}
                      {idx === 1 && <Lightbulb size={24} strokeWidth={1.8} className={styles.pillarSvg} />}
                      {idx === 2 && <Cpu size={24} strokeWidth={1.8} className={styles.pillarSvg} />}
                    </div>
                    <span className={styles.pillarLabel}>{pil.title}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </RevealOnScroll>

        </div>
      </div>
    </section>
  );
}

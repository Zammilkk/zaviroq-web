import React from 'react';
import styles from './PremiumAbout.module.css';
import RevealOnScroll from './RevealOnScroll';
import { ArrowRight, Search, FileText, Settings, BarChart2, Diamond, Layers, Lightbulb, Users } from 'lucide-react';
import { Link } from '@/i18n/routing';

export interface CoreValuesData {
  eyebrow?: string;
  title?: string;
  accentTitle?: string;
  quote?: string;
  items?: Array<{ num?: string; title: string; desc: string }>;
}

export interface ApproachData {
  eyebrow?: string;
  title?: string;
  accentTitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  steps?: Array<{ num?: string; title: string; desc: string }>;
}

const defaultValues = [
  { num: "01", title: "Quality", desc: "We deliver excellence in everything we do." },
  { num: "02", title: "Transparency", desc: "Clear communication, always." },
  { num: "03", title: "Innovation", desc: "We embrace new ideas and technology." },
  { num: "04", title: "Client Success", desc: "Your growth is our success." }
];

const defaultSteps = [
  { num: "01", title: "Discover", desc: "Understand your goals and challenges." },
  { num: "02", title: "Plan", desc: "Create a tailored strategy." },
  { num: "03", title: "Execute", desc: "Bring ideas to life with precision." },
  { num: "04", title: "Grow", desc: "Measure, optimize and scale." }
];

const valueIcons = [
  <Diamond key="1" size={24} />,
  <Layers key="2" size={24} />,
  <Lightbulb key="3" size={24} />,
  <Users key="4" size={24} />
];

const stepIcons = [
  <Search key="1" size={20} />,
  <FileText key="2" size={20} />,
  <Settings key="3" size={20} />,
  <BarChart2 key="4" size={20} />
];

export default function PremiumAbout({ values, approach }: { values?: CoreValuesData; approach?: ApproachData }) {
  const valuesEyebrow = values?.eyebrow || "WHAT DRIVES US";
  const valuesTitle = values?.title || "Our Core Values";
  const valuesQuote = values?.quote || '"More Than a Digital Agency. A Growth Partner."';
  const valuesItems = values?.items && values.items.length > 0 ? values.items : defaultValues;

  const approachEyebrow = approach?.eyebrow || "OUR APPROACH";
  const approachTitle = approach?.title || "A Simple Process.";
  const approachAccent = approach?.accentTitle || "Powerful Results.";
  const approachDesc = approach?.description || "We follow a clear and proven process to ensure every project delivers real value.";
  const approachCtaText = approach?.ctaText || "Let's Start Your Project";
  const approachCtaLink = approach?.ctaLink || "/contact";
  const approachSteps = approach?.steps && approach.steps.length > 0 ? approach.steps : defaultSteps;

  return (
    <div className={styles.wrapper}>

      {/* =========================================
          SECTION 2: CORE VALUES (DARK)
      ========================================= */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          
          <div className={styles.valuesHeader}>
            <RevealOnScroll minWidth="auto">
              <div className={styles.eyebrowDark}>
                <span className={styles.lineDark}></span> {valuesEyebrow}
              </div>
              <h2 className={styles.titleWhite}>
                {valuesTitle}
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={150} minWidth="auto">
              <div className={styles.headerRight}>
                <div className={styles.handwrittenWhite}>
                  {valuesQuote}
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className={styles.cardsGrid}>
            {valuesItems.slice(0, 4).map((item, idx) => (
              <RevealOnScroll key={idx} delay={100 * (idx + 1)}>
                <div className={styles.valueCard}>
                  <div className={styles.cardIconBox}>
                    {valueIcons[idx % valueIcons.length]}
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                  <div className={styles.cardNumber}>
                    <span>{item.num || `0${idx + 1}`}</span>
                    <div className={styles.cardLine}></div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>
        
        {/* Abstract Z Background Element */}
        <div className={styles.zGraphic}>
          <div className={styles.zText}>Z</div>
          <div className={styles.zGlow}></div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: OUR APPROACH
      ========================================= */}
      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.processGrid}>
            
            <div className={styles.processLeft}>
              <RevealOnScroll>
                <div className={styles.eyebrow}>
                  <span className={styles.line}></span> {approachEyebrow}
                </div>
                <h2 className={styles.title}>
                  {approachTitle}<br/>
                  <span className={styles.blueGradient}>{approachAccent}</span>
                </h2>
                <p className={styles.description}>
                  {approachDesc}
                </p>
                
                <div className={styles.processAction}>
                  <Link href={approachCtaLink} className={styles.btnGradient}>
                    {approachCtaText} <ArrowRight size={16} />
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            <div className={styles.processRight}>
              <RevealOnScroll delay={200}>
                <div className={styles.timelineWrapper}>
                  {/* SVG CURVE */}
                  <svg className={styles.timelineCurve} viewBox="0 0 600 200" preserveAspectRatio="none">
                    <path d="M0,100 C150,20 300,180 450,100 C520,60 600,100 600,100" fill="none" stroke="#1e293b" strokeWidth="3" strokeDasharray="8 8" />
                  </svg>
                  
                  {/* STEPS */}
                  {approachSteps.slice(0, 4).map((st, idx) => {
                    const stepClasses = [styles.step1, styles.step2, styles.step3, styles.step4];
                    const numClasses = [styles.stepNum, styles.stepNumBlue, styles.stepNumPurple, styles.stepNumBlue];
                    const iconBoxClasses = [styles.stepIconBox, styles.stepIconBoxWhite, styles.stepIconBoxWhite, styles.stepIconBoxWhite];
                    
                    return (
                      <div key={idx} className={`${styles.stepNode} ${stepClasses[idx] || styles.step1}`}>
                        <div className={numClasses[idx] || styles.stepNum}>{st.num || `0${idx + 1}`}</div>
                        <div className={iconBoxClasses[idx] || styles.stepIconBox}>
                          {stepIcons[idx % stepIcons.length]}
                        </div>
                        <h4>{st.title}</h4>
                        <p>{st.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </RevealOnScroll>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

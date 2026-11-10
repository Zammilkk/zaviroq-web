"use client";

import { useState } from 'react';
import styles from './FaqSection.module.css';
import { 
  MessageCircle, ShieldCheck, Users, Infinity, 
  FileText, Monitor, Database, Clock, 
  Headphones, Settings, Send, Globe, Mail, ChevronDown, ChevronUp, ArrowRight
} from 'lucide-react';
import { Link } from '@/i18n/routing';
import { FaqContent, defaultHomepageData } from '@/lib/homepageDefaults';

const defaultFaqIcons = [
  <FileText key="1" size={18} />,
  <Monitor key="2" size={18} />,
  <Database key="3" size={18} />,
  <Clock key="4" size={18} />,
  <Headphones key="5" size={18} />,
  <Settings key="6" size={18} />,
  <Send key="7" size={18} />,
  <Globe key="8" size={18} />
];

export default function FaqSection({ locale, content }: { locale: string; content?: FaqContent }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const data = content || defaultHomepageData.faqs;
  let items = data.items && data.items.length > 0 ? [...data.items] : [...defaultHomepageData.faqs.items];

  // If there are only 7 items, append the 8th FAQ so both columns have 4 items each
  if (items.length === 7) {
    items.push({
      question: "Do you work with international clients?",
      answer: "Yes, we partner with businesses worldwide, including India, the UAE, Saudi Arabia, and beyond, with seamless remote collaboration and timezone-aligned support."
    });
  }

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split items evenly into 2 columns (4 in col1, 4 in col2)
  const mid = Math.ceil(items.length / 2);
  const col1 = items.slice(0, mid);
  const col2 = items.slice(mid);

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        
        {/* Top Header Area */}
        <div className={styles.headerArea}>
          <div className={styles.eyebrowWrap}>
            <div className={styles.eyebrowLine}></div>
            <span className={styles.eyebrow}>{data.eyebrow || "COMMON QUESTIONS"}</span>
            <div className={styles.eyebrowLine}></div>
          </div>
          
          <h2 className={styles.headline}>
            {data.headline || "Frequently Asked Questions"}
          </h2>
          
          <p className={styles.description}>
            {data.description || "Everything you need to know about partnering with Zaviroq."}
          </p>

          <div className={styles.featuresRow}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><MessageCircle size={15} /></div>
              <span>Quick Responses</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><ShieldCheck size={15} /></div>
              <span>Transparent Process</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><Users size={15} /></div>
              <span>Real People Real Support</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><Infinity size={15} /></div>
              <span>Long-Term Partnership</span>
            </div>
          </div>
        </div>

        {/* 2-Column FAQ Grid */}
        <div className={styles.faqGrid}>
          {/* Column 1 */}
          <div className={styles.faqCol}>
            {col1.map((faq, idx) => {
              const originalIdx = idx;
              const isOpen = openIndex === originalIdx;
              return (
                <div 
                  key={originalIdx} 
                  className={`${styles.faqItem} ${isOpen ? styles.active : ''}`}
                  onClick={() => toggleFaq(originalIdx)}
                >
                  <div className={styles.faqHeader}>
                    <div className={styles.faqIconWrap}>
                      {defaultFaqIcons[originalIdx % defaultFaqIcons.length]}
                    </div>
                    <h3 className={styles.faqQuestion}>{faq.question}</h3>
                    <div className={styles.faqToggle}>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  <div className={styles.faqBodyWrap} style={{ height: isOpen ? 'auto' : 0 }}>
                    <div className={styles.faqBody}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Column 2 */}
          <div className={styles.faqCol}>
            {col2.map((faq, idx) => {
              const originalIdx = mid + idx;
              const isOpen = openIndex === originalIdx;
              return (
                <div 
                  key={originalIdx} 
                  className={`${styles.faqItem} ${isOpen ? styles.active : ''}`}
                  onClick={() => toggleFaq(originalIdx)}
                >
                  <div className={styles.faqHeader}>
                    <div className={styles.faqIconWrap}>
                      {defaultFaqIcons[originalIdx % defaultFaqIcons.length]}
                    </div>
                    <h3 className={styles.faqQuestion}>{faq.question}</h3>
                    <div className={styles.faqToggle}>
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  <div className={styles.faqBodyWrap} style={{ height: isOpen ? 'auto' : 0 }}>
                    <div className={styles.faqBody}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Contact Banner */}
        <div className={styles.contactBanner}>
          <div className={styles.bannerLeft}>
            <div className={styles.mailIcon}><Mail size={22} /></div>
            <div className={styles.bannerText}>
              <h4>Still have questions?</h4>
              <p>We&apos;re here to help you navigate your next digital move.</p>
            </div>
          </div>
          <Link href="/contact" className={styles.bannerBtn}>
            Let&apos;s Talk <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}

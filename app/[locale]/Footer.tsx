"use client";

import { Link, usePathname } from '@/i18n/routing';
import Image from 'next/image';
import styles from './Footer.module.css';
import { 
  ArrowRight, MessageCircle, PhoneCall, Mail, MapPin
} from 'lucide-react';
import { Linkedin, Instagram, Facebook, XTwitter, Pinterest } from '../components/SocialIcons';

export default function Footer({ locale = 'en', theme = 'lite' }: { locale?: string, theme?: 'dark' | 'lite' }) {
  const pathname = usePathname();
  if (pathname?.includes('/admin')) return null;
  return (
    <footer className={`${styles.footerContainer} ${theme === 'lite' ? styles.liteTheme : ''}`}>
      <div className={styles.footerGlow}></div>
      <div className={styles.container}>
        
        {/* Top Area: 4-Column Balanced Grid */}
        <div className={styles.topArea}>
          {/* Column 1: Brand */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoWrap} aria-label="ZAVIROQ Home">
              <Image
                src="/logo.svg"
                alt="ZAVIROQ Logo"
                width={200}
                height={65}
                className={styles.darkLogo}
                priority
              />
              <Image
                src="/zaviroq-logo-white.png"
                alt="ZAVIROQ Logo"
                width={200}
                height={65}
                className={styles.lightLogo}
                priority
              />
            </Link>
            
            <h2 className={styles.brandSlogan}>
              Ideas Today.<br/>
              <span className={styles.gradientText}>Bigger Tomorrow.</span>
            </h2>
            
            <p className={styles.brandDesc}>
              We help businesses across the GCC and India build powerful digital experiences through strategy, creativity and technology.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              <li><Link href="/"><span>Home</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/about"><span>About</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/services"><span>Services</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/portfolio"><span>Portfolio</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/blog"><span>Blog</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/contact"><span>Contact Us</span> <ArrowRight size={14} /></Link></li>
            </ul>
          </div>
          
          {/* Column 3: Our Services */}
          <div className={styles.linkGroup}>
            <h4 className={styles.linkTitle}>Our Services</h4>
            <ul className={styles.linkList}>
              <li><Link href="/services/website-development"><span>Website Development</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/services/seo"><span>SEO Services</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/services/paid-advertising"><span>Google &amp; Paid Ads</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/services/social-media-marketing"><span>Social Media Marketing</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/services/branding"><span>Branding &amp; Design</span> <ArrowRight size={14} /></Link></li>
              <li><Link href="/services/ecommerce-development"><span>E-Commerce Development</span> <ArrowRight size={14} /></Link></li>
            </ul>
          </div>

          {/* Column 4: CTA */}
          <div className={styles.ctaCol}>
            <div className={styles.ctaEyebrow}>LET&apos;S BUILD TOGETHER</div>
            <h3 className={styles.ctaHeadline}>
              Ready to Grow<br/>
              <span className={styles.gradientText}>Your Brand?</span>
            </h3>
            <p className={styles.ctaDesc}>
              Get in touch and let&apos;s create something great, together.
            </p>
            <Link href="/contact" className={styles.ctaBtn}>
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* 4-Column Aligned Contact Row */}
        <div className={styles.contactRow}>
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}><MessageCircle size={16} /></div>
            <div className={styles.contactText}>
              <strong>+971 52 977 5206</strong>
              <span>WhatsApp (Direct)</span>
            </div>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}><PhoneCall size={16} /></div>
            <div className={styles.contactText}>
              <strong>+91 74 8383 0582</strong>
              <span>(Call)</span>
            </div>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}><Mail size={16} /></div>
            <div className={styles.contactText}>
              <strong>info@zaviroq.com</strong>
              <span>Business Enquiries</span>
            </div>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.contactIcon}><MapPin size={16} /></div>
            <div className={styles.contactText}>
              <strong>Jannath Complex, Naringana</strong>
              <span>Mangaluru, Konaje Proper, Karnataka 574199</span>
            </div>
          </div>
        </div>

        {/* Global Wireframe Graphic Layer */}
        <div className={styles.globeGraphic}>
           <Image 
             src="/assets/images/footer-mockup.png" 
             alt="Globe Wireframe" 
             fill 
             className={styles.globeImg} 
             unoptimized 
           />
           <div className={styles.globeText}>
             SAME<br/>PASSION<br/>EVERYWHERE
           </div>
        </div>

        {/* 4-Column Aligned Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.copyright}>
            &copy; 2026 ZAVIROQ. All rights reserved.
          </div>
          
          <div className={styles.socials}>
            <a href="https://x.com/Zaviroq" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <XTwitter size={14} />
            </a>
            <a href="https://www.linkedin.com/company/zaviroq" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="https://www.instagram.com/zaviroq.digital/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={15} />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61594569230671" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={15} />
            </a>
            <a href="https://www.pinterest.com/Zaviroq00/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
              <Pinterest size={15} />
            </a>
          </div>

          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <span className={styles.separator}>|</span>
            <Link href="/terms">Terms of Service</Link>
            <span className={styles.separator}>|</span>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">Sitemap</a>
          </div>
          
          <Link href="/" className={styles.footerLogoBadge} aria-label="ZAVIROQ Home">
            <Image
              src="/logo.svg"
              alt="ZAVIROQ Logo"
              width={160}
              height={52}
              className={styles.darkLogo}
            />
            <Image
              src="/zaviroq-logo-white.png"
              alt="ZAVIROQ Logo"
              width={160}
              height={52}
              className={styles.lightLogo}
            />
          </Link>
        </div>

      </div>
    </footer>
  );
}

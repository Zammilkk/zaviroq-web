import type { Metadata } from 'next';
import ContactDetails from './ContactDetails';

export const metadata: Metadata = {
  title: 'Contact Us | Zaviroq Digital Marketing Agency',
  description: 'Contact Zaviroq in Mangalore. Get in touch for custom website development, SEO services, Google Ads, and performance marketing consultations.',
  alternates: {
    canonical: 'https://www.zaviroq.com/contact',
  },
  openGraph: {
    title: 'Contact Us | Zaviroq Digital Marketing Agency',
    description: 'Contact Zaviroq in Mangalore. Get in touch for custom website development, SEO services, Google Ads, and performance marketing consultations.',
    url: 'https://www.zaviroq.com/contact',
    siteName: 'Zaviroq',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: 'https://www.zaviroq.com/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Zaviroq Digital Marketing Agency',
    description: 'Contact Zaviroq in Mangalore. Get in touch for custom website development, SEO services, Google Ads, and performance marketing consultations.',
    images: ['https://www.zaviroq.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Server-rendered office details, next steps and FAQs (visible to search engines) */}
      <ContactDetails />
    </>
  );
}

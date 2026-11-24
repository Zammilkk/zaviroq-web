"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import RevealOnScroll from '../RevealOnScroll';
import { 
  LayoutGrid, Code, Layers, ShieldCheck, Megaphone, 
  Video, ArrowUpRight, CheckCircle2, X, TrendingUp,
  Globe, Clock, Award, Cpu, Sparkles
} from 'lucide-react';

export interface ProjectCardItem {
  id: string;
  projectNum: string;
  category: 'web' | 'uiux' | 'branding' | 'marketing' | 'video';
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  clientDomain: string;
  region: string;
  keyMetric: string;
  techStack: string[];
}

const PROJECTS_DATA: ProjectCardItem[] = [
  {
    id: 'project-01',
    projectNum: '01',
    category: 'web',
    categoryLabel: 'Web Development',
    title: 'Real Estate Website',
    description: 'A modern real estate platform with high-resolution property showcases, interactive maps, and lead capture funnels.',
    image: '/assets/portfolio-exact/project-01.png',
    clientDomain: 'Luxury Real Estate & Villa Developments',
    region: '🇦🇪 Dubai, UAE',
    keyMetric: 'Commercial Property Inquiries',
    techStack: ['Next.js 15', 'TailwindCSS', 'Framer Motion', 'TypeScript']
  },
  {
    id: 'project-02',
    projectNum: '02',
    category: 'web',
    categoryLabel: 'Web Development',
    title: 'Travel & Tour Booking Platform',
    description: 'A travel and tour booking platform with responsive itinerary discovery, date selection, and checkout flow.',
    image: '/assets/portfolio-exact/project-02.png',
    clientDomain: 'International Travel & Tour Booking',
    region: '🌐 Global & GCC',
    keyMetric: 'Direct Booking Workflow',
    techStack: ['React', 'Next.js App Router', 'Stripe API', 'PostgreSQL']
  },
  {
    id: 'project-03',
    projectNum: '03',
    category: 'web',
    categoryLabel: 'Web Development',
    title: 'Enterprise Technology & Cloud Website',
    description: 'A technology company website with modern architecture, service documentation, and enterprise inquiry routing.',
    image: '/assets/portfolio-exact/project-03.png',
    clientDomain: 'Enterprise Cloud & AI Solutions',
    region: '🇸🇦 Riyadh, KSA',
    keyMetric: 'Enterprise Solutions Showcase',
    techStack: ['Next.js', 'Tailwind', 'Edge Functions', 'Supabase']
  },
  {
    id: 'project-04',
    projectNum: '04',
    category: 'uiux',
    categoryLabel: 'UI/UX Design',
    title: 'Hospitality & Resort Booking Website',
    description: 'A luxury resort and boutique hotel booking website with room category previews and reservation management.',
    image: '/assets/portfolio-exact/project-04.png',
    clientDomain: 'Boutique Hospitality & Luxury Resorts',
    region: '🇦🇪 Abu Dhabi, UAE',
    keyMetric: 'Direct Room Reservation',
    techStack: ['Figma Design System', 'Next.js', 'Radix UI', 'CSS Modules']
  },
  {
    id: 'project-05',
    projectNum: '05',
    category: 'web',
    categoryLabel: 'Web Development',
    title: 'Cosmetics & Skincare E-Commerce Store',
    description: 'A modern e-commerce storefront with product filtering, variant selection, and streamlined mobile checkout.',
    image: '/assets/portfolio-exact/project-05.png',
    clientDomain: 'Skincare, Cosmetics & Beauty E-Commerce',
    region: '🇮🇳 India & GCC',
    keyMetric: 'Catalog & Mobile Checkout',
    techStack: ['Shopify Storefront', 'Next.js', 'TailwindCSS', 'Mada / Tabby']
  },
  {
    id: 'project-06',
    projectNum: '06',
    category: 'branding',
    categoryLabel: 'Branding',
    title: 'Corporate Architecture & Investment Website',
    description: 'A corporate portfolio website showcasing architectural projects, investor decks, and firm leadership.',
    image: '/assets/portfolio-exact/project-06.png',
    clientDomain: 'Corporate Architecture & Investment Group',
    region: '🇦🇪 Dubai, UAE',
    keyMetric: 'Corporate Brand Positioning',
    techStack: ['Brand Tokens', 'Next.js', 'Three.js', 'TypeScript']
  },
  {
    id: 'project-07',
    projectNum: '07',
    category: 'web',
    categoryLabel: 'Web Development',
    title: 'Healthcare & Hospital Website',
    description: 'A clinical healthcare website with department listings, physician profiles, and online appointment booking.',
    image: '/assets/portfolio-exact/project-07.png',
    clientDomain: 'Multi-Specialty Clinical Hospital',
    region: '🇦🇪 Dubai & Sharjah',
    keyMetric: 'Patient Appointment Booking',
    techStack: ['Next.js SSR', 'Schema.org Medical', 'DHA Compliant', 'Tailwind']
  },
  {
    id: 'project-08',
    projectNum: '08',
    category: 'marketing',
    categoryLabel: 'Digital Marketing',
    title: 'Education & Career Academy Platform',
    description: 'An educational academy website with course syllabus downloads, instructor bios, and student enrollment forms.',
    image: '/assets/portfolio-exact/project-08.png',
    clientDomain: 'EdTech Academy & Career Certifications',
    region: '🇮🇳 Bangalore, India',
    keyMetric: 'Student Enrollment Workflow',
    techStack: ['Meta CAPI', 'Next.js', 'FastAPI', 'Google Smart Bidding']
  },
  {
    id: 'project-09',
    projectNum: '09',
    category: 'video',
    categoryLabel: 'Video & Motion',
    title: 'Industrial Manufacturing & Supply Website',
    description: 'An industrial manufacturing website featuring technical product specifications, RFQ requests, and facility equipment.',
    image: '/assets/portfolio-exact/project-09.png',
    clientDomain: 'Heavy Manufacturing & Petrochemical Supply',
    region: '🇸🇦 Eastern Province, KSA',
    keyMetric: 'B2B Equipment Specification',
    techStack: ['Cinematic 3D', 'Next.js', 'TailwindCSS', 'B2B Portal']
  }
];

export default function PortfolioGrid({ locale, initialProjects }: { locale: string; initialProjects?: any[] }) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectCardItem | null>(null);

  const projectsToUse = useMemo(() => {
    if (initialProjects && initialProjects.length > 0) {
      return initialProjects.map((p: any, idx: number) => ({
        id: p.id || `project-0${idx + 1}`,
        projectNum: p.num || `Project 0${idx + 1}`,
        category: (p.category as any) || 'web',
        categoryLabel: p.categoryLabel || (p.category === 'uiux' ? 'UI/UX Design' : p.category === 'branding' ? 'Branding' : p.category === 'marketing' ? 'Digital Marketing' : p.category === 'video' ? 'Video & Motion' : 'Web Development'),
        title: p.title || `Project 0${idx + 1}`,
        description: p.desc || p.description || '',
        image: p.img || p.image || `/assets/portfolio-exact/project-0${idx + 1}.png`,
        clientDomain: p.clientDomain || 'Enterprise Deployment',
        region: p.region || 'Global',
        keyMetric: p.keyMetric || p.metric || 'Performance Growth',
        techStack: p.techStack || ['Next.js 15', 'TypeScript', 'TailwindCSS']
      }));
    }
    return PROJECTS_DATA;
  }, [initialProjects]);

  const filterTabs = [
    { id: 'all', label: 'All Projects', icon: LayoutGrid },
    { id: 'web', label: 'Web Development', icon: Code },
    { id: 'uiux', label: 'UI/UX Design', icon: Layers },
    { id: 'branding', label: 'Branding', icon: ShieldCheck },
    { id: 'marketing', label: 'Digital Marketing', icon: Megaphone },
    { id: 'video', label: 'Video & Motion', icon: Video },
  ];

  const filteredProjects = useMemo(() => {
    if (activeTab === 'all') return projectsToUse;
    return projectsToUse.filter(p => p.category === activeTab);
  }, [activeTab, projectsToUse]);

  const openModal = (proj: ProjectCardItem) => {
    setSelectedProject(proj);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    setSelectedProject(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  };

  return (
    <div id="projects-grid" className={styles.portfolioGridWrapper}>
      
      {/* 🏷️ HORIZONTAL CATEGORY FILTER TABS */}
      <RevealOnScroll yOffset={15} align="stretch">
        <div className={styles.filterBarContainer}>
          {filterTabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`${styles.filterPill} ${isActive ? styles.filterPillActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <IconComponent size={16} className={styles.filterPillIcon} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </RevealOnScroll>

      {/* 🧊 3x3 PROJECTS GRID */}
      <div className={styles.cardsGrid}>
        {filteredProjects.map((project, index) => (
          <RevealOnScroll key={project.id} delay={(index % 3) * 60} runOnce={true} align="stretch">
            <div 
              className={styles.exactProjectCard}
              onClick={() => openModal(project)}
            >
              
              {/* Mockup Display Box */}
              <div className={styles.mockupBox}>
                <Image 
                  src={project.image}
                  alt={`${project.projectNum} - ${project.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={95}
                  className={styles.mockupImg}
                  unoptimized={Boolean(project.image?.startsWith('http') || project.image?.startsWith('data:'))}
                />
              </div>

              {/* Card Meta & Description */}
              <div className={styles.cardInfoBox}>
                <div className={styles.cardTitleRow}>
                  <h3 className={styles.projectNumberTitle}>{project.title}</h3>
                  <button 
                    type="button"
                    className={styles.externalLinkBtn}
                    aria-label={`View ${project.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(project);
                    }}
                  >
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                <p className={styles.projectShortDesc}>
                  {project.description}
                </p>
              </div>

            </div>
          </RevealOnScroll>
        ))}
      </div>

      {/* 🚀 QUICK BLUEPRINT MODAL */}
      {selectedProject && (
        <div 
          className={styles.modalOverlay}
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className={styles.modalCloseBtn}
              onClick={closeModal}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className={styles.modalHeroBanner}>
              <Image 
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                style={{ objectFit: 'contain' }}
                className={styles.modalImg}
                unoptimized={Boolean(selectedProject.image?.startsWith('http') || selectedProject.image?.startsWith('data:'))}
              />
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalTopMeta}>
                <span className={styles.modalBadge}>{selectedProject.categoryLabel}</span>
                <span className={styles.modalRegion}>{selectedProject.region}</span>
              </div>

              <h2 className={styles.modalTitle}>{selectedProject.title}</h2>
              <p className={styles.modalDesc}>{selectedProject.description}</p>

              <div className={styles.modalDetailsGrid}>
                <div className={styles.modalDetailItem}>
                  <Globe size={16} className={styles.modalIcon} />
                  <div>
                    <span className={styles.detailLabel}>Client Domain</span>
                    <strong>{selectedProject.clientDomain}</strong>
                  </div>
                </div>

                <div className={styles.modalDetailItem}>
                  <TrendingUp size={16} className={styles.modalIcon} />
                  <div>
                    <span className={styles.detailLabel}>Focus / Scope</span>
                    <strong style={{ color: '#7c3aed' }}>{selectedProject.keyMetric}</strong>
                  </div>
                </div>
              </div>

              <div className={styles.modalTechStack}>
                <span className={styles.detailLabel}>Architecture &amp; Tools</span>
                <div className={styles.techPillRow}>
                  {selectedProject.techStack.map((tech, i) => (
                    <span key={i} className={styles.techPill}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button 
                  onClick={closeModal}
                  className={styles.modalCancelBtn}
                >
                  Close
                </button>
                <Link 
                  href={`/contact?subject=${encodeURIComponent('Inquiry regarding ' + selectedProject.title)}`}
                  className={styles.modalContactBtn}
                >
                  Start Similar Project <ArrowUpRight size={17} />
                </Link>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

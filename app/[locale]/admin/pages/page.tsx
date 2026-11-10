"use client";

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import styles from '../page.module.css';
import ImageUploadField from '../components/ImageUploadField';
import { defaultServicesList, defaultServicesSectionHeader } from '@/lib/servicesListingDefaults';
import { 
  Send, RotateCcw, CheckCircle2, AlertCircle, 
  Sparkles, Layers, HelpCircle, Star, Trash2, Plus, 
  ExternalLink, Globe, Building2, Compass, FileText, 
  Cpu, Rocket, Check, ArrowRight, MapPin, BarChart3,
  Users, Phone, Mail, Award, Clock, ShieldCheck, HeartHandshake,
  Image as ImageIcon, Edit3, MoreVertical, EyeOff, Search,
  SlidersHorizontal, ArrowLeft, ChevronRight, Home, Briefcase, RefreshCw
} from 'lucide-react';

function PagesContentEditorInner() {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get('page') || searchParams.get('tab');

  const [activePage, setActivePage] = useState<string>(pageParam || 'about');
  const [editorMode, setEditorMode] = useState<boolean>(!!pageParam);
  const [filterTab, setFilterTab] = useState<'all' | 'published' | 'drafts' | 'private'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showNewPageModal, setShowNewPageModal] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');
  const [pagesData, setPagesData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Sync active page from query parameter if it changes
  useEffect(() => {
    if (pageParam) {
      setActivePage(pageParam);
      setEditorMode(true);
    }
  }, [pageParam]);

  useEffect(() => {
    fetch('/api/admin/pages')
      .then(res => res.json())
      .then((res: any) => {
        if (res.success && res.data) {
          const raw = res.data;
          if (!raw.services) raw.services = {};
          if (!raw.services.servicesList || raw.services.servicesList.length === 0) {
            raw.services.servicesList = defaultServicesList;
          }
          if (!raw.services.sectionHeader) {
            raw.services.sectionHeader = defaultServicesSectionHeader;
          }
          setPagesData(raw);
        }
      })
      .catch(err => {
        console.error('Failed to load pages data:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const handleSavePage = async () => {
    if (!pagesData || !pagesData[activePage]) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageKey: activePage,
          data: pagesData[activePage]
        })
      });
      const data: any = await res.json();
      if (data.success) {
        setLastSaved(new Date().toLocaleTimeString());
        showToast(`All sections and points for "${activePage}" successfully synchronized!`, 'success');
      } else {
        showToast(data.error || 'Failed to save changes.', 'error');
      }
    } catch (err: any) {
      showToast(err?.message || 'Network error while saving.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const [savingSection, setSavingSection] = useState<string | null>(null);

  const handleSaveSection = async (sectionKey: string, sectionDisplayName?: string) => {
    if (!pagesData || !pagesData[activePage]) return;
    const sectionData = pagesData[activePage][sectionKey];
    setSavingSection(sectionKey);
    try {
      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageKey: activePage,
          sectionKey,
          data: sectionData
        })
      });
      const data: any = await res.json();
      if (data.success) {
        setLastSaved(new Date().toLocaleTimeString());
        showToast(`${sectionDisplayName || sectionKey} saved successfully! (Preserved coworker updates)`, 'success');
      } else {
        showToast(data.error || `Failed to save ${sectionDisplayName || sectionKey}.`, 'error');
      }
    } catch (err: any) {
      showToast(err?.message || 'Network error while saving.', 'error');
    } finally {
      setSavingSection(null);
    }
  };

  // Helper updaters
  const updateNested = (section: string, field: string, val: any) => {
    setPagesData((prev: any) => ({
      ...prev,
      [activePage]: {
        ...prev[activePage],
        [section]: {
          ...prev[activePage]?.[section],
          [field]: val
        }
      }
    }));
  };

  const updateArrayItem = (section: string, index: number, field: string, val: any) => {
    setPagesData((prev: any) => {
      const list = [...(prev[activePage]?.[section] || [])];
      list[index] = { ...list[index], [field]: val };
      return {
        ...prev,
        [activePage]: {
          ...prev[activePage],
          [section]: list
        }
      };
    });
  };

  const updateLocationField = (city: string, field: string, val: any) => {
    setPagesData((prev: any) => ({
      ...prev,
      locations: {
        ...prev.locations,
        [city]: {
          ...prev.locations?.[city],
          [field]: val
        }
      }
    }));
  };

  const updateIndustryCard = (cardIdx: number, field: string, val: any) => {
    setPagesData((prev: any) => {
      const list = [...(prev.industries?.cards || [])];
      list[cardIdx] = { ...list[cardIdx], [field]: val };
      return {
        ...prev,
        industries: {
          ...prev.industries,
          cards: list
        }
      };
    });
  };

  const updateIndustryStat = (cardIdx: number, statIdx: number, field: string, val: any) => {
    setPagesData((prev: any) => {
      const list = [...(prev.industries?.cards || [])];
      const stats = [...(list[cardIdx]?.spotlightStats || [])];
      stats[statIdx] = { ...stats[statIdx], [field]: val };
      list[cardIdx] = { ...list[cardIdx], spotlightStats: stats };
      return {
        ...prev,
        industries: {
          ...prev.industries,
          cards: list
        }
      };
    });
  };

  const addIndustryCard = () => {
    setPagesData((prev: any) => {
      const list = [...(prev.industries?.cards || [])];
      const newIdx = list.length + 1;
      const newCard = {
        id: `industry-${Date.now()}`,
        title: `New Industry ${newIdx}`,
        tagline: 'Custom digital growth solutions tailored for this sector.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
        spotlightImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
        spotlightTitle: `New Industry ${newIdx}`,
        spotlightHighlight: 'Growth Engine',
        spotlightDesc: 'Custom digital strategies engineered to capture market share and drive revenue.',
        ctaText: 'Explore Solutions',
        ctaLink: '/contact',
        iconName: 'Building2',
        spotlightStats: [
          { val: '3.5x', label: 'Lead Growth', icon: 'BarChart3' },
          { val: '-35%', label: 'CPA Reduction', icon: 'Percent' },
          { val: '+50%', label: 'Conversions', icon: 'Target' }
        ]
      };
      return {
        ...prev,
        industries: {
          ...prev.industries,
          cards: [...list, newCard]
        }
      };
    });
  };

  const removeIndustryCard = (cardIdx: number) => {
    if (!confirm('Are you sure you want to remove this industry card?')) return;
    setPagesData((prev: any) => {
      const list = [...(prev.industries?.cards || [])];
      list.splice(cardIdx, 1);
      return {
        ...prev,
        industries: {
          ...prev.industries,
          cards: list
        }
      };
    });
  };

  const addServicesCard = () => {
    setPagesData((prev: any) => {
      const baseList = (prev.services?.servicesList && prev.services.servicesList.length > 0)
        ? prev.services.servicesList
        : defaultServicesList;
      const list = [...baseList];
      const newIdx = list.length + 1;
      const newCard = {
        id: `service-${Date.now()}`,
        key: `service-${Date.now()}`,
        categoryKey: 'web-development',
        title: `New Service ${newIdx}`,
        desc: 'High-performance digital service engineered for modern businesses.',
        href: '/services/web-development',
        graphic: '/assets/images/service-web-dev-graphic.png'
      };
      return {
        ...prev,
        services: {
          ...prev.services,
          servicesList: [...list, newCard]
        }
      };
    });
  };

  const removeServicesCard = (cardIdx: number) => {
    if (!confirm('Are you sure you want to remove this service card?')) return;
    setPagesData((prev: any) => {
      const baseList = (prev.services?.servicesList && prev.services.servicesList.length > 0)
        ? prev.services.servicesList
        : defaultServicesList;
      const list = [...baseList];
      list.splice(cardIdx, 1);
      return {
        ...prev,
        services: {
          ...prev.services,
          servicesList: list
        }
      };
    });
  };

  const updateServicesCard = (index: number, field: string, val: any) => {
    setPagesData((prev: any) => {
      const baseList = (prev.services?.servicesList && prev.services.servicesList.length > 0)
        ? prev.services.servicesList
        : defaultServicesList;
      const list = [...baseList];
      list[index] = { ...list[index], [field]: val };
      return {
        ...prev,
        services: {
          ...prev.services,
          servicesList: list
        }
      };
    });
  };

  if (loading || !pagesData) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div className={styles.statusDotPulse} style={{ width: '16px', height: '16px', margin: '0 auto 16px' }} />
          <p style={{ color: '#64748b', fontWeight: 600 }}>Loading Site Pages Matrix...</p>
        </div>
      </div>
    );
  }

  const PAGE_TABS = [
    { id: 'home', label: '🏠 Homepage Sections', path: '/' },
    { id: 'about', label: '👥 About Us & Story', path: '/about' },
    { id: 'contact', label: '📞 Contact & HQ Address', path: '/contact' },
    { id: 'portfolio', label: '🏆 Portfolio & Deployments', path: '/portfolio' },
    { id: 'industries', label: '🏢 Industries We Power', path: '/industries' },
    { id: 'services', label: '🚀 Master Services Hub', path: '/services' },
    { id: 'web_development', label: '💻 Next.js Web Dev', path: '/services/web-development' },
    { id: 'seo', label: '🔍 Algorithmic SEO', path: '/services/seo' },
    { id: 'performance_marketing', label: '📈 Performance Marketing', path: '/services/performance-marketing' },
    { id: 'content_marketing', label: '✍️ Content Marketing', path: '/services/digital-marketing/content-marketing' },
    { id: 'locations', label: '📍 Regional Locations', path: '/locations/dubai' },
    { id: 'legal', label: '⚖️ Terms & Privacy Policies', path: '/terms' },
  ];

  const currentTab = PAGE_TABS.find(t => t.id === activePage);

  const ALL_PAGES = [
    {
      id: 'home',
      title: 'Home',
      slug: '/',
      template: 'Home',
      icon: Home,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/OUR-APPROACH.avif',
      link: '/'
    },
    {
      id: 'about',
      title: 'About Us',
      slug: '/about',
      template: 'About',
      icon: Users,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/assets/images/why-img.avif',
      link: '/about'
    },
    {
      id: 'services',
      title: 'Services Hub',
      slug: '/services',
      template: 'Services',
      icon: Layers,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/assets/images/services-hero-preview.png',
      link: '/services'
    },
    {
      id: 'portfolio',
      title: 'Portfolio Showcase',
      slug: '/portfolio',
      template: 'Portfolio',
      icon: Briefcase,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/assets/portfolio-exact/hero-devices-hd.png',
      link: '/portfolio'
    },
    {
      id: 'industries',
      title: 'Industries We Power',
      slug: '/industries',
      template: 'Industries',
      icon: Building2,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/OUR-APPROACH.avif',
      link: '/industries'
    },
    {
      id: 'contact',
      title: 'Contact & Global Presence',
      slug: '/contact',
      template: 'Contact',
      icon: Mail,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/assets/images/why-img.avif',
      link: '/contact'
    },
    {
      id: 'privacy',
      title: 'Privacy Policy Charter',
      slug: '/privacy',
      template: 'Legal',
      icon: ShieldCheck,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/assets/images/why-img.avif',
      link: '/privacy'
    },
    {
      id: 'terms',
      title: 'Terms of Service & SLA',
      slug: '/terms',
      template: 'Legal',
      icon: ShieldCheck,
      updated: 'Live Synchronized',
      status: 'Published',
      thumb: '/assets/images/why-img.avif',
      link: '/terms'
    }
  ];

  const totalPagesCount = ALL_PAGES.length;
  const publishedCount = ALL_PAGES.filter(p => p.status === 'Published').length;
  const draftsCount = ALL_PAGES.filter(p => p.status === 'Draft').length;
  const privateCount = ALL_PAGES.filter(p => p.status === 'Private').length;

  const filteredPages = ALL_PAGES.filter(p => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!p.title.toLowerCase().includes(q) && !p.slug.toLowerCase().includes(q)) {
        return false;
      }
    }
    if (statusFilter !== 'all' && p.status.toLowerCase() !== statusFilter.toLowerCase()) {
      return false;
    }
    if (filterTab === 'published' && p.status !== 'Published') return false;
    if (filterTab === 'drafts' && p.status !== 'Draft') return false;
    if (filterTab === 'private' && p.status !== 'Private') return false;
    return true;
  });

  return (
    <div>
      {/* ── Toast Notifications ── */}
      {toast && (
        <div style={{
          padding: '14px 18px',
          borderRadius: '12px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: toast.type === 'success' ? '#ecfdf5' : '#fef2f2',
          border: `1px solid ${toast.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
          color: toast.type === 'success' ? '#065f46' : '#991b1b',
          fontSize: '0.9rem',
          fontWeight: 600
        }}>
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* ── VIEW 1: PAGES MANAGEMENT TABLE (REAL PRODUCTION DATA) ── */}
      {!editorMode ? (
        <div>
          {/* Breadcrumb Navigation */}
          <div className={styles.saasBreadcrumb}>
            <Link href="/admin" className={styles.saasBreadcrumbLink}>Dashboard</Link>
            <ChevronRight size={14} />
            <span style={{ color: '#0f172a', fontWeight: 600 }}>Pages</span>
          </div>

          {/* Page Header */}
          <div className={styles.saasPageHeader}>
            <div className={styles.saasHeaderTitleWrap}>
              <div className={styles.saasHeaderIconBox}>
                <FileText size={24} />
              </div>
              <div>
                <h1 className={styles.saasHeading}>Pages</h1>
                <p className={styles.saasSubheading}>Manage and update every section, headline, copy, and image across your website pages.</p>
              </div>
            </div>

            <button 
              type="button" 
              className={styles.saasPrimaryBtn}
              onClick={() => setShowNewPageModal(true)}
            >
              <Plus size={18} />
              <span>Add New Page</span>
            </button>
          </div>

          {/* 4 Stat Cards in a row (Real Production Counts) */}
          <div className={styles.saasStatsGrid}>
            <div className={styles.saasStatCard}>
              <div className={styles.saasStatTop}>
                <div className={styles.saasStatIconWrap} style={{ background: '#f3e8ff', color: '#7e22ce' }}>
                  <Layers size={22} />
                </div>
              </div>
              <h4 className={styles.saasStatLabel}>Total Pages</h4>
              <div className={styles.saasStatValueRow}>
                <span className={styles.saasStatValue}>{totalPagesCount}</span>
              </div>
              <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
                <path d="M0 45 C30 55, 60 25, 90 40 C105 48, 115 35, 120 30 L120 60 L0 60 Z" fill="rgba(126, 34, 206, 0.08)" />
              </svg>
            </div>

            <div className={styles.saasStatCard}>
              <div className={styles.saasStatTop}>
                <div className={styles.saasStatIconWrap} style={{ background: '#ecfdf5', color: '#10b981' }}>
                  <Check size={22} />
                </div>
              </div>
              <h4 className={styles.saasStatLabel}>Published</h4>
              <div className={styles.saasStatValueRow}>
                <span className={styles.saasStatValue}>{publishedCount}</span>
              </div>
              <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
                <path d="M0 40 C35 25, 65 50, 95 35 C108 28, 115 38, 120 32 L120 60 L0 60 Z" fill="rgba(16, 185, 129, 0.08)" />
              </svg>
            </div>

            <div className={styles.saasStatCard}>
              <div className={styles.saasStatTop}>
                <div className={styles.saasStatIconWrap} style={{ background: '#fef3c7', color: '#d97706' }}>
                  <Clock size={22} />
                </div>
              </div>
              <h4 className={styles.saasStatLabel}>Drafts</h4>
              <div className={styles.saasStatValueRow}>
                <span className={styles.saasStatValue}>{draftsCount}</span>
              </div>
              <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
                <path d="M0 48 C25 35, 55 58, 85 30 C100 18, 112 30, 120 25 L120 60 L0 60 Z" fill="rgba(217, 119, 6, 0.08)" />
              </svg>
            </div>

            <div className={styles.saasStatCard}>
              <div className={styles.saasStatTop}>
                <div className={styles.saasStatIconWrap} style={{ background: '#fee2e2', color: '#ef4444' }}>
                  <EyeOff size={22} />
                </div>
              </div>
              <h4 className={styles.saasStatLabel}>Private</h4>
              <div className={styles.saasStatValueRow}>
                <span className={styles.saasStatValue}>{privateCount}</span>
              </div>
              <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
                <path d="M0 38 C30 48, 60 20, 90 35 C105 42, 115 30, 120 28 L120 60 L0 60 Z" fill="rgba(239, 68, 68, 0.08)" />
              </svg>
            </div>
          </div>

          {/* Filter Bar & Search */}
          <div className={styles.saasCard} style={{ padding: '20px 24px' }}>
            <div className={styles.saasFilterBar}>
              <div className={styles.saasTabsGroup}>
                <button 
                  type="button" 
                  className={`${styles.saasTabBtn} ${filterTab === 'all' ? styles.saasTabBtnActive : ''}`}
                  onClick={() => setFilterTab('all')}
                >
                  <span>All Pages</span>
                  <span className={styles.saasTabPillBadge}>{totalPagesCount}</span>
                </button>

                <button 
                  type="button" 
                  className={`${styles.saasTabBtn} ${filterTab === 'published' ? styles.saasTabBtnActive : ''}`}
                  onClick={() => setFilterTab('published')}
                >
                  <span>Published</span>
                  <span className={styles.saasTabPillBadge}>{publishedCount}</span>
                </button>

                <button 
                  type="button" 
                  className={`${styles.saasTabBtn} ${filterTab === 'drafts' ? styles.saasTabBtnActive : ''}`}
                  onClick={() => setFilterTab('drafts')}
                >
                  <span>Drafts</span>
                  <span className={styles.saasTabPillBadge}>{draftsCount}</span>
                </button>

                <button 
                  type="button" 
                  className={`${styles.saasTabBtn} ${filterTab === 'private' ? styles.saasTabBtnActive : ''}`}
                  onClick={() => setFilterTab('private')}
                >
                  <span>Private</span>
                  <span className={styles.saasTabPillBadge}>{privateCount}</span>
                </button>
              </div>

              <div className={styles.saasFilterRight}>
                <div className={styles.saasSearchBox} style={{ width: '280px' }}>
                  <Search size={16} color="#94a3b8" />
                  <input 
                    type="text" 
                    placeholder="Search by title or slug..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.saasSearchInput} 
                  />
                </div>

                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className={styles.saasSelectDropdown}
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            {/* Pages Data Table */}
            <div className={styles.saasTableWrap}>
              <table className={styles.saasTable}>
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>
                      <input type="checkbox" className={styles.saasCheckbox} />
                    </th>
                    <th>Page Title</th>
                    <th>Slug</th>
                    <th>Template</th>
                    <th>Last Updated</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPages.map(page => {
                    const PageIcon = page.icon;
                    return (
                      <tr key={page.id} className={styles.saasTableRow}>
                        <td>
                          <input type="checkbox" className={styles.saasCheckbox} />
                        </td>
                        <td>
                          <div 
                            className={styles.saasPageTitleCell} 
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                              if (page.id === 'home') {
                                window.location.href = '/admin';
                              } else if (page.id === 'privacy' || page.id === 'terms') {
                                setActivePage('legal');
                                setEditorMode(true);
                              } else {
                                setActivePage(page.id);
                                setEditorMode(true);
                              }
                            }}
                          >
                            <img 
                              src={page.thumb} 
                              alt={page.title} 
                              className={styles.saasPageThumb} 
                              onError={(e) => { e.currentTarget.src = '/OUR-APPROACH.avif'; }}
                            />
                            <div className={styles.saasPageTitleText}>
                              <PageIcon size={16} color="#6938ef" />
                              <span>{page.title}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={styles.saasSlugText}>{page.slug}</span>
                        </td>
                        <td>
                          <span className={styles.saasTemplateBadge}>
                            <PageIcon size={13} />
                            <span>{page.template}</span>
                          </span>
                        </td>
                        <td style={{ color: '#64748b', fontSize: '0.84rem' }}>
                          {page.updated}
                        </td>
                        <td>
                          <span className={styles.saasStatusPillGreen}>{page.status}</span>
                        </td>
                        <td>
                          <div className={styles.saasActionsCell} style={{ justifyContent: 'flex-end' }}>
                            <a 
                              href={page.link} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className={styles.saasIconActionBtn}
                              title="Preview Live Page"
                            >
                              <ExternalLink size={15} />
                            </a>
                            <button 
                              type="button" 
                              className={styles.saasIconActionBtn}
                              onClick={() => {
                                if (page.id === 'home') {
                                  window.location.href = '/admin';
                                } else if (page.id === 'privacy' || page.id === 'terms') {
                                  setActivePage('legal');
                                  setEditorMode(true);
                                } else {
                                  setActivePage(page.id);
                                  setEditorMode(true);
                                }
                              }}
                              title="Edit Page Content &amp; Images"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button 
                              type="button" 
                              className={styles.saasIconActionBtn} 
                              title="Edit in CMS"
                              onClick={() => {
                                if (page.id === 'home') {
                                  window.location.href = '/admin';
                                } else if (page.id === 'privacy' || page.id === 'terms') {
                                  setActivePage('legal');
                                  setEditorMode(true);
                                } else {
                                  setActivePage(page.id);
                                  setEditorMode(true);
                                }
                              }}
                            >
                              <MoreVertical size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Footer with Pagination */}
            <div className={styles.saasTableFooter}>
              <div className={styles.saasBulkActions}>
                <select className={styles.saasSelectDropdown}>
                  <option value="">Bulk Actions</option>
                  <option value="publish">Mark as Published</option>
                  <option value="draft">Move to Draft</option>
                </select>
                <button type="button" className={styles.saasApplyBtn}>Apply</button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '0.84rem', color: '#64748b' }}>Showing 1–{filteredPages.length} of {totalPagesCount} production pages</span>
                <div className={styles.saasPagination}>
                  <button type="button" className={`${styles.saasPageNumber} ${styles.saasPageNumberActive}`}>1</button>
                </div>
              </div>
            </div>
          </div>

          {/* New Page Modal Dialog */}
          {showNewPageModal && (
            <div style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.6)',
              backdropFilter: 'blur(4px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}>
              <div className={styles.saasCard} style={{ width: '100%', maxWidth: '480px', margin: 0 }}>
                <div className={styles.saasCardHeader} style={{ borderBottom: '1px solid #edf2f7', paddingBottom: '14px' }}>
                  <h3 className={styles.saasCardTitle}>Add New Website Page</h3>
                  <button 
                    type="button" 
                    className={styles.saasMoreBtn} 
                    onClick={() => setShowNewPageModal(false)}
                  >
                    &times;
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Page Title</label>
                    <input 
                      type="text" 
                      className={styles.textInput} 
                      placeholder="e.g. Case Studies" 
                      value={newPageTitle}
                      onChange={(e) => setNewPageTitle(e.target.value)}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>URL Slug</label>
                    <input 
                      type="text" 
                      className={styles.textInput} 
                      placeholder="e.g. /case-studies" 
                      value={newPageSlug}
                      onChange={(e) => setNewPageSlug(e.target.value)}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Page Template</label>
                    <select className={styles.textInput}>
                      <option value="Default">Default Standard Template</option>
                      <option value="Services">Services Hub Template</option>
                      <option value="Portfolio">Portfolio Showcase Template</option>
                      <option value="Blog">Editorial Blog Template</option>
                      <option value="Contact">Contact &amp; Inquiry Template</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                    <button 
                      type="button" 
                      className={styles.btnSecondaryGlass}
                      onClick={() => setShowNewPageModal(false)}
                    >
                      Cancel
                    </button>
                    <button 
                      type="button" 
                      className={styles.saasPrimaryBtn}
                      onClick={() => {
                        showToast(`Page "${newPageTitle || 'New Page'}" created in draft state!`, 'success');
                        setShowNewPageModal(false);
                      }}
                    >
                      Create Page
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ── VIEW 2: IN-DEPTH SECTION CONTENT & ASSET EDITOR ── */
        <div>
          {/* Breadcrumb Navigation with Back Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div className={styles.saasBreadcrumb} style={{ margin: 0 }}>
              <Link href="/admin" className={styles.saasBreadcrumbLink}>Dashboard</Link>
              <ChevronRight size={14} />
              <button 
                type="button" 
                onClick={() => setEditorMode(false)}
                className={styles.saasBreadcrumbLink}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, font: 'inherit' }}
              >
                Pages
              </button>
              <ChevronRight size={14} />
              <span style={{ color: '#0f172a', fontWeight: 700, textTransform: 'capitalize' }}>
                Editing: {activePage.replace('_', ' ')}
              </span>
            </div>

            <button 
              type="button" 
              className={styles.btnSecondaryGlass}
              onClick={() => setEditorMode(false)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={15} />
              <span>&larr; Back to All Pages</span>
            </button>
          </div>

          {/* Top Sticky Control Bar */}
          <div className={styles.topControlBar}>
            <div className={styles.titleMeta}>
              <h1 className={styles.pageTitle} style={{ textTransform: 'capitalize' }}>
                {activePage.replace('_', ' ')} Page Content &amp; Asset Editor
              </h1>
              <p className={styles.pageSubtitle}>
                Edit copy, points, statistics, and upload device assets with real-time live preview.
              </p>
            </div>

            <div className={styles.actionsGroup}>
              {lastSaved && (
                <div className={styles.syncIndicator}>
                  <Check size={14} color="#16a34a" />
                  <span>Synced at {lastSaved}</span>
                </div>
              )}

              {currentTab && (
                <a 
                  href={currentTab.path} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.btnSecondaryGlass}
                  title="Preview Live Page"
                >
                  <ExternalLink size={15} />
                  <span>Preview Live Page</span>
                </a>
              )}

              <button 
                type="button" 
                className={styles.saasPrimaryBtn} 
                onClick={handleSavePage} 
                disabled={saving}
              >
                <Send size={15} />
                <span>{saving ? 'Synchronizing...' : `Publish Changes to "${activePage}"`}</span>
              </button>
            </div>
          </div>

          {/* Visual Page Switcher Tabs */}
          <div className={styles.tabsContainer}>
            {PAGE_TABS.map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`${styles.tabBtn} ${activePage === tab.id ? styles.activeTabBtn : ''}`}
                onClick={() => setActivePage(tab.id)}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

      {/* =========================================================================
          PAGE 0: HOMEPAGE (MAIN DASHBOARD REDIRECT & OVERVIEW)
          ========================================================================= */}
      {activePage === 'home' && (
        <div className={styles.editorCard} style={{ textAlign: 'center', padding: '50px 24px' }}>
          <Home size={42} color="#6938ef" style={{ margin: '0 auto 16px' }} />
          <h3 className={styles.editorHeaderTitle} style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
            Homepage Master Section Editor
          </h3>
          <p className={styles.editorHeaderDesc} style={{ maxWidth: '560px', margin: '0 auto 24px', lineHeight: 1.6 }}>
            The Homepage includes 9 comprehensive production sections: Hero Banner, Clients Carousel, Our Approach, Master Services Matrix, Why Choose Us, Multi-Platform Engineering, Interactive FAQs, Global SEO, and Direct Device Image Assets.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
            <Link 
              href="/admin" 
              className={styles.saasPrimaryBtn} 
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', fontSize: '0.95rem' }}
            >
              <span>Launch Full Homepage Section Editor</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 1: ABOUT US & STORY
          ========================================================================= */}
      {activePage === 'about' && pagesData.about && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Section 1: Hero Section */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Hero Section (/about)</h3>
                <p className={styles.editorHeaderDesc}>Main headline, subtitle, founder/hero image, impact stats, and CTAs.</p>
              </div>
              <button
                type="button"
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => handleSaveSection('hero', 'About Hero Section')}
                disabled={savingSection === 'hero'}
              >
                <Check size={14} />
                <span>{savingSection === 'hero' ? 'Saving...' : 'Save Hero Section'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Hero Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.hero?.badge || ''}
                  onChange={e => updateNested('hero', 'badge', e.target.value)}
                  placeholder="OUR AGENCY IDENTITY"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Main Headline (First Part)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.hero?.title || ''}
                  onChange={e => updateNested('hero', 'title', e.target.value)}
                  placeholder="People. Strategy."
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Gradient Accent Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.hero?.accentTitle || ''}
                  onChange={e => updateNested('hero', 'accentTitle', e.target.value)}
                  placeholder="Real Growth."
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Hero Subtitle</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.about.hero?.description || ''}
                  onChange={e => updateNested('hero', 'description', e.target.value)}
                  placeholder="We design, develop and market digital experiences that help businesses grow..."
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.hero?.ctaPrimaryText || ''}
                  onChange={e => updateNested('hero', 'ctaPrimaryText', e.target.value)}
                  placeholder="Work With Us"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Secondary CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.hero?.ctaSecondaryText || ''}
                  onChange={e => updateNested('hero', 'ctaSecondaryText', e.target.value)}
                  placeholder="Explore Services"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="Founder / Hero Right Image (Upload from Device)"
                  value={pagesData.about.hero?.founderImage || ''}
                  onChange={url => updateNested('hero', 'founderImage', url)}
                  placeholder="/assets/images/why-img.avif"
                  helperText="Upload an image directly from your computer or phone, or paste a custom path."
                />
              </div>
            </div>

            {/* 4 Hero Stats */}
            <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '24px 0 14px', color: '#0f172a' }}>
              Hero Verified Impact Stats
            </h4>
            <div className={styles.formGrid}>
              {(pagesData.about.stats || []).map((st: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc' }}>
                  <label className={styles.inputLabel}>Stat Metric (e.g. 360+)</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    style={{ marginBottom: '8px' }}
                    value={st.value}
                    onChange={e => updateArrayItem('stats', idx, 'value', e.target.value)}
                  />
                  <label className={styles.inputLabel}>Stat Label (e.g. Projects Delivered)</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    value={st.label}
                    onChange={e => updateArrayItem('stats', idx, 'label', e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Thinking Behind Zaviroq */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>The Thinking Behind Zaviroq</h3>
                <p className={styles.editorHeaderDesc}>Core architectural philosophy, 3D visual artwork, and 3 feature pillars.</p>
              </div>
              <button
                type="button"
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => handleSaveSection('thinking', 'Thinking Section')}
                disabled={savingSection === 'thinking'}
              >
                <Check size={14} />
                <span>{savingSection === 'thinking' ? 'Saving...' : 'Save Thinking Section'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Badge Tagline</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.thinking?.eyebrow || ''}
                  onChange={e => updateNested('thinking', 'eyebrow', e.target.value)}
                  placeholder="THE THINKING BEHIND ZAVIROQ"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Section Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.thinking?.title || ''}
                  onChange={e => updateNested('thinking', 'title', e.target.value)}
                  placeholder="Different Perspectives. One Vision. Building What’s Next."
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Section Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.about.thinking?.description || ''}
                  onChange={e => updateNested('thinking', 'description', e.target.value)}
                  placeholder="Zaviroq brings strategy, creativity and technology together..."
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.thinking?.ctaText || ''}
                  onChange={e => updateNested('thinking', 'ctaText', e.target.value)}
                  placeholder="Explore Our Vision"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>CTA Button Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.thinking?.ctaLink || ''}
                  onChange={e => updateNested('thinking', 'ctaLink', e.target.value)}
                  placeholder="/services"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="Right 3D Visual Artwork (Upload from Device)"
                  value={pagesData.about.thinking?.visualImage || ''}
                  onChange={url => updateNested('thinking', 'visualImage', url)}
                  placeholder="/assets/images/thinking-3d-visual.webp"
                  helperText="Upload custom 3D visual or artwork for the Thinking section."
                />
              </div>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '24px 0 14px', color: '#0f172a' }}>
              3 Strategy Pillars
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {(pagesData.about.thinking?.pillars || []).map((pil: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '12px', marginBottom: '8px' }}>
                    <div>
                      <label className={styles.inputLabel}>Pillar {idx + 1} Title</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={pil.title || ''}
                        onChange={e => {
                          const list = [...(pagesData.about.thinking.pillars || [])];
                          list[idx] = { ...list[idx], title: e.target.value };
                          updateNested('thinking', 'pillars', list);
                        }}
                      />
                    </div>
                    <div>
                      <label className={styles.inputLabel}>Pillar Tag / Number</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={pil.tag || ''}
                        onChange={e => {
                          const list = [...(pagesData.about.thinking.pillars || [])];
                          list[idx] = { ...list[idx], tag: e.target.value };
                          updateNested('thinking', 'pillars', list);
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={styles.inputLabel}>Description</label>
                    <textarea 
                      className={styles.textArea}
                      rows={2}
                      value={pil.desc || ''}
                      onChange={e => {
                        const list = [...(pagesData.about.thinking.pillars || [])];
                        list[idx] = { ...list[idx], desc: e.target.value };
                        updateNested('thinking', 'pillars', list);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Our Core Values */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Our Core Values Section</h3>
                <p className={styles.editorHeaderDesc}>Brand values, handwritten quote, and 4 value pillars.</p>
              </div>
              <button
                type="button"
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => handleSaveSection('values', 'Core Values Section')}
                disabled={savingSection === 'values'}
              >
                <Check size={14} />
                <span>{savingSection === 'values' ? 'Saving...' : 'Save Core Values'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Badge Tagline</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.values?.eyebrow || ''}
                  onChange={e => updateNested('values', 'eyebrow', e.target.value)}
                  placeholder="WHAT DRIVES US"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Section Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.values?.title || ''}
                  onChange={e => updateNested('values', 'title', e.target.value)}
                  placeholder="Our Core Values"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Handwritten Accent Quote</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.values?.quote || ''}
                  onChange={e => updateNested('values', 'quote', e.target.value)}
                  placeholder='"More Than a Digital Agency. A Growth Partner."'
                />
              </div>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '24px 0 14px', color: '#0f172a' }}>
              4 Core Value Cards
            </h4>
            <div className={styles.formGrid}>
              {(pagesData.about.values?.items || []).map((val: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>Value Card #{idx + 1}</span>
                    <span style={{ fontSize: '0.75rem', color: '#8b5cf6', fontWeight: 600 }}>{val.num || `0${idx + 1}`}</span>
                  </div>
                  <label className={styles.inputLabel}>Value Title</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    style={{ marginBottom: '8px' }}
                    value={val.title || ''}
                    onChange={e => {
                      const list = [...(pagesData.about.values?.items || [])];
                      list[idx] = { ...list[idx], title: e.target.value };
                      updateNested('values', 'items', list);
                    }}
                    placeholder="e.g. Quality, Innovation"
                  />
                  <label className={styles.inputLabel}>Description</label>
                  <textarea 
                    className={styles.textArea}
                    rows={2}
                    value={val.desc || ''}
                    onChange={e => {
                      const list = [...(pagesData.about.values?.items || [])];
                      list[idx] = { ...list[idx], desc: e.target.value };
                      updateNested('values', 'items', list);
                    }}
                    placeholder="Brief description of this value..."
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Our Approach / Process */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Our Approach / Process Section</h3>
                <p className={styles.editorHeaderDesc}>Process methodology, execution stages, and call to action.</p>
              </div>
              <button
                type="button"
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => handleSaveSection('approach', 'Approach / Process')}
                disabled={savingSection === 'approach'}
              >
                <Check size={14} />
                <span>{savingSection === 'approach' ? 'Saving...' : 'Save Approach Section'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Badge Tagline</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.approach?.eyebrow || ''}
                  onChange={e => updateNested('approach', 'eyebrow', e.target.value)}
                  placeholder="OUR APPROACH"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Title (First Part)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.approach?.title || ''}
                  onChange={e => updateNested('approach', 'title', e.target.value)}
                  placeholder="A Simple Process."
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Accent Title (Gradient Text)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.approach?.accentTitle || ''}
                  onChange={e => updateNested('approach', 'accentTitle', e.target.value)}
                  placeholder="Powerful Results."
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.about.approach?.description || ''}
                  onChange={e => updateNested('approach', 'description', e.target.value)}
                  placeholder="We follow a clear and proven process..."
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.approach?.ctaText || ''}
                  onChange={e => updateNested('approach', 'ctaText', e.target.value)}
                  placeholder="Let's Start Your Project"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>CTA Button Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.approach?.ctaLink || ''}
                  onChange={e => updateNested('approach', 'ctaLink', e.target.value)}
                  placeholder="/contact"
                />
              </div>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '24px 0 14px', color: '#0f172a' }}>
              4 Process Steps
            </h4>
            <div className={styles.formGrid}>
              {(pagesData.about.approach?.steps || []).map((st: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>Step #{idx + 1}</span>
                    <span style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: 600 }}>{st.num || `0${idx + 1}`}</span>
                  </div>
                  <label className={styles.inputLabel}>Step Name</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    style={{ marginBottom: '8px' }}
                    value={st.title || ''}
                    onChange={e => {
                      const list = [...(pagesData.about.approach?.steps || [])];
                      list[idx] = { ...list[idx], title: e.target.value };
                      updateNested('approach', 'steps', list);
                    }}
                    placeholder="e.g. Discover, Plan, Execute, Grow"
                  />
                  <label className={styles.inputLabel}>Description</label>
                  <textarea 
                    className={styles.textArea}
                    rows={2}
                    value={st.desc || ''}
                    onChange={e => {
                      const list = [...(pagesData.about.approach?.steps || [])];
                      list[idx] = { ...list[idx], desc: e.target.value };
                      updateNested('approach', 'steps', list);
                    }}
                    placeholder="Brief description of this step..."
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: About SEO Settings */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>About Page SEO &amp; Meta</h3>
                <p className={styles.editorHeaderDesc}>Title, description, and social share image for the /about page.</p>
              </div>
              <button
                type="button"
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => handleSaveSection('seo', 'About SEO')}
                disabled={savingSection === 'seo'}
              >
                <Check size={14} />
                <span>{savingSection === 'seo' ? 'Saving...' : 'Save SEO'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Meta Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.about.seo?.title || ''}
                  onChange={e => updateNested('seo', 'title', e.target.value)}
                  placeholder="About Zaviroq | Digital Marketing & Web Development Agency"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Meta Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.about.seo?.description || ''}
                  onChange={e => updateNested('seo', 'description', e.target.value)}
                  placeholder="Learn about Zaviroq..."
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="OG / Social Share Image"
                  value={pagesData.about.seo?.ogImage || ''}
                  onChange={url => updateNested('seo', 'ogImage', url)}
                  placeholder="/og-image.png"
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          PAGE 2: CONTACT & HEADQUARTERS
          ========================================================================= */}
      {activePage === 'contact' && pagesData.contact && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Registered Headquarters Address */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Official Registered Headquarters</h3>
                <p className={styles.editorHeaderDesc}>Official corporate office address synced to Schema markup, footer, and contact desk.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Full Registered Address String</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.headquarters?.fullAddress || ''}
                  onChange={e => updateNested('headquarters', 'fullAddress', e.target.value)}
                  placeholder="Jannath Complex, Naringana, Mangaluru, Konaje Proper, Karnataka 574199"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Building / Complex</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.headquarters?.building || ''}
                  onChange={e => updateNested('headquarters', 'building', e.target.value)}
                  placeholder="Jannath Complex"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Street / Locality</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.headquarters?.street || ''}
                  onChange={e => updateNested('headquarters', 'street', e.target.value)}
                  placeholder="Naringana, Konaje Proper"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>City</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.headquarters?.city || ''}
                  onChange={e => updateNested('headquarters', 'city', e.target.value)}
                  placeholder="Mangaluru"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>State &amp; Postal Code</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={`${pagesData.contact.headquarters?.state || 'Karnataka'}, ${pagesData.contact.headquarters?.postalCode || '574199'}`}
                  onChange={e => {
                    const parts = e.target.value.split(',');
                    updateNested('headquarters', 'state', parts[0]?.trim());
                    if (parts[1]) updateNested('headquarters', 'postalCode', parts[1]?.trim());
                  }}
                />
              </div>
            </div>
          </div>

          {/* Communications Channels */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Direct Communication Channels</h3>
                <p className={styles.editorHeaderDesc}>Official inquiry email, phone, and direct WhatsApp routing.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Official Inquiries Email</label>
                <input 
                  type="email" 
                  className={styles.textInput}
                  value={pagesData.contact.channels?.email || ''}
                  onChange={e => updateNested('channels', 'email', e.target.value)}
                  placeholder="info@zaviroq.com"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Direct Phone Number</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.channels?.phone || ''}
                  onChange={e => updateNested('channels', 'phone', e.target.value)}
                  placeholder="+91 74 8383 0582"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Direct WhatsApp Number</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.channels?.whatsapp || ''}
                  onChange={e => updateNested('channels', 'whatsapp', e.target.value)}
                  placeholder="+91 74 8383 0582"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Executive Working Hours</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.contact.channels?.workingHours || ''}
                  onChange={e => updateNested('channels', 'workingHours', e.target.value)}
                  placeholder="Monday - Friday: 9:00 AM - 6:00 PM GST / IST"
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          PAGE 3: PORTFOLIO & CASE STUDIES (MATCHING EXACT DESIGN)
          ========================================================================= */}
      {activePage === 'portfolio' && pagesData.portfolio && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* Hero Section */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Hero Section (/portfolio)</h3>
                <p className={styles.editorHeaderDesc}>Headline, subtitle, and multi-device showcase image.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Hero Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.portfolio.hero?.badge || ''}
                  onChange={e => updateNested('hero', 'badge', e.target.value)}
                  placeholder="Our Portfolio"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Headline (First Part)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.portfolio.hero?.title || ''}
                  onChange={e => updateNested('hero', 'title', e.target.value)}
                  placeholder="Crafting Digital Experiences That"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Gradient Highlight Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.portfolio.hero?.accentTitle || ''}
                  onChange={e => updateNested('hero', 'accentTitle', e.target.value)}
                  placeholder="Drive Real Results"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="Hero 3D Devices Showcase (Upload from Device)"
                  value={pagesData.portfolio.hero?.heroDevicesImg || ''}
                  onChange={url => updateNested('hero', 'heroDevicesImg', url)}
                  placeholder="/assets/portfolio-exact/hero-devices-hd.png"
                  helperText="Upload transparent PNG, WebP, or JPG multi-device graphic."
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Subtitle</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.portfolio.hero?.subtitle || ''}
                  onChange={e => updateNested('hero', 'subtitle', e.target.value)}
                />
              </div>
            </div>

            {/* 4 Stats Bar */}
            <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '24px 0 14px', color: '#0f172a' }}>
              4-Column Stats &amp; Impact Bar
            </h4>
            <div className={styles.formGrid}>
              {(pagesData.portfolio.stats || []).map((st: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc' }}>
                  <label className={styles.inputLabel}>Metric Value</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    style={{ marginBottom: '8px' }}
                    value={st.value}
                    onChange={e => updateArrayItem('stats', idx, 'value', e.target.value)}
                  />
                  <label className={styles.inputLabel}>Title</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    style={{ marginBottom: '8px' }}
                    value={st.label}
                    onChange={e => updateArrayItem('stats', idx, 'label', e.target.value)}
                  />
                  <label className={styles.inputLabel}>Sub-description</label>
                  <input 
                    type="text" 
                    className={styles.textInput}
                    value={st.sub}
                    onChange={e => updateArrayItem('stats', idx, 'sub', e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 9 Projects Editor */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>9 Featured Projects (3×3 Grid)</h3>
                <p className={styles.editorHeaderDesc}>Titles, descriptions, categories, and device mockup image paths.</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {(pagesData.portfolio.projects || []).map((p: any, idx: number) => (
                <div key={p.id || idx} style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '16px', background: '#f8fafc' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '16px', marginBottom: '12px' }}>
                    <div>
                      <label className={styles.inputLabel}>Project Number</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={p.num || `Project 0${idx + 1}`}
                        onChange={e => updateArrayItem('projects', idx, 'num', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={styles.inputLabel}>Project Title</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={p.title || ''}
                        onChange={e => updateArrayItem('projects', idx, 'title', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={styles.inputLabel}>Category</label>
                      <select 
                        className={styles.textInput}
                        value={p.category || 'web'}
                        onChange={e => updateArrayItem('projects', idx, 'category', e.target.value)}
                      >
                        <option value="web">Web Development</option>
                        <option value="uiux">UI/UX Design</option>
                        <option value="branding">Branding</option>
                        <option value="marketing">Digital Marketing</option>
                        <option value="video">Video &amp; Motion</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '12px' }}>
                    <div>
                      <ImageUploadField 
                        label={`Device Mockup for ${p.num || `Project 0${idx + 1}`} (Upload from Device)`}
                        value={p.img || ''}
                        onChange={url => updateArrayItem('projects', idx, 'img', url)}
                        placeholder={`/assets/portfolio-exact/project-0${idx + 1}.png`}
                        helperText="Upload device frame screenshot directly from your device."
                      />
                    </div>
                    <div>
                      <label className={styles.inputLabel}>Key Metric Callout</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={p.metric || ''}
                        onChange={e => updateArrayItem('projects', idx, 'metric', e.target.value)}
                        placeholder="+320% Leads"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={styles.inputLabel}>Short Card Description</label>
                    <textarea 
                      className={styles.textArea}
                      rows={2}
                      value={p.desc || ''}
                      onChange={e => updateArrayItem('projects', idx, 'desc', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Bottom CTA Banner</h3>
                <p className={styles.editorHeaderDesc}>Headline, subtitle, and 3D rising financial chart image.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.portfolio.cta?.badge || ''}
                  onChange={e => updateNested('cta', 'badge', e.target.value)}
                  placeholder="Let's Build Something Great"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Heading (First Part)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.portfolio.cta?.title || ''}
                  onChange={e => updateNested('cta', 'title', e.target.value)}
                  placeholder="Ready to Start Your"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Heading (Gradient Part)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.portfolio.cta?.accentTitle || ''}
                  onChange={e => updateNested('cta', 'accentTitle', e.target.value)}
                  placeholder="Next Project?"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="3D Growth Chart Graphic (Upload from Device)"
                  value={pagesData.portfolio.cta?.chartImg || ''}
                  onChange={url => updateNested('cta', 'chartImg', url)}
                  placeholder="/assets/portfolio-exact/cta-chart-hd.png"
                  helperText="Upload 3D financial chart graphic from device for the bottom CTA banner."
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Subtitle</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.portfolio.cta?.subtitle || ''}
                  onChange={e => updateNested('cta', 'subtitle', e.target.value)}
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          PAGE 4: INDUSTRIES WE POWER
          ========================================================================= */}
      {activePage === 'industries' && pagesData.industries && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* 1. HERO SECTION */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Hero Section (/industries)</h3>
                <p className={styles.editorHeaderDesc}>Main headline, gradient accent, introduction copy, action buttons, and single hero graphic.</p>
              </div>
              <button
                type="button"
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => handleSaveSection('hero', 'Industries Hero Section')}
                disabled={savingSection === 'hero'}
              >
                <Check size={14} />
                <span>{savingSection === 'hero' ? 'Saving...' : 'Save Hero Section'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Eyebrow Badge Tag</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.badge || ''}
                  onChange={e => updateNested('hero', 'badge', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Title (First Part)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.title || ''}
                  onChange={e => updateNested('hero', 'title', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Gradient Accent Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.accentTitle || ''}
                  onChange={e => updateNested('hero', 'accentTitle', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Hero Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.industries.hero?.description || ''}
                  onChange={e => updateNested('hero', 'description', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.primaryCtaText || ''}
                  onChange={e => updateNested('hero', 'primaryCtaText', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary CTA Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.primaryCtaLink || ''}
                  onChange={e => updateNested('hero', 'primaryCtaLink', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Secondary CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.secondaryCtaText || ''}
                  onChange={e => updateNested('hero', 'secondaryCtaText', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Secondary CTA Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.hero?.secondaryCtaLink || ''}
                  onChange={e => updateNested('hero', 'secondaryCtaLink', e.target.value)}
                />
              </div>

              {/* Single Hero Image Option */}
              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="Hero Right Graphic Image (Upload from Device)"
                  value={pagesData.industries.hero?.heroImage || ''}
                  onChange={url => updateNested('hero', 'heroImage', url)}
                  placeholder="/assets/images/industries-hero-visual.png"
                  helperText="Single composite graphic for the industries hero (upload custom visual artwork or collage)."
                />
              </div>
            </div>
          </div>

          {/* 3. SECTION HEADER ("INDUSTRIES WE POWER") */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Grid Section Header ("Industries We Power")</h3>
                <p className={styles.editorHeaderDesc}>Section eyebrow tag, title, and descriptive intro.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Section Eyebrow</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.sectionHeader?.badge || ''}
                  onChange={e => updateNested('sectionHeader', 'badge', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Headline</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.sectionHeader?.title || ''}
                  onChange={e => updateNested('sectionHeader', 'title', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Gradient Accent</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.sectionHeader?.accentTitle || ''}
                  onChange={e => updateNested('sectionHeader', 'accentTitle', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Section Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.industries.sectionHeader?.description || ''}
                  onChange={e => updateNested('sectionHeader', 'description', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 4. ALL 8 INDUSTRY CARDS (COMPLETE CUSTOMIZATION) */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>All Industry Cards & Spotlight Showcases ({pagesData.industries.cards?.length || 0})</h3>
                <p className={styles.editorHeaderDesc}>Update every card's name, tagline, thumbnail photo, spotlight showcase image, headline pitch, 3 impact metrics, and CTA button.</p>
              </div>
              <button
                type="button"
                onClick={addIndustryCard}
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.82rem' }}
              >
                <Plus size={15} />
                <span>Add Industry Card</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {(pagesData.industries.cards || []).map((card: any, idx: number) => (
                <div key={card.id || idx} style={{ padding: '24px', border: '1px solid #cbd5e1', borderRadius: '18px', background: '#f8fafc' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className={styles.statusDotPulse} style={{ width: '10px', height: '10px' }} />
                      <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                        Industry #{idx + 1}: {card.title}
                      </h4>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.78rem', background: '#ede9fe', color: '#6d28d9', padding: '4px 10px', borderRadius: '100px', fontWeight: 600 }}>
                        ID: {card.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeIndustryCard(idx)}
                        style={{
                          background: '#fee2e2',
                          border: '1px solid #fecaca',
                          color: '#dc2626',
                          padding: '4px 10px',
                          borderRadius: '8px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <div className={styles.formGrid} style={{ marginBottom: '20px' }}>
                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Industry Title</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.title || ''}
                        onChange={e => updateIndustryCard(idx, 'title', e.target.value)}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Short Tagline</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.tagline || ''}
                        onChange={e => updateIndustryCard(idx, 'tagline', e.target.value)}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Spotlight Headline Title</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.spotlightTitle || ''}
                        onChange={e => updateIndustryCard(idx, 'spotlightTitle', e.target.value)}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Spotlight Gradient Highlight</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.spotlightHighlight || ''}
                        onChange={e => updateIndustryCard(idx, 'spotlightHighlight', e.target.value)}
                      />
                    </div>

                    <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                      <label className={styles.inputLabel}>Spotlight Detailed Pitch Description</label>
                      <textarea 
                        className={styles.textArea}
                        rows={2}
                        value={card.spotlightDesc || ''}
                        onChange={e => updateIndustryCard(idx, 'spotlightDesc', e.target.value)}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>CTA Button Text</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.ctaText || ''}
                        onChange={e => updateIndustryCard(idx, 'ctaText', e.target.value)}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>CTA Button Link URL</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.ctaLink || ''}
                        onChange={e => updateIndustryCard(idx, 'ctaLink', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Images Upload: Card Thumbnail + Spotlight Large Image */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <ImageUploadField 
                      label={`Card Grid Thumbnail Image (Upload from Device)`}
                      value={card.image || ''}
                      onChange={url => updateIndustryCard(idx, 'image', url)}
                      placeholder="https://images.unsplash.com/..."
                    />

                    <ImageUploadField 
                      label={`Spotlight Banner Showcase Image (Upload from Device)`}
                      value={card.spotlightImage || ''}
                      onChange={url => updateIndustryCard(idx, 'spotlightImage', url)}
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  {/* 3 Impact Stats Editor */}
                  <div style={{ background: '#ffffff', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '10px' }}>
                      Spotlight 3 Key Metric Stats:
                    </span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                      {(card.spotlightStats || []).map((st: any, sIdx: number) => (
                        <div key={sIdx} style={{ padding: '10px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #edf2f7' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6366f1', display: 'block', marginBottom: '6px' }}>
                            Stat #{sIdx + 1}
                          </span>
                          <div style={{ marginBottom: '6px' }}>
                            <label style={{ fontSize: '0.72rem', color: '#64748b', display: 'block' }}>Metric Value</label>
                            <input 
                              type="text" 
                              className={styles.textInput} 
                              style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                              value={st.val || ''} 
                              onChange={e => updateIndustryStat(idx, sIdx, 'val', e.target.value)} 
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '0.72rem', color: '#64748b', display: 'block' }}>Metric Label</label>
                            <input 
                              type="text" 
                              className={styles.textInput} 
                              style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                              value={st.label || ''} 
                              onChange={e => updateIndustryStat(idx, sIdx, 'label', e.target.value)} 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* 5. 4 VALUE PROPOSITIONS */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>4 Key Value Propositions</h3>
                <p className={styles.editorHeaderDesc}>Titles and descriptions for the 4 core capability pillars.</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {(pagesData.industries.values || []).map((val: any, idx: number) => (
                <div key={idx} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '14px', background: '#f8fafc' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.82rem', color: '#0f172a', display: 'block', marginBottom: '8px' }}>
                    Proposition #{idx + 1}
                  </span>
                  <div className={styles.inputGroup} style={{ marginBottom: '8px' }}>
                    <label className={styles.inputLabel}>Title</label>
                    <input 
                      type="text" 
                      className={styles.textInput}
                      value={val.title || ''}
                      onChange={e => updateArrayItem('values', idx, 'title', e.target.value)}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Description</label>
                    <textarea 
                      className={styles.textArea}
                      rows={2}
                      value={val.description || ''}
                      onChange={e => updateArrayItem('values', idx, 'description', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. BOTTOM CTA BANNER */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>Bottom CTA Banner</h3>
                <p className={styles.editorHeaderDesc}>Closing conversion stage headline, subtext, and call to action.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Badge Tag</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.banner?.badge || ''}
                  onChange={e => updateNested('banner', 'badge', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Headline</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.banner?.title || ''}
                  onChange={e => updateNested('banner', 'title', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Subtitle</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.industries.banner?.description || ''}
                  onChange={e => updateNested('banner', 'description', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.banner?.primaryCtaText || ''}
                  onChange={e => updateNested('banner', 'primaryCtaText', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary Button Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.banner?.primaryCtaLink || ''}
                  onChange={e => updateNested('banner', 'primaryCtaLink', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Secondary Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.banner?.secondaryCtaText || ''}
                  onChange={e => updateNested('banner', 'secondaryCtaText', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Secondary Button Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.industries.banner?.secondaryCtaLink || ''}
                  onChange={e => updateNested('banner', 'secondaryCtaLink', e.target.value)}
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          PAGE 5: MASTER SERVICES HUB (/services)
          ========================================================================= */}
      {activePage === 'services' && pagesData.services && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {/* 1. HERO SECTION */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>1. Master Services Hero Section</h3>
                <p className={styles.editorHeaderDesc}>Hero headline, copy, and right-hand 3D device mockup artwork.</p>
              </div>
              <button 
                type="button" 
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                disabled={savingSection === 'hero'}
                onClick={() => handleSaveSection('hero', 'Services Hero Section')}
              >
                {savingSection === 'hero' ? <RefreshCw className={styles.spin} size={14} /> : <Check size={14} />}
                <span>{savingSection === 'hero' ? 'Saving...' : 'Save Hero Section'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Hero Badge / Eyebrow</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.hero?.eyebrow || pagesData.services.hero?.badge || ''}
                  onChange={e => {
                    updateNested('hero', 'eyebrow', e.target.value);
                    updateNested('hero', 'badge', e.target.value);
                  }}
                  placeholder="ENTERPRISE ENGINEERING & MARKETING"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Hero Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.hero?.title || ''}
                  onChange={e => updateNested('hero', 'title', e.target.value)}
                  placeholder="Master Services Ecosystem"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.services.hero?.description || ''}
                  onChange={e => updateNested('hero', 'description', e.target.value)}
                  placeholder="Engineered for aggressive pipeline growth, sub-second web speed..."
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary CTA Button Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.hero?.primaryCtaText || ''}
                  onChange={e => updateNested('hero', 'primaryCtaText', e.target.value)}
                  placeholder="Explore Sub-Services"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary CTA Link</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.hero?.primaryCtaLink || ''}
                  onChange={e => updateNested('hero', 'primaryCtaLink', e.target.value)}
                  placeholder="#all"
                />
              </div>

              {/* 3D Laptop Mockup Image Upload */}
              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="Hero Right 3D Laptop Mockup Artwork (Upload from Device)"
                  value={pagesData.services.hero?.image || ''}
                  onChange={url => updateNested('hero', 'image', url)}
                  placeholder="/assets/images/services-bg.png"
                  helperText="Main floating 3D device mockup artwork displayed on the right of the Services hero."
                />
              </div>
            </div>
          </div>

          {/* 2. SERVICES GRID SECTION HEADER */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>2. Services Listing Grid Header</h3>
                <p className={styles.editorHeaderDesc}>Eyebrow badge, section title, and subtitle text above the service cards.</p>
              </div>
              <button 
                type="button" 
                className={styles.saasPrimaryBtn}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                disabled={savingSection === 'sectionHeader'}
                onClick={() => handleSaveSection('sectionHeader', 'Grid Section Header')}
              >
                {savingSection === 'sectionHeader' ? <RefreshCw className={styles.spin} size={14} /> : <Check size={14} />}
                <span>{savingSection === 'sectionHeader' ? 'Saving...' : 'Save Section Header'}</span>
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Eyebrow Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.sectionHeader?.badge || ''}
                  onChange={e => updateNested('sectionHeader', 'badge', e.target.value)}
                  placeholder="OUR SERVICES"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Title Prefix</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.sectionHeader?.titlePrefix || ''}
                  onChange={e => updateNested('sectionHeader', 'titlePrefix', e.target.value)}
                  placeholder="End-to-End"
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Title Highlight Accent</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData.services.sectionHeader?.titleHighlight || ''}
                  onChange={e => updateNested('sectionHeader', 'titleHighlight', e.target.value)}
                  placeholder="Digital Solutions"
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Subtitle / Description</label>
                <textarea 
                  className={styles.textArea}
                  rows={2}
                  value={pagesData.services.sectionHeader?.description || ''}
                  onChange={e => updateNested('sectionHeader', 'description', e.target.value)}
                  placeholder="Powerful, creative, and results-driven services to grow your business online."
                />
              </div>
            </div>
          </div>

          {/* 3. ALL SERVICES LISTING CARDS & 3D ARTWORK (IMAGES) */}
          <div className={styles.editorCard}>
            <div className={styles.editorHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>
                  3. Services Listing Cards &amp; Artwork Images ({((pagesData.services.servicesList && pagesData.services.servicesList.length > 0) ? pagesData.services.servicesList : defaultServicesList).length})
                </h3>
                <p className={styles.editorHeaderDesc}>
                  Update card titles, categories, descriptions, URLs, and upload custom 3D artwork/illustrations for each card on the listing page.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={addServicesCard}
                  className={styles.saasPrimaryBtn}
                  style={{ padding: '8px 16px', fontSize: '0.82rem' }}
                >
                  <Plus size={15} />
                  <span>Add Service Card</span>
                </button>
                <button 
                  type="button" 
                  className={styles.saasPrimaryBtn}
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  disabled={savingSection === 'servicesList'}
                  onClick={() => handleSaveSection('servicesList', 'Services Cards & Artwork')}
                >
                  {savingSection === 'servicesList' ? <RefreshCw className={styles.spin} size={14} /> : <Check size={14} />}
                  <span>{savingSection === 'servicesList' ? 'Saving...' : 'Save Services Cards'}</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {((pagesData.services.servicesList && pagesData.services.servicesList.length > 0)
                ? pagesData.services.servicesList
                : defaultServicesList
              ).map((card: any, idx: number) => (
                <div 
                  key={card.id || idx} 
                  style={{ 
                    padding: '24px', 
                    border: '1px solid #cbd5e1', 
                    borderRadius: '18px', 
                    background: '#f8fafc' 
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className={styles.statusDotPulse} style={{ width: '10px', height: '10px' }} />
                      <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                        Card #{idx + 1}: {card.title || 'Untitled Service'}
                      </h4>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        padding: '3px 8px', 
                        borderRadius: '6px', 
                        background: '#e0e7ff', 
                        color: '#4338ca', 
                        fontWeight: 600,
                        textTransform: 'uppercase'
                      }}>
                        {card.categoryKey || 'General'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeServicesCard(idx)}
                      style={{ 
                        color: '#ef4444', 
                        background: '#fef2f2', 
                        border: '1px solid #fecaca', 
                        borderRadius: '8px', 
                        padding: '6px 12px', 
                        cursor: 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px', 
                        fontSize: '0.8rem',
                        fontWeight: 600
                      }}
                    >
                      <Trash2 size={14} />
                      <span>Delete Card</span>
                    </button>
                  </div>

                  <div className={styles.formGrid}>
                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Service Title</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.title || ''}
                        onChange={e => updateServicesCard(idx, 'title', e.target.value)}
                        placeholder="e.g. Website Development"
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Category Tab Filter</label>
                      <select 
                        className={styles.textInput}
                        value={card.categoryKey || 'digital-marketing'}
                        onChange={e => updateServicesCard(idx, 'categoryKey', e.target.value)}
                      >
                        <option value="digital-marketing">Digital Marketing</option>
                        <option value="web-development">Web &amp; Development</option>
                        <option value="creative-media">Creative &amp; Media</option>
                        <option value="business-solutions">Business Solutions</option>
                      </select>
                    </div>

                    <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                      <label className={styles.inputLabel}>Target Page URL / Slug</label>
                      <input 
                        type="text" 
                        className={styles.textInput}
                        value={card.href || ''}
                        onChange={e => updateServicesCard(idx, 'href', e.target.value)}
                        placeholder="/services/website-development"
                      />
                    </div>

                    <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                      <label className={styles.inputLabel}>Short Description</label>
                      <textarea 
                        className={styles.textArea}
                        rows={2}
                        value={card.desc || ''}
                        onChange={e => updateServicesCard(idx, 'desc', e.target.value)}
                        placeholder="Turn searchers into qualified buyers with ROI-focused funnels."
                      />
                    </div>

                    {/* Card 3D Illustration / Artwork Image Upload */}
                    <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                      <ImageUploadField 
                        label={`Card Artwork / Graphic for "${card.title || 'Service'}" (Upload from Device)`}
                        value={card.graphic || ''}
                        onChange={url => updateServicesCard(idx, 'graphic', url)}
                        placeholder="/assets/images/service-performance-graphic.png"
                        helperText="The 3D floating illustration image rendered inside this service card on the listing page."
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={addServicesCard}
                  className={styles.saasPrimaryBtn}
                  style={{ padding: '10px 20px', fontSize: '0.88rem' }}
                >
                  <Plus size={16} />
                  <span>Add Another Service Card</span>
                </button>

                <button 
                  type="button" 
                  className={styles.saasPrimaryBtn}
                  style={{ padding: '10px 24px', fontSize: '0.9rem' }}
                  disabled={savingSection === 'servicesList'}
                  onClick={() => handleSaveSection('servicesList', 'Services Cards & Artwork')}
                >
                  {savingSection === 'servicesList' ? <RefreshCw className={styles.spin} size={16} /> : <Check size={16} />}
                  <span>{savingSection === 'servicesList' ? 'Saving...' : 'Save All Services Cards & Artwork'}</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          PAGE 6: LEGAL & POLICIES (/terms & /privacy)
          ========================================================================= */}
      {activePage === 'legal' && pagesData.legal && (
        <div className={styles.editorCard}>
          <div className={styles.editorHeader}>
            <div className={styles.editorHeaderLeft}>
              <h3 className={styles.editorHeaderTitle}>Terms of Service &amp; Privacy Policy Config</h3>
              <p className={styles.editorHeaderDesc}>Effective dates, legal registered office, and compliance contact details.</p>
            </div>
          </div>

          <div className={styles.formGrid}>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Effective Date</label>
              <input 
                type="text" 
                className={styles.textInput}
                value={pagesData.legal.effectiveDate || ''}
                onChange={e => updateNested('legal', 'effectiveDate', e.target.value)}
                placeholder="November 2026"
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Contract Version</label>
              <input 
                type="text" 
                className={styles.textInput}
                value={pagesData.legal.version || ''}
                onChange={e => updateNested('legal', 'version', e.target.value)}
                placeholder="3.2 Enterprise"
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Legal Inquiries Email</label>
              <input 
                type="email" 
                className={styles.textInput}
                value={pagesData.legal.contactEmail || ''}
                onChange={e => updateNested('legal', 'contactEmail', e.target.value)}
                placeholder="info@zaviroq.com"
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Direct Phone</label>
              <input 
                type="text" 
                className={styles.textInput}
                value={pagesData.legal.phone || ''}
                onChange={e => updateNested('legal', 'phone', e.target.value)}
                placeholder="+91 74 8383 0582"
              />
            </div>

            <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
              <label className={styles.inputLabel}>Official Registered Office</label>
              <input 
                type="text" 
                className={styles.textInput}
                value={pagesData.legal.headquarters || ''}
                onChange={e => updateNested('legal', 'headquarters', e.target.value)}
                placeholder="Jannath Complex, Naringana, Mangaluru, Konaje Proper, Karnataka 574199, India"
              />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 7: REGIONAL LOCATIONS
          ========================================================================= */}
      {activePage === 'locations' && pagesData.locations && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {['dubai', 'riyadh', 'mangalore'].map(city => {
            const loc = pagesData.locations[city] || {};
            return (
              <div key={city} className={styles.editorCard}>
                <div className={styles.editorHeader}>
                  <div className={styles.editorHeaderLeft}>
                    <h3 className={styles.editorHeaderTitle}>{loc.cityName || city.toUpperCase()} Hub</h3>
                    <p className={styles.editorHeaderDesc}>Localized address, phone numbers, and hero copy.</p>
                  </div>
                  <div className={styles.editorHeaderBadge}>
                    <MapPin size={13} />
                    <span>/locations/{city}</span>
                  </div>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                    <label className={styles.inputLabel}>Localized Hero Title</label>
                    <input 
                      type="text" 
                      className={styles.textInput}
                      value={loc.heroTitle || ''}
                      onChange={e => updateLocationField(city, 'heroTitle', e.target.value)}
                    />
                  </div>

                  <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                    <label className={styles.inputLabel}>Localized Hero Description</label>
                    <textarea 
                      className={styles.textArea}
                      rows={2}
                      value={loc.heroDesc || ''}
                      onChange={e => updateLocationField(city, 'heroDesc', e.target.value)}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Contact Phone</label>
                    <input 
                      type="text" 
                      className={styles.textInput}
                      value={loc.phone || ''}
                      onChange={e => updateLocationField(city, 'phone', e.target.value)}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Contact Email</label>
                    <input 
                      type="email" 
                      className={styles.textInput}
                      value={loc.email || ''}
                      onChange={e => updateLocationField(city, 'email', e.target.value)}
                    />
                  </div>

                  <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                    <label className={styles.inputLabel}>Physical Address</label>
                    <input 
                      type="text" 
                      className={styles.textInput}
                      value={loc.address || ''}
                      onChange={e => updateLocationField(city, 'address', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================================
          PAGE 8: SERVICE SUB-PAGES (web_development, seo, performance_marketing, content_marketing)
          ========================================================================= */}
      {(activePage === 'web_development' || activePage === 'seo' || activePage === 'performance_marketing' || activePage === 'content_marketing') && pagesData[activePage] && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className={styles.editorCard}>
            <div className={styles.editorHeader}>
              <div className={styles.editorHeaderLeft}>
                <h3 className={styles.editorHeaderTitle}>{activePage.replace('_', ' ').toUpperCase()} — Hero &amp; Positioning</h3>
                <p className={styles.editorHeaderDesc}>Headline, subtitle, and primary call to action for this service vertical.</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Eyebrow / Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData[activePage].hero?.badge || ''}
                  onChange={e => updateNested('hero', 'badge', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Hero Title</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData[activePage].hero?.title || ''}
                  onChange={e => updateNested('hero', 'title', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Accent Title (Gradient Text)</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData[activePage].hero?.accentTitle || ''}
                  onChange={e => updateNested('hero', 'accentTitle', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Primary CTA Text</label>
                <input 
                  type="text" 
                  className={styles.textInput}
                  value={pagesData[activePage].hero?.primaryCtaText || ''}
                  onChange={e => updateNested('hero', 'primaryCtaText', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Description / Value Proposition</label>
                <textarea 
                  className={styles.textArea}
                  rows={3}
                  value={pagesData[activePage].hero?.description || ''}
                  onChange={e => updateNested('hero', 'description', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField 
                  label="Hero Showcase Graphic / Mockup (Upload from Device)"
                  value={pagesData[activePage].hero?.image || ''}
                  onChange={url => updateNested('hero', 'image', url)}
                  placeholder="/assets/images/service-preview.png"
                  helperText="Upload custom 3D graphic or mockup screenshot directly from your device."
                />
              </div>
            </div>
          </div>
        </div>
      )}
        </div>
      )}
    </div>
  );
}

export default function PagesContentAdmin() {
  return (
    <Suspense fallback={
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <p style={{ color: '#64748b' }}>Loading CMS Interface...</p>
      </div>
    }>
      <PagesContentEditorInner />
    </Suspense>
  );
}

"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { 
  Send, RotateCcw, CheckCircle2, AlertCircle, 
  Sparkles, Compass, Layers, HelpCircle, Star, 
  Trash2, Plus, ExternalLink, Activity, Database, 
  Clock, Search, Image as ImageIcon, Bell, Check, Eye, Zap, ArrowUpRight,
  Building2, Cpu, MousePointer, FileText, LayoutGrid, Mail, MoreVertical,
  ChevronDown, Edit3, ArrowRight
} from 'lucide-react';
import { defaultHomepageData, HomepageFullData } from '@/lib/homepageDefaults';
import ImageUploadField from './components/ImageUploadField';

export default function AdminDashboard() {
  const [content, setContent] = useState<HomepageFullData>(defaultHomepageData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'hero' | 'clients' | 'approach' | 'services' | 'why' | 'platforms' | 'faqs' | 'seo' | 'images'>('hero');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showSectionEditor, setShowSectionEditor] = useState(false);
  const [timeRange, setTimeRange] = useState('30');
  const [leadsCount, setLeadsCount] = useState<number | null>(null);

  // Fetch content on mount
  useEffect(() => {
    fetch('/api/admin/homepage')
      .then(res => res.json())
      .then((data: any) => {
        if (data.success && data.data) {
          setContent(data.data);
          if (data.lastUpdated) {
            setLastSaved(new Date(data.lastUpdated).toLocaleTimeString());
          }
        }
      })
      .catch(err => {
        console.error('Failed to load homepage content:', err);
      })
      .finally(() => {
        setLoading(false);
      });

    fetch('/api/admin/leads')
      .then(res => res.json())
      .then((data: any) => {
        const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : (Array.isArray(data?.leads) ? data.leads : []));
        setLeadsCount(list.length);
      })
      .catch(() => {});
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/homepage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(content),
      });

      const result = (await res.json()) as { success?: boolean; error?: string };
      if (result.success) {
        showToast('Homepage sections and assets published successfully!', 'success');
        setLastSaved(new Date().toLocaleTimeString());
      } else {
        showToast(result.error || 'Failed to save changes.', 'error');
      }
    } catch (err: any) {
      showToast(err?.message || 'Network error while publishing.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const [savingSection, setSavingSection] = useState<string | null>(null);

  const handleSaveSection = async (sectionKey: string, displayName?: string) => {
    setSavingSection(sectionKey);
    try {
      const res = await fetch('/api/admin/homepage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          section: sectionKey,
          data: (content as any)[sectionKey]
        }),
      });

      const result = (await res.json()) as { success?: boolean; error?: string };
      if (result.success) {
        showToast(`${displayName || sectionKey} published successfully! (Teammate changes preserved)`, 'success');
        setLastSaved(new Date().toLocaleTimeString());
      } else {
        showToast(result.error || `Failed to save ${displayName || sectionKey}.`, 'error');
      }
    } catch (err: any) {
      showToast(err?.message || 'Network error while publishing.', 'error');
    } finally {
      setSavingSection(null);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all modifications to production defaults?')) {
      setContent(defaultHomepageData);
      showToast('Reset to production defaults. Click "Publish All Changes" to persist.', 'success');
    }
  };

  // Updaters for Homepage Content
  const updateHero = (field: keyof typeof defaultHomepageData.hero, val: any) => {
    setContent(prev => ({
      ...prev,
      hero: { ...prev.hero, [field]: val }
    }));
  };

  const updateApproach = (field: keyof typeof defaultHomepageData.approach, val: any) => {
    setContent(prev => ({
      ...prev,
      approach: { ...prev.approach, [field]: val }
    }));
  };

  const updateServices = (field: keyof typeof defaultHomepageData.services_section, val: any) => {
    setContent(prev => ({
      ...prev,
      services_section: { ...prev.services_section, [field]: val }
    }));
  };

  const updateServiceItem = (index: number, field: string, val: any) => {
    setContent(prev => {
      const items = [...(prev.services_section?.items || [])];
      items[index] = { ...items[index], [field]: val };
      return {
        ...prev,
        services_section: { ...prev.services_section, items }
      };
    });
  };

  const updateWhyChoose = (field: keyof typeof defaultHomepageData.why_choose, val: any) => {
    setContent(prev => ({
      ...prev,
      why_choose: { ...prev.why_choose, [field]: val }
    }));
  };

  const updatePlatforms = (field: keyof typeof defaultHomepageData.platforms_section, val: any) => {
    setContent(prev => ({
      ...prev,
      platforms_section: { ...prev.platforms_section, [field]: val }
    }));
  };

  const updateFaqs = (field: keyof typeof defaultHomepageData.faqs, val: any) => {
    setContent(prev => ({
      ...prev,
      faqs: { ...prev.faqs, [field]: val }
    }));
  };

  const updateImages = (field: keyof typeof defaultHomepageData.images, val: any) => {
    setContent(prev => ({
      ...prev,
      images: { ...prev.images, [field]: val }
    }));
  };

  const updateSeo = (field: keyof typeof defaultHomepageData.seo, val: any) => {
    setContent(prev => ({
      ...prev,
      seo: { ...prev.seo, [field]: val }
    }));
  };

  return (
    <div>
      {/* ── Toast Notifications ── */}
      {toast && (
        <div className={`${styles.toast} ${styles[`toast${toast.type.charAt(0).toUpperCase() + toast.type.slice(1)}`]}`}>
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* ── Page Header (Exact Design Setup) ── */}
      <div className={styles.saasPageHeader}>
        <div>
          <h1 className={styles.saasHeading}>Dashboard</h1>
          <p className={styles.saasSubheading}>Welcome back, Admin! Here&apos;s what&apos;s happening on your website.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button 
            type="button" 
            className={styles.saasPrimaryBtn}
            onClick={() => setShowSectionEditor(!showSectionEditor)}
          >
            <Edit3 size={16} />
            <span>{showSectionEditor ? 'Hide Section Editor' : 'Open Homepage Section Editor'}</span>
          </button>
        </div>
      </div>

      {/* ── 4 Real Production Stat Cards ── */}
      <div className={styles.saasStatsGrid}>
        {/* Card 1: Total Pages */}
        <div className={styles.saasStatCard}>
          <div className={styles.saasStatTop}>
            <div className={styles.saasStatIconWrap} style={{ background: '#f3e8ff', color: '#7e22ce' }}>
              <MousePointer size={22} />
            </div>
            <span className={styles.saasStatTrend}>100% Live</span>
          </div>
          <h4 className={styles.saasStatLabel}>Production Pages</h4>
          <div className={styles.saasStatValueRow}>
            <span className={styles.saasStatValue}>8</span>
          </div>
          <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
            <path d="M0 45 C30 55, 60 25, 90 40 C105 48, 115 35, 120 30 L120 60 L0 60 Z" fill="rgba(126, 34, 206, 0.08)" />
          </svg>
        </div>

        {/* Card 2: Core Services */}
        <div className={styles.saasStatCard}>
          <div className={styles.saasStatTop}>
            <div className={styles.saasStatIconWrap} style={{ background: '#e0f2fe', color: '#0284c7' }}>
              <Layers size={22} />
            </div>
            <span className={styles.saasStatTrend}>Active Offerings</span>
          </div>
          <h4 className={styles.saasStatLabel}>Master Services</h4>
          <div className={styles.saasStatValueRow}>
            <span className={styles.saasStatValue}>12</span>
          </div>
          <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
            <path d="M0 40 C35 25, 65 50, 95 35 C108 28, 115 38, 120 32 L120 60 L0 60 Z" fill="rgba(2, 132, 199, 0.08)" />
          </svg>
        </div>

        {/* Card 3: Portfolio Deployments */}
        <div className={styles.saasStatCard}>
          <div className={styles.saasStatTop}>
            <div className={styles.saasStatIconWrap} style={{ background: '#fef3c7', color: '#d97706' }}>
              <LayoutGrid size={22} />
            </div>
            <span className={styles.saasStatTrend}>Case Studies</span>
          </div>
          <h4 className={styles.saasStatLabel}>Portfolio Projects</h4>
          <div className={styles.saasStatValueRow}>
            <span className={styles.saasStatValue}>9</span>
          </div>
          <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
            <path d="M0 48 C25 35, 55 58, 85 30 C100 18, 112 30, 120 25 L120 60 L0 60 Z" fill="rgba(217, 119, 6, 0.08)" />
          </svg>
        </div>

        {/* Card 4: New Enquiries */}
        <Link href="/admin/leads" className={styles.saasStatCard} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className={styles.saasStatTop}>
            <div className={styles.saasStatIconWrap} style={{ background: '#dcfce7', color: '#16a34a' }}>
              <Mail size={22} />
            </div>
            <span className={styles.saasStatTrend}>Inbound Leads ↗</span>
          </div>
          <h4 className={styles.saasStatLabel}>Client Enquiries</h4>
          <div className={styles.saasStatValueRow}>
            <span className={styles.saasStatValue}>{leadsCount !== null ? leadsCount : 0}</span>
          </div>
          <svg className={styles.saasStatWaveSvg} viewBox="0 0 120 60" fill="none">
            <path d="M0 38 C30 48, 60 20, 90 35 C105 42, 115 30, 120 28 L120 60 L0 60 Z" fill="rgba(22, 163, 74, 0.08)" />
          </svg>
        </Link>
      </div>

      {/* ── Middle Grid: Website Traffic & Recent Content ── */}
      <div className={styles.saasGridMid}>
        {/* Card 1: Website Traffic */}
        <div className={styles.saasCard}>
          <div className={styles.saasCardHeader}>
            <h3 className={styles.saasCardTitle}>Website Traffic Telemetry</h3>
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className={styles.saasSelectDropdown}
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
            </select>
          </div>

          <div className={styles.saasChartWrap}>
            <div className={styles.saasTooltipBadge}>
              <span className={styles.saasTooltipDot} />
              <span>5,420 Active Visitors</span>
            </div>

            <svg viewBox="0 0 680 220" width="100%" height="100%" preserveAspectRatio="none">
              <defs>
                <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6938ef" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#6938ef" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid lines */}
              <line x1="40" y1="30" x2="660" y2="30" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="40" y1="75" x2="660" y2="75" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="40" y1="120" x2="660" y2="120" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="40" y1="165" x2="660" y2="165" stroke="#f1f5f9" strokeWidth="1" />

              {/* Y-axis Labels */}
              <text x="10" y="34" fill="#94a3b8" fontSize="11" fontFamily="inherit">8K</text>
              <text x="10" y="79" fill="#94a3b8" fontSize="11" fontFamily="inherit">6K</text>
              <text x="10" y="124" fill="#94a3b8" fontSize="11" fontFamily="inherit">4K</text>
              <text x="10" y="169" fill="#94a3b8" fontSize="11" fontFamily="inherit">2K</text>
              <text x="20" y="200" fill="#94a3b8" fontSize="11" fontFamily="inherit">0</text>

              {/* Area Fill */}
              <path 
                d="M 50 160 Q 110 165 140 148 T 230 135 T 310 115 T 410 70 T 490 100 T 570 90 T 660 65 L 660 200 L 50 200 Z" 
                fill="url(#trafficGradient)" 
              />

              {/* Smooth Stroke Curve */}
              <path 
                d="M 50 160 Q 110 165 140 148 T 230 135 T 310 115 T 410 70 T 490 100 T 570 90 T 660 65" 
                fill="none" 
                stroke="#6938ef" 
                strokeWidth="2.8" 
                strokeLinecap="round" 
              />

              {/* Peak Marker Dot */}
              <circle cx="410" cy="70" r="5" fill="#6938ef" stroke="#ffffff" strokeWidth="2.5" />

              {/* X-axis Dates */}
              <text x="50" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">Week 1</text>
              <text x="135" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">Week 2</text>
              <text x="220" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">Week 3</text>
              <text x="305" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">Week 4</text>
              <text x="390" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">Peak</text>
              <text x="475" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">GCC</text>
              <text x="560" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">India</text>
              <text x="645" y="215" fill="#94a3b8" fontSize="11" fontFamily="inherit" textAnchor="middle">Today</text>
            </svg>
          </div>
        </div>

        {/* Card 2: Recent Content */}
        <div className={styles.saasCard}>
          <div className={styles.saasCardHeader}>
            <h3 className={styles.saasCardTitle}>Live Pages Matrix</h3>
            <Link href="/admin/pages" className={styles.saasCardActionLink}>
              View All 8 Pages
            </Link>
          </div>

          <div className={styles.saasRecentList}>
            {/* Item 1: Home */}
            <div className={styles.saasRecentItem}>
              <img 
                src="/OUR-APPROACH.avif" 
                alt="Home Page" 
                className={styles.saasRecentThumb}
              />
              <div className={styles.saasRecentInfo}>
                <h4 className={styles.saasRecentTitle}>Home Page</h4>
                <p className={styles.saasRecentTime}>Hero, Approach, FAQs &amp; Brand Assets</p>
              </div>
              <span className={styles.saasStatusPillGreen}>Live</span>
              <button 
                type="button" 
                className={styles.saasMoreBtn} 
                title="Edit Homepage Sections"
                onClick={() => setShowSectionEditor(true)}
              >
                <Edit3 size={15} />
              </button>
            </div>

            {/* Item 2: About Us */}
            <div className={styles.saasRecentItem}>
              <img 
                src="/assets/images/why-img.avif" 
                alt="About Us" 
                className={styles.saasRecentThumb}
              />
              <div className={styles.saasRecentInfo}>
                <h4 className={styles.saasRecentTitle}>About Us Page</h4>
                <p className={styles.saasRecentTime}>Hero, Founder Photo, Stats, Values</p>
              </div>
              <span className={styles.saasStatusPillGreen}>Live</span>
              <Link 
                href="/admin/pages?page=about"
                className={styles.saasMoreBtn} 
                title="Edit About Page"
              >
                <Edit3 size={15} />
              </Link>
            </div>

            {/* Item 3: Portfolio */}
            <div className={styles.saasRecentItem}>
              <img 
                src="/assets/portfolio-exact/hero-devices-hd.png" 
                alt="Portfolio" 
                className={styles.saasRecentThumb}
              />
              <div className={styles.saasRecentInfo}>
                <h4 className={styles.saasRecentTitle}>Portfolio Showcase</h4>
                <p className={styles.saasRecentTime}>Hero 3D Mockup, 9 Project Cards, CTA</p>
              </div>
              <span className={styles.saasStatusPillGreen}>Live</span>
              <Link 
                href="/admin/pages?page=portfolio"
                className={styles.saasMoreBtn} 
                title="Edit Portfolio Page"
              >
                <Edit3 size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Grid: Quick Actions & Manage Pages ── */}
      <div className={styles.saasGridBottom}>
        {/* Quick Actions Card */}
        <div className={styles.saasCard}>
          <div className={styles.saasCardHeader}>
            <h3 className={styles.saasCardTitle}>Quick Edit Hub</h3>
          </div>

          <div className={styles.saasQuickActionsGrid}>
            <button 
              type="button" 
              onClick={() => setShowSectionEditor(true)} 
              className={styles.saasQuickActionBtn}
            >
              <div className={styles.saasQuickActionIcon}>
                <Edit3 size={24} />
              </div>
              <span>Edit Homepage</span>
            </button>

            <Link href="/admin/pages?page=about" className={styles.saasQuickActionBtn}>
              <div className={styles.saasQuickActionIcon}>
                <Building2 size={24} />
              </div>
              <span>Edit About Us</span>
            </Link>

            <Link href="/admin/pages?page=portfolio" className={styles.saasQuickActionBtn}>
              <div className={styles.saasQuickActionIcon}>
                <LayoutGrid size={24} />
              </div>
              <span>Edit Portfolio</span>
            </Link>

            <Link href="/admin/pages?page=industries" className={styles.saasQuickActionBtn}>
              <div className={styles.saasQuickActionIcon}>
                <Building2 size={24} />
              </div>
              <span>Edit Industries</span>
            </Link>

            <Link href="/admin/services" className={styles.saasQuickActionBtn}>
              <div className={styles.saasQuickActionIcon}>
                <Layers size={24} />
              </div>
              <span>Edit Services</span>
            </Link>
          </div>
        </div>

        {/* Manage Pages Card */}
        <div className={styles.saasCard}>
          <div className={styles.saasCardHeader}>
            <h3 className={styles.saasCardTitle}>Core Website Pages</h3>
            <Link href="/admin/pages" className={styles.saasCardActionLink}>
              View All 8 Pages
            </Link>
          </div>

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
                  <th>Status</th>
                  <th style={{ width: '40px' }}></th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.saasTableRow}>
                  <td><input type="checkbox" className={styles.saasCheckbox} /></td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>Home</td>
                  <td className={styles.saasSlugText}>/</td>
                  <td><span className={styles.saasTemplateBadge}>Home</span></td>
                  <td><span className={styles.saasStatusPillGreen}>Live</span></td>
                  <td>
                    <button 
                      type="button" 
                      className={styles.saasMoreBtn}
                      onClick={() => setShowSectionEditor(true)}
                      title="Edit Homepage"
                    >
                      <Edit3 size={15} />
                    </button>
                  </td>
                </tr>

                <tr className={styles.saasTableRow}>
                  <td><input type="checkbox" className={styles.saasCheckbox} /></td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>About Us</td>
                  <td className={styles.saasSlugText}>/about</td>
                  <td><span className={styles.saasTemplateBadge}>About</span></td>
                  <td><span className={styles.saasStatusPillGreen}>Live</span></td>
                  <td>
                    <Link href="/admin/pages?page=about" className={styles.saasMoreBtn} title="Edit About Page">
                      <Edit3 size={15} />
                    </Link>
                  </td>
                </tr>

                <tr className={styles.saasTableRow}>
                  <td><input type="checkbox" className={styles.saasCheckbox} /></td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>Services Hub</td>
                  <td className={styles.saasSlugText}>/services</td>
                  <td><span className={styles.saasTemplateBadge}>Services</span></td>
                  <td><span className={styles.saasStatusPillGreen}>Live</span></td>
                  <td>
                    <Link href="/admin/pages?page=services" className={styles.saasMoreBtn} title="Edit Services Hub">
                      <Edit3 size={15} />
                    </Link>
                  </td>
                </tr>

                <tr className={styles.saasTableRow}>
                  <td><input type="checkbox" className={styles.saasCheckbox} /></td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>Portfolio Showcase</td>
                  <td className={styles.saasSlugText}>/portfolio</td>
                  <td><span className={styles.saasTemplateBadge}>Portfolio</span></td>
                  <td><span className={styles.saasStatusPillGreen}>Live</span></td>
                  <td>
                    <Link href="/admin/pages?page=portfolio" className={styles.saasMoreBtn} title="Edit Portfolio">
                      <Edit3 size={15} />
                    </Link>
                  </td>
                </tr>

                <tr className={styles.saasTableRow}>
                  <td><input type="checkbox" className={styles.saasCheckbox} /></td>
                  <td style={{ fontWeight: 600, color: '#0f172a' }}>Industries We Power</td>
                  <td className={styles.saasSlugText}>/industries</td>
                  <td><span className={styles.saasTemplateBadge}>Industries</span></td>
                  <td><span className={styles.saasStatusPillGreen}>Live</span></td>
                  <td>
                    <Link href="/admin/pages?page=industries" className={styles.saasMoreBtn} title="Edit Industries Cards & Content">
                      <Edit3 size={15} />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Collapsible Interactive Homepage Section Content & Assets Editor ── */}
      {showSectionEditor && (
        <div className={styles.saasCard} style={{ marginTop: '28px', border: '2px solid #6938ef' }}>
          <div className={styles.saasCardHeader} style={{ borderBottom: '1px solid #edf2f7', paddingBottom: '16px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f4f3ff', color: '#6938ef', padding: '4px 10px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '6px' }}>
                <Sparkles size={14} />
                <span>Live Homepage Section Editor</span>
              </div>
              <h3 className={styles.saasCardTitle}>Configure Homepage Sections &amp; Assets</h3>
              <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                Update copy, stats, headlines, and upload device assets with real-time live preview.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                type="button" 
                className={styles.btnSecondaryGlass} 
                onClick={handleReset}
              >
                <RotateCcw size={15} />
                <span>Reset</span>
              </button>
              <button 
                type="button" 
                className={styles.saasPrimaryBtn} 
                onClick={handleSave}
                disabled={saving}
              >
                <Send size={15} />
                <span>{saving ? 'Publishing...' : 'Publish All Changes'}</span>
              </button>
            </div>
          </div>

          {/* Section Navigation Tabs */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '20px 0' }}>
            {(['hero', 'clients', 'platforms', 'approach', 'services', 'why', 'faqs', 'images', 'seo'] as const).map(tab => {
              const tabNames: Record<string, string> = {
                hero: 'Hero Section',
                clients: 'Clients / Partners',
                platforms: 'Platforms (Ecosystem)',
                approach: 'Approach',
                services: 'Services Section',
                why: 'Why Choose Us',
                faqs: 'FAQs',
                images: 'Image Assets',
                seo: 'SEO Settings'
              };
              return (
                <button
                  key={tab}
                  type="button"
                  className={activeTab === tab ? styles.saasPrimaryBtn : styles.btnSecondaryGlass}
                  onClick={() => setActiveTab(tab)}
                  style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                >
                  <span>{tabNames[tab] || `${tab} Section`}</span>
                </button>
              );
            })}
          </div>

          {/* Active Section Action Bar (Per-Section Save for Concurrent Teammates) */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            background: '#f8fafc', 
            border: '1px solid #e2e8f0', 
            borderRadius: '12px', 
            padding: '12px 18px', 
            margin: '0 0 24px 0',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0f172a' }}>
                Editing: {activeTab.toUpperCase()} SECTION
              </span>
              <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                Coworker Safe Mode: Clicking &quot;Save Only This Section&quot; will never overwrite other teammates&apos; work.
              </p>
            </div>
            <button
              type="button"
              className={styles.saasPrimaryBtn}
              style={{ padding: '8px 18px', fontSize: '0.84rem' }}
              onClick={() => {
                const mapKey: Record<string, string> = {
                  why: 'why_choose',
                  clients: 'clients_section',
                  services: 'services_section',
                  platforms: 'platforms_section'
                };
                const finalKey = mapKey[activeTab] || activeTab;
                handleSaveSection(finalKey, `${activeTab.toUpperCase()} Section`);
              }}
              disabled={savingSection !== null}
            >
              <Check size={15} />
              <span>{savingSection ? 'Saving...' : `Save Only This Section`}</span>
            </button>
          </div>
          {activeTab === 'hero' && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Badge Tagline</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.hero.eyebrow}
                  onChange={e => updateHero('eyebrow', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Hero Main Title</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.hero.title}
                  onChange={e => updateHero('title', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Gradient Accent Title</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.hero.accentTitle}
                  onChange={e => updateHero('accentTitle', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Hero Narrative Subtitle</label>
                <textarea 
                  className={styles.textareaInput} 
                  rows={3}
                  value={content.hero.description}
                  onChange={e => updateHero('description', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Tab 2: Images & Device Uploads */}
          {activeTab === 'images' && (
            <div className={styles.formGrid}>
              <ImageUploadField
                label="Brand Logo (Dark Theme Version)"
                value={content.images.logoDark}
                onChange={val => updateImages('logoDark', val)}
                helperText="Active dark mode vector or PNG logo (/logo.svg)"
                placeholder="/logo.svg"
              />

              <ImageUploadField
                label="Brand Logo (Light Theme Version)"
                value={content.images.logoLight}
                onChange={val => updateImages('logoLight', val)}
                helperText="Active light mode vector or PNG logo (/zaviroq-logo-white.png)"
                placeholder="/zaviroq-logo-white.png"
              />

              <ImageUploadField
                label="Approach Section Main Asset"
                value={content.images.approachImage}
                onChange={val => {
                  updateImages('approachImage', val);
                  updateApproach('image', val);
                }}
                helperText="Laptop 3D Showcase Graphic (/OUR-APPROACH.avif)"
                placeholder="/OUR-APPROACH.avif"
              />

              <ImageUploadField
                label="Why Choose Video Poster"
                value={content.images.whyChoosePoster}
                onChange={val => {
                  updateImages('whyChoosePoster', val);
                  updateWhyChoose('posterUrl', val);
                }}
                helperText="Video Poster Graphic (/assets/images/why-img.avif)"
                placeholder="/assets/images/why-img.avif"
              />

              <ImageUploadField
                label="FAQ Section Side Mockup"
                value={content.images.faqMockup}
                onChange={val => {
                  updateImages('faqMockup', val);
                  updateFaqs('mockupImage', val);
                }}
                helperText="Side Graphic Asset (/assets/images/faq-mockup.png)"
                placeholder="/assets/images/faq-mockup.png"
              />

              <div style={{ gridColumn: '1 / -1' }}>
                <ImageUploadField
                  label="OpenGraph Social Share Card Image"
                  value={content.images.ogImage}
                  onChange={val => {
                    updateImages('ogImage', val);
                    updateSeo('ogImage', val);
                  }}
                  helperText="1200x630px Social Preview Banner for WhatsApp, LinkedIn, and Facebook"
                  placeholder="/og-image.png"
                />
              </div>
            </div>
          )}

          {/* Tab 3: Approach */}
          {activeTab === 'approach' && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Section Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.approach.eyebrow}
                  onChange={e => updateApproach('eyebrow', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Section Heading</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.approach.headline}
                  onChange={e => updateApproach('headline', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Section Narrative Description</label>
                <textarea 
                  className={styles.textareaInput} 
                  rows={3}
                  value={content.approach.description}
                  onChange={e => updateApproach('description', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Tab: Services */}
          {activeTab === 'services' && (
            <div>
              <div className={styles.formGrid} style={{ marginBottom: '24px' }}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Section Badge</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.services_section?.eyebrow || ''}
                    onChange={e => updateServices('eyebrow', e.target.value)}
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Headline</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.services_section?.headline || ''}
                    onChange={e => updateServices('headline', e.target.value)}
                  />
                </div>

                <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                  <label className={styles.inputLabel}>Section Description</label>
                  <textarea 
                    className={styles.textareaInput} 
                    rows={2}
                    value={content.services_section?.description || ''}
                    onChange={e => updateServices('description', e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.itemsManagerSection}>
                <div className={styles.itemsManagerHeader}>
                  <h4 className={styles.itemsManagerTitle}>
                    Homepage Services & Detail Page Links ({content.services_section?.items?.length || 0})
                  </h4>
                </div>
                <div className={styles.formGrid}>
                  {content.services_section?.items?.map((item, idx) => (
                    <div key={item.id || idx} className={styles.itemCard}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>Service #{idx + 1}: {item.title}</span>
                      </div>
                      <div className={styles.inputGroup} style={{ marginBottom: '10px' }}>
                        <label className={styles.inputLabel}>Service Title</label>
                        <input 
                          type="text" 
                          className={styles.textInput} 
                          value={item.title} 
                          onChange={e => updateServiceItem(idx, 'title', e.target.value)} 
                        />
                      </div>
                      <div className={styles.inputGroup} style={{ marginBottom: '10px' }}>
                        <label className={styles.inputLabel}>Detail Page URL / Link</label>
                        <input 
                          type="text" 
                          className={styles.textInput} 
                          value={item.link || ''} 
                          placeholder="/services/..." 
                          onChange={e => updateServiceItem(idx, 'link', e.target.value)} 
                        />
                      </div>
                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Short Summary Description</label>
                        <textarea 
                          className={styles.textareaInput} 
                          rows={2} 
                          value={item.desc} 
                          onChange={e => updateServiceItem(idx, 'desc', e.target.value)} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Why Choose Us */}
          {activeTab === 'why' && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Why Choose Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.why_choose.eyebrow}
                  onChange={e => updateWhyChoose('eyebrow', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Headline</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.why_choose.headline}
                  onChange={e => updateWhyChoose('headline', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Description Paragraph</label>
                <textarea 
                  className={styles.textareaInput} 
                  rows={3}
                  value={content.why_choose.description}
                  onChange={e => updateWhyChoose('description', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Tab: Platforms (Ecosystem) */}
          {activeTab === 'platforms' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Badge Tagline</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.platforms_section?.eyebrow || ''}
                    onChange={e => updatePlatforms('eyebrow', e.target.value)}
                    placeholder="PERFORMANCE ECOSYSTEM"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Section Title</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.platforms_section?.title || ''}
                    onChange={e => updatePlatforms('title', e.target.value)}
                    placeholder="Platforms"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Title Accent (Colored Text)</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.platforms_section?.titleAccent || ''}
                    onChange={e => updatePlatforms('titleAccent', e.target.value)}
                    placeholder="We Work Across"
                  />
                </div>
              </div>

              <div className={styles.itemsManagerSection}>
                <div className={styles.itemsManagerHeader}>
                  <h4 className={styles.itemsManagerTitle}>
                    Platform Cards ({content.platforms_section?.items?.length || 0})
                  </h4>
                  <button
                    type="button"
                    className={styles.saasPrimaryBtn}
                    style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                    onClick={() => {
                      const updated = [...(content.platforms_section?.items || [])];
                      updated.push({ name: 'New Platform', icon: '' });
                      setContent(prev => ({
                        ...prev,
                        platforms_section: { ...prev.platforms_section, items: updated }
                      }));
                    }}
                  >
                    <Plus size={14} />
                    <span>Add Platform</span>
                  </button>
                </div>

                <div className={styles.formGrid}>
                  {content.platforms_section?.items?.map((item, idx) => (
                    <div key={idx} className={styles.itemCard}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>Platform #{idx + 1}</span>
                        <button
                          type="button"
                          className={styles.actionBtnIcon}
                          style={{ color: '#ef4444' }}
                          title="Delete Platform"
                          onClick={() => {
                            const updated = content.platforms_section?.items?.filter((_, i) => i !== idx) || [];
                            setContent(prev => ({
                              ...prev,
                              platforms_section: { ...prev.platforms_section, items: updated }
                            }));
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className={styles.inputGroup} style={{ marginBottom: '12px' }}>
                        <label className={styles.inputLabel}>Platform Name</label>
                        <input 
                          type="text" 
                          className={styles.textInput} 
                          value={item.name}
                          onChange={e => {
                            const updated = [...(content.platforms_section?.items || [])];
                            updated[idx] = { ...updated[idx], name: e.target.value };
                            setContent(prev => ({
                              ...prev,
                              platforms_section: { ...prev.platforms_section, items: updated }
                            }));
                          }}
                          placeholder="e.g. Google Ads, Meta Ads"
                        />
                      </div>

                      <ImageUploadField
                        label="Platform Logo / Icon URL"
                        value={item.icon}
                        onChange={val => {
                          const updated = [...(content.platforms_section?.items || [])];
                          updated[idx] = { ...updated[idx], icon: val };
                          setContent(prev => ({
                            ...prev,
                            platforms_section: { ...prev.platforms_section, items: updated }
                          }));
                        }}
                        placeholder="https://... or /assets/..."
                      />

                      {item.icon && (
                        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', padding: '8px 12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Preview:</span>
                          <img 
                            src={item.icon} 
                            alt={item.name} 
                            style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a' }}>{item.name}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: FAQs */}
          {activeTab === 'faqs' && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>FAQ Badge</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.faqs.eyebrow}
                  onChange={e => updateFaqs('eyebrow', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Section Title</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.faqs.headline}
                  onChange={e => updateFaqs('headline', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Tab 6: Clients / Partners */}
          {activeTab === 'clients' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Badge Tagline</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.clients_section?.eyebrow || ''}
                    onChange={e => {
                      setContent(prev => ({
                        ...prev,
                        clients_section: { ...prev.clients_section, eyebrow: e.target.value }
                      }));
                    }}
                    placeholder="TRUSTED BY AMBITIOUS BRANDS"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Section Title</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.clients_section?.title || ''}
                    onChange={e => {
                      setContent(prev => ({
                        ...prev,
                        clients_section: { ...prev.clients_section, title: e.target.value }
                      }));
                    }}
                    placeholder="Ambitious Brands in"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Title Accent (Colored Text)</label>
                  <input 
                    type="text" 
                    className={styles.textInput} 
                    value={content.clients_section?.titleAccent || ''}
                    onChange={e => {
                      setContent(prev => ({
                        ...prev,
                        clients_section: { ...prev.clients_section, titleAccent: e.target.value }
                      }));
                    }}
                    placeholder="Mangalore & Beyond"
                  />
                </div>
              </div>

              <div className={styles.itemsManagerSection}>
                <div className={styles.itemsManagerHeader}>
                  <h4 className={styles.itemsManagerTitle}>
                    Client Partner Brand Logos ({content.clients_section?.items?.length || 0})
                  </h4>
                  <button
                    type="button"
                    className={styles.saasPrimaryBtn}
                    style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                    onClick={() => {
                      const updated = [...(content.clients_section?.items || [])];
                      const newId = updated.length > 0 ? Math.max(...updated.map(i => i.id || 0)) + 1 : 1;
                      updated.push({ id: newId, name: `Partner ${newId}`, logo: '', bg: 'default' });
                      setContent(prev => ({
                        ...prev,
                        clients_section: { ...prev.clients_section, items: updated }
                      }));
                    }}
                  >
                    <Plus size={14} />
                    <span>Add Partner Logo</span>
                  </button>
                </div>

                <div className={styles.formGrid}>
                  {content.clients_section?.items?.map((item, idx) => {
                    const isDark = item.bg === 'black' || item.bg === 'dark' || item.bg === '#000' || item.bg === '#000000';
                    return (
                      <div key={item.id || idx} className={styles.itemCard}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>Client Logo #{idx + 1}</span>
                          <button
                            type="button"
                            className={styles.actionBtnIcon}
                            style={{ color: '#ef4444' }}
                            title="Delete Client Logo"
                            onClick={() => {
                              const updated = content.clients_section?.items?.filter((_, i) => i !== idx) || [];
                              setContent(prev => ({
                                ...prev,
                                clients_section: { ...prev.clients_section, items: updated }
                              }));
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className={styles.inputGroup} style={{ marginBottom: '12px' }}>
                          <label className={styles.inputLabel}>Brand Name</label>
                          <input 
                            type="text" 
                            className={styles.textInput} 
                            value={item.name || ''}
                            onChange={e => {
                              const updated = [...(content.clients_section?.items || [])];
                              updated[idx] = { ...updated[idx], name: e.target.value };
                              setContent(prev => ({
                                ...prev,
                                clients_section: { ...prev.clients_section, items: updated }
                              }));
                            }}
                            placeholder="e.g. Skyline Hotel, ZAAZ"
                          />
                        </div>

                        <ImageUploadField
                          label="Logo Image (Device File or Path)"
                          value={item.logo}
                          onChange={val => {
                            const updated = [...(content.clients_section?.items || [])];
                            updated[idx] = { ...updated[idx], logo: val };
                            setContent(prev => ({
                              ...prev,
                              clients_section: { ...prev.clients_section, items: updated }
                            }));
                          }}
                          placeholder="/partners/4.webp or /assets/..."
                        />

                        {/* Card Background Option */}
                        <div className={styles.inputGroup} style={{ marginTop: '12px' }}>
                          <label className={styles.inputLabel}>Card Background Style</label>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                            <button
                              type="button"
                              style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: !isDark ? '2px solid #8b5cf6' : '1px solid #e2e8f0',
                                background: !isDark ? '#f5f3ff' : '#ffffff',
                                color: !isDark ? '#7c3aed' : '#64748b',
                                fontWeight: 600,
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px'
                              }}
                              onClick={() => {
                                const updated = [...(content.clients_section?.items || [])];
                                updated[idx] = { ...updated[idx], bg: 'default' };
                                setContent(prev => ({
                                  ...prev,
                                  clients_section: { ...prev.clients_section, items: updated }
                                }));
                              }}
                            >
                              <span>⚪ Default (Light)</span>
                            </button>

                            <button
                              type="button"
                              style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: isDark ? '2px solid #8b5cf6' : '1px solid #334155',
                                background: isDark ? '#09090b' : '#1e293b',
                                color: '#ffffff',
                                fontWeight: 600,
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px'
                              }}
                              onClick={() => {
                                const updated = [...(content.clients_section?.items || [])];
                                updated[idx] = { ...updated[idx], bg: 'black' };
                                setContent(prev => ({
                                  ...prev,
                                  clients_section: { ...prev.clients_section, items: updated }
                                }));
                              }}
                            >
                              <span>⚫ Black Card (Dark)</span>
                            </button>
                          </div>
                        </div>

                        {/* Live Card Preview */}
                        {item.logo && (
                          <div style={{ marginTop: '14px' }}>
                            <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                              Carousel Card Preview:
                            </span>
                            <div 
                              style={{ 
                                marginTop: '6px',
                                width: '100%',
                                height: '90px',
                                borderRadius: '12px',
                                background: isDark ? '#000000' : '#ffffff',
                                border: isDark ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid rgba(0, 0, 0, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '12px',
                                boxShadow: isDark ? '0 8px 20px rgba(0,0,0,0.5)' : '0 4px 15px rgba(0,0,0,0.06)'
                              }}
                            >
                              <img 
                                src={item.logo} 
                                alt={item.name || ''} 
                                style={{ 
                                  maxWidth: '100%', 
                                  maxHeight: '100%', 
                                  objectFit: 'contain' 
                                }}
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = 'none';
                                }}
                              />
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Tab 7: Services & SEO */}
          {activeTab === 'seo' && (
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Homepage Meta Title</label>
                <input 
                  type="text" 
                  className={styles.textInput} 
                  value={content.seo.title}
                  onChange={e => updateSeo('title', e.target.value)}
                />
              </div>

              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.inputLabel}>Homepage Meta Description</label>
                <textarea 
                  className={styles.textareaInput} 
                  rows={2}
                  value={content.seo.description}
                  onChange={e => updateSeo('description', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
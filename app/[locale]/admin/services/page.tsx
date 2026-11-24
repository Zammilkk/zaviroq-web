"use client";

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import styles from '../page.module.css';
import ImageUploadField from '../components/ImageUploadField';
import ServiceExtrasEditor from './ServiceExtrasEditor';
import { categoryEnhancedData } from '@/data/categoryEnhancedData';
import { 
  Send, Plus, Trash2, Edit3, Search, X, 
  ExternalLink, Check, AlertCircle, Sparkles, 
  Layers, Code, TrendingUp, ShieldCheck, Globe,
  Cpu, ArrowUpRight, FolderPlus, RefreshCw, Eye,
  ChevronRight, Palette, Megaphone, Crown, FileText, CheckCircle2,
  Video, Mail, ShoppingBag, Laptop, BarChart3, HelpCircle, Target,
  Rocket, Scale, Zap, MessageSquare, Image as ImageIcon, Box, Layout,
  Bot
} from 'lucide-react';

interface DeliverableCard {
  title: string;
  phase: string;
  desc: string;
  specs: string[];
}

interface SubServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string;
  heroDesc: string;
  deliverables: string[];
  deliverableCards?: DeliverableCard[];
  specs?: string[];
  image?: string;
  eyebrow?: string;
  eyebrowBadge?: string;
  headline?: string;
  floatingMetric?: { val: string; label: string };
  stats?: Array<{ number: string; label: string; desc: string }>;
  process?: Array<{ num: string; title: string; desc: string }>;
  comparisonRows?: Array<{ area: string; typical: string; zaviroq: string }>;
  faqs?: Array<{ q: string; a: string }>;
  faqImage?: string;
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaButtonText?: string;
  ctaImage?: string;
}

interface ParentCategoryItem {
  slug: string;
  title: string;
  shortTitle: string;
  categoryGroup: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string[] | string;
  eyebrow: string;
  agencyPill?: string;
  tagline: string;
  headline?: string;
  heroSub: string;
  color: string;
  iconName: string;
  image?: string;
  aiOverviewImage?: string;
  sgeDirectAnswer?: string;
  keyTakeaways?: string[];
  overviewFeatures?: Array<{ title: string; desc: string; icon?: string }>;
  outcomesImage?: string;
  faqImage?: string;
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaButtonText?: string;
  ctaImage?: string;
  stats: Array<{ number: string; label: string; desc: string }>;
  subservices: SubServiceItem[];
  outcomes?: Array<{ title: string; desc: string; fix: string }>;
  pillars?: Array<{ id: string; name: string; badge: string; desc: string; bullets: string[] }>;
  comparisonRows?: Array<{ area: string; typical: string; zaviroq: string }>;
  roadmap?: Array<{ month: string; phase: string; focus: string; highlight: string; milestones: string[] }>;
  faqs?: Array<{ q: string; a: string }>;
}

// ── The 12 Production Master Service Clusters ──
export const MASTER_CLUSTERS = [
  { id: 'all', label: 'All Services', icon: Globe, countKey: 'all' },
  { id: 'master', label: '12 Master Hubs', icon: Crown, countKey: 'master' },
  { id: 'digital-marketing', label: 'Digital Marketing', icon: Megaphone, countKey: 'digital-marketing' },
  { id: 'seo', label: 'SEO Services', icon: Search, countKey: 'seo' },
  { id: 'paid-advertising', label: 'Google & Paid Ads', icon: TrendingUp, countKey: 'paid-advertising' },
  { id: 'social-media-marketing', label: 'Social Media', icon: Megaphone, countKey: 'social-media-marketing' },
  { id: 'website-design', label: 'Website Design', icon: Palette, countKey: 'website-design' },
  { id: 'website-development', label: 'Web Development', icon: Code, countKey: 'website-development' },
  { id: 'ecommerce-development', label: 'E-Commerce', icon: ShoppingBag, countKey: 'ecommerce-development' },
  { id: 'branding', label: 'Branding & Creative', icon: Palette, countKey: 'branding' },
  { id: 'video-production', label: 'Video Production', icon: Video, countKey: 'video-production' },
  { id: 'email-marketing', label: 'Email Marketing', icon: Mail, countKey: 'email-marketing' },
  { id: 'ai-automation', label: 'AI Automation', icon: Cpu, countKey: 'ai-automation' },
  { id: 'business-software', label: 'Business Software', icon: Laptop, countKey: 'business-software' },
];

function getCategoryColor(slug: string): string {
  const map: Record<string, string> = {
    'digital-marketing': '#8b5cf6',
    'seo': '#10b981',
    'paid-advertising': '#f59e0b',
    'social-media-marketing': '#ec4899',
    'website-design': '#6366f1',
    'website-development': '#06b6d4',
    'ecommerce-development': '#f97316',
    'branding': '#a855f7',
    'video-production': '#ef4444',
    'email-marketing': '#3b82f6',
    'ai-automation': '#6938ef',
    'business-software': '#14b8a6',
  };
  return map[slug] || '#6938ef';
}

function ServicesAdminContent() {
  const searchParams = useSearchParams();
  const groupParam = searchParams.get('group') || 'all';
  const subParam = searchParams.get('sub') || 'all';
  const actionParam = searchParams.get('action');

  const [categories, setCategories] = useState<ParentCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Navigation states
  const [activeGroup, setActiveGroup] = useState<string>(groupParam);
  const [activeSubcategory, setActiveSubcategory] = useState<string>(subParam);

  const [isModalOpen, setIsModalOpen] = useState(actionParam === 'new');
  const [modalTab, setModalTab] = useState<string>('hero');
  const [editingItem, setEditingItem] = useState<{
    isEdit: boolean;
    type: 'master' | 'subservice';
    parentSlug: string;
    data: any;
  } | null>(null);

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Sync state if query params change
  useEffect(() => {
    if (groupParam && groupParam !== activeGroup) {
      setActiveGroup(groupParam);
      setActiveSubcategory('all');
    }
  }, [groupParam]);

  useEffect(() => {
    if (subParam && subParam !== activeSubcategory) {
      setActiveSubcategory(subParam);
    }
  }, [subParam]);

  useEffect(() => {
    if (actionParam === 'new') {
      handleAddNew();
    }
  }, [actionParam]);

  // Load from API
  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/services');
      const json: any = await res.json();
      if (json.success && json.categories) {
        setCategories(json.categories);
      }
    } catch (e) {
      console.error('Failed to load services:', e);
      showToast('Failed to load live services catalog', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  // Flattened entries list for filtering
  const allEntries = useMemo(() => {
    const list: Array<{
      id: string;
      title: string;
      slug: string;
      type: 'master' | 'subservice';
      parentSlug: string;
      parentTitle: string;
      desc: string;
      deliverablesCount: number;
      liveUrl: string;
      color: string;
      itemData: any;
    }> = [];

    categories.forEach(cat => {
      // 1. Master Category Entry
      list.push({
        id: `master-${cat.slug}`,
        title: cat.title,
        slug: cat.slug,
        type: 'master',
        parentSlug: cat.slug,
        parentTitle: cat.shortTitle,
        desc: cat.heroSub || cat.tagline,
        deliverablesCount: cat.subservices.length,
        liveUrl: `/services/${cat.slug}`,
        color: cat.color || getCategoryColor(cat.slug),
        itemData: cat
      });

      // 2. Subservice Entries
      cat.subservices.forEach(sub => {
        list.push({
          id: `sub-${cat.slug}-${sub.slug}`,
          title: sub.title,
          slug: sub.slug,
          type: 'subservice',
          parentSlug: cat.slug,
          parentTitle: cat.shortTitle,
          desc: sub.shortDesc || sub.heroDesc,
          deliverablesCount: sub.deliverables?.length || 0,
          liveUrl: `/services/${cat.slug}/${sub.slug}`,
          color: cat.color || getCategoryColor(cat.slug),
          itemData: sub
        });
      });
    });

    return list;
  }, [categories]);

  // Counts for main clusters
  const clusterCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: allEntries.length,
      master: categories.length
    };
    categories.forEach(cat => {
      counts[cat.slug] = cat.subservices.length;
    });
    return counts;
  }, [allEntries, categories]);

  // Current selected category object if a specific category is active
  const selectedParentCategory = useMemo(() => {
    return categories.find(c => c.slug === activeGroup);
  }, [categories, activeGroup]);

  // Filtered List
  const filteredList = useMemo(() => {
    return allEntries.filter(entry => {
      // 1. Group / Cluster Filter
      if (activeGroup === 'all') {
        // all entries
      } else if (activeGroup === 'master') {
        if (entry.type !== 'master') return false;
      } else {
        if (entry.parentSlug !== activeGroup) return false;
      }

      // 2. Subcategory Filter
      if (activeSubcategory !== 'all') {
        if (activeSubcategory === '__master_hub__') {
          if (entry.type !== 'master') return false;
        } else {
          if (entry.slug !== activeSubcategory) return false;
        }
      }

      // 3. Search query
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;

      return (
        entry.title.toLowerCase().includes(q) ||
        entry.slug.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q) ||
        entry.parentTitle.toLowerCase().includes(q)
      );
    });
  }, [allEntries, activeGroup, activeSubcategory, searchQuery]);

  // Open Edit Modal for Master Service
  const handleEditMaster = (cat: ParentCategoryItem) => {
    const rawData = JSON.parse(JSON.stringify(cat));
    setEditingItem({
      isEdit: true,
      type: 'master',
      parentSlug: cat.slug,
      data: rawData
    });
    setModalTab('hero');
    setIsModalOpen(true);
  };

  // Open Edit Modal for Subservice
  const handleEditSubservice = (parentSlug: string, sub: SubServiceItem) => {
    const rawData = JSON.parse(JSON.stringify(sub));
    setEditingItem({
      isEdit: true,
      type: 'subservice',
      parentSlug,
      data: rawData
    });
    setModalTab('hero');
    setIsModalOpen(true);
  };

  // Open Add Modal
  const handleAddNew = () => {
    const defaultParent = activeGroup !== 'all' && activeGroup !== 'master' ? activeGroup : (categories[0]?.slug || 'digital-marketing');
    setEditingItem({
      isEdit: false,
      type: 'subservice',
      parentSlug: defaultParent,
      data: {
        slug: '',
        title: '',
        shortDesc: '',
        heroDesc: '',
        metaTitle: '',
        metaDesc: '',
        keywords: '',
        image: '/assets/images/service-performance-graphic.png',
        eyebrow: 'High-Impact Performance Service',
        eyebrowBadge: 'PROFESSIONAL SERVICE IN MANGALORE & KARNATAKA',
        headline: 'Engineered for Real Commercial Growth',
        floatingMetric: { val: 'ROI+', label: 'Performance ROAS' },
        stats: [
          { number: '99.4%', label: 'Delivery Precision', desc: 'Enterprise milestone execution.' },
          { number: '3.8x', label: 'Pipeline Growth', desc: 'Average increase in inbound inquiries.' },
          { number: '< 0.5s', label: 'Sub-Second Speed', desc: 'Optimized response and render times.' },
          { number: '100%', label: 'Code Ownership', desc: 'Zero proprietary lock-in.' }
        ],
        deliverables: [
          'Comprehensive Discovery & Architecture',
          'Production Engineering & Quality Assurance',
          'Deployment, Speed Optimization & Real-Time Sync'
        ],
        deliverableCards: [
          {
            title: 'Comprehensive Discovery & Architecture',
            phase: 'Phase 01 • Production',
            desc: 'Commercial delivery aligned to verified search intent, conversion architecture, and rigorous quality standards.',
            specs: [
              'Granular commercial intent scoping for target region and buyers.',
              'Detailed technical specification architecture and deliverables map.',
              'Sub-second performance engineering and conversion tracking.',
              'Milestone review with direct access to senior practitioners.'
            ]
          }
        ],
        process: [
          { num: '01', title: 'Commercial Intent & Discovery', desc: 'We audit existing market bottlenecks, target customer objections, and competitor benchmarks in Mangalore.' },
          { num: '02', title: 'Architecture & Technical Blueprint', desc: 'Our senior specialists map out exact deliverables, technical specifications, and timeline milestones.' },
          { num: '03', title: 'Precision Production Execution', desc: 'We engineer and deploy deliverables cleanly with strict quality control and multi-device responsiveness.' },
          { num: '04', title: 'Refinement & Revenue Attribution', desc: 'We monitor analytics, user conversion rates, and revenue performance to optimize continuously.' }
        ],
        comparisonRows: [
          { area: 'Strategy & Intent Alignment', typical: 'Generic campaigns targeting wide audiences with no clear customer journey.', zaviroq: 'Targets high-intent commercial prospects using data, behavior, and regional signals.' },
          { area: 'Quality of Deliverables', typical: 'Outsources work to low-cost junior freelancers or unedited AI tools.', zaviroq: 'Crafted by senior in-house practitioners with verified sector experience.' },
          { area: 'Conversion & Revenue Focus', typical: 'Celebrates vanity metrics (likes, impressions) with zero revenue impact.', zaviroq: 'Engineers every asset to convert attention into verified leads and commercial sales.' },
          { area: 'Accountability & Support', typical: 'Slow email response times, opaque billing, and zero ongoing support.', zaviroq: 'Transparent project management, direct access to senior strategists, and proactive recommendations.' }
        ],
        faqs: [
          { q: 'How quickly is this service deployed?', a: 'Standard production milestones are deployed within 7 to 14 business days.' }
        ],
        faqImage: '/assets/images/digital-marketing-faq-3d.png',
        ctaEyebrow: 'TAKE THE NEXT STEP',
        ctaTitle: 'Ready to Deploy This Service for Your Business?',
        ctaDesc: 'Speak directly with our senior technical consultants in Mangalore. We will analyze your current digital presence, identify key growth opportunities, and provide a clear execution roadmap.',
        ctaButtonText: 'Request Your Strategic Consultation',
        ctaImage: '/assets/images/digital-marketing-cta-stage-3d.png'
      }
    });
    setModalTab('hero');
    setIsModalOpen(true);
  };

  // Save Service
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.data.slug) {
      showToast('Slug is required', 'error');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: editingItem.type,
          categoryKey: editingItem.parentSlug,
          service: editingItem.data
        })
      });

      const resData: any = await res.json();
      if (resData.success) {
        showToast(
          editingItem.isEdit 
            ? `Changes to "${editingItem.data.title || editingItem.data.slug}" synchronized successfully!`
            : `New service "${editingItem.data.title}" published successfully!`,
          'success'
        );
        setIsModalOpen(false);
        fetchServices();
      } else {
        showToast(resData.error || 'Failed to save changes', 'error');
      }
    } catch (err: any) {
      showToast(err?.message || 'Network error while saving', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Delete Service
  const handleDelete = async (entry: typeof allEntries[0]) => {
    if (entry.type === 'master') {
      alert('Master Hub categories are core system structures and cannot be deleted.');
      return;
    }

    if (!confirm(`Are you sure you want to permanently delete subservice "${entry.title}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/services?type=subservice&categoryKey=${entry.parentSlug}&slug=${entry.slug}`, {
        method: 'DELETE'
      });
      const data: any = await res.json();
      if (data.success) {
        showToast(`Subservice "${entry.title}" removed successfully`, 'success');
        fetchServices();
      } else {
        showToast(data.error || 'Failed to delete subservice', 'error');
      }
    } catch (e: any) {
      showToast(e?.message || 'Network error while deleting', 'error');
    }
  };

  // Deliverable Cards Builder
  const addDeliverableCard = () => {
    if (!editingItem) return;
    const cards = editingItem.data.deliverableCards || [];
    const delivs = editingItem.data.deliverables || [];
    const newIdx = cards.length + 1;
    const newCard: DeliverableCard = {
      title: 'New High-Impact Deliverable',
      phase: `Phase ${String(newIdx).padStart(2, '0')} • Production`,
      desc: 'Specialized deliverable execution aligned with verified commercial targets and strict quality standards.',
      specs: [
        'Detailed specification aligned with business targets.',
        'Rigorous quality control and multi-device compliance.',
        'Continuous optimization to sustain performance.'
      ]
    };
    setEditingItem({
      ...editingItem,
      data: {
        ...editingItem.data,
        deliverableCards: [...cards, newCard],
        deliverables: [...delivs, newCard.title]
      }
    });
  };

  const updateDeliverableCard = (idx: number, field: keyof DeliverableCard, val: any) => {
    if (!editingItem) return;
    const cards = [...(editingItem.data.deliverableCards || [])];
    cards[idx] = { ...cards[idx], [field]: val };
    
    // Also keep deliverables title list synchronized
    const delivs = cards.map(c => c.title);
    setEditingItem({
      ...editingItem,
      data: { ...editingItem.data, deliverableCards: cards, deliverables: delivs }
    });
  };

  const removeDeliverableCard = (idx: number) => {
    if (!editingItem) return;
    const cards = (editingItem.data.deliverableCards || []).filter((_: any, i: number) => i !== idx);
    const delivs = cards.map((c: any) => c.title);
    setEditingItem({
      ...editingItem,
      data: { ...editingItem.data, deliverableCards: cards, deliverables: delivs }
    });
  };

  // Helper mutators for FAQs
  const addFaq = () => {
    if (!editingItem) return;
    const current = editingItem.data.faqs || [];
    setEditingItem({
      ...editingItem,
      data: {
        ...editingItem.data,
        faqs: [...current, { q: 'New Frequently Asked Question?', a: 'Detailed, authoritative answer explaining the strategic approach.' }]
      }
    });
  };

  const updateFaq = (idx: number, field: 'q' | 'a', val: string) => {
    if (!editingItem) return;
    const list = [...(editingItem.data.faqs || [])];
    list[idx] = { ...list[idx], [field]: val };
    setEditingItem({
      ...editingItem,
      data: { ...editingItem.data, faqs: list }
    });
  };

  const removeFaq = (idx: number) => {
    if (!editingItem) return;
    const list = (editingItem.data.faqs || []).filter((_: any, i: number) => i !== idx);
    setEditingItem({
      ...editingItem,
      data: { ...editingItem.data, faqs: list }
    });
  };

  const modalTabs = useMemo(() => {
    if (!editingItem) return [];
    if (editingItem.type === 'master') {
      return [
        { id: 'hero', label: '🚀 Hero & Visual' },
        { id: 'stats', label: '📊 4 Impact Stats' },
        { id: 'ai-overview', label: '🤖 AI Overview & Visual' },
        { id: 'deliverables', label: '🎯 Outcomes & Visual' },
        { id: 'process', label: '🏛️ 4 Pillars & 3D Visual' },
        { id: 'modules', label: '🧩 Modules Carousel & 3D Icons' },
        { id: 'comparison', label: '⚖️ Comparison' },
        { id: 'extras', label: '💰 Pricing, Results & Areas' },
        { id: 'faqs', label: '💬 FAQs & Visual' },
        { id: 'cta', label: '📣 CTA Banner' },
        { id: 'seo', label: '🔍 SEO & Meta' }
      ];
    } else {
      return [
        { id: 'hero', label: '🚀 Hero & Visual' },
        { id: 'module-card', label: '🧩 Carousel Card & 3D Icon' },
        { id: 'stats', label: '📊 4 Impact Stats' },
        { id: 'deliverables', label: '📦 Deliverables & Specs' },
        { id: 'process', label: '⚡ 4-Stage Process' },
        { id: 'comparison', label: '⚖️ Comparison' },
        { id: 'extras', label: '💰 Pricing, Results & Areas' },
        { id: 'faqs', label: '💬 FAQs & Visual' },
        { id: 'cta', label: '📣 CTA Banner' },
        { id: 'seo', label: '🔍 SEO & Meta' }
      ];
    }
  }, [editingItem]);

  return (
    <div>
      {/* ── Toast Notifications ── */}
      {toast && (
        <div style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          zIndex: 9999,
          background: toast.type === 'success' ? '#10b981' : '#ef4444',
          color: '#ffffff',
          padding: '12px 20px',
          borderRadius: '10px',
          boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 600,
          fontSize: '0.9rem'
        }}>
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* ── Header ── */}
      <div className={styles.saasCard} style={{ marginBottom: '24px' }}>
        <div className={styles.saasCardHeader} style={{ flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ 
                background: '#f4f3ff', 
                color: '#6938ef', 
                fontSize: '0.72rem', 
                fontWeight: 800, 
                textTransform: 'uppercase', 
                padding: '3px 8px', 
                borderRadius: '6px' 
              }}>
                12 Master Categories • 64 Capabilities
              </span>
              <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>• Complete CMS Hub</span>
            </div>
            <h2 className={styles.saasCardTitle} style={{ fontSize: '1.45rem' }}>
              Services &amp; Subservices CMS Studio
            </h2>
            <p className={styles.saasCardSubtitle}>
              Update every single section, point, FAQ, deliverable, and image across your live public service pages.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              onClick={fetchServices}
              className={styles.btnSecondaryGlass}
              title="Reload live catalog"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              <span>Reload</span>
            </button>

            <button 
              onClick={handleAddNew}
              className={styles.saasPrimaryBtn}
            >
              <Plus size={16} />
              <span>Add New Service</span>
            </button>
          </div>
        </div>

        {/* ── TIER 1: The 12 Master Service Clusters ── */}
        <div style={{ marginTop: '16px', borderTop: '1px solid #edf2f7', paddingTop: '16px' }}>
          <div style={{ 
            fontSize: '0.74rem', 
            fontWeight: 700, 
            color: '#64748b', 
            textTransform: 'uppercase', 
            letterSpacing: '0.5px',
            marginBottom: '10px'
          }}>
            Select Service Cluster:
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            overflowX: 'auto', 
            paddingBottom: '8px',
            scrollbarWidth: 'thin'
          }}>
            {MASTER_CLUSTERS.map(cluster => {
              const Icon = cluster.icon;
              const isActive = activeGroup === cluster.id;
              const count = clusterCounts[cluster.id] ?? 0;

              return (
                <button
                  key={cluster.id}
                  onClick={() => {
                    setActiveGroup(cluster.id);
                    setActiveSubcategory('all');
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '8px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 700 : 500,
                    whiteSpace: 'nowrap',
                    border: isActive ? '1.5px solid #6938ef' : '1px solid #e2e8f0',
                    background: isActive ? '#f4f3ff' : '#ffffff',
                    color: isActive ? '#6938ef' : '#475569',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    boxShadow: isActive ? '0 2px 8px rgba(105, 56, 239, 0.12)' : 'none'
                  }}
                >
                  <Icon size={14} style={{ color: isActive ? '#6938ef' : '#94a3b8' }} />
                  <span>{cluster.label}</span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: '10px',
                    background: isActive ? '#6938ef' : '#f1f5f9',
                    color: isActive ? '#ffffff' : '#64748b'
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── TIER 2: Sub-capability Pills ── */}
        {selectedParentCategory && (
          <div style={{ marginTop: '12px', borderTop: '1px dashed #e2e8f0', paddingTop: '12px' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '8px'
            }}>
              <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                Capabilities in <strong style={{ color: '#0f172a' }}>{selectedParentCategory.shortTitle}</strong>:
              </span>
              <Link 
                href={`/services/${selectedParentCategory.slug}`} 
                target="_blank" 
                style={{ fontSize: '0.78rem', color: '#6938ef', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', fontWeight: 600 }}
              >
                <span>View Live Category Hub</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveSubcategory('all')}
                style={{
                  padding: '5px 11px',
                  borderRadius: '6px',
                  fontSize: '0.76rem',
                  fontWeight: activeSubcategory === 'all' ? 700 : 500,
                  border: activeSubcategory === 'all' ? '1px solid #6938ef' : '1px solid #e2e8f0',
                  background: activeSubcategory === 'all' ? '#6938ef' : '#ffffff',
                  color: activeSubcategory === 'all' ? '#ffffff' : '#475569',
                  cursor: 'pointer'
                }}
              >
                All Capabilities ({selectedParentCategory.subservices.length + 1})
              </button>

              <button
                onClick={() => setActiveSubcategory('__master_hub__')}
                style={{
                  padding: '5px 11px',
                  borderRadius: '6px',
                  fontSize: '0.76rem',
                  fontWeight: activeSubcategory === '__master_hub__' ? 700 : 500,
                  border: activeSubcategory === '__master_hub__' ? '1px solid #f59e0b' : '1px solid #e2e8f0',
                  background: activeSubcategory === '__master_hub__' ? '#fef3c7' : '#ffffff',
                  color: activeSubcategory === '__master_hub__' ? '#b45309' : '#475569',
                  cursor: 'pointer'
                }}
              >
                👑 Master Hub Page
              </button>

              {selectedParentCategory.subservices.map(sub => {
                const isCurrent = activeSubcategory === sub.slug;
                return (
                  <button
                    key={sub.slug}
                    onClick={() => setActiveSubcategory(sub.slug)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '6px',
                      fontSize: '0.76rem',
                      fontWeight: isCurrent ? 700 : 500,
                      border: isCurrent ? '1px solid #6938ef' : '1px solid #e2e8f0',
                      background: isCurrent ? '#f4f3ff' : '#ffffff',
                      color: isCurrent ? '#6938ef' : '#475569',
                      cursor: 'pointer'
                    }}
                  >
                    {sub.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Search Bar ── */}
        <div style={{ marginTop: '16px' }}>
          <div className={styles.searchWrapper} style={{ maxWidth: '480px' }}>
            <Search className={styles.searchIcon} size={15} />
            <input 
              type="text" 
              placeholder="Search services by title, slug, or keywords..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Services Master Table ── */}
      {loading ? (
        <div className={styles.saasCard} style={{ padding: '60px 20px', textAlign: 'center' }}>
          <RefreshCw size={28} className="animate-spin" style={{ color: '#6938ef', margin: '0 auto 12px' }} />
          <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>Loading verified production services...</p>
        </div>
      ) : filteredList.length === 0 ? (
        <div className={styles.saasCard} style={{ padding: '60px 20px', textAlign: 'center' }}>
          <FolderPlus size={36} style={{ color: '#94a3b8', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '1.1rem', color: '#0f172a', marginBottom: '6px' }}>No matching services found</h3>
          <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '16px' }}>Try selecting a different cluster or clearing the search query.</p>
          <button 
            onClick={() => { setActiveGroup('all'); setActiveSubcategory('all'); setSearchQuery(''); }}
            className={styles.saasPrimaryBtn}
            style={{ margin: '0 auto' }}
          >
            Show All Services
          </button>
        </div>
      ) : (
        <div className={styles.saasCard} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className={styles.saasTable}>
              <thead>
                <tr>
                  <th style={{ width: '32%' }}>Service Name &amp; Live URL</th>
                  <th style={{ width: '22%' }}>Category Hub</th>
                  <th style={{ width: '26%' }}>Headline / Proposition</th>
                  <th style={{ width: '10%' }}>Milestones</th>
                  <th style={{ width: '10%', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.map(entry => (
                  <tr key={entry.id}>
                    {/* Service Name & Slug */}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ 
                          width: '10px', 
                          height: '10px', 
                          borderRadius: '50%', 
                          background: entry.color,
                          flexShrink: 0
                        }} />
                        <div>
                          <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.9rem' }}>
                            {entry.title}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                            <span style={{ fontSize: '0.74rem', color: '#64748b', fontFamily: 'monospace' }}>
                              {entry.liveUrl}
                            </span>
                            <Link 
                              href={entry.liveUrl} 
                              target="_blank" 
                              style={{ color: '#6938ef', opacity: 0.8 }}
                              title="Open live page"
                            >
                              <ExternalLink size={11} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category Hub */}
                    <td>
                      <span style={{ 
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: entry.type === 'master' ? '#fef3c7' : '#f8fafc',
                        color: entry.type === 'master' ? '#b45309' : '#334155',
                        border: entry.type === 'master' ? '1px solid #fde68a' : '1px solid #e2e8f0',
                        padding: '3px 9px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 700
                      }}>
                        {entry.type === 'master' ? '👑 Master Group' : entry.parentTitle}
                      </span>
                    </td>

                    {/* Description */}
                    <td>
                      <p style={{ 
                        fontSize: '0.8rem', 
                        color: '#64748b', 
                        margin: 0, 
                        maxWidth: '320px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {entry.desc || 'No description provided'}
                      </p>
                    </td>

                    {/* Deliverables / Capabilities count */}
                    <td>
                      <span style={{ fontSize: '0.8rem', color: '#0f172a', fontWeight: 600 }}>
                        {entry.type === 'master' 
                          ? `${entry.deliverablesCount} subservices` 
                          : `${entry.deliverablesCount} milestones`}
                      </span>
                    </td>

                    {/* Actions */}
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                        <button 
                          onClick={() => {
                            if (entry.type === 'master') {
                              handleEditMaster(entry.itemData);
                            } else {
                              handleEditSubservice(entry.parentSlug, entry.itemData);
                            }
                          }}
                          className={styles.saasPrimaryBtn}
                          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                          title="Open Complete Section Editor"
                        >
                          <Edit3 size={13} />
                          <span>Edit</span>
                        </button>

                        {entry.type === 'subservice' && (
                          <button 
                            onClick={() => handleDelete(entry)}
                            className={styles.saasIconActionBtn}
                            style={{ color: '#ef4444' }}
                            title="Delete Subservice"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Counter Strip */}
          <div style={{ 
            padding: '14px 20px', 
            borderTop: '1px solid #edf2f7', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            background: '#fafbfc'
          }}>
            <span style={{ fontSize: '0.84rem', color: '#64748b' }}>
              Showing {filteredList.length} of {allEntries.length} verified production services
            </span>

            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Active Cluster: <strong style={{ color: '#0f172a' }}>{selectedParentCategory?.shortTitle || activeGroup}</strong>
            </span>
          </div>
        </div>
      )}

      {/* ── COMPREHENSIVE SECTION & CONTENT EDIT MODAL ── */}
      {isModalOpen && editingItem && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(5px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }} onClick={() => setIsModalOpen(false)}>
          <div 
            className={styles.saasCard} 
            onClick={(e) => e.stopPropagation()} 
            style={{ 
              width: '100%', 
              maxWidth: '980px', 
              margin: 0, 
              maxHeight: '92vh', 
              display: 'flex',
              flexDirection: 'column',
              padding: 0,
              overflow: 'hidden'
            }}
          >
            {/* Modal Header */}
            <div style={{ 
              padding: '18px 24px', 
              borderBottom: '1px solid #edf2f7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#ffffff'
            }}>
              <div>
                <span style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 800, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.8px', 
                  color: '#6938ef',
                  background: '#f4f3ff',
                  padding: '3px 8px',
                  borderRadius: '6px'
                }}>
                  {editingItem.type === 'master' ? '👑 Master Category Hub' : '⚡ Subservice Detail Page'}
                </span>
                <h3 className={styles.saasCardTitle} style={{ fontSize: '1.25rem', marginTop: '4px' }}>
                  {editingItem.isEdit 
                    ? `Edit Service: ${editingItem.data.title || editingItem.data.slug}` 
                    : 'Create New Subservice'}
                </h3>
              </div>

              <button 
                type="button" 
                className={styles.saasMoreBtn} 
                onClick={() => setIsModalOpen(false)}
                style={{ fontSize: '1.5rem', lineHeight: '1' }}
              >
                &times;
              </button>
            </div>

            {/* Studio Navigation Tabs Bar */}
            <div style={{
              display: 'flex',
              gap: '4px',
              padding: '8px 20px',
              background: '#f8fafc',
              borderBottom: '1px solid #edf2f7',
              overflowX: 'auto',
              scrollbarWidth: 'thin'
            }}>
              {modalTabs.map(tab => {
                const isActive = modalTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModalTab(tab.id)}
                    style={{
                      padding: '7px 13px',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: isActive ? 700 : 500,
                      whiteSpace: 'nowrap',
                      border: isActive ? '1px solid #6938ef' : '1px solid transparent',
                      background: isActive ? '#ffffff' : 'transparent',
                      color: isActive ? '#6938ef' : '#64748b',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
                
                {/* ══════════════════════════════════════════════════════════════════
                    TAB 1: HERO & VISUAL
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'hero' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    {editingItem.type === 'master' ? (
                      <>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '16px' }}>
                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Category Title *</label>
                            <input 
                              type="text" 
                              required
                              value={editingItem.data.title || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, title: e.target.value }
                              })}
                              className={styles.textInput}
                            />
                          </div>

                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Short Title (Navbar &amp; Badge)</label>
                            <input 
                              type="text" 
                              value={editingItem.data.shortTitle || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, shortTitle: e.target.value }
                              })}
                              className={styles.textInput}
                            />
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Top Eyebrow Pill 1 (Agency Pill)</label>
                            <input 
                              type="text" 
                              value={editingItem.data.agencyPill || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, agencyPill: e.target.value }
                              })}
                              placeholder="e.g. Data-Driven Digital Growth Agency"
                              className={styles.textInput}
                            />
                          </div>

                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Top Eyebrow Pill 2 (Category Pill)</label>
                            <input 
                              type="text" 
                              value={editingItem.data.eyebrow || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, eyebrow: e.target.value }
                              })}
                              placeholder="e.g. FULL-FUNNEL PERFORMANCE"
                              className={styles.textInput}
                            />
                          </div>
                        </div>

                        <div className={styles.inputGroup}>
                          <label className={styles.inputLabel}>Headline Highlight Gradient</label>
                          <input 
                            type="text" 
                            value={editingItem.data.headline || editingItem.data.tagline || ''}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, headline: e.target.value, tagline: e.target.value }
                            })}
                            className={styles.textInput}
                          />
                        </div>

                        <div className={styles.inputGroup}>
                          <label className={styles.inputLabel}>Hero Subtitle &amp; Introductory Copy</label>
                          <textarea 
                            rows={3}
                            value={editingItem.data.heroSub || ''}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, heroSub: e.target.value }
                            })}
                            className={styles.textArea}
                          />
                        </div>

                        <ImageUploadField 
                          label="Category 3D Showcase Graphic / Funnel Artwork (Upload from Device)"
                          value={editingItem.data.image || ''}
                          onChange={(url) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, image: url }
                          })}
                          placeholder="/assets/images/digital-marketing-funnel-3d.png"
                          helperText="Upload custom 3D funnel or hero render from your computer. Supports PNG, WebP, SVG."
                        />
                      </>
                    ) : (
                      <>
                        <div className={styles.inputGroup}>
                          <label className={styles.inputLabel}>Parent Master Category *</label>
                          <select 
                            value={editingItem.parentSlug}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              parentSlug: e.target.value
                            })}
                            className={styles.textInput}
                          >
                            {categories.map(cat => (
                              <option key={cat.slug} value={cat.slug}>
                                {cat.shortTitle} ({cat.slug})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '16px' }}>
                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Subservice Title *</label>
                            <input 
                              type="text" 
                              required
                              value={editingItem.data.title || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, title: e.target.value }
                              })}
                              placeholder="e.g. Content Marketing"
                              className={styles.textInput}
                            />
                          </div>

                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>URL Slug *</label>
                            <input 
                              type="text" 
                              required
                              value={editingItem.data.slug || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') }
                              })}
                              placeholder="e.g. content-marketing"
                              className={styles.textInput}
                            />
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Hero Eyebrow Badge 1</label>
                            <input 
                              type="text" 
                              value={editingItem.data.eyebrow || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, eyebrow: e.target.value }
                              })}
                              placeholder="e.g. Research-Backed Editorial & SEO Content"
                              className={styles.textInput}
                            />
                          </div>

                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Hero Eyebrow Badge 2</label>
                            <input 
                              type="text" 
                              value={editingItem.data.eyebrowBadge || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { ...editingItem.data, eyebrowBadge: e.target.value }
                              })}
                              placeholder="e.g. PROFESSIONAL SERVICE IN MANGALORE & KARNATAKA"
                              className={styles.textInput}
                            />
                          </div>
                        </div>

                        <div className={styles.inputGroup}>
                          <label className={styles.inputLabel}>Headline Highlight Gradient</label>
                          <input 
                            type="text" 
                            value={editingItem.data.headline || ''}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, headline: e.target.value }
                            })}
                            placeholder="e.g. High-Converting Content That Commands Immediate Market Authority."
                            className={styles.textInput}
                          />
                        </div>

                        <div className={styles.inputGroup}>
                          <label className={styles.inputLabel}>Short Summary (Card Preview)</label>
                          <input 
                            type="text" 
                            value={editingItem.data.shortDesc || ''}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, shortDesc: e.target.value }
                            })}
                            placeholder="Brief one-line summary..."
                            className={styles.textInput}
                          />
                        </div>

                        <div className={styles.inputGroup}>
                          <label className={styles.inputLabel}>Hero Value Proposition Description</label>
                          <textarea 
                            rows={3}
                            value={editingItem.data.heroDesc || ''}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, heroDesc: e.target.value }
                            })}
                            placeholder="Comprehensive value proposition rendered in the hero section..."
                            className={styles.textArea}
                          />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Floating Metric Badge (Value)</label>
                            <input 
                              type="text" 
                              value={editingItem.data.floatingMetric?.val || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { 
                                  ...editingItem.data, 
                                  floatingMetric: { ...(editingItem.data.floatingMetric || {}), val: e.target.value }
                                }
                              })}
                              placeholder="e.g. +280% or ROI+"
                              className={styles.textInput}
                              style={{ fontWeight: 700 }}
                            />
                          </div>

                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Floating Metric Badge (Label)</label>
                            <input 
                              type="text" 
                              value={editingItem.data.floatingMetric?.label || ''}
                              onChange={(e) => setEditingItem({
                                ...editingItem,
                                data: { 
                                  ...editingItem.data, 
                                  floatingMetric: { ...(editingItem.data.floatingMetric || {}), label: e.target.value }
                                }
                              })}
                              placeholder="e.g. Topical Authority Lift"
                              className={styles.textInput}
                            />
                          </div>
                        </div>

                        <ImageUploadField 
                          label="Subservice Featured Visual / Device Screenshot (Upload from Device)"
                          value={editingItem.data.image || ''}
                          onChange={(url) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, image: url }
                          })}
                          placeholder="/assets/images/digital-marketing-laptop-3d.png"
                          helperText="Upload any PNG, WebP, or SVG directly from your computer with live preview."
                        />
                      </>
                    )}
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB 2: 4 IMPACT STATISTICS
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'stats' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                        Configure the <strong>4 Impact Statistics Floating Bar</strong> displayed directly under the Hero section.
                      </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                      {(editingItem.data.stats || []).map((st: any, i: number) => (
                        <div key={i} style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <span style={{ fontSize: '0.74rem', color: '#6938ef', fontWeight: 800 }}>STATISTIC #{i + 1}</span>
                          
                          <input 
                            type="text" 
                            placeholder="Number e.g. < 0.8s" 
                            value={st.number || ''}
                            onChange={(e) => {
                              const stats = [...(editingItem.data.stats || [])];
                              stats[i] = { ...stats[i], number: e.target.value };
                              setEditingItem({ ...editingItem, data: { ...editingItem.data, stats } });
                            }}
                            className={styles.textInput}
                            style={{ fontWeight: 700, fontSize: '1rem' }}
                          />

                          <input 
                            type="text" 
                            placeholder="Label e.g. Average ROAS" 
                            value={st.label || ''}
                            onChange={(e) => {
                              const stats = [...(editingItem.data.stats || [])];
                              stats[i] = { ...stats[i], label: e.target.value };
                              setEditingItem({ ...editingItem, data: { ...editingItem.data, stats } });
                            }}
                            className={styles.textInput}
                            style={{ fontSize: '0.82rem', fontWeight: 600 }}
                          />

                          <textarea 
                            rows={2}
                            placeholder="Description sentence..." 
                            value={st.desc || ''}
                            onChange={(e) => {
                              const stats = [...(editingItem.data.stats || [])];
                              stats[i] = { ...stats[i], desc: e.target.value };
                              setEditingItem({ ...editingItem, data: { ...editingItem.data, stats } });
                            }}
                            className={styles.textArea}
                            style={{ fontSize: '0.78rem' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB 3 (MASTER ONLY): AI OVERVIEW & LAPTOP VISUAL
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'ai-overview' && editingItem.type === 'master' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                        Configure the <strong>Google AI Overview Card</strong> (SGE Direct Answer, Key Takeaways, and 3D Laptop Visual).
                      </p>
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>SGE Direct Answer Definition</label>
                      <textarea 
                        rows={3}
                        value={editingItem.data.sgeDirectAnswer || ''}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, sgeDirectAnswer: e.target.value }
                        })}
                        placeholder="Authoritative direct answer defining the enterprise-grade service standards..."
                        className={styles.textArea}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Key Takeaways (One per line)</label>
                      <textarea 
                        rows={4}
                        value={Array.isArray(editingItem.data.keyTakeaways) ? editingItem.data.keyTakeaways.join('\n') : (editingItem.data.keyTakeaways || '')}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, keyTakeaways: e.target.value.split('\n').filter(Boolean) }
                        })}
                        placeholder="Bullet points summarizing the core value propositions..."
                        className={styles.textArea}
                      />
                    </div>

                    <ImageUploadField 
                      label="AI Overview 3D Laptop Graphic (Upload from Device)"
                      value={editingItem.data.aiOverviewImage || ''}
                      onChange={(url) => setEditingItem({
                        ...editingItem,
                        data: { ...editingItem.data, aiOverviewImage: url }
                      })}
                      placeholder="/assets/images/digital-marketing-laptop-3d.png"
                      helperText="Upload custom 3D laptop graphic for the Google AI overview box."
                    />
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: DELIVERABLES & SPECS (Subservice) / OUTCOMES & DARTBOARD (Master)
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'deliverables' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    {editingItem.type === 'master' ? (
                      <>
                        <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                          <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                            Configure the <strong>4 Outcome Cards</strong> and center <strong>3D Dartboard Visual</strong> for &quot;Engineered for Revenue&quot;.
                          </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                          {(editingItem.data.outcomes || []).map((out: any, i: number) => (
                            <div key={i} style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <span style={{ fontSize: '0.74rem', color: '#6938ef', fontWeight: 800 }}>OUTCOME #{i + 1}</span>
                              <input 
                                type="text" 
                                placeholder="Outcome Title" 
                                value={out.title || ''}
                                onChange={(e) => {
                                  const outcomes = [...(editingItem.data.outcomes || [])];
                                  outcomes[i] = { ...outcomes[i], title: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, outcomes } });
                                }}
                                className={styles.textInput}
                                style={{ fontWeight: 600 }}
                              />
                              <textarea 
                                rows={2}
                                placeholder="Problem/Challenge description..." 
                                value={out.desc || ''}
                                onChange={(e) => {
                                  const outcomes = [...(editingItem.data.outcomes || [])];
                                  outcomes[i] = { ...outcomes[i], desc: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, outcomes } });
                                }}
                                className={styles.textArea}
                                style={{ fontSize: '0.8rem' }}
                              />
                              <input 
                                type="text" 
                                placeholder="Zaviroq Fix / Strategic Advantage" 
                                value={out.fix || ''}
                                onChange={(e) => {
                                  const outcomes = [...(editingItem.data.outcomes || [])];
                                  outcomes[i] = { ...outcomes[i], fix: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, outcomes } });
                                }}
                                className={styles.textInput}
                                style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}
                              />
                            </div>
                          ))}
                        </div>

                        <ImageUploadField 
                          label="Outcomes Section Center 3D Dartboard / Bullseye Visual"
                          value={editingItem.data.outcomesImage || ''}
                          onChange={(url) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, outcomesImage: url }
                          })}
                          placeholder="/assets/images/digital-marketing-dartboard-3d.png"
                          helperText="Upload custom 3D bullseye/dartboard artwork from device or specify URL."
                        />
                      </>
                    ) : (
                      <>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div>
                            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                              Tactical Deliverable Cards &amp; Technical Specs ({editingItem.data.deliverableCards?.length || editingItem.data.deliverables?.length || 0})
                            </span>
                            <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                              Each card displays a milestone phase, summary description, and 4 in-depth technical specification bullet points.
                            </p>
                          </div>
                          <button 
                            type="button" 
                            onClick={addDeliverableCard}
                            className={styles.btnSecondaryGlass}
                            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                          >
                            <Plus size={13} />
                            <span>Add Deliverable Card</span>
                          </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                          {(editingItem.data.deliverableCards || []).map((card: DeliverableCard, i: number) => (
                            <div key={i} style={{ background: '#ffffff', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#6938ef' }}>
                                  DELIVERABLE #{i + 1}
                                </span>
                                <button 
                                  type="button" 
                                  onClick={() => removeDeliverableCard(i)}
                                  className={styles.saasIconActionBtn}
                                  style={{ color: '#ef4444' }}
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px' }}>
                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Deliverable Title</label>
                                  <input 
                                    type="text" 
                                    value={card.title || ''}
                                    onChange={(e) => updateDeliverableCard(i, 'title', e.target.value)}
                                    className={styles.textInput}
                                    style={{ fontWeight: 600 }}
                                  />
                                </div>

                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Phase Badge</label>
                                  <input 
                                    type="text" 
                                    value={card.phase || `Phase ${String(i + 1).padStart(2, '0')} • Production`}
                                    onChange={(e) => updateDeliverableCard(i, 'phase', e.target.value)}
                                    className={styles.textInput}
                                  />
                                </div>
                              </div>

                              <div className={styles.inputGroup}>
                                <label className={styles.inputLabel}>Milestone Description</label>
                                <textarea 
                                  rows={2}
                                  value={card.desc || ''}
                                  onChange={(e) => updateDeliverableCard(i, 'desc', e.target.value)}
                                  className={styles.textArea}
                                  style={{ fontSize: '0.8rem' }}
                                />
                              </div>

                              <div className={styles.inputGroup}>
                                <label className={styles.inputLabel}>Technical Specifications (4 Bullet Points, One per Line)</label>
                                <textarea 
                                  rows={4}
                                  value={Array.isArray(card.specs) ? card.specs.join('\n') : (card.specs || '')}
                                  onChange={(e) => updateDeliverableCard(i, 'specs', e.target.value.split('\n').filter(Boolean))}
                                  className={styles.textArea}
                                  style={{ fontSize: '0.78rem', fontFamily: 'monospace' }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: 4 PILLARS & 3D VISUAL (Master) / 4-STAGE PROCESS (Subservice)
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'process' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {editingItem.type === 'master' ? (
                      <>
                        <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                          <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                            Configure the <strong>4 Pillars Framework</strong> (Content, Deliverables Checkmarks, Floating Metric Card &amp; 3D Visual).
                          </p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                          {(editingItem.data.pillars || []).map((pillar: any, i: number) => (
                            <div key={i} style={{ background: '#ffffff', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                                <span style={{ fontSize: '0.8rem', color: '#6938ef', fontWeight: 800 }}>PILLAR #{i + 1}</span>
                                <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>ID: {pillar.id || `pillar-0${i + 1}`}</span>
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px' }}>
                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Pillar Title *</label>
                                  <input 
                                    type="text" 
                                    placeholder="e.g. Strategic Brand Positioning & Core Thesis" 
                                    value={pillar.name || ''}
                                    onChange={(e) => {
                                      const pillars = [...(editingItem.data.pillars || [])];
                                      pillars[i] = { ...pillars[i], name: e.target.value };
                                      setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                    }}
                                    className={styles.textInput}
                                    style={{ fontWeight: 600 }}
                                  />
                                </div>

                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Pillar Tab Badge</label>
                                  <input 
                                    type="text" 
                                    placeholder="e.g. PILLAR 01 • STRATEGY" 
                                    value={pillar.badge || ''}
                                    onChange={(e) => {
                                      const pillars = [...(editingItem.data.pillars || [])];
                                      pillars[i] = { ...pillars[i], badge: e.target.value };
                                      setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                    }}
                                    className={styles.textInput}
                                  />
                                </div>
                              </div>

                              <div className={styles.inputGroup}>
                                <label className={styles.inputLabel}>Pillar In-Depth Summary</label>
                                <textarea 
                                  rows={2}
                                  placeholder="Defining your unique value proposition, target customer psychographics..." 
                                  value={pillar.summary || pillar.desc || ''}
                                  onChange={(e) => {
                                    const pillars = [...(editingItem.data.pillars || [])];
                                    pillars[i] = { ...pillars[i], summary: e.target.value, desc: e.target.value };
                                    setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                  }}
                                  className={styles.textArea}
                                  style={{ fontSize: '0.82rem' }}
                                />
                              </div>

                              <div className={styles.inputGroup}>
                                <label className={styles.inputLabel}>Architecture &amp; Execution Deliverables (Checkmark Bullets, One per Line)</label>
                                <textarea 
                                  rows={4}
                                  placeholder="Regional competitor visual audits identifying saturated design tropes..." 
                                  value={Array.isArray(pillar.specs) ? pillar.specs.join('\n') : (Array.isArray(pillar.bullets) ? pillar.bullets.join('\n') : (pillar.specs || ''))}
                                  onChange={(e) => {
                                    const pillars = [...(editingItem.data.pillars || [])];
                                    const lines = e.target.value.split('\n').filter(Boolean);
                                    pillars[i] = { ...pillars[i], specs: lines, bullets: lines };
                                    setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                  }}
                                  className={styles.textArea}
                                  style={{ fontSize: '0.8rem', fontFamily: 'monospace' }}
                                />
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: '12px', background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #edf2f7' }}>
                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Metric Value</label>
                                  <input 
                                    type="text" 
                                    placeholder="e.g. 100% or 4.2x" 
                                    value={pillar.metric || ''}
                                    onChange={(e) => {
                                      const pillars = [...(editingItem.data.pillars || [])];
                                      pillars[i] = { ...pillars[i], metric: e.target.value };
                                      setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                    }}
                                    className={styles.textInput}
                                    style={{ fontWeight: 700 }}
                                  />
                                </div>

                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Metric Label</label>
                                  <input 
                                    type="text" 
                                    placeholder="e.g. Custom Research-Backed" 
                                    value={pillar.metricLabel || ''}
                                    onChange={(e) => {
                                      const pillars = [...(editingItem.data.pillars || [])];
                                      pillars[i] = { ...pillars[i], metricLabel: e.target.value };
                                      setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                    }}
                                    className={styles.textInput}
                                  />
                                </div>

                                <div className={styles.inputGroup}>
                                  <label className={styles.inputLabel}>Gain Badge</label>
                                  <input 
                                    type="text" 
                                    placeholder="e.g. Conversion Optimization" 
                                    value={pillar.gainBadge || ''}
                                    onChange={(e) => {
                                      const pillars = [...(editingItem.data.pillars || [])];
                                      pillars[i] = { ...pillars[i], gainBadge: e.target.value };
                                      setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                    }}
                                    className={styles.textInput}
                                    style={{ color: '#10b981', fontWeight: 600 }}
                                  />
                                </div>
                              </div>

                              <ImageUploadField 
                                label={`Pillar #${i + 1} 3D Visual Graphic (Upload from Device)`}
                                value={pillar.image || ''}
                                onChange={(url) => {
                                  const pillars = [...(editingItem.data.pillars || [])];
                                  pillars[i] = { ...pillars[i], image: url };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, pillars } });
                                }}
                                placeholder="/assets/images/digital-marketing-pillar-3d.png"
                                helperText="Upload 3D browser/dashboard visual for this pillar card with live preview."
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                          <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                            Configure the <strong>4-Stage Execution Delivery Engine</strong> for this subservice.
                          </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                          {(editingItem.data.process || []).map((step: any, i: number) => (
                            <div key={i} style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <input 
                                  type="text" 
                                  value={step.num || `0${i + 1}`}
                                  onChange={(e) => {
                                    const process = [...(editingItem.data.process || [])];
                                    process[i] = { ...process[i], num: e.target.value };
                                    setEditingItem({ ...editingItem, data: { ...editingItem.data, process } });
                                  }}
                                  className={styles.textInput}
                                  style={{ width: '48px', fontWeight: 800, textAlign: 'center', color: '#6938ef' }}
                                />
                                <span style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>STAGE #{i + 1}</span>
                              </div>

                              <input 
                                type="text" 
                                placeholder="Stage Title" 
                                value={step.title || ''}
                                onChange={(e) => {
                                  const process = [...(editingItem.data.process || [])];
                                  process[i] = { ...process[i], title: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, process } });
                                }}
                                className={styles.textInput}
                                style={{ fontWeight: 600 }}
                              />

                              <textarea 
                                rows={3}
                                placeholder="Stage Description..." 
                                value={step.desc || ''}
                                onChange={(e) => {
                                  const process = [...(editingItem.data.process || [])];
                                  process[i] = { ...process[i], desc: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, process } });
                                }}
                                className={styles.textArea}
                                style={{ fontSize: '0.8rem' }}
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: MODULES CAROUSEL & 3D ICONS (Master Category)
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'modules' && editingItem.type === 'master' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                        Configure the <strong>Specialized Capabilities Modules Carousel</strong> (Module Badges, Top-Right 3D Icon Artwork, Titles &amp; 3 Bullet Points).
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {(editingItem.data.subservices || []).map((sub: any, i: number) => (
                        <div key={i} style={{ background: '#ffffff', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <input 
                                type="text"
                                value={sub.moduleBadge || `MODULE ${String(i + 1).padStart(2, '0')}`}
                                onChange={(e) => {
                                  const subservices = [...(editingItem.data.subservices || [])];
                                  subservices[i] = { ...subservices[i], moduleBadge: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, subservices } });
                                }}
                                className={styles.textInput}
                                style={{ width: '130px', fontWeight: 800, color: '#6938ef', fontSize: '0.78rem' }}
                              />
                              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>{sub.title}</span>
                            </div>
                            <span style={{ fontSize: '0.74rem', color: '#64748b', fontFamily: 'monospace' }}>/{sub.slug}</span>
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                            <div className={styles.inputGroup}>
                              <label className={styles.inputLabel}>Module Card Title</label>
                              <input 
                                type="text" 
                                value={sub.title || ''}
                                onChange={(e) => {
                                  const subservices = [...(editingItem.data.subservices || [])];
                                  subservices[i] = { ...subservices[i], title: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, subservices } });
                                }}
                                className={styles.textInput}
                                style={{ fontWeight: 600 }}
                              />
                            </div>

                            <div className={styles.inputGroup}>
                              <label className={styles.inputLabel}>Card Summary Description</label>
                              <input 
                                type="text" 
                                value={sub.shortDesc || ''}
                                onChange={(e) => {
                                  const subservices = [...(editingItem.data.subservices || [])];
                                  subservices[i] = { ...subservices[i], shortDesc: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, subservices } });
                                }}
                                className={styles.textInput}
                              />
                            </div>
                          </div>

                          <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Module 3 Bullet Points (One per line)</label>
                            <textarea 
                              rows={3}
                              value={Array.isArray(sub.deliverables) ? sub.deliverables.join('\n') : (sub.deliverables || '')}
                              onChange={(e) => {
                                const subservices = [...(editingItem.data.subservices || [])];
                                subservices[i] = { ...subservices[i], deliverables: e.target.value.split('\n').filter(Boolean) };
                                setEditingItem({ ...editingItem, data: { ...editingItem.data, subservices } });
                              }}
                              className={styles.textArea}
                              style={{ fontSize: '0.8rem' }}
                            />
                          </div>

                          <ImageUploadField 
                            label={`Module #${i + 1} Top-Right 3D Icon Graphic (Upload from Device)`}
                            value={sub.iconImage || ''}
                            onChange={(url) => {
                              const subservices = [...(editingItem.data.subservices || [])];
                              subservices[i] = { ...subservices[i], iconImage: url };
                              setEditingItem({ ...editingItem, data: { ...editingItem.data, subservices } });
                            }}
                            placeholder={`/assets/images/module-icon-${(i % 5) + 1}.png`}
                            helperText="Upload the 3D purple icon rendered in the top-right corner of this module card."
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: CAROUSEL CARD & 3D ICON (Subservice)
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'module-card' && editingItem.type === 'subservice' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                        Configure how this capability card appears inside the parent category&apos;s <strong>Specialized Modules Carousel</strong>.
                      </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Module Number Badge</label>
                        <input 
                          type="text" 
                          value={editingItem.data.moduleBadge || 'MODULE 01'}
                          onChange={(e) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, moduleBadge: e.target.value }
                          })}
                          placeholder="e.g. MODULE 01"
                          className={styles.textInput}
                          style={{ fontWeight: 700 }}
                        />
                      </div>

                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Short Card Description</label>
                        <input 
                          type="text" 
                          value={editingItem.data.shortDesc || ''}
                          onChange={(e) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, shortDesc: e.target.value }
                          })}
                          placeholder="Bespoke, timeless vector logo design..."
                          className={styles.textInput}
                        />
                      </div>
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Top 3 Carousel Checkmark Bullets (One per line)</label>
                      <textarea 
                        rows={4}
                        value={Array.isArray(editingItem.data.deliverables) ? editingItem.data.deliverables.join('\n') : (editingItem.data.deliverables || '')}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, deliverables: e.target.value.split('\n').filter(Boolean) }
                        })}
                        placeholder="3 Distinct Strategic Logo Concepts&#10;100% Original Vector Artwork&#10;Full Copyright Ownership Transfer"
                        className={styles.textArea}
                        style={{ fontSize: '0.82rem' }}
                      />
                    </div>

                    <ImageUploadField 
                      label="Top-Right 3D Module Icon Graphic (Upload from Device)"
                      value={editingItem.data.iconImage || ''}
                      onChange={(url) => setEditingItem({
                        ...editingItem,
                        data: { ...editingItem.data, iconImage: url }
                      })}
                      placeholder="/assets/images/module-icon-1.png"
                      helperText="Upload the 3D purple icon displayed in the top-right header of this module card."
                    />
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: MARKET COMPARISON MATRIX
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'comparison' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
                        Configure the <strong>Market Diagnostic Comparison Table</strong> (Generic / Traditional Agencies vs. Zaviroq).
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {(editingItem.data.comparisonRows || []).map((row: any, i: number) => (
                        <div key={i} style={{ background: '#ffffff', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '0.74rem', color: '#6938ef', fontWeight: 800 }}>ROW #{i + 1}</span>
                            <input 
                              type="text" 
                              placeholder="Comparison Area e.g. Core Search Objective" 
                              value={row.area || ''}
                              onChange={(e) => {
                                const comparisonRows = [...(editingItem.data.comparisonRows || [])];
                                comparisonRows[i] = { ...comparisonRows[i], area: e.target.value };
                                setEditingItem({ ...editingItem, data: { ...editingItem.data, comparisonRows } });
                              }}
                              className={styles.textInput}
                              style={{ flex: 1, fontWeight: 700 }}
                            />
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div className={styles.inputGroup}>
                              <label className={styles.inputLabel} style={{ color: '#ef4444' }}>Typical / Generic Agency Flaw</label>
                              <textarea 
                                rows={2}
                                value={row.typical || ''}
                                onChange={(e) => {
                                  const comparisonRows = [...(editingItem.data.comparisonRows || [])];
                                  comparisonRows[i] = { ...comparisonRows[i], typical: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, comparisonRows } });
                                }}
                                className={styles.textArea}
                                style={{ fontSize: '0.8rem' }}
                              />
                            </div>

                            <div className={styles.inputGroup}>
                              <label className={styles.inputLabel} style={{ color: '#10b981' }}>Zaviroq Performance Model</label>
                              <textarea 
                                rows={2}
                                value={row.zaviroq || ''}
                                onChange={(e) => {
                                  const comparisonRows = [...(editingItem.data.comparisonRows || [])];
                                  comparisonRows[i] = { ...comparisonRows[i], zaviroq: e.target.value };
                                  setEditingItem({ ...editingItem, data: { ...editingItem.data, comparisonRows } });
                                }}
                                className={styles.textArea}
                                style={{ fontSize: '0.8rem' }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: FAQS & 3D SPEECH BUBBLE
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'extras' && (
                  <ServiceExtrasEditor
                    data={editingItem.data}
                    onChange={(next) => setEditingItem({ ...editingItem, data: next })}
                  />
                )}

                {modalTab === 'faqs' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                        Frequently Asked Questions ({editingItem.data.faqs?.length || 0})
                      </span>
                      <button 
                        type="button" 
                        onClick={addFaq}
                        className={styles.btnSecondaryGlass}
                        style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                      >
                        <Plus size={13} />
                        <span>Add Question</span>
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {(editingItem.data.faqs || []).map((faq: any, i: number) => (
                        <div key={i} style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#6938ef' }}>Question #{i + 1}</span>
                            <button 
                              type="button" 
                              onClick={() => removeFaq(i)}
                              className={styles.saasIconActionBtn}
                              style={{ width: '26px', height: '26px', color: '#ef4444' }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>

                          <input 
                            type="text" 
                            value={faq.q || ''} 
                            onChange={(e) => updateFaq(i, 'q', e.target.value)}
                            placeholder="Question"
                            className={styles.textInput}
                            style={{ marginBottom: '8px', fontWeight: 600 }}
                          />

                          <textarea 
                            rows={3} 
                            value={faq.a || ''} 
                            onChange={(e) => updateFaq(i, 'a', e.target.value)}
                            placeholder="Answer"
                            className={styles.textArea}
                          />
                        </div>
                      ))}
                    </div>

                    <ImageUploadField 
                      label="FAQ Section 3D Speech Bubble Visual"
                      value={editingItem.data.faqImage || ''}
                      onChange={(url) => setEditingItem({
                        ...editingItem,
                        data: { ...editingItem.data, faqImage: url }
                      })}
                      placeholder="/assets/images/digital-marketing-faq-3d.png"
                      helperText="Upload custom 3D FAQ bubble graphic from device or specify URL."
                    />
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: CTA STAGE BANNER
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'cta' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>CTA Eyebrow</label>
                        <input 
                          type="text" 
                          value={editingItem.data.ctaEyebrow || ''}
                          onChange={(e) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, ctaEyebrow: e.target.value }
                          })}
                          placeholder="e.g. TAKE THE NEXT STEP"
                          className={styles.textInput}
                        />
                      </div>

                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>CTA Button Text</label>
                        <input 
                          type="text" 
                          value={editingItem.data.ctaButtonText || ''}
                          onChange={(e) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, ctaButtonText: e.target.value }
                          })}
                          placeholder="e.g. Request Your Strategic Consultation"
                          className={styles.textInput}
                        />
                      </div>
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>CTA Banner Headline Title</label>
                      <input 
                        type="text" 
                        value={editingItem.data.ctaTitle || ''}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, ctaTitle: e.target.value }
                        })}
                        placeholder="e.g. Ready to Deploy This Service for Your Business?"
                        className={styles.textInput}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>CTA Banner Description Copy</label>
                      <textarea 
                        rows={3}
                        value={editingItem.data.ctaDesc || ''}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, ctaDesc: e.target.value }
                        })}
                        placeholder="Speak directly with our senior strategy consultants in Mangalore..."
                        className={styles.textArea}
                      />
                    </div>

                    <ImageUploadField 
                      label="CTA Banner 3D Stage / Growth Graphic"
                      value={editingItem.data.ctaImage || ''}
                      onChange={(url) => setEditingItem({
                        ...editingItem,
                        data: { ...editingItem.data, ctaImage: url }
                      })}
                      placeholder="/assets/images/digital-marketing-cta-stage-3d.png"
                      helperText="Upload custom 3D stage or growth visual from device or specify URL."
                    />
                  </div>
                )}

                {/* ══════════════════════════════════════════════════════════════════
                    TAB: SEO & METADATA
                ══════════════════════════════════════════════════════════════════ */}
                {modalTab === 'seo' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Meta SEO Title (Google &amp; Social)</label>
                      <input 
                        type="text" 
                        value={editingItem.data.metaTitle || ''}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, metaTitle: e.target.value }
                        })}
                        className={styles.textInput}
                      />
                    </div>

                    <div className={styles.inputGroup}>
                      <label className={styles.inputLabel}>Meta SEO Description</label>
                      <textarea 
                        rows={3}
                        value={editingItem.data.metaDesc || ''}
                        onChange={(e) => setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, metaDesc: e.target.value }
                        })}
                        className={styles.textArea}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '16px' }}>
                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Target Keywords (Comma Separated)</label>
                        <input 
                          type="text" 
                          value={Array.isArray(editingItem.data.keywords) ? editingItem.data.keywords.join(', ') : (editingItem.data.keywords || '')}
                          onChange={(e) => setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, keywords: e.target.value }
                          })}
                          placeholder="e.g. mangalore digital marketing, best agency, roi"
                          className={styles.textInput}
                        />
                      </div>

                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel}>Accent Theme Color</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input 
                            type="color" 
                            value={editingItem.data.color || '#6938ef'}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, color: e.target.value }
                            })}
                            style={{ width: '42px', height: '42px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                          />
                          <input 
                            type="text" 
                            value={editingItem.data.color || '#6938ef'}
                            onChange={(e) => setEditingItem({
                              ...editingItem,
                              data: { ...editingItem.data, color: e.target.value }
                            })}
                            className={styles.textInput}
                            style={{ flex: 1, fontFamily: 'monospace' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Modal Footer with Actions */}
              <div style={{ 
                padding: '16px 24px', 
                borderTop: '1px solid #edf2f7', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                background: '#fafbfc'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Active Tab: <strong style={{ color: '#0f172a' }}>{modalTab.toUpperCase()}</strong>
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className={styles.btnSecondaryGlass}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={saving}
                    className={styles.saasPrimaryBtn}
                  >
                    <Send size={15} />
                    <span>{saving ? 'Synchronizing...' : 'Save & Publish to Live Site'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ServicesAdminPage() {
  return (
    <Suspense fallback={
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <p style={{ color: '#64748b', fontWeight: 600 }}>Loading Services Navigation Console...</p>
      </div>
    }>
      <ServicesAdminContent />
    </Suspense>
  );
}

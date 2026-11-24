"use client";

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';
import { 
  ShieldCheck, Home, FileText, FileEdit, Briefcase, 
  Layers, Mail, UploadCloud, Settings, ChevronDown, 
  Menu, Search, Bell, ExternalLink, 
  LogOut, Box, Lock, AlertCircle, ArrowLeft, ArrowRight,
  Terminal, Building2
} from 'lucide-react';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [adminUser, setAdminUser] = useState('Admin');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [pagesSubmenuOpen, setPagesSubmenuOpen] = useState(true);
  const [blogSubmenuOpen, setBlogSubmenuOpen] = useState(false);
  const [servicesSubmenuOpen, setServicesSubmenuOpen] = useState(false);
  const [settingsSubmenuOpen, setSettingsSubmenuOpen] = useState(false);
  
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname.includes('/admin/blog')) {
      setBlogSubmenuOpen(true);
    }
  }, [pathname]);

  // Ask the server whether the HttpOnly session cookie is valid. The browser
  // cannot read or forge that cookie; every admin API checks it too.
  const [checkingSession, setCheckingSession] = useState(true);
  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/session', { cache: 'no-store' })
      .then((r) => r.json() as Promise<{ authenticated?: boolean; configured?: boolean }>)
      .then((s) => {
        if (cancelled) return;
        setIsAuthenticated(!!s.authenticated);
        if (s.configured === false) {
          setErrorMsg('Admin login is not configured on the server yet. Add ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Vercel.');
        }
      })
      .catch(() => {})
      .finally(() => !cancelled && setCheckingSession(false));
    return () => { cancelled = true; };
  }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Credentials are checked on the server against environment variables;
  // nothing secret is stored in this file or in the browser.
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (res.ok && data.success) {
        setAdminUser('Admin');
        setIsAuthenticated(true);
        setPassword('');
      } else {
        setErrorMsg(data.error || 'Invalid username or password.');
      }
    } catch {
      setErrorMsg('Could not reach the server. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // Even if the request fails, the cookie expires on its own after 12 hours
    }
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setProfileDropdownOpen(false);
  };

  if (checkingSession) {
    return <div className={styles.authScreen} aria-busy="true" />;
  }

  if (!isAuthenticated) {
    return (
      <div className={styles.authScreen}>
        {/* Futuristic Background Mesh */}
        <div className={styles.authGridMesh} />

        {/* Ambient Corner Telemetry */}
        <div className={styles.authCornerStatusLeft}>
          <Terminal size={13} color="#818cf8" />
          <span>Terminal // Cluster UAE &amp; US-East</span>
        </div>

        <div className={styles.authCornerStatusRight}>
          <span className={styles.authPulseDot} />
          <span>Core Gateway: Online</span>
        </div>

        {/* Cyber-Luxury Executive Authentication Card */}
        <div className={styles.authCard}>
          <div className={styles.authLogoWrap}>
            <span>Z</span>
          </div>

          <div className={styles.authBadge}>
            <ShieldCheck size={13} />
            <span>256-Bit Cipher Protocol</span>
          </div>

          <h2>Executive Command Suite</h2>
          <p>Dual-key identity verification required to unlock Zaviroq core infrastructure.</p>

          <form onSubmit={handleLogin} autoComplete="off">
            {/* Username Input */}
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel} htmlFor="admin-username">
                Administrator Identifier
              </label>
              <div className={styles.authInputWrap}>
                <input
                  id="admin-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter administrator identifier"
                  className={styles.authInput}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className={styles.authFormGroup}>
              <label className={styles.authLabel} htmlFor="admin-password">
                Cryptographic Key
              </label>
              <div className={styles.authInputWrap}>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter secret passkey"
                  className={styles.authInput}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className={styles.authErrorBox} role="alert">
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit Action */}
            <button 
              type="submit" 
              className={styles.authSubmitBtn} 
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Verifying Credentials...' : 'Authorize Executive Session'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Secure Trust Footer */}
          <div className={styles.authFooterMeta}>
            <div className={styles.authTrustRow}>
              <Lock size={12} color="#64748b" />
              <span>TLS 1.3 Certified • Zero-Trust Session Bound • ISO 27001</span>
            </div>
            <div>
              <Link href="/" className={styles.authBackLink}>
                <ArrowLeft size={13} />
                <span>Return to Public Experience</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Extract locale prefix if present in pathname
  const localeMatch = pathname.match(/^\/(en|ar)(\/|$)/);
  const localePrefix = localeMatch ? `/${localeMatch[1]}` : '';

  const isDashboardActive = pathname === `${localePrefix}/admin` || pathname === `/admin`;
  const isPagesActive = pathname.startsWith(`${localePrefix}/admin/pages`) || pathname.startsWith(`/admin/pages`);
  const isServicesActive = pathname.startsWith(`${localePrefix}/admin/services`) || pathname.startsWith(`/admin/services`);
  const isLeadsActive = pathname.startsWith(`${localePrefix}/admin/leads`) || pathname.startsWith(`/admin/leads`);
  const isSeoActive = pathname.startsWith(`${localePrefix}/admin/seo`) || pathname.startsWith(`/admin/seo`);
  const isMediaActive = pathname.startsWith(`${localePrefix}/admin/media`) || pathname.startsWith(`/admin/media`);

  return (
    <div className={styles.saasAdminRoot}>
      {/* ── Left Sidebar (Exact Design Setup) ── */}
      <aside className={`${styles.saasSidebar} ${sidebarOpen ? styles.saasSidebarOpen : ''}`}>
        {/* Brand Header */}
        <div className={styles.saasBrand}>
          <div className={styles.saasBrandLogo}>Z</div>
          <h2 className={styles.saasBrandName}>Zaviroq CMS</h2>
        </div>

        {/* Navigation Groups */}
        <div className={styles.saasNavGroup}>
          {/* 1. Dashboard */}
          <Link 
            href={`${localePrefix}/admin`}
            className={`${styles.saasNavItem} ${isDashboardActive ? styles.saasNavItemActive : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <div className={styles.saasNavLeft}>
              <span className={styles.saasNavIcon}><Home size={18} /></span>
              <span>Dashboard</span>
            </div>
          </Link>

          {/* 2. Pages (with submenu) */}
          <div>
            <div 
              className={`${styles.saasNavItem} ${isPagesActive ? styles.saasNavItemActive : ''}`}
              onClick={() => setPagesSubmenuOpen(!pagesSubmenuOpen)}
            >
              <div className={styles.saasNavLeft}>
                <span className={styles.saasNavIcon}><FileText size={18} /></span>
                <span>Pages</span>
              </div>
              <ChevronDown 
                size={16} 
                style={{ 
                  transform: pagesSubmenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  opacity: 0.7 
                }} 
              />
            </div>
            {pagesSubmenuOpen && (
              <div className={styles.saasSubNav}>
                <Link 
                  href={`${localePrefix}/admin/pages`}
                  className={`${styles.saasSubNavItem} ${pathname === `${localePrefix}/admin/pages` ? styles.saasSubNavActive : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• All Pages</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/pages?action=new`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• Add New Page</span>
                </Link>
              </div>
            )}
          </div>

          {/* 3. Blog */}
          <div>
            <div 
              className={`${styles.saasNavItem} ${pathname.includes('/admin/blog') ? styles.saasNavItemActive : ''}`}
              onClick={() => setBlogSubmenuOpen(!blogSubmenuOpen)}
            >
              <div className={styles.saasNavLeft}>
                <span className={styles.saasNavIcon}><FileEdit size={18} /></span>
                <span>Blog Posts</span>
              </div>
              <ChevronDown 
                size={16} 
                style={{ 
                  transform: blogSubmenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  opacity: 0.7 
                }} 
              />
            </div>
            {blogSubmenuOpen && (
              <div className={styles.saasSubNav}>
                <Link 
                  href={`${localePrefix}/admin/blog`}
                  className={`${styles.saasSubNavItem} ${pathname.includes('/admin/blog') && !pathname.includes('action=new') ? styles.saasSubNavItemActive : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• All Posts</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/blog?action=new`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• Write New Post</span>
                </Link>
              </div>
            )}
          </div>

          {/* 4. Portfolio */}
          <Link 
            href={`${localePrefix}/admin/pages?page=portfolio`}
            className={`${styles.saasNavItem} ${pathname.includes('portfolio') ? styles.saasNavItemActive : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <div className={styles.saasNavLeft}>
              <span className={styles.saasNavIcon}><Briefcase size={18} /></span>
              <span>Portfolio</span>
            </div>
          </Link>

          {/* 5. Industries We Power */}
          <Link 
            href={`${localePrefix}/admin/pages?page=industries`}
            className={`${styles.saasNavItem} ${pathname.includes('industries') ? styles.saasNavItemActive : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <div className={styles.saasNavLeft}>
              <span className={styles.saasNavIcon}><Building2 size={18} /></span>
              <span>Industries</span>
            </div>
          </Link>

          {/* 5. Services */}
          <div>
            <div 
              className={`${styles.saasNavItem} ${isServicesActive ? styles.saasNavItemActive : ''}`}
              onClick={() => setServicesSubmenuOpen(!servicesSubmenuOpen)}
            >
              <div className={styles.saasNavLeft}>
                <span className={styles.saasNavIcon}><Layers size={18} /></span>
                <span>Services</span>
              </div>
              <ChevronDown 
                size={16} 
                style={{ 
                  transform: servicesSubmenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  opacity: 0.7 
                }} 
              />
            </div>
            {servicesSubmenuOpen && (
              <div className={styles.saasSubNav}>
                <Link 
                  href={`${localePrefix}/admin/services?group=all`}
                  className={`${styles.saasSubNavItem} ${pathname === `${localePrefix}/admin/services` ? styles.saasSubNavActive : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• All Services (76)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=master`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 👑 12 Master Hubs</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=digital-marketing`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 📢 Digital Marketing (5)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=seo`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🔍 SEO Services (8)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=paid-advertising`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🎯 Google &amp; Paid Ads (6)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=social-media-marketing`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 📱 Social Media (6)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=website-design`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🎨 Website Design (5)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=website-development`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 💻 Web Development (7)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=ecommerce-development`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🛍️ E-Commerce (4)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=branding`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🏷️ Branding &amp; Creative (7)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=video-production`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🎬 Video Production (5)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=email-marketing`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• ✉️ Email Marketing (4)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=ai-automation`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 🤖 AI Automation (4)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?group=business-software`}
                  className={styles.saasSubNavItem}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• 💼 Business Software (3)</span>
                </Link>
                <Link 
                  href={`${localePrefix}/admin/services?action=new`}
                  className={styles.saasSubNavItem}
                  style={{ color: '#6938ef', fontWeight: 700 }}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>+ Add New Service</span>
                </Link>
              </div>
            )}
          </div>

          {/* 6. Enquiries */}
          <Link 
            href={`${localePrefix}/admin/leads`}
            className={`${styles.saasNavItem} ${isLeadsActive ? styles.saasNavItemActive : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <div className={styles.saasNavLeft}>
              <span className={styles.saasNavIcon}><Mail size={18} /></span>
              <span>Enquiries</span>
            </div>
            <span className={styles.saasBadgePill}>12</span>
          </Link>

          {/* 7. Media Library */}
          <Link 
            href={`${localePrefix}/admin/media`}
            className={`${styles.saasNavItem} ${isMediaActive ? styles.saasNavItemActive : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <div className={styles.saasNavLeft}>
              <span className={styles.saasNavIcon}><UploadCloud size={18} /></span>
              <span>Media Library</span>
            </div>
          </Link>

          {/* 8. Settings */}
          <div>
            <div 
              className={`${styles.saasNavItem} ${isSeoActive ? styles.saasNavItemActive : ''}`}
              onClick={() => setSettingsSubmenuOpen(!settingsSubmenuOpen)}
            >
              <div className={styles.saasNavLeft}>
                <span className={styles.saasNavIcon}><Settings size={18} /></span>
                <span>Settings</span>
              </div>
              <ChevronDown 
                size={16} 
                style={{ 
                  transform: settingsSubmenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  opacity: 0.7 
                }} 
              />
            </div>
            {settingsSubmenuOpen && (
              <div className={styles.saasSubNav}>
                <Link 
                  href={`${localePrefix}/admin/seo`}
                  className={`${styles.saasSubNavItem} ${isSeoActive ? styles.saasSubNavActive : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span>• Per-Page SEO</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Promo Card (Isometric Cube Graphic) */}
        <div className={styles.saasPromoCard}>
          <div className={styles.saasPromoCube}>
            <Box size={20} />
          </div>
          <h4 className={styles.saasPromoTitle}>Website CMS</h4>
          <p className={styles.saasPromoDesc}>Manage your website content, pages, and more in one place.</p>
        </div>
      </aside>

      {/* ── Main Work Area ── */}
      <div className={styles.saasMainArea}>
        {/* SaaS Sticky Topbar */}
        <header className={styles.saasTopbar}>
          <div className={styles.saasTopbarLeft}>
            <button 
              type="button" 
              className={styles.saasMenuBtn} 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="Toggle Sidebar"
            >
              <Menu size={18} />
            </button>

            <div className={styles.saasSearchBox}>
              <Search size={16} color="#94a3b8" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className={styles.saasSearchInput} 
              />
              <kbd className={styles.saasSearchKbd}>⌘ K</kbd>
            </div>
          </div>

          <div className={styles.saasTopbarRight}>
            <button type="button" className={styles.saasNotifBtn} title="Notifications">
              <Bell size={18} />
              <span className={styles.saasNotifDot} />
            </button>

            <div 
              ref={dropdownRef}
              className={styles.saasProfileWrap} 
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            >
              <div className={styles.saasProfileAvatar}>A</div>
              <div className={styles.saasProfileInfo}>
                <span className={styles.saasProfileName}>{adminUser}</span>
                <span className={styles.saasProfileRole}>Super Admin</span>
              </div>
              <ChevronDown size={14} color="#64748b" />

              {profileDropdownOpen && (
                <div className={styles.saasDropdownMenu}>
                  <a 
                    href="/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={styles.saasDropdownItem}
                  >
                    <ExternalLink size={15} color="#6938ef" />
                    <span>View Public Website</span>
                  </a>
                  <Link 
                    href={`${localePrefix}/admin/pages`} 
                    className={styles.saasDropdownItem}
                  >
                    <FileText size={15} color="#6938ef" />
                    <span>All Pages CMS</span>
                  </Link>
                  <Link 
                    href={`${localePrefix}/admin/services`} 
                    className={styles.saasDropdownItem}
                  >
                    <Layers size={15} color="#6938ef" />
                    <span>Services Manager</span>
                  </Link>
                  <Link 
                    href={`${localePrefix}/admin/seo`} 
                    className={styles.saasDropdownItem}
                  >
                    <Settings size={15} color="#6938ef" />
                    <span>Per-Page SEO</span>
                  </Link>
                  <div style={{ height: '1px', background: '#f1f5f9', margin: '4px 0' }} />
                  <button 
                    type="button" 
                    className={styles.saasDropdownItem} 
                    onClick={handleLogout}
                    style={{ color: '#ef4444' }}
                  >
                    <LogOut size={15} />
                    <span>Terminate Session</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className={styles.saasContentContainer}>
          {children}
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import styles from '../page.module.css';
import { 
  Mail, Phone, Building2, Calendar, MessageSquare, Trash2, 
  RefreshCw, Download, Search, CheckCircle2, AlertCircle, 
  ExternalLink, User, Send, Filter, Check, ShieldAlert
} from 'lucide-react';

interface Lead {
  id: string | number;
  date: string;
  created_at?: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  country: string;
  budget?: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
}

export default function LeadsDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'qualified' | 'closed'>('all');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const fetchLeads = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);

    try {
      const res = await fetch('/api/admin/leads');
      const data: any = await res.json();
      const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : (Array.isArray(data?.leads) ? data.leads : []));
      setLeads(list);
    } catch (err: any) {
      console.error('Failed to fetch leads:', err);
      showToast('Failed to fetch latest leads from database', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Update Status
  const handleStatusChange = async (leadId: string | number, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: leadId, status: newStatus })
      });
      const data: any = await res.json();
      if (data.success) {
        setLeads(prev => prev.map(l => String(l.id) === String(leadId) ? { ...l, status: newStatus as any } : l));
        showToast(`Lead status updated to "${newStatus}"`, 'success');
      } else {
        showToast(data.error || 'Failed to update status', 'error');
      }
    } catch (e: any) {
      showToast(e?.message || 'Network error updating status', 'error');
    }
  };

  // Delete Lead
  const handleDeleteLead = async (leadId: string | number, name: string) => {
    if (!confirm(`Are you sure you want to permanently delete lead from "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/leads?id=${leadId}`, { method: 'DELETE' });
      const data: any = await res.json();
      if (data.success) {
        setLeads(prev => prev.filter(l => String(l.id) !== String(leadId)));
        showToast(`Lead from "${name}" removed successfully`, 'success');
      } else {
        showToast(data.error || 'Failed to delete lead', 'error');
      }
    } catch (e: any) {
      showToast(e?.message || 'Network error deleting lead', 'error');
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (leads.length === 0) {
      showToast('No leads available to export.', 'error');
      return;
    }
    const headers = ['ID', 'Date', 'Full Name', 'Email', 'Phone', 'Company', 'Service', 'Country', 'Budget', 'Status', 'Message'];
    const rows = leads.map(l => [
      `"${l.id}"`,
      `"${new Date(l.date || l.created_at || '').toLocaleString()}"`,
      `"${(l.name || '').replace(/"/g, '""')}"`,
      `"${(l.email || '').replace(/"/g, '""')}"`,
      `"${(l.phone || '').replace(/"/g, '""')}"`,
      `"${(l.company || '').replace(/"/g, '""')}"`,
      `"${(l.service || '').replace(/"/g, '""')}"`,
      `"${(l.country || '').replace(/"/g, '""')}"`,
      `"${(l.budget || '').replace(/"/g, '""')}"`,
      `"${l.status || 'new'}"`,
      `"${(l.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `zaviroq-leads-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leads exported successfully as CSV!', 'success');
  };

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return leads.filter(l => {
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchName = (l.name || '').toLowerCase().includes(q);
        const matchEmail = (l.email || '').toLowerCase().includes(q);
        const matchPhone = (l.phone || '').toLowerCase().includes(q);
        const matchCompany = (l.company || '').toLowerCase().includes(q);
        const matchMsg = (l.message || '').toLowerCase().includes(q);
        const matchService = (l.service || '').toLowerCase().includes(q);
        return matchName || matchEmail || matchPhone || matchCompany || matchMsg || matchService;
      }
      return true;
    });
  }, [leads, statusFilter, searchQuery]);

  const newLeadsCount = leads.filter(l => l.status === 'new').length;

  return (
    <div>
      {/* Toast Notification */}
      {toast && (
        <div style={{
          padding: '14px 18px',
          borderRadius: '12px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: toast.type === 'success' ? '#ecfdf5' : '#fef2f2',
          border: `1px solid ${toast.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
          color: toast.type === 'success' ? '#065f46' : '#991b1b',
          fontSize: '0.88rem',
          fontWeight: 600
        }}>
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ecfdf5', color: '#059669', padding: '4px 10px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '6px' }}>
            <span className={styles.statusDotPulse} style={{ width: '8px', height: '8px' }} />
            <span>Supabase Cloud CRM Synchronized</span>
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0f172a', margin: '4px 0' }}>
            Inbound Client Leads ({leads.length})
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#64748b' }}>
            Real-time inquiries and project parameter submissions captured through the Contact page form.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={() => fetchLeads(true)}
            disabled={refreshing}
            className={styles.btnSecondaryGlass}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 14px', fontSize: '0.82rem' }}
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh Leads'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className={styles.btnSecondaryGlass}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 14px', fontSize: '0.82rem' }}
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>

          <Link
            href="/contact"
            target="_blank"
            className={styles.saasPrimaryBtn}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 16px', fontSize: '0.82rem' }}
          >
            <ExternalLink size={14} />
            <span>Open Contact Form</span>
          </Link>
        </div>
      </div>

      {/* 4 Stat Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className={styles.saasStatCard} style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Total Inquiries</span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#f3e8ff', color: '#7e22ce', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Mail size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a' }}>{leads.length}</div>
          <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 600 }}>Active in database</span>
        </div>

        <div className={styles.saasStatCard} style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>New Unread</span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#059669' }}>{newLeadsCount}</div>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Requires follow-up</span>
        </div>

        <div className={styles.saasStatCard} style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Contacted</span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Send size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#2563eb' }}>
            {leads.filter(l => l.status === 'contacted').length}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>In pipeline</span>
        </div>

        <div className={styles.saasStatCard} style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Conversion Qualified</span>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#d97706' }}>
            {leads.filter(l => l.status === 'qualified').length}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>High commercial intent</span>
        </div>
      </div>

      {/* Filters & Search Control Bar */}
      <div className={styles.saasCard} style={{ padding: '16px 20px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          {/* Status Tabs */}
          <div className={styles.saasTabsGroup}>
            {(['all', 'new', 'contacted', 'qualified', 'closed'] as const).map(st => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`${styles.saasTabBtn} ${statusFilter === st ? styles.saasTabBtnActive : ''}`}
                style={{ textTransform: 'capitalize' }}
              >
                <span>{st}</span>
                <span className={styles.saasTabPillBadge}>
                  {st === 'all' ? leads.length : leads.filter(l => l.status === st).length}
                </span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className={styles.saasSearchBox} style={{ width: '320px' }}>
            <Search size={16} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search by name, email, phone, company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.saasSearchInput}
            />
          </div>
        </div>
      </div>

      {/* Leads Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div className={styles.statusDotPulse} style={{ width: '16px', height: '16px', margin: '0 auto 16px' }} />
          <p style={{ color: '#64748b', fontWeight: 600 }}>Syncing incoming inquiries from database...</p>
        </div>
      ) : filteredLeads.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#64748b' }}>
            <Mail size={24} />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: '0 0 6px' }}>
            {leads.length === 0 ? 'No Inbound Leads Yet' : 'No Leads Match Your Filter'}
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '440px', margin: '0 auto 20px' }}>
            {leads.length === 0 
              ? 'When visitors submit the form on your Contact page, their message, phone, company, and service requests will be securely captured and displayed here in real time.'
              : 'Try clearing your search query or switching your status filter to see other inquiries.'}
          </p>
          {leads.length === 0 && (
            <Link href="/contact" target="_blank" className={styles.saasPrimaryBtn} style={{ padding: '8px 18px', fontSize: '0.82rem' }}>
              <span>Test Submit on Contact Page &rarr;</span>
            </Link>
          )}
        </div>
      ) : (
        <div className={styles.saasTableWrap} style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 18px rgba(148, 163, 184, 0.05)', overflow: 'hidden' }}>
          <table className={styles.dataTable} style={{ margin: 0 }}>
            <thead>
              <tr>
                <th style={{ width: '130px' }}>Date &amp; Time</th>
                <th style={{ minWidth: '220px' }}>Contact Person</th>
                <th style={{ minWidth: '130px' }}>Service Target</th>
                <th style={{ minWidth: '240px' }}>Inquiry Message</th>
                <th style={{ width: '130px' }}>Status</th>
                <th style={{ width: '80px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => {
                const leadDate = new Date(lead.date || lead.created_at || '');
                const cleanPhone = (lead.phone || '').replace(/[^0-9+]/g, '');

                return (
                  <tr key={lead.id}>
                    {/* Date */}
                    <td>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a' }}>
                        {isNaN(leadDate.getTime()) ? 'Recently' : leadDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                        {isNaN(leadDate.getTime()) ? '' : leadDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>

                    {/* Contact Person */}
                    <td>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.92rem' }}>
                        {lead.name}
                      </div>

                      {lead.company && (
                        <div style={{ fontSize: '0.76rem', color: '#6366f1', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                          <Building2 size={12} />
                          <span>{lead.company}</span>
                        </div>
                      )}

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '6px' }}>
                        {lead.email && lead.email !== 'No Email' && (
                          <a 
                            href={`mailto:${lead.email}`}
                            style={{ fontSize: '0.78rem', color: '#2563eb', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}
                            title="Send email"
                          >
                            <Mail size={12} />
                            <span>{lead.email}</span>
                          </a>
                        )}

                        {lead.phone && lead.phone !== 'No Phone' && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <a 
                              href={`tel:${cleanPhone}`}
                              style={{ fontSize: '0.78rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', fontWeight: 600 }}
                              title="Call phone"
                            >
                              <Phone size={12} />
                              <span>{lead.phone}</span>
                            </a>

                            {cleanPhone && (
                              <a
                                href={`https://wa.me/${cleanPhone.replace('+', '')}?text=${encodeURIComponent(`Hi ${lead.name}, thank you for contacting Zaviroq Digital Solutions.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  background: '#25D366',
                                  color: '#ffffff',
                                  padding: '1px 6px',
                                  borderRadius: '4px',
                                  fontSize: '0.68rem',
                                  fontWeight: 700,
                                  textDecoration: 'none'
                                }}
                                title="Chat on WhatsApp"
                              >
                                WhatsApp
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Service Target */}
                    <td>
                      <span style={{ 
                        display: 'inline-block',
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        color: '#475569',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.4px'
                      }}>
                        {lead.service || 'General Inquiry'}
                      </span>
                      {lead.budget && (
                        <div style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 600, marginTop: '4px' }}>
                          Budget: {lead.budget}
                        </div>
                      )}
                    </td>

                    {/* Message Payload */}
                    <td>
                      <div style={{ 
                        fontSize: '0.82rem', 
                        color: '#334155', 
                        lineHeight: 1.5,
                        maxWidth: '360px',
                        wordBreak: 'break-word',
                        background: '#f8fafc',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #edf2f7'
                      }}>
                        {lead.message || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>No additional notes provided.</span>}
                      </div>
                    </td>

                    {/* Status Select Badge */}
                    <td>
                      <select
                        value={lead.status || 'new'}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          padding: '5px 10px',
                          borderRadius: '8px',
                          border: '1px solid',
                          cursor: 'pointer',
                          background: lead.status === 'new' ? '#ecfdf5' : lead.status === 'contacted' ? '#eff6ff' : lead.status === 'qualified' ? '#fef3c7' : '#f1f5f9',
                          borderColor: lead.status === 'new' ? '#a7f3d0' : lead.status === 'contacted' ? '#bfdbfe' : lead.status === 'qualified' ? '#fde68a' : '#cbd5e1',
                          color: lead.status === 'new' ? '#059669' : lead.status === 'contacted' ? '#2563eb' : lead.status === 'qualified' ? '#d97706' : '#64748b'
                        }}
                      >
                        <option value="new">🟢 New</option>
                        <option value="contacted">🔵 Contacted</option>
                        <option value="qualified">🟡 Qualified</option>
                        <option value="closed">⚪ Closed</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(lead.id, lead.name)}
                        className={styles.saasIconActionBtn}
                        style={{ color: '#ef4444' }}
                        title="Delete Lead"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

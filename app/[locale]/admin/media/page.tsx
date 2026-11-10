"use client";

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import styles from '../page.module.css';
import mStyles from './media.module.css';
import { 
  UploadCloud, Image as ImageIcon, Search, Copy, Check, 
  Trash2, ExternalLink, Download, RefreshCw, Eye, X, 
  ChevronRight, HardDrive, Cloud, FileImage, AlertCircle, 
  CheckCircle2, LayoutGrid, List, Plus
} from 'lucide-react';

interface MediaFile {
  id: string;
  name: string;
  url: string;
  size: number;
  created_at: string;
  type: string;
  source: 'cloud' | 'local';
}

interface MediaStats {
  cloudCount: number;
  localCount: number;
  totalBytes: number;
  totalFormatted: string;
}

export default function MediaGalleryPage() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [stats, setStats] = useState<MediaStats>({
    cloudCount: 0,
    localCount: 0,
    totalBytes: 0,
    totalFormatted: '0 MB'
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgressText, setUploadProgressText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'cloud' | 'local'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchMedia = async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);

    try {
      const res = await fetch('/api/admin/media');
      const data: any = await res.json();
      if (data.success && Array.isArray(data.files)) {
        setFiles(data.files);
        if (data.stats) setStats(data.stats);
      } else {
        showToast(data.error || 'Failed to load media assets', 'error');
      }
    } catch (err: any) {
      console.error('Fetch media error:', err);
      showToast('Error connecting to media service', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleCopyUrl = (url: string, id: string) => {
    const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(id);
    showToast('Image URL copied to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleUploadFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    setUploading(true);
    const total = fileList.length;
    let successful = 0;

    for (let i = 0; i < total; i++) {
      const file = fileList[i];
      setUploadProgressText(`Uploading ${i + 1} of ${total}: ${file.name}...`);

      try {
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: formData
        });
        const data: any = await res.json();
        if (data.success) {
          successful++;
        } else {
          console.error(`Failed uploading ${file.name}:`, data.error);
        }
      } catch (err) {
        console.error(`Error uploading ${file.name}:`, err);
      }
    }

    setUploading(false);
    setUploadProgressText('');
    showToast(`Successfully uploaded ${successful} of ${total} files to Supabase CDN!`, 'success');
    fetchMedia(true);
  };

  const handleDeleteFile = async (file: MediaFile) => {
    if (!confirm(`Are you sure you want to delete "${file.name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/media?name=${encodeURIComponent(file.name)}&source=${file.source}`, {
        method: 'DELETE'
      });
      const data: any = await res.json();
      if (data.success) {
        showToast(`Asset "${file.name}" deleted successfully.`, 'success');
        if (selectedFile?.id === file.id) setSelectedFile(null);
        setFiles(prev => prev.filter(f => f.id !== file.id));
        fetchMedia(true);
      } else {
        showToast(data.error || 'Failed to delete file.', 'error');
      }
    } catch (err) {
      showToast('Network error while deleting file.', 'error');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 KB';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Filtered list
  const filteredFiles = useMemo(() => {
    return files.filter(f => {
      // Search query
      if (searchQuery && !f.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Source filter
      if (sourceFilter !== 'all' && f.source !== sourceFilter) {
        return false;
      }
      // Type filter
      if (typeFilter !== 'all') {
        const ext = f.name.split('.').pop()?.toLowerCase();
        if (typeFilter === 'jpg' && ext !== 'jpg' && ext !== 'jpeg') return false;
        if (typeFilter !== 'jpg' && ext !== typeFilter) return false;
      }
      return true;
    });
  }, [files, searchQuery, sourceFilter, typeFilter]);

  return (
    <div className={mStyles.container}>
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          zIndex: 10000,
          padding: '14px 20px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: toast.type === 'success' ? '#ecfdf5' : '#fef2f2',
          border: `1px solid ${toast.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
          color: toast.type === 'success' ? '#065f46' : '#991b1b',
          fontSize: '0.9rem',
          fontWeight: 600,
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className={styles.saasBreadcrumb}>
        <Link href="/admin" className={styles.saasBreadcrumbLink}>Dashboard</Link>
        <ChevronRight size={14} />
        <span style={{ color: '#0f172a', fontWeight: 600 }}>Media Library</span>
      </div>

      {/* Page Header */}
      <div className={styles.saasPageHeader}>
        <div className={styles.saasHeaderTitleWrap}>
          <div className={styles.saasHeaderIconBox} style={{ background: '#f5f3ff', color: '#6d28d9' }}>
            <UploadCloud size={24} />
          </div>
          <div>
            <h1 className={styles.saasHeading}>Media Library &amp; Gallery</h1>
            <p className={styles.saasSubheading}>
              Centralized storage across Supabase Cloud CDN and local project assets. Upload, preview, and copy links.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            type="button" 
            className={styles.saasPrimaryBtn}
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Plus size={18} />
            <span>Upload New Images</span>
          </button>

          <button 
            type="button"
            className={styles.saasMoreBtn}
            onClick={() => fetchMedia(true)}
            title="Refresh Media Gallery"
          >
            <RefreshCw size={18} className={refreshing ? styles.spin : ''} />
          </button>
        </div>
      </div>

      {/* Hidden Multi-File Input */}
      <input 
        type="file" 
        multiple 
        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/avif,image/gif"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={e => handleUploadFiles(e.target.files)}
      />

      {/* Storage Overview Stat Cards */}
      <div className={mStyles.statsRow}>
        <div className={mStyles.statCard}>
          <div className={mStyles.statIconBox} style={{ background: '#e0e7ff', color: '#4338ca' }}>
            <FileImage size={24} />
          </div>
          <div>
            <div className={mStyles.statValue}>{files.length}</div>
            <div className={mStyles.statLabel}>Total Media Assets</div>
          </div>
        </div>

        <div className={mStyles.statCard}>
          <div className={mStyles.statIconBox} style={{ background: '#ede9fe', color: '#7c3aed' }}>
            <Cloud size={24} />
          </div>
          <div>
            <div className={mStyles.statValue}>{stats.cloudCount}</div>
            <div className={mStyles.statLabel}>Supabase Cloud CDN</div>
          </div>
        </div>

        <div className={mStyles.statCard}>
          <div className={mStyles.statIconBox} style={{ background: '#f1f5f9', color: '#475569' }}>
            <HardDrive size={24} />
          </div>
          <div>
            <div className={mStyles.statValue}>{stats.localCount}</div>
            <div className={mStyles.statLabel}>Local Static Assets</div>
          </div>
        </div>

        <div className={mStyles.statCard}>
          <div className={mStyles.statIconBox} style={{ background: '#ecfdf5', color: '#059669' }}>
            <HardDrive size={24} />
          </div>
          <div>
            <div className={mStyles.statValue}>{stats.totalFormatted}</div>
            <div className={mStyles.statLabel}>Storage Footprint</div>
          </div>
        </div>
      </div>

      {/* Drag & Drop Upload Card */}
      <div 
        className={`${mStyles.dropzoneCard} ${isDragging ? mStyles.dropzoneDragging : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={e => {
          e.preventDefault();
          setIsDragging(false);
          handleUploadFiles(e.dataTransfer.files);
        }}
      >
        <div className={mStyles.dropzoneIconCircle}>
          <UploadCloud size={30} />
        </div>
        <h3 className={mStyles.dropzoneTitle}>
          {isDragging ? 'Drop images here to upload!' : 'Click to Upload or Drag & Drop Images'}
        </h3>
        <p className={mStyles.dropzoneSub}>
          PNG, JPG, WebP, SVG, AVIF, or GIF up to 20MB. Assets are automatically optimized and uploaded directly to Supabase Cloud CDN.
        </p>

        {uploading && (
          <div className={mStyles.uploadProgressRow}>
            <RefreshCw className={styles.spin} size={18} />
            <span>{uploadProgressText || 'Uploading media files...'}</span>
          </div>
        )}
      </div>

      {/* Toolbar & Filters */}
      <div className={mStyles.toolbarCard}>
        <div className={mStyles.searchWrap}>
          <Search size={16} color="#64748b" />
          <input 
            type="text"
            className={mStyles.searchInput}
            placeholder="Search assets by filename..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              type="button" 
              onClick={() => setSearchQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className={mStyles.filterGroup}>
          <select 
            className={mStyles.filterSelect}
            value={sourceFilter}
            onChange={e => setSourceFilter(e.target.value as any)}
          >
            <option value="all">All Storage Sources</option>
            <option value="cloud">Cloud CDN Only</option>
            <option value="local">Local Assets Only</option>
          </select>

          <select 
            className={mStyles.filterSelect}
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
          >
            <option value="all">All File Formats</option>
            <option value="png">PNG Images</option>
            <option value="jpg">JPG / JPEG</option>
            <option value="webp">WebP Images</option>
            <option value="svg">SVG Vectors</option>
            <option value="avif">AVIF Images</option>
          </select>

          {/* Grid vs List toggle */}
          <button 
            type="button"
            className={`${mStyles.viewToggleBtn} ${viewMode === 'grid' ? mStyles.viewToggleActive : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid View"
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            type="button"
            className={`${mStyles.viewToggleBtn} ${viewMode === 'list' ? mStyles.viewToggleActive : ''}`}
            onClick={() => setViewMode('list')}
            title="List View"
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <RefreshCw className={styles.spin} size={28} style={{ color: '#6366f1', margin: '0 auto 16px' }} />
          <p style={{ color: '#64748b', fontWeight: 600 }}>Loading media assets from Cloud CDN &amp; workspace...</p>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div style={{
          textAlign: 'center', 
          padding: '60px 20px', 
          background: '#ffffff', 
          border: '1px solid #e2e8f0', 
          borderRadius: '20px'
        }}>
          <ImageIcon size={48} style={{ color: '#cbd5e1', margin: '0 auto 16px' }} />
          <h3 style={{ fontSize: '1.2rem', color: '#0f172a', marginBottom: '8px' }}>No media assets found</h3>
          <p style={{ color: '#64748b', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto 20px' }}>
            {searchQuery ? `No images matching "${searchQuery}". Try adjusting your filters.` : 'You haven’t uploaded any media yet.'}
          </p>
          <button 
            type="button" 
            className={styles.saasPrimaryBtn}
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud size={16} />
            <span>Upload Your First Image</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* ── Grid View ── */
        <div className={mStyles.mediaGrid}>
          {filteredFiles.map(file => {
            const ext = file.name.split('.').pop()?.toUpperCase() || 'IMG';
            const isCopied = copiedId === file.id;

            return (
              <div key={file.id} className={mStyles.mediaCard}>
                <div 
                  className={mStyles.thumbnailWrap}
                  onClick={() => setSelectedFile(file)}
                >
                  <img 
                    src={file.url} 
                    alt={file.name} 
                    className={mStyles.thumbnailImg}
                    loading="lazy"
                    onError={(e: any) => {
                      e.target.src = '/assets/images/services-bg.png';
                    }}
                  />

                  {/* Hover Quick Action Buttons */}
                  <div className={mStyles.cardHoverOverlay}>
                    <button 
                      type="button"
                      className={mStyles.overlayBtn}
                      title="Copy Public URL"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyUrl(file.url, file.id);
                      }}
                    >
                      {isCopied ? <Check size={16} color="#059669" /> : <Copy size={16} />}
                    </button>

                    <button 
                      type="button"
                      className={mStyles.overlayBtn}
                      title="Quick Preview"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFile(file);
                      }}
                    >
                      <Eye size={16} />
                    </button>

                    <a 
                      href={file.url}
                      download={file.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={mStyles.overlayBtn}
                      title="Download Asset"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Download size={16} />
                    </a>

                    <button 
                      type="button"
                      className={`${mStyles.overlayBtn} ${mStyles.overlayBtnDelete}`}
                      title="Delete Asset"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteFile(file);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className={mStyles.cardBody}>
                  <div className={mStyles.fileName} title={file.name}>
                    {file.name}
                  </div>

                  <div className={mStyles.fileMetaRow}>
                    <span>{formatFileSize(file.size)}</span>
                    <span className={file.source === 'cloud' ? mStyles.sourceBadgeCloud : mStyles.sourceBadgeLocal}>
                      {file.source === 'cloud' ? 'Cloud CDN' : ext}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* ── List / Table View ── */
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', marginBottom: '40px' }}>
          <table className={styles.saasTable}>
            <thead>
              <tr>
                <th style={{ width: '60px' }}>Preview</th>
                <th>Asset Filename</th>
                <th>Source</th>
                <th>File Size</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map(file => (
                <tr key={file.id}>
                  <td>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', background: '#f1f5f9', cursor: 'pointer' }} onClick={() => setSelectedFile(file)}>
                      <img src={file.url} alt={file.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: '#0f172a', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={file.name}>
                      {file.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      {file.url}
                    </div>
                  </td>
                  <td>
                    <span className={file.source === 'cloud' ? mStyles.sourceBadgeCloud : mStyles.sourceBadgeLocal}>
                      {file.source === 'cloud' ? 'Cloud CDN' : 'Local Asset'}
                    </span>
                  </td>
                  <td style={{ color: '#475569', fontWeight: 600, fontSize: '0.85rem' }}>
                    {formatFileSize(file.size)}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        type="button" 
                        className={styles.saasMoreBtn}
                        title="Copy Public URL"
                        onClick={() => handleCopyUrl(file.url, file.id)}
                      >
                        {copiedId === file.id ? <Check size={14} color="#059669" /> : <Copy size={14} />}
                      </button>
                      <button 
                        type="button" 
                        className={styles.saasMoreBtn}
                        title="Preview"
                        onClick={() => setSelectedFile(file)}
                      >
                        <Eye size={14} />
                      </button>
                      <button 
                        type="button" 
                        className={styles.saasMoreBtn}
                        style={{ color: '#ef4444' }}
                        title="Delete Asset"
                        onClick={() => handleDeleteFile(file)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Modal Lightbox & Details ── */}
      {selectedFile && (
        <div className={mStyles.modalBackdrop} onClick={() => setSelectedFile(null)}>
          <div className={mStyles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={mStyles.modalHeader}>
              <h3 className={mStyles.modalTitle}>{selectedFile.name}</h3>
              <button 
                type="button" 
                className={mStyles.modalCloseBtn}
                onClick={() => setSelectedFile(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className={mStyles.modalBody}>
              <div className={mStyles.modalImageFrame}>
                <img src={selectedFile.url} alt={selectedFile.name} className={mStyles.modalImg} />
              </div>

              <div className={mStyles.modalDetails}>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                    Direct Public URL
                  </label>
                  <div className={mStyles.urlInputRow} style={{ marginTop: '6px' }}>
                    <input 
                      type="text" 
                      readOnly 
                      value={selectedFile.url.startsWith('http') ? selectedFile.url : `${typeof window !== 'undefined' ? window.location.origin : ''}${selectedFile.url}`}
                      className={mStyles.urlInputField}
                    />
                    <button 
                      type="button" 
                      className={styles.saasPrimaryBtn}
                      style={{ padding: '0 14px' }}
                      onClick={() => handleCopyUrl(selectedFile.url, 'modal')}
                    >
                      {copiedId === 'modal' ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copiedId === 'modal' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>File Size</div>
                    <div style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 700 }}>{formatFileSize(selectedFile.size)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Storage Location</div>
                    <div style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 700, textTransform: 'capitalize' }}>{selectedFile.source} Storage</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>File Type</div>
                    <div style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 700 }}>{selectedFile.type || 'image'}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Date Added</div>
                    <div style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: 700 }}>
                      {new Date(selectedFile.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <a 
                    href={selectedFile.url}
                    download={selectedFile.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.saasPrimaryBtn}
                    style={{ flex: 1, textDecoration: 'none', justifyContent: 'center' }}
                  >
                    <Download size={16} />
                    <span>Download Original</span>
                  </a>

                  <button 
                    type="button"
                    style={{ 
                      padding: '10px 16px', 
                      borderRadius: '10px', 
                      border: '1px solid #fecaca', 
                      background: '#fef2f2', 
                      color: '#dc2626', 
                      fontWeight: 700, 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                    onClick={() => handleDeleteFile(selectedFile)}
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

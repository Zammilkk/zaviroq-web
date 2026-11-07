"use client";

import { useState, useRef } from 'react';
import { 
  UploadCloud, Image as ImageIcon, X, Check, 
  AlertCircle, RefreshCw, Link as LinkIcon, ExternalLink 
} from 'lucide-react';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
  placeholder?: string;
}

export default function ImageUploadField({
  label,
  value,
  onChange,
  helperText,
  placeholder = "/assets/images/..."
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isUrlMode, setIsUrlMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = (await res.json()) as { success?: boolean; url?: string; error?: string };
      if (data.success && data.url) {
        onChange(data.url);
      } else {
        setErrorMsg(data.error || 'Failed to upload image.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Network error while uploading.');
    } finally {
      setUploading(false);
      // Reset input value so same file can be re-uploaded if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClear = () => {
    onChange('');
    setErrorMsg('');
  };

  return (
    <div style={{ marginBottom: '16px', width: '100%' }}>
      {/* Label & Mode Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <label style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
          {label}
        </label>
        
        <button
          type="button"
          onClick={() => setIsUrlMode(!isUrlMode)}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#6366f1',
            fontSize: '0.75rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          {isUrlMode ? (
            <>
              <UploadCloud size={12} />
              <span>Switch to Device Upload</span>
            </>
          ) : (
            <>
              <LinkIcon size={12} />
              <span>Enter URL / Custom Path</span>
            </>
          )}
        </button>
      </div>

      {/* Hidden Native File Input */}
      <input 
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/avif,image/gif"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* Upload Zone / Preview Card */}
      <div style={{
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '14px',
        padding: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        
        {/* Live Preview if Value Exists */}
        {value ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              {/* Thumbnail */}
              <img 
                src={value} 
                alt="Uploaded preview" 
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%2394a3b8" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
                }}
              />
            </div>

            <div style={{ flex: 1, minWidth: '180px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a', wordBreak: 'break-all' }}>
                {value}
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    color: '#0f172a',
                    padding: '5px 12px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <RefreshCw size={12} className={uploading ? 'animate-spin' : ''} />
                  <span>{uploading ? 'Uploading...' : 'Replace from Device'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  style={{
                    background: '#fee2e2',
                    border: '1px solid #fecaca',
                    color: '#b91c1c',
                    padding: '5px 10px',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <X size={12} />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State: Direct Click to Upload */
          <div 
            onClick={() => {
              if (!isUrlMode) fileInputRef.current?.click();
            }}
            style={{
              border: '2px dashed #cbd5e1',
              borderRadius: '10px',
              padding: '20px 16px',
              textAlign: 'center',
              cursor: isUrlMode ? 'default' : 'pointer',
              background: '#ffffff',
              transition: 'border-color 0.2s',
            }}
          >
            {uploading ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={24} color="#6366f1" style={{ animation: 'spin 1s linear infinite' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#6366f1' }}>
                  Uploading image from your device...
                </span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <UploadCloud size={28} color="#6366f1" />
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                  Click to Upload from Device
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  Supports PNG, JPG, WebP, SVG, AVIF up to 20MB
                </div>
              </div>
            )}
          </div>
        )}

        {/* Text Input Option for URL or Direct Path */}
        {isUrlMode && (
          <div style={{ marginTop: '4px' }}>
            <input 
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              style={{
                width: '100%',
                padding: '10px 14px',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                fontSize: '0.85rem',
                color: '#0f172a',
                background: '#ffffff',
                boxSizing: 'border-box'
              }}
            />
          </div>
        )}

        {/* Error Feedback */}
        {errorMsg && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            color: '#b91c1c',
            fontSize: '0.78rem',
            fontWeight: 600
          }}>
            <AlertCircle size={14} />
            <span>{errorMsg}</span>
          </div>
        )}

      </div>

      {helperText && (
        <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
          {helperText}
        </div>
      )}
    </div>
  );
}

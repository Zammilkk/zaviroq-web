"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  FileEdit, Plus, Trash2, Search, ExternalLink, 
  Check, Star, Calendar, Clock, Layers, Sparkles, 
  Tag, User, Image as ImageIcon, Save, X, RefreshCw
} from 'lucide-react';
import ImageUploadField from '../components/ImageUploadField';
import type { BlogPost, BlogSection, BlogBullet } from '@/lib/blogData';
import styles from './adminBlog.module.css';

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Editor Modal State
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/blog');
      const data = (await res.json()) as any;
      if (data.success && Array.isArray(data.posts)) {
        setPosts(data.posts);
      }
    } catch (e) {
      console.error('Failed to load blog posts:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('action') === 'new') {
        handleOpenNewPost();
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];

  const filteredPosts = posts.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOpenNewPost = () => {
    const newPost: BlogPost = {
      id: `post-${Date.now()}`,
      slug: '',
      title: '',
      excerpt: '',
      category: 'Digital Marketing',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '6 min read',
      author: 'Muzammil Zammil',
      authorRole: 'Founder & Digital Strategist at Zaviroq',
      authorAvatar: '/assets/images/zaviroq-founder.png',
      authorBio: 'Muzammil is a digital marketing expert with over 5 years of experience in SEO, performance marketing, and business growth strategies. He helps brands build a strong and profitable online presence.',
      image: '/assets/images/digital-marketing-laptop-3d.png',
      featured: false,
      tags: ['SEO', 'Digital Marketing', 'Business Growth'],
      lead: '',
      sections: [
        {
          id: 'section-1',
          heading: 'Why This Strategy Matters in 2026',
          content: ['Write your first detailed section paragraph here.'],
        }
      ],
      content: ['Write your summary here.']
    };
    setEditingPost(newPost);
    setIsEditing(true);
  };

  const handleOpenEditPost = (post: BlogPost) => {
    setEditingPost(JSON.parse(JSON.stringify(post)));
    setIsEditing(true);
  };

  const handleDeletePost = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/blog?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = (await res.json()) as any;
      if (data.success) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
        showToast('Article deleted successfully.');
      } else {
        alert(data.error || 'Failed to delete article.');
      }
    } catch (e) {
      alert('Error deleting article.');
    }
  };

  const handleToggleFeatured = async (post: BlogPost) => {
    const updated = { ...post, featured: !post.featured };
    try {
      const res = await fetch('/api/admin/blog', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      const data = (await res.json()) as any;
      if (data.success) {
        setPosts((prev) => 
          prev.map((p) => {
            if (updated.featured) {
              return { ...p, featured: p.id === post.id };
            }
            return p.id === post.id ? updated : p;
          })
        );
        showToast(updated.featured ? `"${post.title}" set as Featured.` : 'Article unfeatured.');
      }
    } catch (e) {
      alert('Failed to update featured state.');
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    if (!editingPost.title.trim()) {
      alert('Title is required');
      return;
    }

    // Auto slug if empty
    let cleanSlug = editingPost.slug.trim();
    if (!cleanSlug) {
      cleanSlug = editingPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    const payload = {
      ...editingPost,
      slug: cleanSlug,
      lead: editingPost.lead || editingPost.excerpt,
    };

    setIsSaving(true);
    try {
      const isNew = !posts.some((p) => p.id === payload.id);
      const res = await fetch('/api/admin/blog', {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as any;
      if (data.success) {
        await fetchPosts();
        setIsEditing(false);
        setEditingPost(null);
        showToast(isNew ? 'New article created successfully!' : 'Article updated successfully!');
      } else {
        alert(data.error || 'Failed to save article.');
      }
    } catch (err) {
      alert('Error saving article.');
    } finally {
      setIsSaving(false);
    }
  };

  // Section helpers
  const handleAddSection = () => {
    if (!editingPost) return;
    const newSection: BlogSection = {
      id: `section-${Date.now()}`,
      heading: 'New Section Heading',
      content: ['Write paragraph content here.'],
    };
    setEditingPost({
      ...editingPost,
      sections: [...(editingPost.sections || []), newSection],
    });
  };

  const handleRemoveSection = (index: number) => {
    if (!editingPost || !editingPost.sections) return;
    const next = [...editingPost.sections];
    next.splice(index, 1);
    setEditingPost({ ...editingPost, sections: next });
  };

  const handleSectionHeadingChange = (index: number, val: string) => {
    if (!editingPost || !editingPost.sections) return;
    const next = [...editingPost.sections];
    next[index].heading = val;
    next[index].id = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `section-${index}`;
    setEditingPost({ ...editingPost, sections: next });
  };

  const handleSectionContentChange = (index: number, val: string) => {
    if (!editingPost || !editingPost.sections) return;
    const next = [...editingPost.sections];
    next[index].content = val.split('\n\n').filter((p) => p.trim());
    setEditingPost({ ...editingPost, sections: next });
  };

  const handleSectionQuoteChange = (index: number, val: string) => {
    if (!editingPost || !editingPost.sections) return;
    const next = [...editingPost.sections];
    next[index].quote = val;
    setEditingPost({ ...editingPost, sections: next });
  };

  return (
    <div className={styles.container}>
      {/* Toast */}
      {toastMessage && (
        <div className={styles.toastSuccess}>
          <Check size={18} color="#10B981" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP HEADER */}
      <div className={styles.topHeader}>
        <div className={styles.headerTitleCol}>
          <h1>Blog &amp; Article Manager</h1>
          <p>Create, update, and manage all editorial content, sections, quotes, and metadata across your site.</p>
        </div>
        <div className={styles.headerActionRow}>
          <Link href="/blog" target="_blank" className={styles.viewLiveBtn}>
            <span>View Live Blog</span>
            <ExternalLink size={15} />
          </Link>
          <button type="button" onClick={handleOpenNewPost} className={styles.createPostBtn}>
            <Plus size={18} />
            <span>Write New Article</span>
          </button>
        </div>
      </div>

      {/* METRICS ROW */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIconBox}><FileEdit size={24} /></div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>Total Articles</span>
            <span className={styles.kpiValue}>{posts.length}</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIconBox}><Star size={24} /></div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>Featured Article</span>
            <span className={styles.kpiValue}>
              {posts.find((p) => p.featured)?.title.slice(0, 20) || 'None'}...
            </span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIconBox}><Layers size={24} /></div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>Categories</span>
            <span className={styles.kpiValue}>{categories.length - 1}</span>
          </div>
        </div>

        <div className={styles.kpiCard}>
          <div className={styles.kpiIconBox}><Sparkles size={24} /></div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>Active Width</span>
            <span className={styles.kpiValue}>1600 px (Ultra)</span>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className={styles.toolbarRow}>
        <div className={styles.searchWrap}>
          <Search size={18} color="#94a3b8" />
          <input
            type="text"
            placeholder="Search articles by title, slug, or excerpt..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className={styles.categorySelect}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>Category: {cat}</option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <div className={styles.tableCard}>
        {loading ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#64748b' }}>
            <RefreshCw size={28} className="animate-spin" style={{ margin: '0 auto 12px' }} />
            <p>Loading blog catalog...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#64748b' }}>
            <p>No articles found matching criteria.</p>
          </div>
        ) : (
          <table className={styles.postsTable}>
            <thead>
              <tr>
                <th>Article</th>
                <th>Category</th>
                <th>Publish Date</th>
                <th>Read Time</th>
                <th>Featured</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <div className={styles.postTitleCell}>
                      <div className={styles.tableThumbnail}>
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="54px"
                          className={styles.tableThumbImg}
                        />
                      </div>
                      <div className={styles.tableTitleInfo}>
                        <span className={styles.tablePostTitle}>{post.title}</span>
                        <span className={styles.tablePostSlug}>/blog/{post.slug}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.categoryBadge}>{post.category}</span>
                  </td>
                  <td>{post.date}</td>
                  <td>{post.readTime}</td>
                  <td>
                    {post.featured ? (
                      <button 
                        type="button" 
                        onClick={() => handleToggleFeatured(post)}
                        className={styles.featuredBadge}
                        title="Click to unfeature"
                      >
                        <Star size={13} fill="#854d0e" />
                        <span>Featured</span>
                      </button>
                    ) : (
                      <button 
                        type="button" 
                        onClick={() => handleToggleFeatured(post)}
                        className={styles.notFeaturedBtn}
                        title="Click to set as Hero Featured Article"
                      >
                        Set Featured
                      </button>
                    )}
                  </td>
                  <td>
                    <div className={styles.actionCell} style={{ justifyContent: 'flex-end' }}>
                      <Link 
                        href={`/blog/${post.slug}`} 
                        target="_blank" 
                        className={styles.viewActionBtn} 
                        title="View live page"
                      >
                        <ExternalLink size={15} />
                      </Link>
                      <button 
                        type="button" 
                        onClick={() => handleOpenEditPost(post)} 
                        className={styles.editActionBtn} 
                        title="Edit article"
                      >
                        <FileEdit size={15} />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => handleDeletePost(post.id, post.title)} 
                        className={styles.deleteActionBtn} 
                        title="Delete article"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* DRAWER / EDIT MODAL */}
      {isEditing && editingPost && (
        <div className={styles.editorOverlay} onClick={() => setIsEditing(false)}>
          <div className={styles.editorDrawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <h2>{posts.some((p) => p.id === editingPost.id) ? 'Edit Article' : 'Write New Article'}</h2>
              <button type="button" onClick={() => setIsEditing(false)} className={styles.drawerCloseBtn}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePost} className={styles.drawerBody}>
              {/* Basic Details */}
              <div className={styles.formGroup}>
                <label>Article Title *</label>
                <input
                  type="text"
                  required
                  value={editingPost.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    const slug = editingPost.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                    setEditingPost({ ...editingPost, title, slug });
                  }}
                  placeholder="e.g. How SEO Can Grow Your Business in 2026"
                />
              </div>

              <div className={styles.formGrid2}>
                <div className={styles.formGroup}>
                  <label>URL Slug (/blog/...)</label>
                  <input
                    type="text"
                    required
                    value={editingPost.slug}
                    onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    placeholder="e.g. how-seo-can-grow-your-business-in-2026"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Category</label>
                  <input
                    type="text"
                    required
                    value={editingPost.category}
                    onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                    placeholder="e.g. Digital Marketing, Web Development, SEO"
                  />
                </div>
              </div>

              <div className={styles.formGrid2}>
                <div className={styles.formGroup}>
                  <label>Publish Date</label>
                  <input
                    type="text"
                    value={editingPost.date}
                    onChange={(e) => setEditingPost({ ...editingPost, date: e.target.value })}
                    placeholder="e.g. Nov 20, 2026"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Read Time</label>
                  <input
                    type="text"
                    value={editingPost.readTime}
                    onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                    placeholder="e.g. 6 min read"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={editingPost.featured || false}
                    onChange={(e) => setEditingPost({ ...editingPost, featured: e.target.checked })}
                  />
                  <span>Hero Featured Article (Appears as main 2-column showcase on listing page)</span>
                </label>
              </div>

              {/* Cover Image */}
              <div className={styles.formGroup}>
                <ImageUploadField
                  label="Featured Cover Image"
                  value={editingPost.image}
                  onChange={(url) => setEditingPost({ ...editingPost, image: url })}
                  placeholder="/assets/images/digital-marketing-laptop-3d.png"
                  helperText="Upload or enter URL for high-res preview image."
                />
              </div>

              {/* Excerpt and Lead */}
              <div className={styles.formGroup}>
                <label>Card Excerpt (Short preview text for grid cards)</label>
                <textarea
                  rows={2}
                  value={editingPost.excerpt}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="Summary shown on the cards..."
                />
              </div>

              <div className={styles.formGroup}>
                <label>Article Lead Paragraph (Intro text shown in larger font at the top of detail page)</label>
                <textarea
                  rows={3}
                  value={editingPost.lead || ''}
                  onChange={(e) => setEditingPost({ ...editingPost, lead: e.target.value })}
                  placeholder="Compelling opening statement..."
                />
              </div>

              {/* Author Info */}
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '18px' }}>
                <h4 style={{ margin: '0 0 14px', fontSize: '1rem', fontWeight: 800 }}>Author Profile</h4>
                <div className={styles.formGrid2}>
                  <div className={styles.formGroup}>
                    <label>Author Name</label>
                    <input
                      type="text"
                      value={editingPost.author}
                      onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Author Role</label>
                    <input
                      type="text"
                      value={editingPost.authorRole || ''}
                      onChange={(e) => setEditingPost({ ...editingPost, authorRole: e.target.value })}
                      placeholder="e.g. Founder & Digital Strategist at Zaviroq"
                    />
                  </div>
                </div>

                <div className={styles.formGroup} style={{ marginTop: '12px' }}>
                  <ImageUploadField
                    label="Author Avatar Image"
                    value={editingPost.authorAvatar || ''}
                    onChange={(url) => setEditingPost({ ...editingPost, authorAvatar: url })}
                    placeholder="/assets/images/zaviroq-founder.png"
                  />
                </div>

                <div className={styles.formGroup} style={{ marginTop: '12px' }}>
                  <label>Author Bio</label>
                  <textarea
                    rows={2}
                    value={editingPost.authorBio || ''}
                    onChange={(e) => setEditingPost({ ...editingPost, authorBio: e.target.value })}
                  />
                </div>
              </div>

              {/* Structured Sections Builder */}
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '18px' }}>
                <div className={styles.sectionHeaderRow}>
                  <div>
                    <h4 style={{ margin: '0', fontSize: '1rem', fontWeight: 800 }}>Article Sections &amp; Headings</h4>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Each section powers the Table of Contents automatically.</span>
                  </div>
                  <button type="button" onClick={handleAddSection} className={styles.addSectionBtn}>
                    <Plus size={16} />
                    <span>Add Section</span>
                  </button>
                </div>

                <div className={styles.sectionsContainer} style={{ marginTop: '16px' }}>
                  {(editingPost.sections || []).map((sec, idx) => (
                    <div key={sec.id || idx} className={styles.sectionCard}>
                      <div className={styles.sectionTop}>
                        <span>Section {idx + 1}</span>
                        <button 
                          type="button" 
                          onClick={() => handleRemoveSection(idx)}
                          className={styles.removeSectionBtn}
                        >
                          Remove
                        </button>
                      </div>

                      <div className={styles.formGroup}>
                        <label>Section Heading</label>
                        <input
                          type="text"
                          value={sec.heading}
                          onChange={(e) => handleSectionHeadingChange(idx, e.target.value)}
                          placeholder="e.g. Key SEO Strategies to Focus On"
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label>Paragraphs (Separate paragraphs with blank lines)</label>
                        <textarea
                          rows={4}
                          value={(sec.content || []).join('\n\n')}
                          onChange={(e) => handleSectionContentChange(idx, e.target.value)}
                          placeholder="Write rich paragraph text here..."
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label>Optional Pull Quote / Blockquote</label>
                        <input
                          type="text"
                          value={sec.quote || ''}
                          onChange={(e) => handleSectionQuoteChange(idx, e.target.value)}
                          placeholder="Quote text that appears in highlighted quote box..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className={styles.formGroup} style={{ borderTop: '1px solid #e2e8f0', paddingTop: '18px' }}>
                <label>Article Tags (Comma-separated)</label>
                <input
                  type="text"
                  value={(editingPost.tags || []).join(', ')}
                  onChange={(e) => {
                    const tags = e.target.value.split(',').map((t) => t.trim()).filter(Boolean);
                    setEditingPost({ ...editingPost, tags });
                  }}
                  placeholder="e.g. SEO, Digital Marketing, Business Growth, Online Visibility"
                />
              </div>

              {/* Submit / Cancel footer */}
              <div className={styles.drawerFooter}>
                <button type="button" onClick={() => setIsEditing(false)} className={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" disabled={isSaving} className={styles.savePostBtn}>
                  <Save size={16} />
                  <span>{isSaving ? 'Saving...' : 'Save Article Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { Plus, Trash2 } from 'lucide-react';
import styles from '../page.module.css';
import type { ServiceExtras, PricingPlan, CaseStudy } from '@/lib/serviceExtras';

/**
 * Admin tab: pricing plans, client results, industries and areas served.
 * Every block is optional; the public page shows a block only once it has content.
 */
export default function ServiceExtrasEditor({
  data,
  onChange,
}: {
  data: any;
  onChange: (next: any) => void;
}) {
  const extras = data as ServiceExtras;
  const pricing = extras.pricing || {};
  const plans = pricing.plans || [];
  const cases = extras.caseStudies || [];

  const setPricing = (patch: Partial<NonNullable<ServiceExtras['pricing']>>) =>
    onChange({ ...data, pricing: { ...pricing, ...patch } });
  const setPlan = (i: number, patch: Partial<PricingPlan>) => {
    const next = [...plans];
    next[i] = { ...next[i], ...patch };
    setPricing({ plans: next });
  };
  const setCase = (i: number, patch: Partial<CaseStudy>) => {
    const next = [...cases];
    next[i] = { ...next[i], ...patch };
    onChange({ ...data, caseStudies: next });
  };

  const industriesText = (extras.industries || [])
    .map((i) => (i.desc ? `${i.name} | ${i.desc}` : i.name))
    .join('\n');
  const areasText = (extras.areasServed?.areas || []).join('\n');

  const card: React.CSSProperties = { background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' };
  const sectionHead: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
  const sectionTitle: React.CSSProperties = { fontSize: '0.86rem', fontWeight: 800, color: '#1e293b' };
  const tag: React.CSSProperties = { fontSize: '0.76rem', fontWeight: 800, color: '#6938ef' };
  const grid2: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' };
  const addBtn: React.CSSProperties = { padding: '5px 12px', fontSize: '0.78rem' };
  const delBtn: React.CSSProperties = { width: '26px', height: '26px', color: '#ef4444' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #edf2f7' }}>
        <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569' }}>
          These sections appear on the page <strong>only when filled in</strong>. Use real prices, real client results and the
          areas you actually serve. Made-up numbers can get the site penalized by Google.
        </p>
      </div>

      {/* ── Pricing ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={sectionHead}>
          <span style={sectionTitle}>💰 Pricing plans ({plans.length})</span>
          <button
            type="button"
            className={styles.btnSecondaryGlass}
            style={addBtn}
            onClick={() => setPricing({ plans: [...plans, { name: '', price: '', period: '/month', features: [] }] })}
          >
            <Plus size={13} />
            <span>Add Plan</span>
          </button>
        </div>

        <div style={grid2}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Section heading (optional)</label>
            <input
              type="text"
              className={styles.textInput}
              placeholder="Default: “[Service] Pricing in Mangalore”"
              value={pricing.heading || ''}
              onChange={(e) => setPricing({ heading: e.target.value })}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Intro line (optional)</label>
            <input
              type="text"
              className={styles.textInput}
              placeholder="e.g. Monthly plans, no long-term contract."
              value={pricing.intro || ''}
              onChange={(e) => setPricing({ intro: e.target.value })}
            />
          </div>
        </div>

        {plans.map((plan, i) => (
          <div key={i} style={card}>
            <div style={sectionHead}>
              <span style={tag}>Plan #{i + 1}</span>
              <button
                type="button"
                className={styles.saasIconActionBtn}
                style={delBtn}
                aria-label={`Remove plan ${i + 1}`}
                onClick={() => setPricing({ plans: plans.filter((_, j) => j !== i) })}
              >
                <Trash2 size={13} />
              </button>
            </div>
            <div style={grid2}>
              <input type="text" className={styles.textInput} placeholder="Plan name, e.g. Local SEO Starter" value={plan.name || ''} onChange={(e) => setPlan(i, { name: e.target.value })} />
              <input type="text" className={styles.textInput} placeholder="Price, e.g. ₹12,000 or From ₹8,000" value={plan.price || ''} onChange={(e) => setPlan(i, { price: e.target.value })} />
              <input type="text" className={styles.textInput} placeholder="Period, e.g. /month or one-time" value={plan.period || ''} onChange={(e) => setPlan(i, { period: e.target.value })} />
            </div>
            <textarea
              rows={4}
              className={styles.textArea}
              placeholder={'What’s included, one item per line\ne.g. Google Business Profile optimisation\n10 target keywords\nMonthly ranking report'}
              value={(plan.features || []).join('\n')}
              onChange={(e) => setPlan(i, { features: e.target.value.split('\n') })}
            />
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#475569' }}>
              <input type="checkbox" checked={!!plan.highlight} onChange={(e) => setPlan(i, { highlight: e.target.checked })} />
              Mark as “Most popular”
            </label>
          </div>
        ))}

        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>Note under the plans (optional)</label>
          <input
            type="text"
            className={styles.textInput}
            placeholder="e.g. Prices exclude GST. Custom quotes available for larger projects."
            value={pricing.note || ''}
            onChange={(e) => setPricing({ note: e.target.value })}
          />
        </div>
      </div>

      {/* ── Client results ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={sectionHead}>
          <span style={sectionTitle}>🏆 Client results ({cases.length})</span>
          <button
            type="button"
            className={styles.btnSecondaryGlass}
            style={addBtn}
            onClick={() => onChange({ ...data, caseStudies: [...cases, { title: '', industry: '', result: '', desc: '' }] })}
          >
            <Plus size={13} />
            <span>Add Result</span>
          </button>
        </div>
        {cases.map((c, i) => (
          <div key={i} style={card}>
            <div style={sectionHead}>
              <span style={tag}>Result #{i + 1}</span>
              <button
                type="button"
                className={styles.saasIconActionBtn}
                style={delBtn}
                aria-label={`Remove result ${i + 1}`}
                onClick={() => onChange({ ...data, caseStudies: cases.filter((_, j) => j !== i) })}
              >
                <Trash2 size={13} />
              </button>
            </div>
            <div style={grid2}>
              <input type="text" className={styles.textInput} placeholder="Headline result, e.g. 3x more calls in 4 months" value={c.result || ''} onChange={(e) => setCase(i, { result: e.target.value })} />
              <input type="text" className={styles.textInput} placeholder="Client / project, e.g. Dental clinic in Kadri" value={c.title || ''} onChange={(e) => setCase(i, { title: e.target.value })} />
              <input type="text" className={styles.textInput} placeholder="Industry, e.g. Healthcare" value={c.industry || ''} onChange={(e) => setCase(i, { industry: e.target.value })} />
              <input type="text" className={styles.textInput} placeholder="Link (optional), e.g. /portfolio" value={c.link || ''} onChange={(e) => setCase(i, { link: e.target.value })} />
            </div>
            <textarea
              rows={2}
              className={styles.textArea}
              placeholder="What you did, in one or two sentences"
              value={c.desc || ''}
              onChange={(e) => setCase(i, { desc: e.target.value })}
            />
          </div>
        ))}
      </div>

      {/* ── Industries ── */}
      <div className={styles.inputGroup}>
        <label className={styles.inputLabel}>🏢 Industries you serve, one per line: Name | short description</label>
        <textarea
          rows={5}
          className={styles.textArea}
          placeholder={'Hotels & resorts | More direct bookings from Google\nClinics & hospitals | Patients finding you on Google Maps'}
          value={industriesText}
          onChange={(e) =>
            onChange({
              ...data,
              industries: e.target.value.split('\n').map((line) => {
                const [name, ...rest] = line.split('|');
                return { name: (name || '').trim(), desc: rest.join('|').trim() };
              }),
            })
          }
        />
      </div>

      {/* ── Areas served ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>📍 Areas served: intro line (optional)</label>
          <input
            type="text"
            className={styles.textInput}
            placeholder="e.g. We work with businesses across Dakshina Kannada and Udupi."
            value={extras.areasServed?.intro || ''}
            onChange={(e) => onChange({ ...data, areasServed: { ...(extras.areasServed || {}), intro: e.target.value } })}
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>Areas, one per line</label>
          <textarea
            rows={5}
            className={styles.textArea}
            placeholder={'Konaje\nDeralakatte\nUllal\nSurathkal\nUdupi'}
            value={areasText}
            onChange={(e) => onChange({ ...data, areasServed: { ...(extras.areasServed || {}), areas: e.target.value.split('\n') } })}
          />
        </div>
      </div>
    </div>
  );
}

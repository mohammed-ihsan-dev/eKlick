import React, { useState } from 'react';
import { Award, ExternalLink, Calendar, CheckCircle2, ShieldCheck, Search } from 'lucide-react';
import { SCHOLARSHIPS } from '../data/mockData';

export default function ScholarshipsView() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Kerala Govt Scholarships',
    'Central Government Scholarships',
    'Minority Scholarships',
    'SC/ST Scholarships',
    'OBC Scholarships',
    'Girls Scholarships',
    'Engineering Scholarships',
    'Medical Scholarships',
    'University Scholarships'
  ];

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 24px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 36px' }}>
        <span className="badge badge-forest" style={{ marginBottom: '8px' }}>Verified Financial Aid Directory</span>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>Kerala & National Scholarship Hub</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
          Explore state government, central, minority, and university scholarship schemes with direct portal application links.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '32px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.84rem',
              fontWeight: 600,
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              background: selectedCategory === cat ? 'var(--forest-green-light)' : '#FFFFFF',
              color: selectedCategory === cat ? 'var(--forest-green)' : 'var(--text-secondary)',
              borderColor: selectedCategory === cat ? 'var(--forest-green)' : 'var(--border-color)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Public Scholarship Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {SCHOLARSHIPS.map((sch) => (
          <div key={sch.id} className="ek-card" style={{ padding: '28px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="badge badge-forest">{sch.category}</span>
                <span className="badge badge-official"><ShieldCheck size={11} /> Verified Scheme</span>
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>{sch.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>🏛️ {sch.offeredBy}</p>

              <div style={{ background: 'var(--bg-main)', padding: '16px', borderRadius: '10px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.86rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Financial Benefit:</span>
                  <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--forest-green)' }}>{sch.amount}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Eligibility Criteria:</span>
                  <p style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{sch.eligibility}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Application Last Date:</span>
                  <p style={{ fontWeight: 700, color: 'var(--error)' }}>{sch.deadline}</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', paddingTop: '14px', borderTop: '1px solid var(--border-color)' }}>
              <a href={sch.officialPortal} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                Official Site <ExternalLink size={13} />
              </a>
              <a href={sch.officialPortal} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                Apply Link <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

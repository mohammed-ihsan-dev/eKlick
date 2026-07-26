import React, { useState } from 'react';
import { 
  Award, 
  Search, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  FileCheck, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { SCHOLARSHIPS_DATA } from '../data/mockData';

export default function ScholarshipFinder({ setActiveView }) {
  const [incomeFilter, setIncomeFilter] = useState('150000');
  const [marksFilter, setMarksFilter] = useState('85');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedScholarship, setSelectedScholarship] = useState(null);

  const categories = ['All', 'State Merit', 'State Council', 'Science & Tech', 'Minority Welfare', 'Social Support'];

  const filteredScholarships = SCHOLARSHIPS_DATA.filter(s => {
    return categoryFilter === 'All' || s.category === categoryFilter;
  });

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>
          Zero Missed Aid
        </span>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '14px' }}>
          Kerala Scholarship Match Engine
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Discover verified state government (DCE, KSHEC, KSCSTE) and central scholarships worth up to ₹60,000 per year.
        </p>
      </div>

      {/* Interactive Match Calculator Form */}
      <div className="ek-card" style={{ padding: '28px', background: '#FFFFFF', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles color="var(--primary-emerald)" size={20} />
          Calculate Your Exact Eligibility Match
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Family Annual Income (₹)
            </label>
            <select
              value={incomeFilter}
              onChange={(e) => setIncomeFilter(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '0.9rem' }}
            >
              <option value="100000">Below ₹1,00,000 / yr (BPL)</option>
              <option value="150000">₹1,00,000 – ₹1,50,000 / yr</option>
              <option value="250000">₹1,50,000 – ₹2,50,000 / yr</option>
              <option value="500000">Above ₹2,50,000 / yr</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Plus Two / Degree Marks (%): {marksFilter}%
            </label>
            <input
              type="range"
              min="50"
              max="100"
              value={marksFilter}
              onChange={(e) => setMarksFilter(e.target.value)}
              style={{ width: '100%', accentColor: 'var(--primary-emerald)', marginTop: '8px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '0.9rem' }}
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ padding: '14px', borderRadius: '10px', background: 'var(--primary-emerald-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-emerald)', fontSize: '0.9rem', fontWeight: 600 }}>
            <CheckCircle2 size={18} />
            Found 4 eligible state scholarships matching your criteria
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-emerald)' }}>
            Potential Financial Aid: ₹42,000 / yr
          </span>
        </div>
      </div>

      {/* Scholarship Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {filteredScholarships.map((sch) => (
          <div key={sch.id} className="ek-card" style={{ padding: '28px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span className="badge badge-emerald">{sch.category}</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-emerald)', background: 'var(--primary-emerald-light)', padding: '4px 10px', borderRadius: '99px' }}>
                  {sch.matchScore}% Match
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{sch.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                🏛️ {sch.offeredBy}
              </p>

              <div style={{ background: 'var(--bg-hover)', padding: '16px', borderRadius: '12px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Grant Amount:</span>
                  <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary-emerald)' }}>{sch.amount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Application Deadline:</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--danger)' }}>{sch.deadline}</span>
                </div>
              </div>

              <div>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>Required Documents:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {sch.documentsNeeded.map((doc, idx) => (
                    <span key={idx} style={{ fontSize: '0.72rem', padding: '3px 8px', background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                      ✓ {doc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setSelectedScholarship(sch)}
                className="btn btn-primary btn-sm" 
                style={{ flex: 1 }}
              >
                Apply Guidance <ChevronRight size={14} />
              </button>
              
              <button 
                onClick={() => setActiveView('ai-chat')}
                className="btn btn-ai btn-sm"
              >
                AI Draft Help
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Application Guidance Modal */}
      {selectedScholarship && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(27, 36, 48, 0.6)',
          backdropFilter: 'blur(8px)',
          zIndex: 1200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div className="ek-card" style={{ maxWidth: '540px', width: '100%', padding: '32px', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.2rem' }}>{selectedScholarship.title}</h3>
              <button onClick={() => setSelectedScholarship(null)} className="btn btn-ghost btn-sm">✕</button>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Follow these official steps to complete your online portal submission before <strong>{selectedScholarship.deadline}</strong>.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              <div style={{ padding: '12px', background: 'var(--bg-hover)', borderRadius: '10px', fontSize: '0.85rem' }}>
                1. Obtain Income Certificate from Village Officer (Issued after April 2026).
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-hover)', borderRadius: '10px', fontSize: '0.85rem' }}>
                2. Login to DCE Govt Kerala portal using SSLC Registration number.
              </div>
              <div style={{ padding: '12px', background: 'var(--bg-hover)', borderRadius: '10px', fontSize: '0.85rem' }}>
                3. Print registration receipt and submit to College Scholarship Officer desk.
              </div>
            </div>

            <button onClick={() => setSelectedScholarship(null)} className="btn btn-primary" style={{ width: '100%' }}>
              Got It
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

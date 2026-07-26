import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, GraduationCap, Award, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { INSTITUTIONS, COMPETITIVE_EXAMS, SCHOLARSHIPS, LATEST_OFFICIAL_UPDATES } from '../data/mockData';

export default function SearchModal({ isOpen, onClose, setActiveTab }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const instMatches = INSTITUTIONS.filter(i => 
    i.name.toLowerCase().includes(query.toLowerCase()) || 
    i.shortName.toLowerCase().includes(query.toLowerCase())
  );

  const examMatches = COMPETITIVE_EXAMS.filter(e =>
    e.name.toLowerCase().includes(query.toLowerCase())
  );

  const scholarshipMatches = SCHOLARSHIPS.filter(s =>
    s.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(34, 40, 49, 0.65)',
      backdropFilter: 'blur(4px)',
      zIndex: 2500,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '80px',
      paddingLeft: '20px',
      paddingRight: '20px'
    }}>
      <div className="ek-card" style={{
        maxWidth: '660px',
        width: '100%',
        padding: '0',
        background: '#FFFFFF',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
        borderRadius: '14px'
      }}>
        
        {/* Search Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
          <Search size={20} color="var(--forest-green)" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search KTU, Calicut Uni, KEAM, NEET, PSC, scholarships, hall tickets..."
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem', background: 'transparent' }}
          />
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Results Container */}
        <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Universities Matches */}
          {instMatches.length > 0 && (
            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Universities</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {instMatches.map((inst) => (
                  <div
                    key={inst.id}
                    onClick={() => {
                      onClose();
                      setActiveTab('universities');
                    }}
                    style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--bg-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <BookOpen size={16} color="var(--forest-green)" />
                      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{inst.name}</span>
                    </div>
                    <span className="badge badge-forest" style={{ fontSize: '0.66rem' }}>{inst.shortName}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exams Matches */}
          {examMatches.length > 0 && (
            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Competitive Exams</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {examMatches.map((exam) => (
                  <div
                    key={exam.id}
                    onClick={() => {
                      onClose();
                      setActiveTab('exams');
                    }}
                    style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--bg-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <GraduationCap size={16} color="var(--copper)" />
                      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{exam.name}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{exam.frequency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Scholarships Matches */}
          {scholarshipMatches.length > 0 && (
            <div>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Scholarships</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {scholarshipMatches.map((sch) => (
                  <div
                    key={sch.id}
                    onClick={() => {
                      onClose();
                      setActiveTab('scholarships');
                    }}
                    style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--bg-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Award size={16} color="var(--forest-green)" />
                      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{sch.title}</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--forest-green)' }}>{sch.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        <div style={{ padding: '10px 20px', background: 'var(--bg-hover)', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          <span>Press ESC to dismiss</span>
          <span>eKlick Academic Search Engine</span>
        </div>

      </div>
    </div>
  );
}

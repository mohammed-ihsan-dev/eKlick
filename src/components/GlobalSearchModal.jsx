import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, Award, Bot, FileText, ArrowRight } from 'lucide-react';
import { KERALA_INSTITUTIONS, SCHOLARSHIPS_DATA } from '../data/mockData';

export default function GlobalSearchModal({ isOpen, onClose, setActiveView }) {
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

  const matchesInst = KERALA_INSTITUTIONS.filter(i => 
    i.name.toLowerCase().includes(query.toLowerCase()) || 
    i.shortName.toLowerCase().includes(query.toLowerCase())
  );

  const matchesSch = SCHOLARSHIPS_DATA.filter(s =>
    s.title.toLowerCase().includes(query.toLowerCase()) ||
    s.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(27, 36, 48, 0.65)',
      backdropFilter: 'blur(8px)',
      zIndex: 2500,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '80px',
      paddingLeft: '20px',
      paddingRight: '20px'
    }}>
      <div className="ek-card" style={{
        maxWidth: '640px',
        width: '100%',
        padding: '0',
        background: '#FFFFFF',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
        borderRadius: '16px'
      }}>
        
        {/* Search Bar Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '18px 24px', borderBottom: '1px solid var(--border-color)' }}>
          <Search size={20} color="var(--primary-emerald)" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search KTU modules, Calicut syllabi, DCE scholarships, PSC..."
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1.05rem', background: 'transparent' }}
          />
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Search Results Container */}
        <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Quick AI Trigger Chip */}
          <div 
            onClick={() => {
              onClose();
              setActiveView('ai-chat');
            }}
            style={{ padding: '12px 16px', borderRadius: '12px', background: 'var(--royal-violet-light)', border: '1px solid rgba(124,92,255,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--royal-violet)', fontSize: '0.9rem', fontWeight: 600 }}>
              <Bot size={18} /> Ask eKlick AI Tutor: "{query || 'Syllabus Help'}"
            </div>
            <ArrowRight size={16} color="var(--royal-violet)" />
          </div>

          {/* Universities & Boards */}
          {matchesInst.length > 0 && (
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>Universities & Exam Boards</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {matchesInst.map((inst) => (
                  <div
                    key={inst.id}
                    onClick={() => {
                      onClose();
                      setActiveView('universities');
                    }}
                    style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--bg-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <BookOpen size={16} color="var(--primary-emerald)" />
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{inst.name}</span>
                    </div>
                    <span className="badge badge-emerald" style={{ fontSize: '0.68rem' }}>{inst.shortName}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Scholarships */}
          {matchesSch.length > 0 && (
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>State Scholarships</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {matchesSch.map((sch) => (
                  <div
                    key={sch.id}
                    onClick={() => {
                      onClose();
                      setActiveView('scholarships');
                    }}
                    style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--bg-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Award size={16} color="var(--deep-teal)" />
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{sch.title}</span>
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-emerald)' }}>{sch.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        <div style={{ padding: '12px 24px', background: 'var(--bg-hover)', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>Press ESC or click outside to dismiss</span>
          <span>eKlick Search Engine 2026</span>
        </div>

      </div>
    </div>
  );
}

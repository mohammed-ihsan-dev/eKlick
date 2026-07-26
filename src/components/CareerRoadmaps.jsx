import React, { useState } from 'react';
import { 
  Compass, 
  Briefcase, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ChevronRight,
  TrendingUp,
  Building,
  GraduationCap
} from 'lucide-react';

export default function CareerRoadmaps({ setActiveView }) {
  const [selectedTrack, setSelectedTrack] = useState('btech');

  const tracks = [
    { id: 'btech', title: 'B.Tech IT & Software Placement', category: 'Engineering', steps: ['Data Structures & Algorithms', 'Full Stack Project', 'Mock Technical Interviews', 'Campus Placement Prep'] },
    { id: 'psc', title: 'Kerala PSC Officer (LDC / Degree)', category: 'Govt Career', steps: ['General Knowledge & Kerala History', 'Quantitative Aptitude & Mental Ability', 'English & Malayalam Grammar', 'Previous Year Mock Tests'] },
    { id: 'abroad', title: 'Higher Studies Overseas & GATE', category: 'Post Grad', steps: ['GRE / IELTS Language Prep', 'Statement of Purpose (SOP)', 'University Shortlisting', 'Scholarship Funding'] },
    { id: 'nursing', title: 'B.Sc Nursing & Healthcare Track', category: 'Medical', steps: ['Clinical Practical Rotations', 'DHA / HAAD / NCLEX Prep', 'State Nursing Council Registration', 'Hospital Placement'] }
  ];

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>
          Industry & Govt Placement Ready
        </span>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '14px' }}>
          Kerala Student Career Roadmaps
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Clear, step-by-step career pathways customized for engineering, degree, nursing, and Kerala PSC aspirants.
        </p>
      </div>

      {/* Track Selector Pills */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
        {tracks.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedTrack(t.id)}
            style={{
              padding: '12px 20px',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              border: '1px solid var(--border-color)',
              background: selectedTrack === t.id ? 'var(--primary-emerald-light)' : '#FFFFFF',
              color: selectedTrack === t.id ? 'var(--primary-emerald)' : 'var(--text-primary)',
              borderColor: selectedTrack === t.id ? 'var(--primary-emerald)' : 'var(--border-color)'
            }}
          >
            {t.title}
          </button>
        ))}
      </div>

      {/* Selected Track Deep Dive Card */}
      {tracks.filter(t => t.id === selectedTrack).map((activeTrack) => (
        <div key={activeTrack.id} className="ek-card" style={{ padding: '40px', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>{activeTrack.category}</span>
              <h2 style={{ fontSize: '1.8rem' }}>{activeTrack.title} Roadmap</h2>
            </div>
            <button onClick={() => setActiveView('ai-chat')} className="btn btn-ai">
              <Sparkles size={16} /> Tailor With AI
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginTop: '32px' }}>
            {activeTrack.steps.map((step, idx) => (
              <div key={idx} style={{ padding: '24px', borderRadius: '14px', background: 'var(--bg-hover)', border: '1px solid var(--border-color)', position: 'relative' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary-emerald)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', marginBottom: '14px' }}>
                  {idx + 1}
                </div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{step}</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Interactive practice modules & AI feedback available in eKlick Student OS.
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

    </div>
  );
}

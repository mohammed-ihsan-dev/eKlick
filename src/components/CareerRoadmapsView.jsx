import React, { useState } from 'react';
import { Search, Compass, ExternalLink, CheckCircle2, BookOpen, GraduationCap, ChevronRight, X } from 'lucide-react';
import { CAREER_ROADMAPS } from '../data/mockData';

export default function CareerRoadmapsView() {
  const [careerQuery, setCareerQuery] = useState('');
  const [selectedRoadmap, setSelectedRoadmap] = useState(CAREER_ROADMAPS[0]);

  const careerChips = [
    'Doctor', 'Engineer', 'Software Engineer', 'Web Developer', 'UI UX Designer', 
    'Lawyer', 'Teacher', 'Architect', 'Data Scientist', 'Cyber Security', 
    'Cloud Engineer', 'AI Engineer', 'Digital Marketing', 'Graphic Designer'
  ];

  const filteredRoadmaps = CAREER_ROADMAPS.filter(r => 
    r.title.toLowerCase().includes(careerQuery.toLowerCase()) ||
    r.stream.toLowerCase().includes(careerQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 24px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 32px' }}>
        <span className="badge badge-forest" style={{ marginBottom: '8px' }}>Searchable Knowledge Library</span>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>Kerala Student Career Roadmaps</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
          Concise, structured career pathways summarizing eligibility, colleges, entrance exams, and fee ranges.
        </p>
      </div>

      {/* Top Large Search Bar */}
      <div style={{ maxWidth: '680px', margin: '0 auto 20px', position: 'relative' }}>
        <div className="ek-card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: '2px solid var(--forest-green)' }}>
          <Search size={20} color="var(--forest-green)" />
          <input
            type="text"
            value={careerQuery}
            onChange={(e) => setCareerQuery(e.target.value)}
            placeholder="Search Career e.g. Doctor, Software Engineer, UI UX Designer..."
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem', background: 'transparent' }}
          />
          {careerQuery && (
            <button onClick={() => setCareerQuery('')} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
              <X size={18} color="var(--text-muted)" />
            </button>
          )}
        </div>
      </div>

      {/* Search Suggestion Chips */}
      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {careerChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => setCareerQuery(chip)}
            style={{
              padding: '4px 12px',
              borderRadius: '99px',
              fontSize: '0.78rem',
              border: '1px solid var(--border-color)',
              background: '#FFFFFF',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Knowledge Library Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {filteredRoadmaps.map((item) => (
          <div 
            key={item.id}
            onClick={() => setSelectedRoadmap(item)}
            className="ek-card" 
            style={{ 
              padding: '24px', 
              background: '#FFFFFF', 
              cursor: 'pointer',
              border: selectedRoadmap?.id === item.id ? '2px solid var(--forest-green)' : '1px solid var(--border-color)'
            }}
          >
            <span className="badge badge-forest" style={{ marginBottom: '8px' }}>{item.stream}</span>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>{item.title}</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>⏱️ Duration: {item.duration}</p>

            <div style={{ background: 'var(--bg-main)', padding: '12px', borderRadius: '8px', fontSize: '0.82rem', marginBottom: '14px' }}>
              <p><strong>Entrance Exams:</strong> {item.entranceExams.join(', ')}</p>
              <p style={{ marginTop: '4px' }}><strong>Expected Salary:</strong> {item.expectedSalary}</p>
            </div>

            <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
              View Full Knowledge Roadmap
            </button>
          </div>
        ))}
      </div>

      {/* Selected Roadmap Knowledge Detail Section */}
      {selectedRoadmap && (
        <div className="ek-card" style={{ padding: '36px', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div>
              <span className="badge badge-forest" style={{ marginBottom: '4px' }}>{selectedRoadmap.stream} Knowledge Roadmap</span>
              <h2 style={{ fontSize: '1.8rem' }}>{selectedRoadmap.title}</h2>
            </div>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--forest-green)' }}>
              Course Duration: {selectedRoadmap.duration}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <div style={{ background: 'var(--bg-main)', padding: '20px', borderRadius: '12px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Eligibility & Required Education</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{selectedRoadmap.eligibility}</p>
            </div>

            <div style={{ background: 'var(--bg-main)', padding: '20px', borderRadius: '12px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Mandatory Entrance Exams</h4>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {selectedRoadmap.entranceExams.map((e, idx) => (
                  <span key={idx} className="badge badge-copper">{e}</span>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--bg-main)', padding: '20px', borderRadius: '12px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Top Government Colleges</h4>
              <ul style={{ paddingLeft: '18px', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                {selectedRoadmap.govtColleges.map((c, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>{c}</li>
                ))}
              </ul>
            </div>

            <div style={{ background: 'var(--bg-main)', padding: '20px', borderRadius: '12px' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Fee Range & Salary Prospects</h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '6px' }}><strong>Fee:</strong> {selectedRoadmap.feeRange}</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--forest-green)', fontWeight: 700 }}><strong>Avg Salary:</strong> {selectedRoadmap.expectedSalary}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

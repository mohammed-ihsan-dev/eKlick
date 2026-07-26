import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  Calculator, 
  FileText, 
  GraduationCap, 
  Sparkles,
  Filter
} from 'lucide-react';
import { KERALA_INSTITUTIONS } from '../data/mockData';

export default function UniversityExplorer({ setActiveView }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // CGPA Calculator State
  const [credits, setCredits] = useState([
    { subject: 'Signals & Systems', credit: 4, gradePoint: 9.0 },
    { subject: 'Database Management', credit: 4, gradePoint: 8.5 },
    { subject: 'Operating Systems', credit: 3, gradePoint: 9.0 },
    { subject: 'OS Lab', credit: 1, gradePoint: 10.0 }
  ]);

  const categories = ['All', 'Engineering & Tech', 'Arts, Science & Commerce', 'Government Competitive Exams', 'Medical & Dental Entrances'];

  const filteredInstitutions = KERALA_INSTITUTIONS.filter(inst => {
    const matchesCat = selectedCategory === 'All' || inst.category.includes(selectedCategory);
    const matchesSearch = inst.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inst.shortName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalCredits = credits.reduce((sum, c) => sum + Number(c.credit), 0);
  const totalWeightedGrades = credits.reduce((sum, c) => sum + (Number(c.credit) * Number(c.gradePoint)), 0);
  const calculatedCGPA = totalCredits > 0 ? (totalWeightedGrades / totalCredits).toFixed(2) : '0.00';

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      
      {/* Header Banner */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>
          Official Academic Syllabi & Papers
        </span>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '14px' }}>
          Kerala Universities & Syllabus Hub
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Access 100% verified syllabi, past question paper archives, and official regulations for KTU, Calicut University, IGNOU, and Kerala PSC.
        </p>
      </div>

      {/* Filter & Search Controls */}
      <div className="ek-card" style={{ padding: '20px', marginBottom: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', background: '#FFFFFF' }}>
        
        {/* Search Bar */}
        <div style={{ position: 'relative', flex: 1, minWidth: '280px' }}>
          <Search size={18} color="var(--primary-emerald)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search KTU, Calicut University, IGNOU, PSC..."
            style={{
              width: '100%',
              padding: '10px 14px 10px 42px',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              outline: 'none',
              fontSize: '0.92rem'
            }}
          />
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                border: '1px solid var(--border-color)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                background: selectedCategory === cat ? 'var(--primary-emerald-light)' : 'var(--bg-surface)',
                color: selectedCategory === cat ? 'var(--primary-emerald)' : 'var(--text-secondary)',
                borderColor: selectedCategory === cat ? 'var(--primary-emerald)' : 'var(--border-color)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Institution Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '60px' }}>
        {filteredInstitutions.map((inst) => (
          <div key={inst.id} className="ek-card" style={{ padding: '24px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: inst.badgeColor === 'emerald' ? 'var(--primary-emerald-light)' : 'var(--deep-teal-light)',
                  color: inst.badgeColor === 'emerald' ? 'var(--primary-emerald)' : 'var(--deep-teal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1rem',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {inst.logoText}
                </div>
                <span className={`badge ${inst.badgeColor === 'emerald' ? 'badge-emerald' : 'badge-teal'}`}>
                  {inst.type}
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>{inst.name}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                📍 {inst.location} • {inst.studentsCount}
              </p>

              <div style={{ marginBottom: '20px' }}>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>Popular Schemes & Courses:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {inst.popularCourses.map((c, i) => (
                    <span key={i} style={{ fontSize: '0.72rem', padding: '3px 8px', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => setActiveView('ai-chat')}
                className="btn btn-secondary btn-sm" 
                style={{ flex: 1 }}
              >
                <FileText size={14} color="var(--primary-emerald)" />
                Get PyQs
              </button>

              <a 
                href={inst.officialUrl} 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Portal <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* INTERACTIVE SGPA / CGPA CALCULATOR TOOL */}
      <div className="ek-card" style={{ padding: '32px', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--primary-emerald-light)', color: 'var(--primary-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Calculator size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem' }}>KTU & Calicut SGPA / CGPA Calculator</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Calculates exact semester grade point average based on 10-point scale</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px' }} className="calc-grid">
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {credits.map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={item.subject}
                    onChange={(e) => {
                      const copy = [...credits];
                      copy[index].subject = e.target.value;
                      setCredits(copy);
                    }}
                    placeholder="Subject Name"
                    style={{ flex: 2, padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
                  />
                  <input
                    type="number"
                    value={item.credit}
                    onChange={(e) => {
                      const copy = [...credits];
                      copy[index].credit = e.target.value;
                      setCredits(copy);
                    }}
                    placeholder="Credits"
                    style={{ width: '80px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
                  />
                  <input
                    type="number"
                    step="0.5"
                    value={item.gradePoint}
                    onChange={(e) => {
                      const copy = [...credits];
                      copy[index].gradePoint = e.target.value;
                      setCredits(copy);
                    }}
                    placeholder="Grade (e.g. 9.0)"
                    style={{ width: '100px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
                  />
                </div>
              ))}
            </div>

            <button 
              onClick={() => setCredits([...credits, { subject: 'New Elective', credit: 3, gradePoint: 8.0 }])}
              className="btn btn-secondary btn-sm"
            >
              + Add Subject Row
            </button>
          </div>

          <div style={{ background: 'var(--bg-hover)', padding: '24px', borderRadius: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Calculated Semester SGPA</p>
            <p style={{ fontSize: '3.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary-emerald)' }}>
              {calculatedCGPA}
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }}>
              First Class With Distinction Equivalent
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

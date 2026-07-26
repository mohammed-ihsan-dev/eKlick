import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  Award, 
  Compass, 
  ExternalLink, 
  ShieldCheck,
  FileText, 
  GraduationCap, 
  Building2, 
  ArrowRight, 
  Clock, 
  ChevronRight
} from 'lucide-react';
import { 
  INSTITUTIONS, 
  LATEST_OFFICIAL_UPDATES, 
  COMPETITIVE_EXAMS, 
  CAREER_ROADMAPS, 
  SCHOLARSHIPS 
} from '../data/mockData';

export default function HomePage({ setActiveTab, onOpenSearch }) {
  const [heroQuery, setHeroQuery] = useState('');

  const exampleSearches = [
    'KTU Result', 
    'IGNOU Assignment', 
    'PSC Notification', 
    'KEAM Rank List', 
    'NEET Counselling', 
    'Hall Ticket', 
    'Scholarships', 
    'BCA Colleges'
  ];

  return (
    <div>

      {/* HERO SECTION: ACADEMIC SEARCH */}
      <section style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FCFCF9 100%)',
        borderBottom: '1px solid var(--border-color)',
        padding: '64px 24px 72px'
      }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto', textAlign: 'center' }}>
          
          <h1 style={{
            fontSize: 'clamp(2.3rem, 4.5vw, 3.6rem)',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '16px',
            color: 'var(--text-primary)'
          }}>
            Everything a Kerala Student Needs.<br />
            <span style={{ color: 'var(--forest-green)' }}>One Trusted Platform.</span>
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: '680px',
            margin: '0 auto 36px',
            lineHeight: 1.6
          }}>
            Search verified notifications, results, hall tickets, syllabi, question papers, scholarships, and career roadmaps for KTU, Calicut University, IGNOU, Kerala PSC, and NEET.
          </p>

          {/* Search Box */}
          <div style={{ maxWidth: '720px', margin: '0 auto 24px' }}>
            <div className="ek-card" style={{
              padding: '8px 12px 8px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: 'var(--shadow-md)',
              border: '2px solid var(--forest-green)'
            }}>
              <Search size={22} color="var(--forest-green)" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onOpenSearch(heroQuery)}
                placeholder="Search KTU result, PSC notification, KEAM allotment, DCE scholarship..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: '1.05rem',
                  color: 'var(--text-primary)',
                  background: 'transparent'
                }}
              />
              <button 
                onClick={() => onOpenSearch(heroQuery)} 
                className="btn btn-primary"
                style={{ padding: '10px 20px' }}
              >
                Search Portal
              </button>
            </div>
          </div>

          {/* Popular Searches */}
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Popular searches:</span>
            {exampleSearches.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setHeroQuery(chip);
                  onOpenSearch(chip);
                }}
                style={{
                  padding: '4px 12px',
                  borderRadius: '99px',
                  fontSize: '0.78rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                {chip}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 1: LATEST OFFICIAL UPDATES */}
      <section style={{ padding: '64px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="badge badge-forest" style={{ marginBottom: '6px' }}>Verified Official Feed</span>
            <h2 style={{ fontSize: '1.75rem' }}>Latest Official Updates</h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {LATEST_OFFICIAL_UPDATES.map((item) => (
            <div key={item.id} className="ek-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span className="badge badge-forest">{item.institution}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.date}</span>
                </div>
                <h3 style={{ fontSize: '1.05rem', lineHeight: 1.4, marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>
                  {item.summary}
                </p>
              </div>

              <div style={{ paddingTop: '14px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-official"><ShieldCheck size={12} /> Verified Link</span>
                <a href={item.officialLink} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--forest-green)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Official Portal <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: FEATURED UNIVERSITIES */}
      <section style={{ background: '#FFFFFF', padding: '64px 24px', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
            <span className="badge badge-copper" style={{ marginBottom: '6px' }}>University Directory</span>
            <h2 style={{ fontSize: '1.75rem' }}>Featured Kerala Universities</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {INSTITUTIONS.map((inst) => (
              <div 
                key={inst.id}
                onClick={() => setActiveTab('universities')}
                className="ek-card"
                style={{ padding: '24px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--forest-green-light)', color: 'var(--forest-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                    {inst.shortName.slice(0, 3)}
                  </div>
                  <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>{inst.category}</span>
                </div>

                <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{inst.name}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>📍 {inst.location}</p>
                <button className="btn btn-ghost btn-sm" style={{ padding: 0, color: 'var(--forest-green)' }}>
                  View University Landing Page <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPETITIVE EXAMS */}
      <section style={{ padding: '64px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="badge badge-forest" style={{ marginBottom: '6px' }}>Entrance & State Exams</span>
            <h2 style={{ fontSize: '1.75rem' }}>Competitive Exams</h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {COMPETITIVE_EXAMS.map((exam) => (
            <div key={exam.id} className="ek-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="badge badge-copper" style={{ marginBottom: '8px' }}>{exam.frequency}</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>{exam.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>🏛️ {exam.conductingBody}</p>

                <div style={{ background: 'var(--bg-main)', padding: '12px', borderRadius: '8px', fontSize: '0.84rem', marginBottom: '14px' }}>
                  <p><strong>Eligibility:</strong> {exam.quickFacts?.eligibility || (typeof exam.eligibility === 'string' ? exam.eligibility : exam.eligibility?.qualification)}</p>
                </div>
              </div>

              <a href={exam.officialWebsite} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                Official Site <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: SCHOLARSHIPS */}
      <section style={{ background: '#FFFFFF', padding: '64px 24px', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px' }}>
            <span className="badge badge-copper" style={{ marginBottom: '6px' }}>Financial Aid</span>
            <h2 style={{ fontSize: '1.75rem' }}>Kerala State & Central Scholarships</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {SCHOLARSHIPS.map((sch) => (
              <div key={sch.id} className="ek-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span className="badge badge-forest" style={{ marginBottom: '8px' }}>{sch.category}</span>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{sch.title}</h3>
                  <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--forest-green)', marginBottom: '8px' }}>{sch.amount}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Deadline: <strong style={{ color: 'var(--error)' }}>{sch.deadline}</strong></p>
                </div>

                <button onClick={() => setActiveTab('scholarships')} className="btn btn-secondary btn-sm" style={{ marginTop: '16px' }}>
                  View Eligibility Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CAREER ROADMAPS */}
      <section style={{ padding: '64px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 36px' }}>
          <span className="badge badge-forest" style={{ marginBottom: '6px' }}>Structured Guidance</span>
          <h2 style={{ fontSize: '1.75rem' }}>Career & Degree Knowledge Roadmaps</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {CAREER_ROADMAPS.map((road) => (
            <div key={road.id} className="ek-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="badge badge-forest" style={{ marginBottom: '8px' }}>{road.stream}</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>{road.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>⏱️ Duration: {road.duration}</p>
              </div>

              <button onClick={() => setActiveTab('career')} className="btn btn-secondary btn-sm">
                View Career Knowledge Roadmap
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#1B2028', color: '#9CA3AF', padding: '64px 24px 32px', borderTop: '1px solid #2D343F' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FFFFFF', marginBottom: '16px' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'var(--forest-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={20} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.35rem' }}>eKlick</span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '16px' }}>
              Kerala's central Digital Academic Workspace. We collect, organize, and verify official educational notifications.
            </p>
            <span className="badge badge-official"><ShieldCheck size={12} /> Verified Official Platform</span>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '0.92rem', marginBottom: '14px' }}>Universities</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
              <li><a href="#" onClick={() => setActiveTab('universities')}>APJ Abdul Kalam Tech Uni (KTU)</a></li>
              <li><a href="#" onClick={() => setActiveTab('universities')}>University of Calicut</a></li>
              <li><a href="#" onClick={() => setActiveTab('universities')}>IGNOU Kerala Regional</a></li>
              <li><a href="#" onClick={() => setActiveTab('universities')}>University of Kerala</a></li>
              <li><a href="#" onClick={() => setActiveTab('universities')}>MG University Kottayam</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '0.92rem', marginBottom: '14px' }}>Entrance Exams</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
              <li><a href="#" onClick={() => setActiveTab('exams')}>KEAM Engineering Allotment</a></li>
              <li><a href="#" onClick={() => setActiveTab('exams')}>NEET UG Medical Counselling</a></li>
              <li><a href="#" onClick={() => setActiveTab('exams')}>Kerala PSC LDC & Degree Level</a></li>
              <li><a href="#" onClick={() => setActiveTab('scholarships')}>DCE Suvarna Jubilee Scholarship</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '0.92rem', marginBottom: '14px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
              <li><a href="#" onClick={() => setActiveTab('career')}>Career Knowledge Library</a></li>
              <li><a href="#" onClick={() => setActiveTab('scholarships')}>Scholarship Hub</a></li>
              <li><a href="#" onClick={() => setActiveTab('universities')}>University Landing Pages</a></li>
            </ul>
          </div>

        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', paddingTop: '24px', borderTop: '1px solid #2D343F', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '0.8rem' }}>
          <p>© 2026 eKlick Academic Systems. All official announcements linked back to respective government & university portals.</p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Official Source Verification</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

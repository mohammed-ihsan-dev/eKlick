import React, { useState } from 'react';
import { 
  BookOpen, 
  ExternalLink, 
  FileText, 
  Download, 
  Calendar, 
  ShieldCheck, 
  Search, 
  ChevronRight,
  Building2,
  Users,
  GraduationCap,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  Globe,
  Share2,
  Lock
} from 'lucide-react';
import { INSTITUTIONS, LATEST_OFFICIAL_UPDATES, DOWNLOADS_ARCHIVE } from '../data/mockData';

export default function UniversitiesView({ setActiveTab, isLoggedIn, onOpenLoginModal }) {
  const [selectedInstId, setSelectedInstId] = useState('ktu');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const selectedInst = INSTITUTIONS.find(i => i.id === selectedInstId) || INSTITUTIONS[0];

  const universityFaqs = [
    { question: `How do I download official ${selectedInst.shortName} exam timetables?`, answer: `Official exam timetables are published on ${selectedInst.officialWebsite}. eKlick verifies and mirrors the notification link within 5 minutes of release.` },
    { question: `What is the credit scheme for 2026 admissions?`, answer: `${selectedInst.name} follows the ${selectedInst.syllabusScheme}. Credit distribution maps 160 credits across 8 semesters.` },
    { question: `How can I apply for revaluation of exam marks?`, answer: `Submit revaluation online via the official university portal within 15 days of result announcement.` }
  ];

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 24px' }}>
      
      {/* Header Selector Pills */}
      <div style={{ marginBottom: '24px' }}>
        <span className="badge badge-forest" style={{ marginBottom: '8px' }}>Kerala Academic Landing Pages</span>
        <h1 style={{ fontSize: '2.1rem', marginBottom: '8px' }}>University Information Hub</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Select a Kerala university to access its complete official landing page with admission details, circulars, and FAQs.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '32px' }}>
        {INSTITUTIONS.map((inst) => (
          <button
            key={inst.id}
            onClick={() => setSelectedInstId(inst.id)}
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              border: '1px solid var(--border-color)',
              background: selectedInstId === inst.id ? 'var(--forest-green-light)' : '#FFFFFF',
              color: selectedInstId === inst.id ? 'var(--forest-green)' : 'var(--text-secondary)',
              borderColor: selectedInstId === inst.id ? 'var(--forest-green)' : 'var(--border-color)'
            }}
          >
            {inst.shortName}
          </button>
        ))}
      </div>

      {/* DEDICATED UNIVERSITY LANDING PAGE CONTAINER */}
      <div className="ek-card" style={{ padding: '0', background: '#FFFFFF', overflow: 'hidden', marginBottom: '40px' }}>
        
        {/* University Hero Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #2F6B4F 0%, #24543E 100%)',
          color: '#FFFFFF',
          padding: '48px 36px',
          position: 'relative'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '14px',
                background: '#FFFFFF',
                color: 'var(--forest-green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.4rem',
                fontFamily: 'var(--font-heading)',
                boxShadow: 'var(--shadow-md)'
              }}>
                {selectedInst.shortName.slice(0, 3)}
              </div>
              <div>
                <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF', marginBottom: '6px' }}>
                  {selectedInst.category}
                </span>
                <h2 style={{ fontSize: '2rem', color: '#FFFFFF', marginBottom: '4px' }}>{selectedInst.name}</h2>
                <p style={{ color: 'rgba(255, 255, 255, 0.88)', fontSize: '0.95rem' }}>
                  📍 Headquarters: {selectedInst.location} • Established Year: {selectedInst.established}
                </p>
              </div>
            </div>

            <a 
              href={selectedInst.officialWebsite} 
              target="_blank" 
              rel="noreferrer"
              className="btn"
              style={{ background: '#FFFFFF', color: 'var(--forest-green)', fontWeight: 700 }}
            >
              Official Website <Globe size={15} />
            </a>
          </div>
        </div>

        {/* Factual Institutional Metrics Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '16px',
          padding: '24px 36px',
          background: 'var(--bg-main)',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Type</span>
            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{selectedInst.category}</p>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Affiliated Colleges</span>
            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>140+ Institutions</p>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Students</span>
            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{selectedInst.studentsCount}</p>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Faculties / Depts</span>
            <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>32 Faculties</p>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Academic Scheme</span>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--forest-green)' }}>{selectedInst.syllabusScheme}</p>
          </div>
        </div>

        {/* Page Content Body */}
        <div style={{ padding: '36px', display: 'flex', flexDirection: 'column', gap: '36px' }}>
          
          {/* Section: Overview & Admission Information */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px' }} className="split-view">
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>University Overview</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '20px' }}>
                {selectedInst.name} is a premier educational authority in Kerala. It regulates degree schemes, conducts semester examinations across affiliated colleges, and manages state outcome-based academic frameworks.
              </p>

              <h4 style={{ fontSize: '1rem', marginBottom: '8px' }}>Admission Information</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Admissions for undergraduate and postgraduate programs are conducted through Centralized Allotment Process (CAP) via the official admissions portal. Entrance test scores (KEAM, NEET, CUET) are applied where mandatory.
              </p>
            </div>

            <div style={{ background: 'var(--bg-hover)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '12px' }}>Popular Offered Courses</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {['B.Tech CS', 'B.Tech ECE', 'B.Sc Physics', 'B.Com Finance', 'BCA', 'M.Tech', 'MBA', 'Ph.D'].map((c, i) => (
                  <span key={i} style={{ fontSize: '0.78rem', padding: '4px 10px', background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '6px', fontWeight: 600 }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Latest Notifications & Circulars */}
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '14px' }}>Latest Official Notifications for {selectedInst.shortName}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {LATEST_OFFICIAL_UPDATES.map((item) => (
                <div key={item.id} style={{ padding: '14px 18px', borderRadius: '10px', background: 'var(--bg-main)', borderLeft: '3px solid var(--forest-green)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.date}</span>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '2px' }}>{item.title}</p>
                  </div>
                  <a href={item.officialLink} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    Official Notice <ExternalLink size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Frequently Asked Questions */}
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '14px' }}>Frequently Asked Questions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {universityFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} style={{ borderRadius: '10px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'none',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.95rem'
                      }}
                    >
                      {faq.question}
                      {isOpen ? <ChevronUp size={18} color="var(--forest-green)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 20px 16px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Nearby Colleges (Personalized Content Unlocked After Login) */}
          <div style={{ padding: '24px', borderRadius: '12px', background: isLoggedIn ? 'var(--forest-green-light)' : 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={18} color="var(--forest-green)" />
                <h4 style={{ fontSize: '1.05rem' }}>Nearby Affiliated Colleges & Study Centres</h4>
              </div>

              {!isLoggedIn && (
                <span className="badge badge-copper">
                  <Lock size={12} /> Login to Personalize Location
                </span>
              )}
            </div>

            {isLoggedIn ? (
              <div>
                <p style={{ fontSize: '0.88rem', color: 'var(--forest-green)', fontWeight: 600, marginBottom: '12px' }}>
                  📍 Displaying 3 nearest affiliated colleges to your registered Trivandrum location:
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', background: '#FFFFFF', fontSize: '0.84rem' }}>
                    <strong>College of Engineering Trivandrum</strong>
                    <p style={{ color: 'var(--text-secondary)' }}>Sreekaryam (4.2 km away)</p>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', background: '#FFFFFF', fontSize: '0.84rem' }}>
                    <strong>GEC Barton Hill</strong>
                    <p style={{ color: 'var(--text-secondary)' }}>Kunnukuzhy (6.8 km away)</p>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', background: '#FFFFFF', fontSize: '0.84rem' }}>
                    <strong>University College TVM</strong>
                    <p style={{ color: 'var(--text-secondary)' }}>Palayam (7.5 km away)</p>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Sign in with your student account to automatically match nearby colleges based on your district location.
                </p>
                <button onClick={() => onOpenLoginModal('login')} className="btn btn-primary btn-sm">
                  Sign In to View Nearby Colleges
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}

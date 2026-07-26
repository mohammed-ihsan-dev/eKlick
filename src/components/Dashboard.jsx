import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  GraduationCap, 
  Award, 
  Compass, 
  FolderCheck, 
  Download, 
  Bookmark, 
  Bell, 
  Settings, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Circle, 
  Clock, 
  FileText, 
  ShieldCheck, 
  MapPin,
  Calendar,
  Lock,
  ChevronRight
} from 'lucide-react';
import { 
  INSTITUTIONS, 
  LATEST_OFFICIAL_UPDATES, 
  COMPETITIVE_EXAMS, 
  SCHOLARSHIPS, 
  DOWNLOADS_ARCHIVE 
} from '../data/mockData';

export default function Dashboard({ onOpenSearch, user, isLoggedIn }) {
  const [workspaceSection, setWorkspaceSection] = useState('overview');

  // Interactive Saved Bookmarks State
  const [bookmarks, setBookmarks] = useState([
    { id: 1, title: 'KTU S4 Data Structures 2024 Scheme Syllabus', type: 'Syllabus', date: 'Saved yesterday' },
    { id: 2, title: 'DCE Suvarna Jubilee Scholarship Portal Guidance', type: 'Scholarship', date: 'Saved 3 days ago' },
    { id: 3, title: 'Kerala PSC LDC 2026 Prelims OMR Hall Ticket', type: 'Hall Ticket', date: 'Saved July 24' }
  ]);

  // Exam & Hall Ticket Tracker State
  const [trackedExams, setTrackedExams] = useState([
    { id: 1, name: 'KTU B.Tech S4 Regular Exam', status: 'Timetable Released', date: 'Aug 4, 2026', hallTicketStatus: 'Available July 29' },
    { id: 2, name: 'Kerala PSC LDC Prelims', status: 'Hall Ticket Ready', date: 'Aug 16, 2026', hallTicketStatus: 'Downloaded' },
    { id: 3, name: 'KEAM Engineering Allotment', status: 'Trial Seat Result Out', date: 'July 28, 2026', hallTicketStatus: 'Phase 1 Active' }
  ]);

  const sidebarNavItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'downloads', label: 'Downloads & Syllabi', icon: Download },
    { id: 'bookmarks', label: 'Saved Bookmarks', icon: Bookmark, badge: bookmarks.length },
    { id: 'notifications', label: 'Official Notifications Stream', icon: Bell, badge: '5 New' },
    { id: 'personalized-feed', label: 'Personalized University Feed', icon: BookOpen },
    { id: 'nearby-colleges', label: 'Nearby Colleges', icon: MapPin },
    { id: 'exam-tracker', label: 'Exam & Hall Ticket Tracker', icon: GraduationCap },
    { id: 'scholarship-tracker', label: 'Scholarship Tracker', icon: Award },
    { id: 'career-planner', label: 'Career & Study Planner', icon: Compass },
    { id: 'settings', label: 'Workspace Settings', icon: Settings }
  ];

  return (
    <div style={{
      maxWidth: '1440px',
      margin: '0 auto',
      minHeight: 'calc(100vh - 65px)',
      display: 'grid',
      gridTemplateColumns: '260px 1fr',
      background: 'var(--bg-main)'
    }} className="workspace-container">

      {/* PERSISTENT FIXED LEFT SIDEBAR (NEVER DISAPPEARS IN WORKSPACE MODE) */}
      <aside style={{
        background: '#FFFFFF',
        borderRight: '1px solid var(--border-color)',
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: 'calc(100vh - 65px)',
        position: 'sticky',
        top: '65px'
      }}>
        <div>
          {/* User Academic Identity */}
          <div style={{
            padding: '12px',
            borderRadius: '10px',
            background: 'var(--bg-main)',
            border: '1px solid var(--border-color)',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'var(--forest-green)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.9rem'
            }}>
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'RN'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.name || 'Rahul Nambiar'}
              </p>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                {user?.university || 'KTU'} B.Tech S4 • CET
              </p>
            </div>
          </div>

          <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', paddingLeft: '8px', marginBottom: '8px' }}>
            Authenticated Workspace
          </p>

          {/* Sidebar Fixed Navigation */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {sidebarNavItems.map((item) => {
              const Icon = item.icon;
              const isSelected = workspaceSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setWorkspaceSection(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    fontWeight: isSelected ? 600 : 500,
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                    background: isSelected ? 'var(--forest-green-light)' : 'transparent',
                    color: isSelected ? 'var(--forest-green)' : 'var(--text-primary)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Icon size={16} color={isSelected ? '#2F6B4F' : '#5F6B76'} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className="badge badge-forest" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--forest-green)', fontWeight: 600, marginBottom: '4px' }}>
            <ShieldCheck size={14} /> Verified Student OS
          </div>
          <p>Personalized Kerala Portal Linkage</p>
        </div>
      </aside>

      {/* DYNAMIC WORKSPACE CONTENT AREA */}
      <main style={{ padding: '32px 36px', overflowY: 'auto' }}>
        
        {/* WORKSPACE SECTION: OVERVIEW */}
        {workspaceSection === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            {/* Header Banner */}
            <div className="ek-card" style={{ padding: '24px', background: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span className="badge badge-forest" style={{ marginBottom: '6px' }}>
                  Active Academic Session
                </span>
                <h2 style={{ fontSize: '1.6rem', color: 'var(--text-primary)' }}>
                  Welcome back, {user?.name || 'Rahul'}!
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Here is your personalized academic feed for {user?.university || 'KTU B.Tech CS S4'}.
                </p>
              </div>

              <button onClick={() => onOpenSearch('')} className="btn btn-secondary btn-sm">
                <Search size={15} /> Search Workspace
              </button>
            </div>

            {/* Factual Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              
              <div className="ek-card" style={{ padding: '20px', background: '#FFFFFF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '8px' }}>
                  <span>Tracked Exams</span>
                  <GraduationCap size={16} color="var(--forest-green)" />
                </div>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--forest-green)' }}>3 Exams</p>
                <p style={{ fontSize: '0.74rem', color: 'var(--success)', marginTop: '4px', fontWeight: 600 }}>KTU S4 & PSC LDC Active</p>
              </div>

              <div className="ek-card" style={{ padding: '20px', background: '#FFFFFF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '8px' }}>
                  <span>Scholarship Match</span>
                  <Award size={16} color="var(--copper)" />
                </div>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--copper)' }}>₹10,000</p>
                <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>DCE Suvarna Jubilee (App open)</p>
              </div>

              <div className="ek-card" style={{ padding: '20px', background: '#FFFFFF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '8px' }}>
                  <span>Saved Bookmarks</span>
                  <Bookmark size={16} color="var(--forest-green)" />
                </div>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>{bookmarks.length} Items</p>
                <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Syllabi & Hall Tickets</p>
              </div>

            </div>

            {/* Personalized Notifications Stream */}
            <div className="ek-card" style={{ padding: '24px', background: '#FFFFFF' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Personalized University & PSC Updates Feed</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {LATEST_OFFICIAL_UPDATES.map((item) => (
                  <div key={item.id} style={{ padding: '14px', borderRadius: '10px', background: 'var(--bg-main)', borderLeft: '3px solid var(--forest-green)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 700, color: 'var(--forest-green)' }}>{item.institution}</span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.title}</p>
                    </div>

                    <a href={item.officialLink} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                      Official Portal <ExternalLink size={13} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* WORKSPACE SECTION: DOWNLOADS */}
        {workspaceSection === 'downloads' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Downloads & Syllabi Archive</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Access official course schemes, solved question papers, and hall tickets.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {DOWNLOADS_ARCHIVE.map((dl) => (
                <div key={dl.id} className="ek-card" style={{ padding: '20px', background: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span className="badge badge-forest" style={{ fontSize: '0.68rem', marginBottom: '4px' }}>{dl.category} • {dl.institution}</span>
                    <h4 style={{ fontSize: '0.98rem' }}>{dl.title}</h4>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>{dl.fileType} • {dl.fileSize}</p>
                  </div>
                  <button className="btn btn-secondary btn-sm">
                    <Download size={14} color="var(--forest-green)" /> Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WORKSPACE SECTION: EXAM TRACKER */}
        {workspaceSection === 'exam-tracker' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Exam & Hall Ticket Tracker</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Track exam dates, hall ticket downloads, and seating allotments.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {trackedExams.map((ex) => (
                <div key={ex.id} className="ek-card" style={{ padding: '20px', background: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span className="badge badge-copper" style={{ marginBottom: '6px' }}>{ex.status}</span>
                    <h4 style={{ fontSize: '1rem' }}>{ex.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Date: {ex.date} • Hall Ticket: <strong>{ex.hallTicketStatus}</strong></p>
                  </div>
                  <button className="btn btn-primary btn-sm">
                    Download Hall Ticket Notice
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WORKSPACE SECTION: NEARBY COLLEGES */}
        {workspaceSection === 'nearby-colleges' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Personalized Nearby Colleges</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Location-matched institutions in your district.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              <div className="ek-card" style={{ padding: '20px', background: '#FFFFFF' }}>
                <span className="badge badge-forest" style={{ marginBottom: '6px' }}>4.2 km away</span>
                <h4 style={{ fontSize: '1rem' }}>College of Engineering Trivandrum</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>KTU Affiliated • Govt Tier 1</p>
              </div>
              <div className="ek-card" style={{ padding: '20px', background: '#FFFFFF' }}>
                <span className="badge badge-forest" style={{ marginBottom: '6px' }}>6.8 km away</span>
                <h4 style={{ fontSize: '1rem' }}>GEC Barton Hill</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>KTU Affiliated • Govt Engineering</p>
              </div>
              <div className="ek-card" style={{ padding: '20px', background: '#FFFFFF' }}>
                <span className="badge badge-forest" style={{ marginBottom: '6px' }}>7.5 km away</span>
                <h4 style={{ fontSize: '1rem' }}>University College Trivandrum</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Kerala Uni Affiliated • NAAC A++</p>
              </div>
            </div>
          </div>
        )}

        {/* WORKSPACE SECTION: BOOKMARKS */}
        {workspaceSection === 'bookmarks' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Saved Workspace Bookmarks</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Quick access to your saved university schemes and exam notices.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {bookmarks.map((b) => (
                <div key={b.id} className="ek-card" style={{ padding: '16px 20px', background: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span className="badge badge-copper" style={{ fontSize: '0.68rem', marginBottom: '4px' }}>{b.type}</span>
                    <h4 style={{ fontSize: '0.95rem' }}>{b.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.date}</p>
                  </div>
                  <button 
                    onClick={() => setBookmarks(bookmarks.filter(x => x.id !== b.id))}
                    className="btn btn-ghost btn-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      <style>{`
        @media (max-width: 900px) {
          .workspace-container { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

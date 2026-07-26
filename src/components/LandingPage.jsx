import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen, 
  Award, 
  Bot, 
  Calendar, 
  FileText, 
  BellRing, 
  Users, 
  Building2, 
  ShieldCheck, 
  Zap, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  GraduationCap, 
  TrendingUp, 
  Star,
  Download,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { KERALA_INSTITUTIONS, TESTIMONIALS_DATA, FAQS_DATA } from '../data/mockData';

export default function LandingPage({ setActiveView, onOpenSearch }) {
  const [activeBenefitTab, setActiveBenefitTab] = useState('students');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const featuresList = [
    {
      id: 'ai-tutor',
      icon: Bot,
      isAi: true,
      title: 'eKlick AI Tutor 2.0',
      description: 'Your 24/7 personal tutor trained on KTU, Calicut, Plus Two & PSC syllabi. Solves complex math, formats lab reports, and translates concepts into clear Malayalam-English.',
      badge: 'AI Powered'
    },
    {
      id: 'study-planner',
      icon: Calendar,
      isAi: false,
      title: 'Smart Study Planner',
      description: 'Automated study schedules synced with official Kerala university exam timetables and PSC prelims dates.',
      badge: 'Time Saver'
    },
    {
      id: 'scholarship-finder',
      icon: Award,
      isAi: false,
      title: 'Scholarship Finder Engine',
      description: 'Never miss state & central scholarships (DCE, KSHEC, MOMA, Prathibha). Calculate your match score in 3 seconds.',
      badge: 'Financial Aid'
    },
    {
      id: 'career-roadmaps',
      icon: TrendingUp,
      isAi: false,
      title: 'Career & Placement Roadmaps',
      description: 'Step-by-step career tracks for IT engineering, Kerala PSC competitive exams, Nursing, and overseas higher education.',
      badge: 'Career Ready'
    },
    {
      id: 'official-resources',
      icon: FileText,
      isAi: false,
      title: 'Verified Syllabi & Past Papers',
      description: '100% verified question paper archives, lab manuals, and official university scheme documents.',
      badge: 'Official Source'
    },
    {
      id: 'notification-explainer',
      icon: BellRing,
      isAi: false,
      title: 'AI Notification Explainer',
      description: 'Government press releases and university notifications decoded into simple 3-bullet action items with deadline alerts.',
      badge: 'Real-Time'
    }
  ];

  return (
    <div style={{ overflowX: 'hidden' }}>

      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        padding: '80px 24px 100px',
        maxWidth: '1280px',
        margin: '0 auto'
      }}>
        {/* Subtle Background Glows */}
        <div style={{
          position: 'absolute',
          top: '-40px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '40px',
          background: 'radial-gradient(circle, rgba(15, 157, 122, 0.15) 0%, rgba(248, 250, 252, 0) 70%)',
          filter: 'blur(50px)',
          zIndex: -1
        }} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '48px',
          alignItems: 'center'
        }} className="hero-grid">
          
          {/* Left Column: Copy & Actions */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '99px', background: 'var(--primary-emerald-light)', border: '1px solid rgba(15, 157, 122, 0.2)', marginBottom: '24px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-emerald)' }}></span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--primary-emerald)' }}>
                Kerala's Premier Student Operating System
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              marginBottom: '20px'
            }}>
              One Platform.<br />
              <span style={{
                background: 'var(--grad-brand)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Every Kerala Student.
              </span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '32px',
              maxWidth: '560px'
            }}>
              Access official university resources, AI tutoring, scholarships, study planning, career guidance, entrance exam support, and placement preparation—all in one trusted platform.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button 
                onClick={() => setActiveView('dashboard')}
                className="btn btn-primary btn-lg"
              >
                Launch Student OS
                <ArrowRight size={18} />
              </button>

              <button 
                onClick={() => setActiveView('universities')}
                className="btn btn-secondary btn-lg"
              >
                <BookOpen size={18} color="var(--primary-emerald)" />
                Explore Universities
              </button>
            </div>

            {/* Micro Trust Stats */}
            <div style={{ display: 'flex', gap: '32px', marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--border-color)' }}>
              <div>
                <p style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-emerald)', fontFamily: 'var(--font-heading)' }}>500,000+</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Kerala Students Active</p>
              </div>
              <div>
                <p style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--deep-teal)', fontFamily: 'var(--font-heading)' }}>14 Districts</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Universal Coverage</p>
              </div>
              <div>
                <p style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--royal-violet)', fontFamily: 'var(--font-heading)' }}>99.4%</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Syllabus Accuracy</p>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Interactive Cards Mockup */}
          <div style={{ position: 'relative' }}>
            
            {/* Main Interactive Student Dashboard Preview Card */}
            <div className="ek-card" style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border-color)',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-emerald-light)', color: 'var(--primary-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                    KTU
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>B.Tech CS S4 Hub</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>College of Engineering Trivandrum</p>
                  </div>
                </div>
                <span className="badge badge-emerald">Active Term</span>
              </div>

              {/* Progress Tracker */}
              <div style={{ background: 'var(--bg-hover)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600 }}>S4 Exam Preparedness</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary-emerald)' }}>84% Ready</span>
                </div>
                <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '84%', height: '100%', background: 'var(--grad-brand)' }}></div>
                </div>
              </div>

              {/* Sample AI Interaction Widget inside Preview */}
              <div className="ek-card-ai" style={{ padding: '14px', borderRadius: '12px', background: '#FFFFFF' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Bot size={16} color="var(--royal-violet)" />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--royal-violet)' }}>eKlick AI Tutor Response</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  "In KTU Signals & Systems Module 3: Continuous Fourier Transform uses \(X(\Omega)\) integration, whereas DFS applies to periodic signals."
                </p>
                <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                  <span style={{ fontSize: '0.7rem', padding: '3px 8px', background: 'var(--royal-violet-light)', color: 'var(--royal-violet)', borderRadius: '6px', fontWeight: 600 }}>KTU 2024 Scheme</span>
                  <span style={{ fontSize: '0.7rem', padding: '3px 8px', background: 'var(--primary-emerald-light)', color: 'var(--primary-emerald)', borderRadius: '6px', fontWeight: 600 }}>Solved PyQ</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={14} color="var(--success)" />
                  DCE Scholarship: Eligible (₹10,000)
                </div>
                <button 
                  onClick={() => setActiveView('ai-chat')}
                  className="btn btn-ai btn-sm"
                >
                  Ask AI
                </button>
              </div>
            </div>

            {/* Floating Educational Graphic Card 1 */}
            <div className="ek-card animate-float" style={{
              position: 'absolute',
              top: '-24px',
              right: '-20px',
              padding: '12px 18px',
              background: '#FFFFFF',
              borderRadius: '14px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <Award size={24} color="var(--primary-emerald)" />
              <div>
                <p style={{ fontSize: '0.82rem', fontWeight: 700 }}>DCE Suvarna Jubilee</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--success)', fontWeight: 600 }}>Matched: 98% Score</p>
              </div>
            </div>

            {/* Floating Educational Graphic Card 2 */}
            <div className="ek-card animate-float-delayed" style={{
              position: 'absolute',
              bottom: '-30px',
              left: '-24px',
              padding: '12px 18px',
              background: '#FFFFFF',
              borderRadius: '14px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <BellRing size={22} color="var(--royal-violet)" />
              <div>
                <p style={{ fontSize: '0.82rem', fontWeight: 700 }}>Kerala PSC LDC Prelims</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--royal-violet)', fontWeight: 600 }}>Hall Ticket Available</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUSTED INSTITUTIONS SECTION */}
      <section style={{
        background: 'var(--bg-surface)',
        padding: '60px 24px',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{
            fontSize: '0.85rem',
            fontWeight: 700,
            color: 'var(--text-secondary)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '32px'
          }}>
            Trusted Educational Ecosystem Across Kerala Universities & Exam Boards
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px'
          }}>
            {KERALA_INSTITUTIONS.map((inst) => (
              <div 
                key={inst.id}
                onClick={() => setActiveView('universities')}
                className="ek-card"
                style={{
                  padding: '20px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px'
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: inst.badgeColor === 'emerald' ? 'var(--primary-emerald-light)' : 'var(--deep-teal-light)',
                  color: inst.badgeColor === 'emerald' ? 'var(--primary-emerald)' : 'var(--deep-teal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-heading)',
                  flexShrink: 0
                }}>
                  {inst.logoText}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', marginBottom: '2px' }}>{inst.shortName}</h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{inst.studentsCount}</p>
                  <span className={`badge ${inst.badgeColor === 'emerald' ? 'badge-emerald' : 'badge-teal'}`} style={{ marginTop: '8px', fontSize: '0.68rem' }}>
                    {inst.syllabusUpdated}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES GRID SECTION */}
      <section style={{ padding: '90px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 60px' }}>
          <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>
            Built For Student Performance
          </span>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '16px' }}>
            Everything You Need To Excel In Kerala Education
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
            Designed from the ground up to replace scattered Telegram groups, outdated PDF blogs, and delayed notice boards.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}>
          {featuresList.map((feat) => {
            const Icon = feat.icon;
            return (
              <div 
                key={feat.id}
                className={feat.isAi ? "ek-card-ai" : "ek-card"}
                style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: feat.isAi ? 'var(--royal-violet-light)' : 'var(--primary-emerald-light)',
                      color: feat.isAi ? 'var(--royal-violet)' : 'var(--primary-emerald)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={24} />
                    </div>
                    <span className={`badge ${feat.isAi ? 'badge-ai' : 'badge-emerald'}`}>
                      {feat.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{feat.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {feat.description}
                  </p>
                </div>

                <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <button 
                    onClick={() => setActiveView(feat.isAi ? 'ai-chat' : 'dashboard')}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: feat.isAi ? 'var(--royal-violet)' : 'var(--primary-emerald)',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Explore Feature <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS (3 SIMPLE STEPS) */}
      <section style={{ background: 'var(--bg-surface)', padding: '90px 24px', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 50px' }}>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '12px' }}>How eKlick Elevates Your Studies</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Get started in less than 30 seconds. Tailored to your exact college & stream.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            
            <div className="ek-card-flat" style={{ padding: '32px', position: 'relative' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--primary-emerald)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, marginBottom: '20px' }}>
                01
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Select Your Academic Track</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Choose your board or institution: KTU, Calicut University, IGNOU, Plus Two, NEET, JEE, or Kerala PSC.
              </p>
            </div>

            <div className="ek-card-flat" style={{ padding: '32px', position: 'relative' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--deep-teal)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, marginBottom: '20px' }}>
                02
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Activate eKlick AI Assistant</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Connect your syllabus and ask questions in English or Malayalam. Get instant solved PyQs and lab guides.
              </p>
            </div>

            <div className="ek-card-flat" style={{ padding: '32px', position: 'relative' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--royal-violet)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, marginBottom: '20px' }}>
                03
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Track Deadlines & Win Aid</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Receive verified notification alerts, auto-check scholarship eligibility, and execute daily study tasks.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BENEFIT STAKEHOLDERS (STUDENTS, PARENTS, TEACHERS) */}
      <section style={{ padding: '90px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.1rem', marginBottom: '16px' }}>Built For The Whole Educational Ecosystem</h2>
          
          <div style={{ display: 'inline-flex', padding: '6px', borderRadius: '14px', background: 'var(--bg-subtle)', border: '1px solid var(--border-color)', gap: '6px' }}>
            {['students', 'parents', 'teachers'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveBenefitTab(tab)}
                style={{
                  padding: '8px 24px',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  background: activeBenefitTab === tab ? '#FFFFFF' : 'transparent',
                  color: activeBenefitTab === tab ? 'var(--primary-emerald)' : 'var(--text-secondary)',
                  boxShadow: activeBenefitTab === tab ? 'var(--shadow-sm)' : 'none'
                }}
              >
                For {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="ek-card" style={{ padding: '40px', background: '#FFFFFF' }}>
          {activeBenefitTab === 'students' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <div>
                <CheckCircle2 color="var(--primary-emerald)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Personal AI Study OS</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Everything organized in one dashboard—syllabus, exam countdowns, notes, and task lists.</p>
              </div>
              <div>
                <CheckCircle2 color="var(--primary-emerald)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Zero Missed Scholarships</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Automated match alerts for DCE, KSHEC, and central schemes worth up to ₹60,000.</p>
              </div>
              <div>
                <CheckCircle2 color="var(--royal-violet)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Instant Homework & PYQ Help</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Ask Royal Violet AI Tutor to solve university questions step-by-step.</p>
              </div>
            </div>
          )}

          {activeBenefitTab === 'parents' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <div>
                <CheckCircle2 color="var(--deep-teal)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Verified Authentic Updates</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No more fake WhatsApp forwards. Get direct official exam dates and result announcements.</p>
              </div>
              <div>
                <CheckCircle2 color="var(--deep-teal)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Financial Aid Transparency</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Clear eligibility guidelines for state scholarships to reduce higher education cost burden.</p>
              </div>
              <div>
                <CheckCircle2 color="var(--deep-teal)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Career & Placement Clarity</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Understand higher education paths, engineering accreditation, and PSC job prospects.</p>
              </div>
            </div>
          )}

          {activeBenefitTab === 'teachers' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <div>
                <CheckCircle2 color="var(--primary-emerald)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Syllabus-Aligned Teaching Tools</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Instant access to updated 2024 university regulations, module breakdown, and question banks.</p>
              </div>
              <div>
                <CheckCircle2 color="var(--primary-emerald)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>AI Quiz & Exam Generator</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Draft practice question papers aligned with Bloom's Taxonomy in seconds.</p>
              </div>
              <div>
                <CheckCircle2 color="var(--primary-emerald)" size={24} style={{ marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Student Guidance Portal</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Help students find relevant state scholarships and competitive entrance materials.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRICING SECTION */}
      <section style={{ background: 'var(--bg-surface)', padding: '90px 24px', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 60px' }}>
            <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>Transparent Pricing</span>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '16px' }}>Invest In Your Academic Future</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Free forever for basic study needs. Upgrade anytime for unlimited AI mentor guidance.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            
            {/* Free Plan */}
            <div className="ek-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="badge badge-neutral" style={{ marginBottom: '12px' }}>Free Forever</span>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Kerala Starter</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '24px' }}>Essential tools for every Kerala student.</p>

                <div style={{ marginBottom: '24px' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>₹0</span>
                  <span style={{ color: 'var(--text-secondary)' }}> / month</span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> Verified University Syllabi & Past Papers
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> Kerala Exam & Result Notifications
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> Basic Scholarship Finder
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> 15 AI Tutor Queries / month
                  </li>
                </ul>
              </div>

              <button onClick={() => setActiveView('dashboard')} className="btn btn-secondary" style={{ marginTop: '32px', width: '100%' }}>
                Get Started Free
              </button>
            </div>

            {/* Student Pro (Emerald Accent) */}
            <div className="ek-card" style={{ padding: '32px', border: '2px solid var(--primary-emerald)', background: '#FFFFFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)' }}>
                <span className="badge badge-emerald" style={{ padding: '4px 14px' }}>Most Popular</span>
              </div>

              <div>
                <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>Student Pro</span>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Semester Champion</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '24px' }}>For serious college & entrance students.</p>

                <div style={{ marginBottom: '24px' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--primary-emerald)' }}>₹199</span>
                  <span style={{ color: 'var(--text-secondary)' }}> / month</span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> Everything in Free Plan
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> Full Study Planner & SGPA Calculator
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> 200 AI Tutor Queries / month
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--primary-emerald)" /> Priority Scholarship Match Alerts
                  </li>
                </ul>
              </div>

              <button onClick={() => setActiveView('dashboard')} className="btn btn-primary" style={{ marginTop: '32px', width: '100%' }}>
                Upgrade to Pro
              </button>
            </div>

            {/* Student Pro+ AI (Royal Violet Accent) */}
            <div className="ek-card-ai" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge badge-ai">Royal Violet AI</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--royal-violet)' }}>UNLIMITED AI</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>eKlick AI Studio Pro+</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '24px' }}>Unlimited AI tutoring, PDF chat & PSC prep.</p>

                <div style={{ marginBottom: '24px' }}>
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--royal-violet)' }}>₹399</span>
                  <span style={{ color: 'var(--text-secondary)' }}> / month</span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--royal-violet)" /> <strong>UNLIMITED</strong> AI Tutor 2.0 Queries
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--royal-violet)" /> PDF Upload & Syllabus Document Chat
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--royal-violet)" /> Kerala PSC & NEET Solved Mock Tests
                  </li>
                  <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle2 size={18} color="var(--royal-violet)" /> Automated Scholarship Draft Assistant
                  </li>
                </ul>
              </div>

              <button onClick={() => setActiveView('ai-chat')} className="btn btn-ai" style={{ marginTop: '32px', width: '100%' }}>
                Unlock AI Pro+
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section style={{ padding: '90px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>Student Voices</span>
          <h2 style={{ fontSize: '2.1rem' }}>Loved By Students Across Kerala</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {TESTIMONIALS_DATA.map((item, idx) => (
            <div key={idx} className="ek-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--warning)" color="var(--warning)" />
                  ))}
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '20px' }}>
                  "{item.quote}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-emerald)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                  {item.avatar}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem' }}>{item.name}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.role}</p>
                </div>
                <span className="badge badge-emerald" style={{ marginLeft: 'auto', fontSize: '0.65rem' }}>
                  {item.verifiedBadge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section style={{ background: 'var(--bg-surface)', padding: '90px 24px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '12px' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Have questions about eKlick? Here are clear answers.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQS_DATA.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className="ek-card-flat"
                  style={{ borderRadius: '12px', overflow: 'hidden' }}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    style={{
                      width: '100%',
                      padding: '20px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)'
                    }}
                  >
                    {faq.question}
                    {isOpen ? <ChevronUp size={20} color="var(--primary-emerald)" /> : <ChevronDown size={20} color="var(--text-secondary)" />}
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 20px 20px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODERN FOOTER */}
      <footer style={{ background: '#111827', color: '#9CA3AF', padding: '80px 24px 40px', borderTop: '1px solid #1F2937' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', marginBottom: '60px' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FFFFFF', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={20} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem' }}>eKlick</span>
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Kerala’s premier AI-powered Student Operating System for KTU, Calicut, IGNOU, Plus Two, NEET, JEE & Kerala PSC.
            </p>
            <span className="badge badge-emerald">Made with ❤️ in Kerala</span>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '16px' }}>Kerala Universities</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li><a href="#" onClick={() => setActiveView('universities')}>APJ Abdul Kalam Tech Uni (KTU)</a></li>
              <li><a href="#" onClick={() => setActiveView('universities')}>University of Calicut</a></li>
              <li><a href="#" onClick={() => setActiveView('universities')}>MG University Kottayam</a></li>
              <li><a href="#" onClick={() => setActiveView('universities')}>CUSAT Kochi</a></li>
              <li><a href="#" onClick={() => setActiveView('universities')}>IGNOU Kerala Regional</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '16px' }}>Entrance & State Exams</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li><a href="#" onClick={() => setActiveView('universities')}>Kerala PSC LDC & Degree Level</a></li>
              <li><a href="#" onClick={() => setActiveView('universities')}>NEET UG Kerala Medical</a></li>
              <li><a href="#" onClick={() => setActiveView('universities')}>KEAM / JEE Engineering</a></li>
              <li><a href="#" onClick={() => setActiveView('scholarships')}>DCE Suvarna Jubilee Scholarship</a></li>
              <li><a href="#" onClick={() => setActiveView('scholarships')}>KSHEC Merit Scholarship</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '16px' }}>Platform Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li><a href="#" onClick={() => setActiveView('dashboard')}>Student Dashboard</a></li>
              <li><a href="#" onClick={() => setActiveView('ai-chat')}>eKlick Royal Violet AI Studio</a></li>
              <li><a href="#" onClick={() => setActiveView('scholarships')}>Scholarship Match Engine</a></li>
              <li><a href="#" onClick={() => setActiveView('career')}>Placement & Career Roadmaps</a></li>
              <li><a href="#" onClick={() => setActiveView('design-system')}>Design System Showcase</a></li>
            </ul>
          </div>

        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', paddingTop: '30px', borderTop: '1px solid #1F2937', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '0.82rem' }}>
          <p>© 2026 eKlick Educational Technologies. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Kerala Student Helpline</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

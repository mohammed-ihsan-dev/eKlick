import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink, 
  Calendar, 
  Clock, 
  Download, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  ArrowLeft,
  Building2,
  GraduationCap,
  Cpu,
  Stethoscope,
  Bookmark,
  BookmarkCheck,
  Share2,
  FileText,
  BookOpen,
  X,
  MapPin,
  TrendingUp,
  Briefcase,
  Info
} from 'lucide-react';
import { 
  EXAMS_HUB_DATA, 
  EXAM_CATEGORIES, 
  EXAMS_HUB_SIDEBAR_DATA 
} from '../data/mockData';

export default function ExamsView({ onOpenSearch }) {
  // Navigation & View States
  const [selectedExamId, setSelectedExamId] = useState(null); // null = Main Hub, string = Exam Detail Page
  const [examSearchQuery, setExamSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All');
  
  // Detail Page Interactive States
  const [activeDetailSection, setActiveDetailSection] = useState('overview');
  const [activeCollegeTab, setActiveCollegeTab] = useState('government');
  const [expandedSyllabusSubject, setExpandedSyllabusSubject] = useState(null);
  const [openFaqIndexes, setOpenFaqIndexes] = useState([0, 1]); // Default first 2 open
  const [faqSearchTerm, setFaqSearchTerm] = useState('');
  
  // Bookmarks & Toast Notifications
  const [bookmarkedExams, setBookmarkedExams] = useState(() => {
    try {
      const saved = localStorage.getItem('eklick_bookmarked_exams');
      return saved ? JSON.parse(saved) : ['neet-ug', 'keam-engg'];
    } catch {
      return ['neet-ug', 'keam-engg'];
    }
  });
  const [toastMessage, setToastMessage] = useState(null);

  const searchInputRef = useRef(null);
  const detailNavRef = useRef(null);

  // Quick Chips in Hero
  const quickSearchChips = ['NEET', 'JEE', 'KEAM', 'PSC', 'CUET', 'UPSC', 'SSC', 'RRB', 'GATE', 'CAT'];

  // Save Bookmarks to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('eklick_bookmarked_exams', JSON.stringify(bookmarkedExams));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarkedExams]);

  // Scroll to top when switching exam selection
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (selectedExamId) {
      setActiveDetailSection('overview');
      setExpandedSyllabusSubject(null);
      setOpenFaqIndexes([0, 1]);
      setFaqSearchTerm('');
    }
  }, [selectedExamId]);

  // Toast Trigger Helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Toggle Bookmark Status
  const toggleBookmark = (examId, examName) => {
    if (bookmarkedExams.includes(examId)) {
      setBookmarkedExams(prev => prev.filter(id => id !== examId));
      showToast(`Removed ${examName} from your bookmarked exams`);
    } else {
      setBookmarkedExams(prev => [...prev, examId]);
      showToast(`Saved ${examName} to your bookmarked exams`);
    }
  };

  // Share Exam Link
  const handleShareExam = (exam) => {
    const shareUrl = `${window.location.origin}?exam=${exam.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      showToast(`Official ${exam.shortCode} page link copied to clipboard!`);
    } else {
      showToast(`Link: ${shareUrl}`);
    }
  };

  // Intersection Observer / Scroll Tracking for Sticky Detail Navigation
  useEffect(() => {
    if (!selectedExamId) return;

    const sections = [
      'overview', 'quickfacts', 'timeline', 'eligibility', 'pattern', 
      'syllabus', 'papers', 'counselling', 'colleges', 'careers', 'resources', 'faqs'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const sectionId of sections) {
        const el = document.getElementById(`section-${sectionId}`);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveDetailSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedExamId]);

  // Scroll to section handler
  const scrollToSection = (sectionId) => {
    setActiveDetailSection(sectionId);
    const targetElement = document.getElementById(`section-${sectionId}`);
    if (targetElement) {
      const offset = 100;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Filtered Exams calculation for main page
  const filteredExams = EXAMS_HUB_DATA.filter(exam => {
    const matchesSearch = examSearchQuery === '' ||
      exam.name.toLowerCase().includes(examSearchQuery.toLowerCase()) ||
      exam.shortCode.toLowerCase().includes(examSearchQuery.toLowerCase()) ||
      exam.conductingBody.toLowerCase().includes(examSearchQuery.toLowerCase()) ||
      exam.category.toLowerCase().includes(examSearchQuery.toLowerCase());

    const matchesCategory = activeCategoryFilter === 'All' || exam.category === activeCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  const selectedExam = EXAMS_HUB_DATA.find(e => e.id === selectedExamId);

  // Category Icon Renderer
  const renderCategoryIcon = (iconName, color = "var(--forest-green)", size = 24) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope size={size} color={color} />;
      case 'Cpu': return <Cpu size={size} color={color} />;
      case 'Building2': return <Building2 size={size} color={color} />;
      case 'GraduationCap': return <GraduationCap size={size} color={color} />;
      default: return <BookOpen size={size} color={color} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}>

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 9999,
          background: 'var(--text-primary)',
          color: '#FFFFFF',
          padding: '12px 20px',
          borderRadius: '10px',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '0.88rem',
          fontWeight: 500,
          animation: 'fadeInUp 0.25s ease'
        }}>
          <CheckCircle2 size={18} color="var(--forest-green-light)" />
          {toastMessage}
        </div>
      )}

      <main style={{ maxWidth: '1360px', margin: '0 auto', padding: '24px 20px 60px' }}>

        {/* =========================================================================
           VIEW 1: COMPETITIVE EXAMS HUB MAIN PAGE
           ========================================================================= */}
        {!selectedExam ? (
          <div>

            {/* HERO SECTION */}
            <section style={{
              background: '#FFFFFF',
              border: '1px solid var(--border-color)',
              borderRadius: '20px',
              padding: '48px 32px',
              marginBottom: '40px',
              boxShadow: 'var(--shadow-sm)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
                
                {/* Official Trust Badge */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 16px',
                  borderRadius: '99px',
                  background: 'var(--forest-green-light)',
                  border: '1px solid var(--forest-green-border)',
                  marginBottom: '20px'
                }}>
                  <ShieldCheck size={16} color="var(--forest-green)" />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--forest-green)' }}>
                    eKlick Student Information OS • Verified Official Portal Data
                  </span>
                </div>

                <h1 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}>
                  Competitive Exams Hub
                </h1>

                <p style={{
                  fontSize: '1.08rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  maxWidth: '780px',
                  margin: '0 auto 36px'
                }}>
                  Everything you need to know about India's major competitive examinations—from official notifications and eligibility to counselling, previous papers, and career opportunities.
                </p>

                {/* Large Search Box with Autocomplete */}
                <div style={{ maxWidth: '720px', margin: '0 auto 20px', position: 'relative' }}>
                  <div 
                    className="ek-card" 
                    style={{
                      padding: '10px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      border: isSearchFocused ? '2px solid var(--forest-green)' : '2px solid var(--border-color)',
                      borderRadius: '14px',
                      background: '#FFFFFF',
                      boxShadow: isSearchFocused ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <Search size={22} color={isSearchFocused ? "var(--forest-green)" : "var(--text-muted)"} />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={examSearchQuery}
                      onChange={(e) => setExamSearchQuery(e.target.value)}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                      placeholder="Search exams (e.g. NEET, KEAM, PSC, JEE, CUET)..."
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        fontSize: '1.05rem',
                        color: 'var(--text-primary)',
                        background: 'transparent'
                      }}
                    />
                    {examSearchQuery && (
                      <button 
                        onClick={() => setExamSearchQuery('')} 
                        style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '4px' }}
                      >
                        <X size={18} color="var(--text-muted)" />
                      </button>
                    )}
                  </div>

                  {/* Autocomplete Dropdown List */}
                  {isSearchFocused && examSearchQuery.trim().length > 0 && (
                    <div style={{
                      position: 'absolute',
                      top: 'calc(100% + 6px)',
                      left: 0,
                      right: 0,
                      zIndex: 100,
                      background: '#FFFFFF',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      boxShadow: 'var(--shadow-lg)',
                      padding: '8px 0',
                      maxHeight: '320px',
                      overflowY: 'auto',
                      textAlign: 'left'
                    }}>
                      <div style={{ padding: '6px 16px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Matching Examination Hubs
                      </div>
                      {filteredExams.length > 0 ? (
                        filteredExams.map(ex => (
                          <div
                            key={ex.id}
                            onClick={() => {
                              setSelectedExamId(ex.id);
                              setIsSearchFocused(false);
                            }}
                            style={{
                              padding: '10px 16px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              cursor: 'pointer',
                              borderBottom: '1px solid var(--bg-hover)',
                              transition: 'background 0.15s ease'
                            }}
                            onMouseDown={(e) => e.preventDefault()}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <span style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '6px',
                                background: 'var(--forest-green-light)',
                                color: 'var(--forest-green)',
                                fontWeight: 700,
                                fontSize: '0.78rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}>
                                {ex.shortCode}
                              </span>
                              <div>
                                <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>{ex.name}</p>
                                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{ex.conductingBody}</p>
                              </div>
                            </div>
                            <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>{ex.category}</span>
                          </div>
                        ))
                      ) : (
                        <div style={{ padding: '16px', textStyle: 'center', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                          No matching examination found. Try searching for NEET, KEAM, or PSC.
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Quick Chips */}
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '4px' }}>
                    Quick Search:
                  </span>
                  {quickSearchChips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => setExamSearchQuery(chip)}
                      style={{
                        padding: '5px 14px',
                        borderRadius: '99px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        border: examSearchQuery === chip ? '1px solid var(--forest-green)' : '1px solid var(--border-color)',
                        background: examSearchQuery === chip ? 'var(--forest-green-light)' : '#FFFFFF',
                        color: examSearchQuery === chip ? 'var(--forest-green)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

              </div>
            </section>

            {/* MAIN GRID LAYOUT: LEFT CONTENT (CATEGORIES + FEATURED) & RIGHT SIDEBAR */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }} className="responsive-hub-layout">
              
              {/* LEFT COLUMN: EXAM CATEGORIES & FEATURED CARDS */}
              <div>

                {/* SECTION 2: EXAM CATEGORIES CARDS */}
                <section style={{ marginBottom: '44px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>
                        Exam Categories
                      </h2>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        Select a category to filter stream-specific entrance and recruitment examinations.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '16px' }}>
                    {EXAM_CATEGORIES.map((cat) => {
                      const isSelected = activeCategoryFilter === cat.title;
                      return (
                        <div
                          key={cat.id}
                          onClick={() => setActiveCategoryFilter(isSelected ? 'All' : cat.title)}
                          className="ek-card"
                          style={{
                            padding: '22px 20px',
                            cursor: 'pointer',
                            background: isSelected ? 'var(--forest-green-light)' : '#FFFFFF',
                            borderColor: isSelected ? 'var(--forest-green)' : 'var(--border-color)',
                            transform: isSelected ? 'translateY(-2px)' : 'none',
                            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                            <div style={{
                              width: '44px',
                              height: '44px',
                              borderRadius: '10px',
                              background: isSelected ? '#FFFFFF' : 'var(--forest-green-light)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              border: '1px solid var(--forest-green-border)'
                            }}>
                              {renderCategoryIcon(cat.iconName, "var(--forest-green)", 22)}
                            </div>
                            <span className="badge badge-neutral" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                              {cat.count} Exams
                            </span>
                          </div>

                          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}>
                            {cat.title}
                          </h3>

                          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '14px' }}>
                            {cat.description}
                          </p>

                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {cat.featuredExams.map((ex, i) => (
                              <span key={i} style={{
                                fontSize: '0.7rem',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: isSelected ? '#FFFFFF' : 'var(--bg-subtle)',
                                color: 'var(--text-secondary)',
                                fontWeight: 500
                              }}>
                                {ex}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* SECTION 3: FEATURED EXAMS CARDS */}
                <section style={{ marginBottom: '40px' }}>
                  
                  {/* Filter Toolbar */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>
                        {activeCategoryFilter === 'All' ? 'Featured Examinations' : `${activeCategoryFilter} Examinations`}
                      </h2>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        Showing {filteredExams.length} verified competitive examination portals.
                      </p>
                    </div>

                    {/* Filter Tabs */}
                    <div style={{ display: 'flex', gap: '6px', background: '#FFFFFF', padding: '4px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                      {['All', 'Medical', 'Engineering', 'Government Jobs', 'Higher Education'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveCategoryFilter(tab)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '7px',
                            fontSize: '0.8rem',
                            fontWeight: activeCategoryFilter === tab ? 600 : 500,
                            border: 'none',
                            cursor: 'pointer',
                            background: activeCategoryFilter === tab ? 'var(--forest-green)' : 'transparent',
                            color: activeCategoryFilter === tab ? '#FFFFFF' : 'var(--text-secondary)',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Exam Cards Grid */}
                  {filteredExams.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px' }}>
                      {filteredExams.map((exam) => {
                        const isBookmarked = bookmarkedExams.includes(exam.id);
                        return (
                          <div
                            key={exam.id}
                            className="ek-card"
                            style={{
                              padding: '24px',
                              background: '#FFFFFF',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              position: 'relative'
                            }}
                          >
                            <div>
                              
                              {/* Top Bar inside Card */}
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                  <div style={{
                                    width: '46px',
                                    height: '46px',
                                    borderRadius: '12px',
                                    background: 'var(--forest-green-light)',
                                    color: 'var(--forest-green)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 800,
                                    fontSize: '1rem',
                                    fontFamily: 'var(--font-heading)',
                                    border: '1px solid var(--forest-green-border)'
                                  }}>
                                    {exam.shortCode}
                                  </div>
                                  <div>
                                    <span className="badge badge-neutral" style={{ fontSize: '0.68rem', marginBottom: '2px' }}>
                                      {exam.category}
                                    </span>
                                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                                      {exam.conductingBody}
                                    </h4>
                                  </div>
                                </div>

                                <button
                                  onClick={() => toggleBookmark(exam.id, exam.shortCode)}
                                  title={isBookmarked ? "Remove Bookmark" : "Save Exam"}
                                  style={{
                                    border: 'none',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    padding: '4px',
                                    color: isBookmarked ? 'var(--warm-amber)' : 'var(--text-muted)'
                                  }}
                                >
                                  {isBookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                                </button>
                              </div>

                              {/* Status Badge */}
                              <div style={{ marginBottom: '12px' }}>
                                <span className="badge badge-copper" style={{ fontSize: '0.72rem', padding: '4px 10px' }}>
                                  <Clock size={11} /> {exam.latestStatusBadge}
                                </span>
                              </div>

                              {/* Title & Summary */}
                              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
                                {exam.name}
                              </h3>

                              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '18px' }}>
                                {exam.shortSummary}
                              </p>

                              {/* Key Info Metadata Box */}
                              <div style={{
                                background: 'var(--bg-subtle)',
                                padding: '14px',
                                borderRadius: '10px',
                                fontSize: '0.82rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                marginBottom: '20px',
                                border: '1px solid var(--border-color)'
                              }}>
                                <div style={{ display: 'flex', justify: 'space-between' }}>
                                  <span style={{ color: 'var(--text-muted)' }}>Eligibility:</span>
                                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', textAlign: 'right', maxWidth: '170px' }}>
                                    {exam.quickFacts.eligibility}
                                  </span>
                                </div>
                                <div style={{ display: 'flex', justify: 'space-between' }}>
                                  <span style={{ color: 'var(--text-muted)' }}>Frequency:</span>
                                  <span style={{ fontWeight: 600, color: 'var(--forest-green)' }}>
                                    {exam.examFrequency}
                                  </span>
                                </div>
                                <div style={{ display: 'flex', justify: 'space-between' }}>
                                  <span style={{ color: 'var(--text-muted)' }}>Mode:</span>
                                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                                    {exam.examMode}
                                  </span>
                                </div>
                              </div>

                            </div>

                            {/* Explore Button */}
                            <button
                              onClick={() => setSelectedExamId(exam.id)}
                              className="btn btn-primary"
                              style={{ width: '100%', justifyContent: 'center' }}
                            >
                              Explore Exam Details <ChevronRight size={16} />
                            </button>

                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{
                      padding: '48px',
                      textAlign: 'center',
                      background: '#FFFFFF',
                      borderRadius: '16px',
                      border: '1px solid var(--border-color)'
                    }}>
                      <Info size={32} color="var(--text-muted)" style={{ marginBottom: '12px' }} />
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>No examinations found</h3>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                        No examination matches your filter "{examSearchQuery}".
                      </p>
                      <button onClick={() => { setExamSearchQuery(''); setActiveCategoryFilter('All'); }} className="btn btn-secondary btn-sm">
                        Reset Filters
                      </button>
                    </div>
                  )}
                </section>

              </div>

              {/* RIGHT SIDEBAR (Desktop Module) */}
              <div>
                
                {/* Upcoming Deadlines Widget */}
                <div className="ek-card" style={{ marginBottom: '24px', background: '#FFFFFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <Calendar size={18} color="var(--forest-green)" />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Upcoming Deadlines</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {EXAMS_HUB_SIDEBAR_DATA.upcomingDeadlines.map((item, idx) => (
                      <div 
                        key={idx}
                        style={{
                          padding: '12px',
                          borderRadius: '8px',
                          background: 'var(--bg-subtle)',
                          borderLeft: '3px solid var(--forest-green)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <span className="badge badge-neutral" style={{ fontSize: '0.64rem', marginBottom: '2px' }}>
                            {item.exam}
                          </span>
                          <p style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                            {item.title}
                          </p>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                            Target: {item.date}
                          </p>
                        </div>
                        <span className="badge badge-copper" style={{ fontSize: '0.7rem', whiteSpace: 'nowrap' }}>
                          {item.daysLeft}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Latest Notifications Stream Widget */}
                <div className="ek-card" style={{ marginBottom: '24px', background: '#FFFFFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldCheck size={18} color="var(--forest-green)" />
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Official Updates</h3>
                    </div>
                    <span className="badge badge-official" style={{ fontSize: '0.62rem' }}>Verified</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {EXAMS_HUB_SIDEBAR_DATA.latestNotifications.map((notif) => (
                      <a
                        key={notif.id}
                        href={notif.link}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          padding: '10px 12px',
                          borderRadius: '8px',
                          background: 'var(--bg-main)',
                          display: 'block',
                          textDecoration: 'none',
                          border: '1px solid var(--border-color)',
                          transition: 'border-color 0.15s ease'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '3px' }}>
                          <span style={{ fontWeight: 600, color: 'var(--forest-green)' }}>{notif.exam}</span>
                          <span>{notif.date}</span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.3 }}>
                          {notif.title}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Trending Searches Chip Widget */}
                <div className="ek-card" style={{ marginBottom: '24px', background: '#FFFFFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <TrendingUp size={18} color="var(--forest-green)" />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Trending Searches</h3>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {EXAMS_HUB_SIDEBAR_DATA.trendingSearches.map((term, i) => (
                      <button
                        key={i}
                        onClick={() => setExamSearchQuery(term.split(' ')[0])}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '0.76rem',
                          border: '1px solid var(--border-color)',
                          background: 'var(--bg-subtle)',
                          color: 'var(--text-secondary)',
                          cursor: 'pointer'
                        }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bookmarked Exams Saved Widget */}
                {bookmarkedExams.length > 0 && (
                  <div className="ek-card" style={{ marginBottom: '24px', background: 'var(--forest-green-light)', border: '1px solid var(--forest-green-border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <BookmarkCheck size={18} color="var(--forest-green)" />
                      <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: 'var(--forest-green)' }}>Saved Exams</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {bookmarkedExams.map(id => {
                        const examObj = EXAMS_HUB_DATA.find(e => e.id === id);
                        if (!examObj) return null;
                        return (
                          <div 
                            key={id}
                            onClick={() => setSelectedExamId(id)}
                            style={{
                              padding: '8px 12px',
                              background: '#FFFFFF',
                              borderRadius: '6px',
                              fontSize: '0.82rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center'
                            }}
                          >
                            <span>{examObj.name}</span>
                            <ChevronRight size={14} color="var(--forest-green)" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quick Downloads Archive */}
                <div className="ek-card" style={{ background: '#FFFFFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <Download size={18} color="var(--forest-green)" />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Quick Downloads Archive</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {EXAMS_HUB_SIDEBAR_DATA.quickDownloads.map((dl, idx) => (
                      <a
                        key={idx}
                        href={dl.link}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          padding: '10px',
                          borderRadius: '6px',
                          background: 'var(--bg-subtle)',
                          fontSize: '0.8rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          textDecoration: 'none'
                        }}
                      >
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.3 }}>{dl.title}</span>
                        <Download size={14} color="var(--forest-green)" />
                      </a>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        ) : (

          /* =========================================================================
             VIEW 2: DEDICATED STANDARDIZED EXAM DETAIL PAGE
             ========================================================================= */
          <div>
            
            {/* Top Navigation & Breadcrumbs */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <button 
                onClick={() => setSelectedExamId(null)}
                className="btn btn-ghost btn-sm"
                style={{ color: 'var(--forest-green)', fontWeight: 600, paddingLeft: 0 }}
              >
                <ArrowLeft size={16} /> Back to Competitive Exams Hub
              </button>

              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Competitive Exams Hub / <strong style={{ color: 'var(--text-primary)' }}>{selectedExam.shortCode}</strong>
              </div>
            </div>

            {/* DEDICATED EXAM TOP BANNER */}
            <div className="ek-card" style={{ padding: '0', background: '#FFFFFF', overflow: 'hidden', marginBottom: '32px' }}>
              
              <div style={{
                background: 'linear-gradient(135deg, var(--forest-green) 0%, var(--deep-moss) 100%)',
                color: '#FFFFFF',
                padding: '36px 32px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                      <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF', fontSize: '0.78rem' }}>
                        {selectedExam.category} Exam
                      </span>
                      <span className="badge badge-copper" style={{ fontSize: '0.78rem', background: 'var(--warm-amber-light)', color: 'var(--warm-amber)' }}>
                        <Clock size={12} /> {selectedExam.latestStatusBadge}
                      </span>
                    </div>

                    <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, color: '#FFFFFF', marginBottom: '10px' }}>
                      {selectedExam.name}
                    </h1>

                    <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '1rem', maxWidth: '780px', lineHeight: 1.5 }}>
                      {selectedExam.shortSummary}
                    </p>
                  </div>

                  {/* Top Banner Action Buttons */}
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => toggleBookmark(selectedExam.id, selectedExam.shortCode)}
                      className="btn"
                      style={{
                        background: bookmarkedExams.includes(selectedExam.id) ? 'var(--warm-amber)' : 'rgba(255, 255, 255, 0.15)',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255, 255, 255, 0.3)'
                      }}
                    >
                      {bookmarkedExams.includes(selectedExam.id) ? (
                        <> <BookmarkCheck size={16} /> Saved </>
                      ) : (
                        <> <Bookmark size={16} /> Bookmark </>
                      )}
                    </button>

                    <button
                      onClick={() => handleShareExam(selectedExam)}
                      className="btn"
                      style={{ background: 'rgba(255, 255, 255, 0.15)', color: '#FFFFFF', border: '1px solid rgba(255, 255, 255, 0.3)' }}
                    >
                      <Share2 size={16} /> Share
                    </button>

                    <a 
                      href={selectedExam.officialWebsite} 
                      target="_blank" 
                      rel="noreferrer"
                      className="btn"
                      style={{ background: '#FFFFFF', color: 'var(--forest-green)', fontWeight: 700 }}
                    >
                      Official Website <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </div>

              {/* QUICK FACTS BAR */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '16px',
                padding: '20px 32px',
                background: 'var(--bg-subtle)',
                borderBottom: '1px solid var(--border-color)'
              }}>
                <div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>CONDUCTING AUTHORITY</span>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{selectedExam.quickFacts.authority}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>EXAM MODE</span>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{selectedExam.quickFacts.mode}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>DURATION</span>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{selectedExam.quickFacts.duration}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>FREQUENCY</span>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--forest-green)' }}>{selectedExam.quickFacts.frequency}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>LANGUAGES</span>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{selectedExam.language}</p>
                </div>
              </div>

            </div>

            {/* DEDICATED EXAM LAYOUT: STICKY LEFT NAVIGATION + CONTENT COLUMNS */}
            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px' }} className="responsive-detail-layout">
              
              {/* STICKY SIDE NAVIGATION (Desktop) */}
              <aside style={{ position: 'relative' }}>
                <div 
                  ref={detailNavRef}
                  style={{
                    position: 'sticky',
                    top: '90px',
                    background: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    borderRadius: '14px',
                    padding: '16px 12px',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div style={{ padding: '0 8px 12px', fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                    EXAM NAVIGATION
                  </div>

                  <nav style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    {[
                      { id: 'overview', label: 'Overview' },
                      { id: 'quickfacts', label: 'Quick Facts' },
                      { id: 'timeline', label: 'Important Dates' },
                      { id: 'eligibility', label: 'Eligibility Criteria' },
                      { id: 'pattern', label: 'Exam Pattern' },
                      { id: 'syllabus', label: 'Syllabus Breakdown' },
                      { id: 'papers', label: 'Previous Papers' },
                      { id: 'counselling', label: 'Counselling Process' },
                      { id: 'colleges', label: 'Top Colleges' },
                      { id: 'careers', label: 'Career Opportunities' },
                      { id: 'resources', label: 'Official Links' },
                      { id: 'faqs', label: 'FAQs' }
                    ].map((item) => {
                      const isActive = activeDetailSection === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          style={{
                            padding: '9px 12px',
                            borderRadius: '8px',
                            fontSize: '0.85rem',
                            fontWeight: isActive ? 600 : 500,
                            textAlign: 'left',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                            background: isActive ? 'var(--forest-green-light)' : 'transparent',
                            color: isActive ? 'var(--forest-green)' : 'var(--text-secondary)',
                            borderLeft: isActive ? '3px solid var(--forest-green)' : '3px solid transparent'
                          }}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              {/* RIGHT CONTENT COLUMN */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                
                {/* 1. OVERVIEW SECTION */}
                <section id="section-overview" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px', color: 'var(--text-primary)' }}>
                    Exam Overview
                  </h2>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div style={{ background: 'var(--bg-subtle)', padding: '18px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                      <h4 style={{ fontSize: '0.92rem', color: 'var(--forest-green)', marginBottom: '6px', fontWeight: 700 }}>
                        What is {selectedExam.shortCode}?
                      </h4>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {selectedExam.overview.whatIsIt}
                      </p>
                    </div>

                    <div style={{ background: 'var(--bg-subtle)', padding: '18px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                      <h4 style={{ fontSize: '0.92rem', color: 'var(--forest-green)', marginBottom: '6px', fontWeight: 700 }}>
                        Who Should Apply?
                      </h4>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {selectedExam.overview.whoShouldApply}
                      </p>
                    </div>

                    <div style={{ background: 'var(--bg-subtle)', padding: '18px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                      <h4 style={{ fontSize: '0.92rem', color: 'var(--forest-green)', marginBottom: '6px', fontWeight: 700 }}>
                        Why it Matters?
                      </h4>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {selectedExam.overview.whyImportant}
                      </p>
                    </div>
                  </div>
                </section>

                {/* 2. QUICK FACTS GRID SECTION */}
                <section id="section-quickfacts" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px' }}>
                    Quick Information Cards
                  </h2>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                    <div style={{ padding: '14px 18px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Authority</span>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>{selectedExam.quickFacts.authority}</p>
                    </div>
                    <div style={{ padding: '14px 18px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Eligibility</span>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>{selectedExam.quickFacts.eligibility}</p>
                    </div>
                    <div style={{ padding: '14px 18px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Exam Mode</span>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>{selectedExam.quickFacts.mode}</p>
                    </div>
                    <div style={{ padding: '14px 18px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Duration</span>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>{selectedExam.quickFacts.duration}</p>
                    </div>
                    <div style={{ padding: '14px 18px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Subjects</span>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700 }}>{selectedExam.quickFacts.subjects}</p>
                    </div>
                    <div style={{ padding: '14px 18px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Official Website</span>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--forest-green)' }}>
                        <a href={selectedExam.officialWebsite} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                          Visit Portal <ExternalLink size={12} />
                        </a>
                      </p>
                    </div>
                  </div>
                </section>

                {/* 3. VERTICAL TIMELINE SECTION */}
                <section id="section-timeline" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>
                      Important Exam Timeline
                    </h2>
                    <span className="badge badge-forest">
                      <Clock size={12} /> Live Schedule
                    </span>
                  </div>

                  <div style={{ position: 'relative', paddingLeft: '24px' }}>
                    {/* Vertical Timeline Line */}
                    <div style={{
                      position: 'absolute',
                      left: '8px',
                      top: '8px',
                      bottom: '8px',
                      width: '2px',
                      background: 'var(--border-color)'
                    }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {selectedExam.importantDates.map((item, idx) => (
                        <div key={idx} style={{ position: 'relative' }}>
                          {/* Circle Dot */}
                          <div style={{
                            position: 'absolute',
                            left: '-24px',
                            top: '4px',
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            background: item.status === 'Active' ? 'var(--forest-green)' : item.status === 'Completed' ? 'var(--text-muted)' : 'var(--warm-amber)',
                            border: '3px solid #FFFFFF',
                            boxShadow: '0 0 0 1px var(--border-color)'
                          }} />

                          <div style={{
                            background: item.status === 'Active' ? 'var(--forest-green-light)' : 'var(--bg-subtle)',
                            padding: '16px 20px',
                            borderRadius: '10px',
                            border: item.status === 'Active' ? '1px solid var(--forest-green)' : '1px solid var(--border-color)'
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                              <span className="badge badge-neutral" style={{ fontSize: '0.68rem' }}>{item.stage}</span>
                              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--forest-green)' }}>{item.date}</span>
                            </div>
                            <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.event}</h4>
                            {item.detail && (
                              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{item.detail}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* 4. ELIGIBILITY SECTION */}
                <section id="section-eligibility" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px' }}>
                    Eligibility Criteria
                  </h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ padding: '16px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <strong style={{ color: 'var(--forest-green)', display: 'block', marginBottom: '4px' }}>Educational Qualification:</strong>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{selectedExam.eligibility.qualification}</p>
                    </div>

                    <div style={{ padding: '16px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <strong style={{ color: 'var(--forest-green)', display: 'block', marginBottom: '4px' }}>Minimum Marks Required:</strong>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{selectedExam.eligibility.minMarks}</p>
                    </div>

                    <div style={{ padding: '16px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <strong style={{ color: 'var(--forest-green)', display: 'block', marginBottom: '4px' }}>Age Limit:</strong>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{selectedExam.eligibility.ageLimit}</p>
                    </div>

                    <div style={{ padding: '16px', background: 'var(--bg-subtle)', borderRadius: '10px' }}>
                      <strong style={{ color: 'var(--forest-green)', display: 'block', marginBottom: '4px' }}>Nationality & Reservation Rules:</strong>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{selectedExam.eligibility.reservation}</p>
                    </div>
                  </div>
                </section>

                {/* 5. EXAM PATTERN SECTION */}
                <section id="section-pattern" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px' }}>
                    Official Exam Pattern
                  </h2>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }} className="split-view">
                    <div style={{ background: 'var(--bg-subtle)', padding: '20px', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '10px' }}>Structure Summary</h4>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                        <strong>Total Questions:</strong> {selectedExam.examPattern.totalQuestions}
                      </p>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                        <strong>Total Marks:</strong> {selectedExam.examPattern.totalMarks}
                      </p>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                        <strong>Negative Marking:</strong> <span style={{ color: 'var(--danger)', fontWeight: 600 }}>{selectedExam.examPattern.negativeMarking}</span>
                      </p>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        <strong>Duration:</strong> {selectedExam.examPattern.duration}
                      </p>
                    </div>

                    <div style={{ background: 'var(--forest-green-light)', padding: '20px', borderRadius: '12px', border: '1px solid var(--forest-green-border)' }}>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--forest-green)', fontWeight: 700, marginBottom: '10px' }}>Subject Weightage</h4>
                      {Array.isArray(selectedExam.examPattern.subjects) ? (
                        selectedExam.examPattern.subjects.map((sub, i) => (
                          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', padding: '4px 0', borderBottom: '1px solid var(--forest-green-border)' }}>
                            <span style={{ fontWeight: 600 }}>{sub.name}</span>
                            <span>{sub.questions} ({sub.marks})</span>
                          </div>
                        ))
                      ) : (
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>{selectedExam.examPattern.subjects}</p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 6. SYLLABUS BREAKDOWN SECTION */}
                <section id="section-syllabus" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>
                      Syllabus Breakdown
                    </h2>
                    <a href={selectedExam.officialWebsite} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                      View Official PDF <ExternalLink size={13} />
                    </a>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {selectedExam.syllabus.map((s, idx) => {
                      const isExpanded = expandedSyllabusSubject === idx;
                      return (
                        <div key={idx} style={{ borderRadius: '10px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                          <button
                            onClick={() => setExpandedSyllabusSubject(isExpanded ? null : idx)}
                            style={{
                              width: '100%',
                              padding: '16px 20px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              background: 'var(--bg-subtle)',
                              border: 'none',
                              cursor: 'pointer',
                              fontWeight: 700,
                              fontSize: '0.95rem',
                              color: 'var(--forest-green)'
                            }}
                          >
                            <span>{s.subject}</span>
                            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                          </button>
                          {isExpanded && (
                            <div style={{ padding: '16px 20px', background: '#FFFFFF', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                              <p style={{ marginBottom: '12px' }}>{s.topics}</p>
                              <a href={s.pdfUrl || selectedExam.officialWebsite} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                                Download {s.subject} Official Syllabus PDF <Download size={13} />
                              </a>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 7. PREVIOUS YEAR PAPERS SECTION */}
                <section id="section-papers" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px' }}>
                    Previous Year Question Papers
                  </h2>

                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                      <thead>
                        <tr style={{ background: 'var(--bg-subtle)', textAlign: 'left', borderBottom: '2px solid var(--border-color)' }}>
                          <th style={{ padding: '12px' }}>Year</th>
                          <th style={{ padding: '12px' }}>Question Paper Title</th>
                          <th style={{ padding: '12px' }}>Official Source</th>
                          <th style={{ padding: '12px', textAlign: 'right' }}>Download</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedExam.previousPapers.map((paper, idx) => (
                          <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '12px', fontWeight: 700 }}>{paper.year}</td>
                            <td style={{ padding: '12px', fontWeight: 500 }}>{paper.paperTitle}</td>
                            <td style={{ padding: '12px', color: 'var(--text-muted)' }}>{paper.officialSource}</td>
                            <td style={{ padding: '12px', textAlign: 'right' }}>
                              <a href={paper.paperLink} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                                <Download size={13} color="var(--forest-green)" /> Download PDF
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 8. COUNSELLING SECTION */}
                <section id="section-counselling" className="ek-card" style={{ background: 'var(--forest-green-light)', padding: '28px', border: '1px solid var(--forest-green-border)' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--forest-green)', marginBottom: '12px' }}>
                    Counselling & Admission Process
                  </h2>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '20px' }}>
                    {selectedExam.counselling.summary}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: 'var(--forest-green)', fontWeight: 700, marginBottom: '8px' }}>
                        Step-by-Step Procedure:
                      </h4>
                      <ol style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {selectedExam.counselling.steps.map((st, i) => (
                          <li key={i}>{st}</li>
                        ))}
                      </ol>
                    </div>

                    {selectedExam.counselling.documents && (
                      <div>
                        <h4 style={{ fontSize: '0.9rem', color: 'var(--forest-green)', fontWeight: 700, marginBottom: '8px' }}>
                          Required Verification Documents:
                        </h4>
                        <ul style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {selectedExam.counselling.documents.map((doc, i) => (
                            <li key={i}>{doc}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <a href={selectedExam.counselling.officialPortal || selectedExam.officialWebsite} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    Official Counselling Portal <ExternalLink size={13} />
                  </a>
                </section>

                {/* 9. TOP COLLEGES SECTION */}
                <section id="section-colleges" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>
                      Top Colleges & Institutions
                    </h2>

                    {/* College Tabs */}
                    <div style={{ display: 'flex', gap: '6px', background: 'var(--bg-subtle)', padding: '4px', borderRadius: '8px' }}>
                      {['government', 'private', 'national'].map(tab => (
                        <button
                          key={tab}
                          onClick={() => setActiveCollegeTab(tab)}
                          style={{
                            padding: '5px 12px',
                            borderRadius: '6px',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            border: 'none',
                            cursor: 'pointer',
                            textTransform: 'capitalize',
                            background: activeCollegeTab === tab ? '#FFFFFF' : 'transparent',
                            color: activeCollegeTab === tab ? 'var(--forest-green)' : 'var(--text-muted)',
                            boxShadow: activeCollegeTab === tab ? 'var(--shadow-sm)' : 'none'
                          }}
                        >
                          {tab === 'government' ? 'Government' : tab === 'private' ? 'Private Merit' : 'National'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* College Cards Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                    {(selectedExam.topColleges[activeCollegeTab] || []).length > 0 ? (
                      selectedExam.topColleges[activeCollegeTab].map((col, idx) => (
                        <div key={idx} style={{ padding: '18px', borderRadius: '10px', background: 'var(--bg-subtle)', border: '1px solid var(--border-color)' }}>
                          <span className="badge badge-neutral" style={{ fontSize: '0.68rem', marginBottom: '6px' }}>
                            <Building2 size={10} /> {activeCollegeTab.toUpperCase()}
                          </span>
                          <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                            {col.name}
                          </h4>
                          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                            <MapPin size={11} inline /> {col.location} • Fee: <strong style={{ color: 'var(--forest-green)' }}>{col.approxFee}</strong>
                          </p>
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '12px' }}>
                            {col.summary}
                          </p>
                          <a href={col.officialWebsite} target="_blank" rel="noreferrer" style={{ fontSize: '0.78rem', color: 'var(--forest-green)', fontWeight: 600 }}>
                            Official Portal <ExternalLink size={11} />
                          </a>
                        </div>
                      ))
                    ) : (
                      <div style={{ padding: '24px', textStyle: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                        No specific college list for this category tab.
                      </div>
                    )}
                  </div>
                </section>

                {/* 10. CAREER OPPORTUNITIES SECTION */}
                <section id="section-careers" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px' }}>
                    Career Opportunities & Pathways
                  </h2>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                    {selectedExam.careerOpportunities.map((c, idx) => (
                      <div key={idx} style={{ padding: '20px', borderRadius: '12px', background: 'var(--bg-subtle)', border: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <Briefcase size={18} color="var(--forest-green)" />
                          <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)' }}>{c.title}</h4>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Course Duration: {c.course}</p>
                        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>{c.description}</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {c.roles.map((r, i) => (
                            <span key={i} className="badge badge-forest" style={{ fontSize: '0.7rem' }}>
                              {r}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 11. OFFICIAL RESOURCES SECTION */}
                <section id="section-resources" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '16px' }}>
                    Official Resources & Contact Links
                  </h2>

                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {selectedExam.officialResources.map((res, idx) => (
                      <a 
                        key={idx} 
                        href={res.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="btn btn-secondary"
                      >
                        {res.label} <ExternalLink size={14} />
                      </a>
                    ))}
                  </div>
                </section>

                {/* 12. FREQUENTLY ASKED QUESTIONS (FAQS) SECTION */}
                <section id="section-faqs" className="ek-card" style={{ background: '#FFFFFF', padding: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>
                        Frequently Asked Questions ({selectedExam.faqs.length})
                      </h2>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        Verified answers for candidates preparing for {selectedExam.shortCode}.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {selectedExam.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndexes.includes(idx);
                      return (
                        <div key={idx} style={{ borderRadius: '10px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                          <button
                            onClick={() => {
                              if (isOpen) {
                                setOpenFaqIndexes(prev => prev.filter(i => i !== idx));
                              } else {
                                setOpenFaqIndexes(prev => [...prev, idx]);
                              }
                            }}
                            style={{
                              width: '100%',
                              padding: '16px 20px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              background: isOpen ? 'var(--forest-green-light)' : 'none',
                              border: 'none',
                              textAlign: 'left',
                              cursor: 'pointer',
                              fontWeight: 600,
                              fontSize: '0.94rem',
                              color: isOpen ? 'var(--forest-green)' : 'var(--text-primary)'
                            }}
                          >
                            <span>{faq.question}</span>
                            {isOpen ? <ChevronUp size={18} color="var(--forest-green)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
                          </button>
                          {isOpen && (
                            <div style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, background: '#FFFFFF', borderTop: '1px solid var(--border-color)' }}>
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

              </div>

            </div>

          </div>
        )}

      </main>

      <style>{`
        @media (max-width: 960px) {
          .responsive-hub-layout {
            grid-template-columns: 1fr !important;
          }
          .responsive-detail-layout {
            grid-template-columns: 1fr !important;
          }
          .split-view {
            grid-template-columns: 1fr !important;
          }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

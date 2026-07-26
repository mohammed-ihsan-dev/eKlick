import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  GraduationCap, 
  ShieldCheck, 
  LayoutDashboard, 
  LogIn, 
  UserPlus, 
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function HeaderNav({ 
  activeTab, 
  setActiveTab, 
  onOpenSearch, 
  isLoggedIn, 
  setIsLoggedIn, 
  onOpenLoginModal 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Floating Navigation transform on scroll > 80px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const publicNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'universities', label: 'Universities' },
    { id: 'exams', label: 'Competitive Exams' },
    { id: 'scholarships', label: 'Scholarships' },
    { id: 'career', label: 'Career Roadmaps' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onOpenSearch(searchQuery);
    }
  };

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: isScrolled ? '12px 24px' : '0',
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      <header className={`workspace-header ${isScrolled ? 'floating-nav' : ''}`} style={{
        maxWidth: isScrolled ? '1200px' : '100%',
        margin: '0 auto',
        borderRadius: isScrolled ? '16px' : '0',
        background: isScrolled ? 'rgba(255, 255, 255, 0.94)' : '#FFFFFF',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        border: isScrolled ? '1px solid var(--border-color)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid var(--border-color)',
        boxShadow: isScrolled ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transition: 'all 0.3s ease'
      }}>
        <div style={{
          maxWidth: '1380px',
          margin: '0 auto',
          padding: isScrolled ? '10px 20px' : '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          >
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'var(--forest-green)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <GraduationCap size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontWeight: 800, 
                  fontSize: '1.35rem', 
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em'
                }}>
                  eKlick
                </span>
              </div>
              <p style={{ 
                fontSize: '0.72rem', 
                color: 'var(--text-secondary)', 
                fontWeight: 500,
                marginTop: '-2px'
              }}>
                Everything a Kerala Student Needs. One Trusted Platform.
              </p>
            </div>
          </div>

          {/* Clean Public Navigation Items */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {publicNavItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontSize: '0.88rem',
                    fontWeight: isActive ? 600 : 500,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    background: isActive ? 'var(--forest-green-light)' : 'transparent',
                    color: isActive ? 'var(--forest-green)' : 'var(--text-secondary)'
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Expandable Search & Auth Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            
            {/* Expandable Search Icon Button */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              {searchExpanded ? (
                <form 
                  onSubmit={handleSearchSubmit}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '4px 10px',
                    borderRadius: '8px',
                    border: '1px solid var(--forest-green)',
                    background: '#FFFFFF',
                    boxShadow: 'var(--shadow-md)',
                    animation: 'expandSearch 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <Search size={16} color="var(--forest-green)" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search KTU, PSC, KEAM..."
                    style={{
                      border: 'none',
                      outline: 'none',
                      fontSize: '0.85rem',
                      width: '180px',
                      background: 'transparent'
                    }}
                  />
                  <button 
                    type="button" 
                    onClick={() => {
                      setSearchExpanded(false);
                      setSearchQuery('');
                    }}
                    style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                  >
                    <X size={16} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchExpanded(true)}
                  title="Search Educational Resources"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-main)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Search size={16} color="var(--forest-green)" />
                </button>
              )}
            </div>

            {/* Login / Register vs Open Workspace */}
            {isLoggedIn ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="btn btn-primary btn-sm"
                >
                  <LayoutDashboard size={14} /> Open Workspace
                </button>

                <button
                  onClick={() => setIsLoggedIn(false)}
                  title="Log out of Workspace"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '6px 8px' }}
                >
                  <LogOut size={15} color="var(--text-muted)" />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => onOpenLoginModal('login')}
                  className="btn btn-ghost btn-sm"
                >
                  Login
                </button>
                <button
                  onClick={() => onOpenLoginModal('register')}
                  className="btn btn-primary btn-sm"
                >
                  Register
                </button>
              </div>
            )}

          </div>
        </div>
      </header>

      <style>{`
        @keyframes expandSearch {
          from { width: 40px; opacity: 0.5; }
          to { width: 220px; opacity: 1; }
        }
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </div>
  );
}

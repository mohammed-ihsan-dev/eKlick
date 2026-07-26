import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Bell, 
  GraduationCap, 
  BookOpen, 
  Award, 
  Compass, 
  LayoutDashboard, 
  Bot, 
  Menu, 
  X,
  Palette,
  ChevronRight
} from 'lucide-react';
import { NOTIFICATIONS_DATA } from '../data/mockData';

export default function Navbar({ activeView, setActiveView, onOpenSearch }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'landing', label: 'Home', icon: GraduationCap },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-chat', label: 'AI Tutor', icon: Bot, isAi: true },
    { id: 'universities', label: 'Universities', icon: BookOpen },
    { id: 'scholarships', label: 'Scholarships', icon: Award },
    { id: 'career', label: 'Career Roadmaps', icon: Compass },
    { id: 'design-system', label: 'Design System', icon: Palette }
  ];

  return (
    <header className="glass-nav">
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}>
        {/* Brand Logo & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div 
            onClick={() => setActiveView('landing')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              cursor: 'pointer' 
            }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'var(--grad-brand)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: 'var(--shadow-emerald)'
            }}>
              <GraduationCap size={22} strokeWidth={2.2} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontWeight: 800, 
                  fontSize: '1.4rem', 
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em'
                }}>
                  eKlick
                </span>
                <span className="badge badge-ai" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                  <div className="ai-pulse-dot" style={{ width: '5px', height: '5px' }}></div>
                  AI 2.0
                </span>
              </div>
              <p style={{ 
                fontSize: '0.72rem', 
                color: 'var(--text-secondary)', 
                fontWeight: 500,
                marginTop: '-2px'
              }}>
                One Platform. Every Kerala Student.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeView === link.id;

            return (
              <button
                key={link.id}
                onClick={() => setActiveView(link.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  border: 'none',
                  transition: 'all 0.2s ease',
                  backgroundColor: isActive 
                    ? (link.isAi ? 'var(--royal-violet-light)' : 'var(--primary-emerald-light)')
                    : 'transparent',
                  color: isActive 
                    ? (link.isAi ? 'var(--royal-violet)' : 'var(--primary-emerald)')
                    : 'var(--text-secondary)'
                }}
              >
                <Icon size={16} color={isActive ? (link.isAi ? '#7C5CFF' : '#0F9D7A') : '#5B6573'} />
                {link.label}
                {link.isAi && (
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--royal-violet)',
                    display: 'inline-block'
                  }}></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Global Search Trigger */}
          <button
            onClick={onOpenSearch}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Search size={15} color="var(--primary-emerald)" />
            <span style={{ display: 'inline' }} className="search-text">Search syllabus, PSC, scholarships...</span>
            <kbd style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              padding: '2px 6px',
              fontSize: '0.7rem',
              color: 'var(--text-muted)'
            }}>⌘K</kbd>
          </button>

          {/* Notifications Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-surface)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <Bell size={18} color="var(--text-primary)" />
              <span style={{
                position: 'absolute',
                top: '6px',
                right: '6px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--danger)'
              }}></span>
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="ek-card" style={{
                position: 'absolute',
                right: 0,
                top: '48px',
                width: '360px',
                zIndex: 1100,
                padding: '16px',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ fontSize: '0.95rem' }}>Kerala Exam & State Alerts</h4>
                  <span className="badge badge-emerald">4 New</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '320px', overflowY: 'auto' }}>
                  {NOTIFICATIONS_DATA.map((n) => (
                    <div 
                      key={n.id} 
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        background: 'var(--bg-main)',
                        borderLeft: `3px solid ${n.urgent ? 'var(--danger)' : 'var(--primary-emerald)'}`,
                        fontSize: '0.82rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                        <span>{n.institution}</span>
                        <span>{n.time}</span>
                      </div>
                      <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>{n.title}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', background: 'rgba(15, 157, 122, 0.05)', padding: '6px', borderRadius: '6px' }}>
                        💡 <strong>AI Summary:</strong> {n.aiExplainer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick CTA Buttons */}
          <button 
            onClick={() => setActiveView('dashboard')}
            className="btn btn-primary btn-sm desktop-only"
          >
            Launch OS
            <ChevronRight size={14} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-surface)',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            className="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-surface)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveView(link.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontWeight: activeView === link.id ? 600 : 500,
                  border: 'none',
                  background: activeView === link.id ? 'var(--primary-emerald-light)' : 'transparent',
                  color: activeView === link.id ? 'var(--primary-emerald)' : 'var(--text-primary)'
                }}
              >
                <Icon size={18} color={link.isAi ? '#7C5CFF' : '#0F9D7A'} />
                {link.label}
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .desktop-only { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .search-text { display: none !important; }
        }
      `}</style>
    </header>
  );
}

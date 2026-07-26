import React, { useState } from 'react';
import { 
  Sparkles, 
  Bot, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Search, 
  Bell, 
  ChevronRight, 
  Layers, 
  Palette,
  Check
} from 'lucide-react';

export default function DesignSystemShowcase() {
  const [activeTabDemo, setActiveTabDemo] = useState('overview');
  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (msg, type = 'success') => {
    setToastMessage({ text: msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 2000,
          padding: '14px 20px',
          borderRadius: '12px',
          background: toastMessage.type === 'ai' ? 'var(--royal-violet)' : 'var(--primary-emerald)',
          color: '#FFFFFF',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '0.9rem',
          fontWeight: 600
        }}>
          <CheckCircle2 size={18} />
          {toastMessage.text}
        </div>
      )}

      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>
          8px Spacing System & Tokens
        </span>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '14px' }}>
          eKlick Reusable Design System
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Strict color rules: 70% Neutrals, 20% Emerald & Teal, 10% Royal Violet (AI Features Only).
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        
        {/* COLOR PALETTE SPECIFICATION */}
        <section className="ek-card" style={{ padding: '32px', background: '#FFFFFF' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Palette size={20} color="var(--primary-emerald)" />
            Brand Color Hierarchy & Tokens
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ padding: '16px', borderRadius: '12px', background: '#0F9D7A', color: '#FFFFFF' }}>
              <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Primary Emerald</p>
              <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>#0F9D7A (20% System)</p>
              <p style={{ fontSize: '0.72rem', marginTop: '8px' }}>Buttons, Links, Highlights</p>
            </div>

            <div style={{ padding: '16px', borderRadius: '12px', background: '#0B6E69', color: '#FFFFFF' }}>
              <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Deep Teal</p>
              <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>#0B6E69 (20% System)</p>
              <p style={{ fontSize: '0.72rem', marginTop: '8px' }}>Charts, Icons, Sidebar</p>
            </div>

            <div style={{ padding: '16px', borderRadius: '12px', background: '#7C5CFF', color: '#FFFFFF' }}>
              <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Royal Violet</p>
              <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>#7C5CFF (10% System)</p>
              <p style={{ fontSize: '0.72rem', marginTop: '8px' }}>STRICTLY AI & Premium</p>
            </div>

            <div style={{ padding: '16px', borderRadius: '12px', background: '#F8FAFC', color: '#1B2430', border: '1px solid #E5E7EB' }}>
              <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Background Neutral</p>
              <p style={{ fontSize: '0.8rem', color: '#5B6573' }}>#F8FAFC (70% System)</p>
              <p style={{ fontSize: '0.72rem', marginTop: '8px' }}>Calm, minimal layout</p>
            </div>
          </div>
        </section>

        {/* BUTTON SYSTEM */}
        <section className="ek-card" style={{ padding: '32px', background: '#FFFFFF' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '20px' }}>Button Components</h3>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={() => triggerToast('Primary Emerald Button Clicked')} className="btn btn-primary">
              Primary Emerald
            </button>
            
            <button onClick={() => triggerToast('Secondary Button Clicked')} className="btn btn-secondary">
              Secondary White
            </button>
            
            <button onClick={() => triggerToast('Ghost Button Clicked')} className="btn btn-ghost">
              Ghost Button
            </button>
            
            <button onClick={() => triggerToast('AI Royal Violet Button Clicked', 'ai')} className="btn btn-ai">
              <Bot size={16} /> AI Royal Violet
            </button>
            
            <button onClick={() => triggerToast('Premium Button Clicked')} className="btn btn-premium">
              <Sparkles size={16} /> Premium Accent
            </button>
          </div>
        </section>

        {/* BADGES & TAGS */}
        <section className="ek-card" style={{ padding: '32px', background: '#FFFFFF' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '20px' }}>Badges & Tags System</h3>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="badge badge-emerald">Emerald Tag</span>
            <span className="badge badge-teal">Deep Teal Tag</span>
            <span className="badge badge-ai">
              <div className="ai-pulse-dot"></div> AI Powered Badge
            </span>
            <span className="badge badge-neutral">Neutral Tag</span>
          </div>
        </section>

        {/* SKELETON LOADING & ALERTS */}
        <section className="ek-card" style={{ padding: '32px', background: '#FFFFFF' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '20px' }}>Loading Skeletons & Alerts</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '12px' }}>Loading Skeleton Shimmer</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="skeleton" style={{ height: '24px', width: '60%' }}></div>
                <div className="skeleton" style={{ height: '16px', width: '90%' }}></div>
                <div className="skeleton" style={{ height: '16px', width: '75%' }}></div>
              </div>
            </div>

            <div>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '12px' }}>Alert Callouts</p>
              <div style={{ padding: '12px 16px', borderRadius: '10px', background: 'var(--success-light)', border: '1px solid #BBF7D0', color: '#166534', fontSize: '0.85rem', marginBottom: '8px' }}>
                ✓ <strong>Success State:</strong> DCE Scholarship Application Verified.
              </div>
              <div style={{ padding: '12px 16px', borderRadius: '10px', background: 'var(--royal-violet-light)', border: '1px solid rgba(124,92,255,0.3)', color: 'var(--royal-violet)', fontSize: '0.85rem' }}>
                ✨ <strong>AI State:</strong> AI Tutor memory updated for KTU 2024 Scheme.
              </div>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { X, ShieldCheck, GraduationCap, ArrowRight, Lock, Mail, User } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, initialMode = 'login', onAuthenticate }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('rahul.nambiar@cet.ac.in');
  const [password, setPassword] = useState('••••••••');
  const [name, setName] = useState('Rahul Nambiar');
  const [university, setUniversity] = useState('KTU');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuthenticate({ name, email, university });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(34, 40, 49, 0.65)',
      backdropFilter: 'blur(4px)',
      zIndex: 2500,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div className="ek-card" style={{
        maxWidth: '440px',
        width: '100%',
        padding: '32px',
        background: '#FFFFFF',
        boxShadow: 'var(--shadow-lg)',
        borderRadius: '16px',
        position: 'relative'
      }}>
        <button 
          onClick={onClose} 
          style={{ position: 'absolute', top: '18px', right: '18px', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--forest-green)', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
            <GraduationCap size={24} />
          </div>
          <h2 style={{ fontSize: '1.4rem' }}>
            {mode === 'login' ? 'Login to Academic Workspace' : 'Create Kerala Student Account'}
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Access personalized downloads, saved bookmarks, and exam hall tickets.
          </p>
        </div>

        {/* Mode Toggle Pills */}
        <div style={{ display: 'flex', background: 'var(--bg-main)', padding: '4px', borderRadius: '10px', marginBottom: '20px', border: '1px solid var(--border-color)' }}>
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              background: mode === 'login' ? '#FFFFFF' : 'transparent',
              color: mode === 'login' ? 'var(--forest-green)' : 'var(--text-secondary)',
              boxShadow: mode === 'login' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              background: mode === 'register' ? '#FFFFFF' : 'transparent',
              color: mode === 'register' ? 'var(--forest-green)' : 'var(--text-secondary)',
              boxShadow: mode === 'register' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {mode === 'register' && (
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Full Student Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya S. Nair"
                required
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Student Email / Registration No.
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@college.ac.in"
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                Primary Institution / Board
              </label>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
              >
                <option value="KTU">APJ Abdul Kalam Tech Uni (KTU)</option>
                <option value="Calicut">University of Calicut</option>
                <option value="IGNOU">IGNOU Kerala Regional</option>
                <option value="KeralaUni">University of Kerala</option>
                <option value="MG">MG University Kottayam</option>
                <option value="PSC">Kerala PSC Aspirant</option>
              </select>
            </div>
          )}

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.88rem' }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px', padding: '12px' }}>
            {mode === 'login' ? 'Open Workspace' : 'Create Student Account'} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: '18px', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
          <ShieldCheck size={14} color="var(--forest-green)" /> Verified Student Security System
        </div>
      </div>
    </div>
  );
}

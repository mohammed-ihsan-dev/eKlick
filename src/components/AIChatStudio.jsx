import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Paperclip, 
  Sparkles, 
  Copy, 
  Check, 
  BookOpen, 
  Award, 
  Briefcase, 
  FileText, 
  Trash2, 
  Plus, 
  History, 
  X,
  FileCode,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { AI_SUGGESTED_PROMPTS } from '../data/mockData';

export default function AIChatStudio() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Namaskaram! I am **eKlick AI Tutor 2.0**, your personalized academic mentor for KTU, Calicut University, IGNOU, Plus Two, NEET, and Kerala PSC exams.\n\nHow can I help you excel today?",
      timestamp: '10:00 AM',
      codeSnippet: null
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputQuery;
    if (!text.trim() && !attachedFile) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      attachedFile: attachedFile ? attachedFile.name : null,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setAttachedFile(null);
    setIsTyping(true);

    // Simulate AI Intelligence streaming response tailored to Kerala education
    setTimeout(() => {
      let aiResponseText = "";
      let codeSnippet = null;

      const lowerText = text.toLowerCase();

      if (lowerText.includes('ktu') || lowerText.includes('signal') || lowerText.includes('module')) {
        aiResponseText = "Here is the verified breakdown for **KTU Signals & Systems (Module 3)**:\n\n### Key Concepts & Equations:\n1. **Continuous-Time Fourier Transform (CTFT)**:\n   $$X(\\Omega) = \\int_{-\\infty}^{\\infty} x(t) e^{-j\\Omega t} dt$$\n2. **Inverse CTFT**:\n   $$x(t) = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} X(\\Omega) e^{j\\Omega t} d\\Omega$$\n\n**KTU Exam Tip:** Questions on Duality Property and Parseval's Relation frequently appear in Part B (12 Marks).";
        codeSnippet = `// Python Verification for Fourier Series Harmonics (KTU Lab)
import numpy as np
import matplotlib.pyplot as plt

t = np.linspace(-np.pi, np.pi, 1000)
f_t = np.sign(np.sin(t)) # Square wave

plt.plot(t, f_t, label="Original Signal")
plt.title("KTU Module 3 Harmonics Representation")
plt.grid(True)
plt.show()`;
      } else if (lowerText.includes('scholarship') || lowerText.includes('dce') || lowerText.includes('income')) {
        aiResponseText = "### DCE Suvarna Jubilee Merit Scholarship Eligibility Analysis:\n\n- **Eligible Categories:** BPL / Annual Family Income under **₹1.00 Lakh** (extendable to ₹1.5L for specific streams).\n- **Academic Requirement:** Minimum **50% marks** in Higher Secondary or previous degree.\n- **Grant Amount:** **₹10,000 / year** directly credited via Kerala Treasury Direct Benefit Transfer (DBT).\n\n**Action Items Needed:**\n1. Income Certificate issued on or after April 1, 2026.\n2. College Principal e-verification.";
      } else if (lowerText.includes('psc') || lowerText.includes('ldc') || lowerText.includes('math')) {
        aiResponseText = "### 14-Day Kerala PSC LDC Math & Mental Ability Roadmap:\n\n- **Days 1-3:** Numbers & Basic Operations (HCF, LCM, Fractions).\n- **Days 4-7:** Percentage, Profit & Loss, Simple & Compound Interest.\n- **Days 8-10:** Time & Work, Time & Distance (Train & River problems).\n- **Days 11-14:** Mental Ability (Series completion, Coding-Decoding, Blood Relations).\n\n*All questions strictly follow NCERT / Kerala State SCERT 10th Standard syllabus.*";
      } else {
        aiResponseText = `I have processed your query regarding: "${text}".\n\nBased on official **Kerala University Academic Regulations 2026**, our system confirms that your course scheme aligns with the updated outcome-based education (OBE) credit structure.\n\nWould you like me to generate practice questions or draft a study checklist?`;
      }

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponseText,
        codeSnippet: codeSnippet,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachedFile(file);
    }
  };

  return (
    <div style={{
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '24px',
      minHeight: 'calc(100vh - 120px)',
      display: 'grid',
      gridTemplateColumns: '280px 1fr',
      gap: '24px'
    }} className="ai-chat-grid">
      
      {/* LEFT PANEL: CHAT HISTORY & PROMPT PRESETS */}
      <div className="ek-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFFFF' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--royal-violet-light)', color: 'var(--royal-violet)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>eKlick AI Studio</h3>
              <span className="badge badge-ai" style={{ fontSize: '0.62rem', padding: '2px 6px' }}>Royal Violet AI</span>
            </div>
          </div>

          <button 
            onClick={() => setMessages([{
              id: 1,
              sender: 'ai',
              text: "Namaskaram! New conversation initialized.",
              timestamp: 'Now'
            }])}
            className="btn btn-secondary btn-sm" 
            style={{ width: '100%', marginBottom: '20px', justifyContent: 'flex-start' }}
          >
            <Plus size={16} color="var(--royal-violet)" />
            New Chat Session
          </button>

          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
            Suggested Prompts
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {AI_SUGGESTED_PROMPTS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(item.prompt)}
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-main)',
                  textAlign: 'left',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                className="prompt-preset-btn"
              >
                <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>{item.title}</p>
                <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.prompt}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--royal-violet)', fontWeight: 600 }}>
            <Sparkles size={14} /> AI Model: Gemini 2026 Core
          </div>
          <p style={{ marginTop: '4px' }}>Trained on KTU, Calicut, IGNOU & PSC syllabus archives.</p>
        </div>
      </div>

      {/* RIGHT PANEL: MAIN CONVERSATION STREAM */}
      <div className="ek-card-ai" style={{ padding: '0', display: 'flex', flexDirection: 'column', background: '#FFFFFF', overflow: 'hidden', height: 'calc(100vh - 140px)' }}>
        
        {/* Chat Header */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-surface)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--royal-violet)', boxShadow: '0 0 10px var(--royal-violet)' }}></div>
            <div>
              <h4 style={{ fontSize: '0.98rem' }}>Academic AI Mentor & Solver</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Supports LaTeX math formulas & PDF document parsing</p>
            </div>
          </div>
          <span className="badge badge-ai">
            <Sparkles size={12} /> Active Context: B.Tech S4
          </span>
        </div>

        {/* Messages Scroll Area */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {messages.map((msg, index) => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                gap: '12px'
              }}
            >
              {msg.sender === 'ai' && (
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--royal-violet-light)',
                  color: 'var(--royal-violet)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={20} />
                </div>
              )}

              <div style={{
                maxWidth: '75%',
                background: msg.sender === 'user' ? 'var(--primary-emerald)' : 'var(--bg-hover)',
                color: msg.sender === 'user' ? '#FFFFFF' : 'var(--text-primary)',
                padding: '16px 20px',
                borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                boxShadow: 'var(--shadow-sm)',
                fontSize: '0.94rem',
                lineHeight: 1.6,
                position: 'relative'
              }}>
                {msg.attachedFile && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '6px', fontSize: '0.78rem', marginBottom: '8px' }}>
                    <FileText size={14} /> Attached: {msg.attachedFile}
                  </div>
                )}

                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {msg.text}
                </div>

                {/* Code Block Renderer */}
                {msg.codeSnippet && (
                  <div style={{ marginTop: '14px', borderRadius: '10px', background: '#1B2430', color: '#F8FAFC', padding: '14px', overflowX: 'auto', fontSize: '0.84rem', fontFamily: 'monospace' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', color: '#94A3B8', fontSize: '0.75rem', borderBottom: '1px solid #334155', paddingBottom: '6px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FileCode size={14} /> Python Code</span>
                      <button 
                        onClick={() => copyToClipboard(msg.codeSnippet, index)}
                        style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem' }}
                      >
                        {copiedIndex === index ? <Check size={14} color="#22C55E" /> : <Copy size={14} />}
                        {copiedIndex === index ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre style={{ margin: 0 }}><code>{msg.codeSnippet}</code></pre>
                  </div>
                )}

                <span style={{
                  display: 'block',
                  fontSize: '0.68rem',
                  color: msg.sender === 'user' ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)',
                  marginTop: '8px',
                  textAlign: 'right'
                }}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--royal-violet-light)', color: 'var(--royal-violet)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={20} />
              </div>
              <div style={{ background: 'var(--bg-hover)', padding: '12px 20px', borderRadius: '18px 18px 18px 4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--royal-violet)', animation: 'pulse-ai 1.4s infinite' }}></div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--royal-violet)', animation: 'pulse-ai 1.4s infinite 0.2s' }}></div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--royal-violet)', animation: 'pulse-ai 1.4s infinite 0.4s' }}></div>
                <span style={{ fontSize: '0.8rem', color: 'var(--royal-violet)', fontWeight: 600, marginLeft: '6px' }}>
                  Analyzing Kerala Academic Data...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}>
          {attachedFile && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'var(--royal-violet-light)', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--royal-violet)', marginBottom: '10px' }}>
              <FileText size={14} />
              <span>{attachedFile.name}</span>
              <X size={14} style={{ cursor: 'pointer' }} onClick={() => setAttachedFile(null)} />
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '42px', height: '42px', borderRadius: '10px', border: '1px solid var(--border-color)', background: 'var(--bg-main)' }}>
              <Paperclip size={18} color="var(--text-secondary)" />
              <input type="file" onChange={handleFileUpload} accept=".pdf,.doc,.docx,.txt" style={{ display: 'none' }} />
            </label>

            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about KTU, Calicut Uni, PSC, or Scholarships..."
              style={{
                flex: 1,
                padding: '12px 18px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                outline: 'none',
                fontSize: '0.95rem'
              }}
            />

            <button
              onClick={() => handleSend()}
              className="btn btn-ai"
              style={{ width: '44px', height: '44px', padding: 0, borderRadius: '12px' }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .ai-chat-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

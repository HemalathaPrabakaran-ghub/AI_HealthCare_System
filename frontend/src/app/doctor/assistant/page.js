'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { STATIC_PATIENTS } from '@/app/doctor/patients/patientsData';

export default function DoctorAssistant() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello, Dr. Sebastian. I have synced the latest records for your patients. How can I assist you with clinical insights or charting today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async () => {
    const messageToSend = input.trim();
    if (!messageToSend) return;

    const userMsg = { role: 'user', text: messageToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const patientContext = STATIC_PATIENTS.map(p => `
        Patient: ${p.name} (ID: ${p.id})
        Age/Gender: ${p.age}/${p.gender}
        Condition: ${p.condition}
        Vitals: BP ${p.vitals.bp}, HR ${p.vitals.heartRate}, SpO2 ${p.vitals.spo2}
        Latest Labs: ${p.labs.map(l => `${l.test}: ${l.result} (${l.status})`).join(', ')}
        Recent History: ${p.history.map(h => h.note).join('; ')}
      `).join('\n---\n');

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageToSend,
          history: messages.map(m => ({ role: m.role, text: m.text })),
          userName: 'Dr. Joseph Sebastian',
          systemPrompt: `You are the "Gemini Clinical Assistant" for Dr. Joseph Sebastian. 
            You have access to the following patient records:
            ${patientContext}
            
            Your goal is to provide deep clinical insights, analyze lab trends, and assist with medical charting.
            You should be more detailed than the dashboard version.
            If asked to generate a clinical note, provide a structured SOAP note.
            Keep responses professional and clinical.
            Format your responses using Markdown.
            REMINDER: Dr. Sebastian can edit your responses, so provide a solid draft for him to refine.`
        })
      });

      if (!res.ok) throw new Error('Failed to get response');

      const data = await res.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: 'assistant', text: data.text }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: `**Error:** ${err.message}.` }]);
    }
    setLoading(false);
  };


  return (
    <div className="animate-fade-in" style={{ height: 'calc(100vh - 140px)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>Clinical Assistant (Pro)</h1>
          <p style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.9rem' }}>Advanced clinical insights and automated charting</p>
        </div>
        <Link href="/doctor/dashboard" style={{ padding: '0.6rem 1rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.9rem' }}>
          Back to Dashboard
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', flex: 1, minHeight: 0 }}>
        {/* Chat Main Area */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
          <div ref={scrollRef} className="custom-scrollbar" style={{ flex: 1, background: '#ffffff', borderRadius: '24px', padding: '2rem', overflowY: 'auto', marginBottom: '1rem', border: '1px solid var(--border-color)', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{
                  maxWidth: '85%',
                  padding: '1.25rem',
                  borderRadius: m.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                  background: m.role === 'user' ? 'var(--light-blue)' : '#F9FAFB',
                  color: 'var(--text-main)',
                  fontSize: '0.95rem',
                  lineHeight: '1.6',
                  border: '1px solid rgba(0,0,0,0.05)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                }}>
                  <div>
                    {m.role === 'assistant' ? (
                      <ReactMarkdown>{m.text}</ReactMarkdown>
                    ) : (
                      m.text
                    )}
                  </div>
                  {m.role === 'assistant' && i > 0 && (
                    <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem', alignItems: 'center' }}>
                       <button onClick={() => navigator.clipboard.writeText(m.text)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 700 }}>COPY TO RECORDS</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && <p style={{ fontSize: '0.9rem', color: 'var(--primary-blue)', fontWeight: 700 }}>Gemini is analyzing records...</p>}
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '0.75rem', border: '1px solid var(--border-color)', display: 'flex', gap: '0.75rem' }}>
            <input
              type="text"
              placeholder="Ask about trends, summaries, or generate a SOAP note..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1, border: 'none', padding: '0.75rem', outline: 'none', fontSize: '1rem' }}
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              style={{ padding: '0.75rem 1.5rem', background: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: 700 }}
            >
              Send
            </button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="card-3d" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Active Patients</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {STATIC_PATIENTS.map(p => (
              <div key={p.id} style={{ padding: '0.75rem', background: 'var(--bg-main)', borderRadius: '12px' }}>
                <p style={{ fontWeight: 800, fontSize: '0.9rem' }}>{p.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.condition}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--light-blue)', borderRadius: '12px', border: '1px solid rgba(49, 165, 245, 0.2)' }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>Pro Tip</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-main)', lineHeight: '1.4' }}>Ask Gemini for patient summaries or SOAP notes. Use the "COPY TO RECORDS" button to quickly export insights to your EMR.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

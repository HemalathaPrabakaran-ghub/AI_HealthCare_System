'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { STATIC_PATIENTS } from '@/app/doctor/patients/patientsData';

export default function DoctorDashboard() {
  const [dynamicAppointments, setDynamicAppointments] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('nextgen_appointments') || '[]');
    setDynamicAppointments(saved);
  }, []);

  const stats = [
    { label: 'Total Patients', value: '124', icon: '👥', color: '#3b82f6' },
    { label: 'Today\'s Agenda', value: (12 + dynamicAppointments.length).toString(), icon: '📅', color: '#10b981' },
    { label: 'Pending Reviews', value: '5', icon: '⏳', color: '#f59e0b' },
    { label: 'AI Insights', value: (8 + dynamicAppointments.length).toString(), icon: '✨', color: '#8b5cf6' }
  ];

  const staticAppointments = [
    {
      id: 1,
      patientId: 'PT-1089',
      time: '10:00 AM',
      patient: 'Mrs. Lakshmi Devi',
      type: 'Neurology Consultation',
      status: 'Checked In',
      initials: 'LD',
      color: '#3b82f6',
      insight: 'Patient reports persistent headaches and visual aura for 2 days. AI analysis suggests assessment for hemiplegic migraine. Scans show no structural abnormalities.'
    },
    {
      id: 2,
      patientId: 'PT-1024',
      time: '11:30 AM',
      patient: 'Mr. Ramesh Kumar',
      type: 'Cardiology Follow-up',
      status: 'In Lobby',
      initials: 'RK',
      color: '#ef4444',
      insight: 'Post-stent recovery looks stable. Recent ECG shows minor sinus bradycardia. Recommend adjusting beta-blocker dosage and reviewing lipid profile.'
    },
    {
      id: 3,
      patientId: 'PT-1102',
      time: '01:00 PM',
      patient: 'Arjun Singh',
      type: 'General Checkup',
      status: 'Confirmed',
      initials: 'AS',
      color: '#10b981',
      insight: 'Routine annual exam. Note: Patient has a history of mild Vitamin D deficiency. Reviewing recent blood work for metabolic markers.'
    }
  ];

  const [attendance, setAttendance] = useState({});
  const [query, setQuery] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [editableInsights, setEditableInsights] = useState({});
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('nextgen_attendance_log') || '{}');
    setAttendance(saved);
  }, []);

  const handleAttendance = (id, status) => {
    const newAttendance = { ...attendance, [id]: status };
    setAttendance(newAttendance);
    localStorage.setItem('nextgen_attendance_log', JSON.stringify(newAttendance));
  };

  const handleChat = async (e) => {
    if (e.key === 'Enter' && query.trim()) {
      const userMsg = query;
      setChatLog(prev => [...prev, { role: 'user', text: userMsg }]);
      setQuery('');
      setIsTyping(true);

      const patientContext = STATIC_PATIENTS.map(p => `
        Patient: ${p.name} (ID: ${p.id})
        Age/Gender: ${p.age}/${p.gender}
        Condition: ${p.condition}
        Vitals: BP ${p.vitals.bp}, HR ${p.vitals.heartRate}, SpO2 ${p.vitals.spo2}
        Latest Labs: ${p.labs.map(l => `${l.test}: ${l.result} (${l.status})`).join(', ')}
      `).join('\n---\n');

      try {
        const response = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: userMsg,
            history: chatLog,
            userName: 'Dr. Joseph Sebastian',
            systemPrompt: `You are the "Gemini Clinical Assistant" for Dr. Joseph Sebastian. 
            You have access to the following patient records:
            ${patientContext}
            
            Your goal is to provide clinical insights, summarize lab results, and suggest follow-up actions.
            Keep responses professional, clinical, and concise.
            Format your responses using Markdown.`
          })
        });

        const data = await response.json();
        setChatLog(prev => [...prev, { role: 'ai', text: data.text || "I'm sorry, I encountered an error." }]);
      } catch (err) {
        setChatLog(prev => [...prev, { role: 'ai', text: "Connection error. Please check if the API is running." }]);
      } finally {
        setIsTyping(false);
      }
    }
  };

  const handleEditChat = (index, newText) => {
    const newLog = [...chatLog];
    newLog[index].text = newText;
    setChatLog(newLog);
  };

  const handleEditInsight = (id, newText) => {
    setEditableInsights(prev => ({ ...prev, [id]: newText }));
  };

  const allAppointments = [...dynamicAppointments, ...staticAppointments].filter(apt => attendance[apt.id] !== 'Not Attended');

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Physician Hub</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 600 }}>Welcome back, Dr. Sebastian. Here is your overview for today.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ padding: '0.75rem 1.5rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '12px', fontWeight: 700, cursor: 'pointer' }}>Generate Reports</button>
          <Link href="/doctor/onboarding" className="btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '12px', textDecoration: 'none', fontWeight: 700 }}>
             Edit Profile
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="card-3d" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: `${stat.color}15`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 700 }}>{stat.label}</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Appointments List */}
        <div className="card-3d" style={{ background: 'white' }}>
          <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: 800 }}>Today's Encounters</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--primary-blue)', fontWeight: 700, cursor: 'pointer' }}>View All</span>
          </div>
          
          <div style={{ padding: '1.5rem 2rem' }}>
            {allAppointments.map(apt => {
              const currentStatus = attendance[apt.id] || apt.status;
              const isAttended = attendance[apt.id] === 'Attended';
              const isNotAttended = attendance[apt.id] === 'Not Attended';
              const recordId = apt.patientId || `PT-${apt.id.toString().slice(-4)}`;

              return (
                <div key={apt.id} style={{ border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem', marginBottom: '1.5rem', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)', opacity: (isAttended || isNotAttended) ? 0.7 : 1 }}
                     className="hover-card"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: apt.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{apt.initials}</div>
                      <div>
                        <p style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--text-main)', textDecoration: isNotAttended ? 'line-through' : 'none' }}>{apt.time} - {apt.patient}</p>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{apt.type}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {apt.id > 1000000000 && <span style={{ padding: '0.3rem 0.6rem', background: 'var(--light-blue)', color: 'var(--primary-blue)', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800 }}>NEW SYNC</span>}
                      <span style={{ 
                        padding: '0.4rem 1rem', 
                        background: currentStatus === 'Attended' ? '#ecfdf5' : currentStatus === 'Not Attended' ? '#fff1f2' : '#fef3c7', 
                        color: currentStatus === 'Attended' ? '#059669' : currentStatus === 'Not Attended' ? '#e11d48' : '#d97706', 
                        borderRadius: '99px', fontSize: '0.8rem', fontWeight: 700 
                      }}>
                        {currentStatus}
                      </span>
                    </div>
                  </div>
                  
                  <div style={{ padding: '1.25rem', background: 'var(--light-blue)', borderRadius: '16px', marginBottom: '1.5rem', border: '1px solid rgba(59, 130, 246, 0.1)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '16px' }}>✨</span>
                        <p style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-blue)', letterSpacing: '0.5px' }}>GEMINI CLINICAL INSIGHT</p>
                      </div>
                      <button 
                        onClick={(e) => {
                          const div = e.currentTarget.parentElement.parentElement.querySelector('[contentEditable]');
                          div.focus();
                        }}
                        style={{ background: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 800, padding: '0.2rem 0.5rem', cursor: 'pointer' }}
                      >
                        EDIT INSIGHT
                      </button>
                    </div>
                    <div 
                      contentEditable 
                      suppressContentEditableWarning
                      onBlur={(e) => handleEditInsight(apt.id, e.target.innerText)}
                      style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6', fontWeight: 500, outline: 'none', background: 'rgba(255,255,255,0.4)', padding: '0.5rem', borderRadius: '8px' }}
                    >
                      {editableInsights[apt.id] || apt.insight}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button 
                      onClick={() => handleAttendance(apt.id, 'Attended')}
                      disabled={!!attendance[apt.id]}
                      style={{ 
                        flex: 1, padding: '0.75rem', borderRadius: '12px', border: 'none', fontWeight: 700, transition: 'all 0.2s',
                        cursor: !!attendance[apt.id] ? 'not-allowed' : 'pointer',
                        background: isAttended ? '#10b981' : '#ecfdf5',
                        color: isAttended ? 'white' : '#059669',
                        boxShadow: isAttended ? '0 4px 12px rgba(16, 185, 129, 0.2)' : 'none',
                        opacity: (!!attendance[apt.id] && !isAttended) ? 0.5 : 1
                      }}
                    >
                      {isAttended ? '✓ Attended' : 'Mark Attended'}
                    </button>
                    <button 
                      onClick={() => handleAttendance(apt.id, 'Not Attended')}
                      disabled={!!attendance[apt.id]}
                      style={{ 
                        flex: 1, padding: '0.75rem', borderRadius: '12px', border: 'none', fontWeight: 700, transition: 'all 0.2s',
                        cursor: !!attendance[apt.id] ? 'not-allowed' : 'pointer',
                        background: isNotAttended ? '#ef4444' : '#fff1f2',
                        color: isNotAttended ? 'white' : '#e11d48',
                        boxShadow: isNotAttended ? '0 4px 12px rgba(239, 68, 68, 0.2)' : 'none',
                        opacity: (!!attendance[apt.id] && !isNotAttended) ? 0.5 : 1
                      }}
                    >
                      {isNotAttended ? '✕ No Show' : 'Not Attended'}
                    </button>
                    <Link href={`/doctor/patients/${recordId}`} style={{ textDecoration: 'none', display: 'flex', flex: 0.5 }}>
                      <button style={{ width: '100%', padding: '0.75rem 1.25rem', fontSize: '0.85rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer', fontWeight: 700, color: 'var(--text-muted)' }}>Records</button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Panel: Health Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card-3d" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem' }}>Priority Alerts</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: '#fff1f2', borderRadius: '12px', borderLeft: '4px solid #ef4444' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#991b1b' }}>Urgent Review</p>
                <p style={{ fontSize: '0.8rem', color: '#b91c1c' }}>Mr. Rajesh's lab results show critical potassium levels.</p>
              </div>
              <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '12px', borderLeft: '4px solid #22c55e' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#166534' }}>System Sync</p>
                <p style={{ fontSize: '0.8rem', color: '#15803d' }}>Zoho Creator successfully synced {24 + dynamicAppointments.length} new patient files.</p>
              </div>
            </div>
          </div>

          <div className="card-3d" style={{ padding: '1.5rem', background: '#ffffff', border: '1px solid var(--border-color)', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>Clinical Assistant</h3>
              <Link href="/doctor/assistant" style={{ fontSize: '0.75rem', color: 'var(--primary-blue)', fontWeight: 700 }}>FULL SCREEN</Link>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Ask Gemini anything about your patient records.</p>
            
            <div className="custom-scrollbar" style={{ flex: 1, maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.5rem' }}>
              {chatLog.map((chat, i) => (
                <div key={i} style={{ alignSelf: chat.role === 'user' ? 'flex-end' : 'flex-start', background: chat.role === 'user' ? '#f3f4f6' : 'var(--light-blue)', padding: '0.75rem', borderRadius: '14px', maxWidth: '90%', border: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: '0.85rem', lineHeight: '1.5', color: 'var(--text-main)' }}>
                    {chat.role === 'ai' ? (
                      <ReactMarkdown>{chat.text}</ReactMarkdown>
                    ) : (
                      chat.text
                    )}
                  </div>
                  {chat.role === 'ai' && (
                    <div style={{ marginTop: '0.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '0.4rem', display: 'flex', justifyContent: 'flex-end' }}>
                       <button onClick={() => navigator.clipboard.writeText(chat.text)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.65rem', fontWeight: 700 }}>COPY</button>
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', background: '#f3f4f6', padding: '0.6rem 0.8rem', borderRadius: '10px' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Gemini is analyzing...</p>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleChat}
              placeholder="Ask about Ramesh or Lakshmi..." 
              style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid var(--border-color)', background: '#f9fafb', color: 'var(--text-main)', outline: 'none' }}
            />
          </div>
        </div>

      </div>
    </div>
  )
}

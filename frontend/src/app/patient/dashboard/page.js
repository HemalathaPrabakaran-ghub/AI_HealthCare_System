'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PatientDashboard() {
  const [showProfile, setShowProfile] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Hema',
    email: 'hema@example.com',
    phone: '+91 98000 00000',
    uid: 'NXG-88291',
    role: 'Patient'
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedName = localStorage.getItem('userName');
      const storedEmail = localStorage.getItem('userEmail');
      const storedPhone = localStorage.getItem('userPhone');
      const storedUID = localStorage.getItem('userUID');

      if (storedName || storedEmail) {
        setUserData({
          name: storedName || 'Hema',
          email: storedEmail || 'hema@example.com',
          phone: storedPhone || '+91 98000 00000',
          uid: storedUID || 'NXG-88291',
          role: 'Patient'
        });
      }
    }
  }, []);

  return (
    <div className="animate-fade-in" style={{ position: 'relative' }}>
      
      {/* 👤 Side Profile Drawer (Full-Height Viewport Fix) */}
      {showProfile && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000000 }}>
          {/* Subtle Overlay - Transparent with light contrast */}
          <div 
            onClick={() => setShowProfile(false)} 
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.05)', backdropFilter: 'blur(2px)', cursor: 'pointer' }} 
          />
          
          {/* Drawer Body - Full Viewport Height with Stronger Shadow */}
          <div style={{ position: 'absolute', right: 0, top: 0, width: '100%', maxWidth: '440px', height: '100vh', background: '#FFFFFF', display: 'flex', flexDirection: 'column', padding: '2.5rem', boxShadow: '-30px 0 100px rgba(0,0,0,0.2)', animation: 'slideInRight 0.3s ease-out', borderLeft: '1px solid #EEF2F6' }}>
            <button onClick={() => setShowProfile(false)} style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', border: 'none', background: '#F1F5F9', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontWeight: 900 }}>✕</button>
            
            <div style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '1.5rem' }}>
              <div style={{ width: '110px', height: '110px', borderRadius: '35px', background: 'linear-gradient(135deg, #49CBA4, #31A5F5)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 950, margin: '0 auto 1.5rem', boxShadow: '0 15px 40px rgba(73, 203, 164, 0.3)' }}>
                {userData.name[0]}
              </div>
              <h2 style={{ fontSize: '1.9rem', fontWeight: 950, color: '#1A1A1A', marginBottom: '0.25rem', letterSpacing: '-1px' }}>{userData.name}</h2>
              <span style={{ padding: '0.35rem 1.1rem', background: '#E9F7F2', color: '#49CBA4', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 900 }}>Premium Patient</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
                <div style={{ padding: '1.5rem', background: '#FFFFFF', borderRadius: '25px', border: '1px solid #EEF2F6', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                   <p style={{ fontSize: '0.7rem', fontWeight: 950, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem' }}>Contact Essentials</p>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.6rem' }}>
                      <span style={{ fontSize: '1.1rem' }}>📧</span>
                      <p style={{ fontWeight: 800, color: '#1A1A1A', fontSize: '1.05rem' }}>{userData.email}</p>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <span style={{ fontSize: '1.1rem' }}>📞</span>
                      <p style={{ fontWeight: 800, color: '#1A1A1A', fontSize: '1.05rem' }}>{userData.phone}</p>
                   </div>
                </div>

                <div style={{ padding: '1.5rem', background: '#FFFFFF', borderRadius: '25px', border: '1px solid #EEF2F6', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                   <p style={{ fontSize: '0.7rem', fontWeight: 950, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem' }}>Clinical Data</p>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1.5px dashed #F1F5F9', paddingBottom: '0.75rem' }}>
                      <span style={{ color: '#64748B', fontWeight: 750 }}>Record UID</span>
                      <span style={{ fontWeight: 950, color: '#1A1A1A' }}>{userData.uid}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B', fontWeight: 750 }}>Interface</span>
                      <span style={{ fontWeight: 950, color: '#1A1A1A' }}>English (US)</span>
                   </div>
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                   <Link href="/patient/onboarding" style={{ padding: '1.1rem 2.2rem', background: '#1A1A1A', color: 'white', borderRadius: '18px', display: 'inline-block', fontWeight: 900, textDecoration: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
                     View Detailed Analytics
                   </Link>
                   <p style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 800, marginTop: '1.25rem' }}>Vault Synced: Just now</p>
                </div>
            </div>
          </div>
        </div>
      )}

      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.25rem', fontWeight: 700 }}>Overview</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.05rem', fontWeight: 600 }}>Welcome back, {userData.name}.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>

        {/* Card 1: Appointments */}
        <div className="card-3d" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
            <p className="stat-label">Upcoming Encounters</p>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
            <span className="stat-number" style={{ color: '#1A1A1A' }}>2</span>
            <span style={{ fontSize: '0.95rem', color: 'var(--primary-green)', fontWeight: 750 }}>Confirmed slots</span>
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f9fafb', borderRadius: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>Dr</div>
            <div>
              <p style={{ fontWeight: 800, fontSize: '0.95rem' }}>Stephen Strange</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700 }}>10:00 AM Today</p>
            </div>
          </div>
        </div>

        {/* Card 2: Specialist Booking (Gradient) */}
        <div className="card-3d card-gradient" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.2 }}>Need to see<br />a specialist?</h3>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>
              </div>
            </div>
            <p style={{ opacity: 0.9, marginBottom: '2rem', fontSize: '0.95rem', lineHeight: '1.5', fontWeight: 600 }}>Check doctor availability instantly and secure your spot.</p>
          </div>
          <Link href="/patient/book" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', color: '#31A5F5', textDecoration: 'none', padding: '1.1rem 1.5rem', fontWeight: 950, borderRadius: '15px' }}>
            Schedule Consultation
          </Link>
        </div>

        {/* Card 3: AI Triage */}
        <div className="card-3d" style={{ padding: '2rem', border: '1.5px solid #EEF2F6', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
            <p className="stat-label" style={{ color: '#31A5F5' }}>Gemini AI Assistant</p>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#F0F9FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '18px' }}>✨</span>
            </div>
          </div>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '0.75rem', color: '#1A1A1A', fontWeight: 850 }}>Instant Triage</h3>
          <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.92rem', lineHeight: '1.5', fontWeight: 700 }}>Upload a medical report for an instant clinical overview.</p>
          <Link href="/patient/ai-assistant" className="btn-primary" style={{ background: '#31A5F5', color: 'white', padding: '1.1rem 1.5rem', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', borderRadius: '15px', fontWeight: 950 }}>
            Start Secure Chat
          </Link>
        </div>

        {/* Card 4: Manage Details */}
        <div 
          onClick={() => setShowProfile(true)} 
          className="card-3d" 
          style={{ padding: '2rem', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'all 0.3s', border: '1.5px solid #F1F5F9' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
            <p className="stat-label">My Profile</p>
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #E2E8F0' }}>
              <span style={{ fontSize: '1.2rem', opacity: 0.7 }}>👤</span>
            </div>
          </div>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '0.75rem', color: '#1A1A1A', fontWeight: 850 }}>Manage Details</h3>
          <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.92rem', lineHeight: '1.5', fontWeight: 700 }}>Review your health metrics and emergency contacts.</p>

          <button 
            className="btn-primary" 
            style={{ 
              border: 'none', 
              background: '#1A1A1A', 
              color: 'white', 
              padding: '1.1rem 1.5rem', 
              marginTop: 'auto', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              cursor: 'pointer', 
              fontWeight: 950, 
              borderRadius: '15px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
            }}
          >
            Review Analytics
          </button>
        </div>

      </div>

      <style jsx global>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}

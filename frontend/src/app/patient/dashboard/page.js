'use client';
import Link from 'next/link';

export default function PatientDashboard() {
  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.25rem', fontWeight: 700 }}>Overview</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.05rem', fontWeight: 600 }}>Welcome back, Stark.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>

        {/* Stat Card 1: Appointments */}
        <div className="card-3d" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
            <p className="stat-label">Upcoming Encounters</p>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
            <span className="stat-number" style={{ color: 'var(--text-main)' }}>2</span>
            <span style={{ fontSize: '0.95rem', color: 'var(--primary-green)', fontWeight: 700 }}>Confirmed slots</span>
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f9fafb', borderRadius: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>Dr</div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Stephen Strange</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>10:00 AM Today</p>
            </div>
          </div>
        </div>

        {/* Action Card: Booking (Gradient) */}
        <div className="card-3d card-gradient" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.2 }}>Need to see<br />a specialist?</h3>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>
              </div>
            </div>
            <p style={{ opacity: 0.9, marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.5', fontWeight: 500 }}>Browse the hospital directory, check doctor availability instantly, and secure your time slot.</p>
          </div>
          <Link href="/patient/book" className="btn-primary" style={{ display: 'inline-block', textAlign: 'center', background: 'white', color: 'var(--primary-blue)', textDecoration: 'none', padding: '1rem 1.5rem' }}>
            Schedule Consultation
          </Link>
        </div>

        {/* AI Triage Card */}
        <div className="card-3d" style={{ padding: '2rem', border: '2px solid rgba(49, 165, 245, 0.4)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
            <p className="stat-label" style={{ color: 'var(--primary-blue)' }}>Gemini AI Assistant</p>
            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'var(--light-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '18px' }}>✨</span>
            </div>
          </div>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--primary-dark)', letterSpacing: '-0.5px' }}>Instant Triage</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: '1.5', fontWeight: 600 }}>Describe symptoms or upload a medical report image for an instant clinical overview before you book.</p>

          <Link href="/patient/ai-assistant" className="btn-primary" style={{ background: 'var(--primary-blue)', padding: '1rem 1.5rem', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Start Secure Chat
          </Link>
        </div>

      </div>
    </div>
  )
}

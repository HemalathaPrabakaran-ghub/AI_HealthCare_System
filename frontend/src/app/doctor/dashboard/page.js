'use client';
export default function DoctorDashboard() {
  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.25rem', fontWeight: 800 }}>Schedule Overview</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.05rem', fontWeight: 600 }}>Dr. Smith, here are your appointments for today.</p>

      <div className="card-3d" style={{ background: 'white' }}>
         <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--text-main)', fontWeight: 800 }}>Today's Encounters</h3>
         </div>
         
         <div style={{ padding: '2rem' }}>
           {/* Appointment Card */}
           <div style={{ border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(8px)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
           >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>TS</div>
                  <div>
                    <p style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-main)' }}>10:00 AM - Tony Stark</p>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Neurology Consultation • First Visit</span>
                  </div>
                </div>
                <span style={{ padding: '0.4rem 1rem', background: '#ecfdf5', color: 'var(--primary-green)', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 700 }}>Checked In</span>
              </div>
              
              <div style={{ padding: '1.25rem', background: 'var(--light-blue)', borderRadius: '12px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '16px' }}>✨</span>
                  <p style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--primary-blue)' }}>Gemini Clinical Insight</p>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: '1.6', fontWeight: 500 }}>Patient reports persistent headaches and visual aura for 2 days. No prior history of migraines in the AI Log. Uploaded MRI scans show no immediate abnormalities. <strong style={{color: 'var(--primary-blue)'}}>Recommendation</strong>: Assess for hemiplegic migraine.</p>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-primary" style={{ padding: '0.65rem 1.5rem', fontSize: '0.9rem', width: 'auto' }}>Start Encounter</button>
                <button style={{ padding: '0.65rem 1.5rem', fontSize: '0.9rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '99px', cursor: 'pointer', fontWeight: 700, color: 'var(--text-muted)', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                  onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'; e.target.style.color = 'var(--text-main)'; }}
                  onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; e.target.style.color = 'var(--text-muted)'; }}
                >
                  View Medical Files
                </button>
              </div>
           </div>

           {/* Standard Follow-up */}
           <div style={{ border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(8px)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
           >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#f3f4f6', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>MJ</div>
                  <div>
                    <p style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-main)' }}>11:30 AM - Mary Jane</p>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Standard Follow-up • Routine</span>
                  </div>
              </div>
              
              <button className="btn-primary" style={{ padding: '0.65rem 1.5rem', fontSize: '0.9rem', background: '#f9fafb', color: 'var(--text-main)', boxShadow: 'none', border: '1px solid var(--border-color)', width: 'auto' }}
                  onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'; e.target.style.background = '#ffffff'; }}
                  onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; e.target.style.background = '#f9fafb'; }}
              >
                View Notes
              </button>
           </div>
         </div>
      </div>
    </div>
  )
}

'use client';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function PatientLayout({ children }) {
  const pathname = usePathname();
  const [userData, setUserData] = useState({ name: 'Hema' });
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedName = localStorage.getItem('userName');
      if (storedName) {
        setUserData({ name: storedName });
      }
      // Role guard: ensure only Patient can access this layout
      const role = localStorage.getItem('userRole');
      if (role && role.toLowerCase() !== 'patient') {
        // Redirect to appropriate dashboard based on role
        if (role.toLowerCase() === 'doctor') {
          router.push('/doctor/dashboard');
        } else {
          router.push('/'); // fallback to login
        }
      }
    }
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#FAFAFA', position: 'relative' }}>
      
      {/* Subtle Background Pattern Layer */}
      <div style={{ position: 'fixed', inset: 0, backgroundImage: 'url(/medical_pattern_bg.png)', backgroundSize: '700px', backgroundRepeat: 'repeat', opacity: 0.8, pointerEvents: 'none', zIndex: 0 }} />

      {/* Sidebar Navigation */}
      <nav style={{ width: '270px', borderRight: '1px solid #E0E0E0', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', background: '#FFFFFF', position: 'fixed', height: '100vh', zIndex: 100 }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#49CBA4', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <h2 style={{ background: 'linear-gradient(135deg, #1A1A1A 30%, #49CBA4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.5px' }}>NextGen Health</h2>
        </div>
        
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li><Link href="/patient/dashboard" className={`nav-link-v2 ${pathname === '/patient/dashboard' ? 'active' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            Dashboard
          </Link></li>
          <li><Link href="/patient/book" className={`nav-link-v2 ${pathname === '/patient/book' ? 'active' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Schedule
          </Link></li>
          <li><Link href="/patient/ai-assistant" className={`nav-link-v2 ${pathname === '/patient/ai-assistant' ? 'active' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            AI Assistant
          </Link></li>
          <li><Link href="/patient/history" className={`nav-link-v2 ${pathname === '/patient/history' ? 'active' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Records
          </Link></li>
          <li><Link href="/patient/pharmacy" className={`nav-link-v2 ${pathname === '/patient/pharmacy' ? 'active' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            Pharmacy
          </Link></li>
        </ul>
        
        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
          <Link href="/" className="nav-link-v2 signout-link" style={{ color: '#ef4444' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </Link>
        </div>
      </nav>
      
      {/* Main Container */}
      <div style={{ flex: 1, marginLeft: '270px', display: 'flex', flexDirection: 'column', minWidth: 0, overflowX: 'hidden' }}>
        
        {/* Top Header with Profile */}
        <header style={{ height: '80px', background: '#FFFFFF', borderBottom: '1px solid #E0E0E0', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 2rem', position: 'sticky', top: 0, zIndex: 90, flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.4rem 0.75rem', borderRadius: '16px', transition: 'all 0.3s', cursor: 'pointer' }} className="profile-trigger">
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '1.75rem', fontWeight: 950, color: '#1A1A1A', margin: 0, letterSpacing: '-0.5px', textTransform: 'capitalize' }}>{userData.name}</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 750, color: '#49CBA4', margin: 0 }}>Premium Patient</p>
              </div>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #49CBA4, #31A5F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 950, fontSize: '1.6rem', boxShadow: '0 6px 15px rgba(73, 203, 164, 0.25)' }}>
                {userData.name.charAt(0).toUpperCase()}
              </div>
            </div>
        </header>

        {/* Main Content Area */}
        <main style={{ flex: 1, padding: '2rem', background: 'transparent', position: 'relative', zIndex: 1 }}>
          {children}
        </main>
      </div>

      <style jsx global>{`
        .nav-link-v2 {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1.25rem;
          border-radius: 14px;
          color: #64748B;
          text-decoration: none;
          font-weight: 700;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        .nav-link-v2:hover {
          background: #F8FAFC;
          color: #1A1A1A;
          transform: translateX(5px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.03);
        }
        .nav-link-v2.active {
          background: linear-gradient(135deg, #49CBA4, #31A5F5);
          color: #FFFFFF;
          box-shadow: 0 8px 20px rgba(73, 203, 164, 0.3);
        }
        .nav-link-v2.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          background: #FFFFFF;
          border-radius: 4px;
        }
        .nav-link-v2 svg {
          stroke: currentColor;
          transition: transform 0.4s ease;
        }
        .nav-link-v2:hover svg {
          transform: scale(1.1);
        }
        .signout-link:hover {
          background: #FEF2F2 !important;
          color: #DC2626 !important;
          box-shadow: none !important;
        }
        .profile-trigger:hover {
          background: #F8FAFC;
        }
        .profile-trigger:hover div:nth-child(2) {
          transform: translateY(-4px);
          box-shadow: 0 12px 25px rgba(73, 203, 164, 0.4);
        }
      `}</style>
    </div>
  );
}

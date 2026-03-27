'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function PatientLayout({ children }) {
  const pathname = usePathname();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#FAFAFA' }}>
      
      {/* Sidebar Navigation */}
      <nav style={{ width: '270px', borderRight: '1px solid #E0E0E0', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', background: '#FFFFFF', position: 'fixed', height: '100vh', zIndex: 100 }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#49CBA4', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <h2 style={{ color: '#1A1A1A', fontSize: '1.35rem', fontWeight: 800 }}>NextGen Health</h2>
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
          <Link href="/" className="nav-link-v2" style={{ color: '#ef4444' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </Link>
        </div>
      </nav>
      
      {/* Main Container */}
      <div style={{ flex: 1, marginLeft: '270px', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Header with Profile */}
        <header style={{ height: '80px', background: '#FFFFFF', borderBottom: '1px solid #E0E0E0', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 3rem', position: 'sticky', top: 0, zIndex: 90 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1A1A1A', margin: 0 }}>Surendar M</p>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#49CBA4', margin: 0 }}>Premium Patient</p>
            </div>
            <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: 'linear-gradient(135deg, #49CBA4, #31A5F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1.1rem', boxShadow: '0 4px 12px rgba(73, 203, 164, 0.2)' }}>
              SM
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main style={{ flex: 1, padding: '3rem', background: '#FAFAFA' }}>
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
          color: #666666;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-link-v2:hover {
          background: #F5F5F5;
          color: #1A1A1A;
        }
        .nav-link-v2.active {
          background: #E9F7F2;
          color: #49CBA4;
        }
        .nav-link-v2 svg {
          stroke: currentColor;
          transition: stroke 0.3s ease;
        }
      `}</style>
    </div>
  );
}

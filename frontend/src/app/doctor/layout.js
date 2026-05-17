'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DoctorLayout({ children }) {
  const router = useRouter();

  const handleLogout = () => {
    // Clear all stored user data
    localStorage.clear();
    router.push('/');
  };


  useEffect(() => {
    if (typeof window !== 'undefined') {
      const role = localStorage.getItem('userRole');
      if (role && role.toLowerCase() !== 'doctor') {
        if (role.toLowerCase() === 'patient') {
          router.push('/patient/dashboard');
        } else {
          router.push('/');
        }
      }
    }
  }, [router]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#ffffff' }}>
      {/* Sidebar Navigation */}
      <nav style={{ width: '270px', borderRight: '1px solid var(--border-color)', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-green)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <h2 style={{ color: 'var(--text-main)', fontSize: '1.35rem', fontWeight: 800 }}>NextGen Health</h2>
          <button onClick={handleLogout} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', marginLeft: 'auto', cursor: 'pointer' }}>Sign Out</button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <li><Link href="/doctor/dashboard" className="nav-link active">My Schedule</Link></li>
          <li><Link href="/doctor/patients" className="nav-link">Patient Directory</Link></li>
          <li><Link href="/doctor/consultations" className="nav-link">Past Encounters</Link></li>
          <li><Link href="/doctor/assistant" className="nav-link">Clinical Assistant</Link></li>
          <li><Link href="/doctor/no-shows" className="nav-link">Not Attended</Link></li>
        </ul>
        
      </nav>
      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '3rem', overflowY: 'auto', background: '#fafafa' }}>{children}</main>
    </div>
  );
}

'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        if (data.user?.role?.toLowerCase() === 'doctor') {
          localStorage.setItem('userEmail', email);
           localStorage.setItem('userName', email.split('@')[0]);
           localStorage.setItem('userPhone', '+91 99000 00000');
           localStorage.setItem('userRole', 'Doctor');
           router.push('/doctor/dashboard');
          localStorage.setItem('userName', email.split('@')[0]);
          localStorage.setItem('userPhone', '+91 99000 00000');
          router.push('/doctor/dashboard');
        } else {
          localStorage.setItem('userEmail', email);
           localStorage.setItem('userName', email.split('@')[0]);
           localStorage.setItem('userPhone', '+91 98000 00000');
           localStorage.setItem('userRole', 'Patient');
           router.push('/patient/dashboard');
          localStorage.setItem('userName', email.split('@')[0]);
          localStorage.setItem('userPhone', '+91 98000 00000');
          router.push('/patient/dashboard');
        }
      } else {
        setErrorMsg(data.message || 'Invalid credentials');
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
        setErrorMsg('An unexpected error occurred.');
        setLoading(false);
    }
  }

  return (
    <div suppressHydrationWarning style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAFAFA', position: 'relative', padding: '1rem' }}>
      
      {/* Subtle Background Pattern Layer */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/medical_pattern_bg.png)', backgroundSize: '700px', backgroundRepeat: 'repeat', opacity: 0.8, pointerEvents: 'none', zIndex: 0 }}></div>

      <div className="login-panel" style={{ width: '100%', maxWidth: '440px', padding: '3.5rem', textAlign: 'center', zIndex: 1, position: 'relative' }}>
        
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '18px', background: 'linear-gradient(135deg, #49CBA4, #31A5F5)', color: 'white',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 12px 28px rgba(73, 203, 164, 0.4)'
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 950, background: 'linear-gradient(135deg, #1A1A1A, #1A1A1A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.5px' }}>NextGen Healthcare</h2>
          <p style={{ color: '#64748B', marginTop: '0.5rem', fontSize: '1rem', fontWeight: 700 }}>Secure Health Portal</p>
        </div>

        <form onSubmit={handleLogin} style={{ textAlign: 'left' }} autoComplete="off">
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, color: '#1A1A1A', marginBottom: '0.6rem' }} htmlFor="email">Email Address</label>
            <input id="email" type="email" className="login-input" placeholder="user@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="new-password" />
          </div>
          
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <label style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1A1A1A' }} htmlFor="password">Password</label>
              <a href="#" style={{ fontSize: '0.85rem', color: '#49CBA4', fontWeight: 800, textDecoration: 'none' }}>Forgot?</a>
            </div>
            <input id="password" type="password" className="login-input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" />
          </div>

          <button type="submit" className="login-btn" style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
        {errorMsg && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div style={{ background: '#fff', padding: '2rem 1.5rem', borderRadius: '12px', maxWidth: '360px', width: '100%', boxShadow: '0 8px 20px rgba(0,0,0,0.15)', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '1rem', color: '#1A1A1A' }}>Login Error</h3>
              <p style={{ marginBottom: '1.5rem', color: '#64748B' }}>{errorMsg}</p>
              <button onClick={() => setErrorMsg('')} style={{ background: '#49CBA4', color: '#fff', border: 'none', padding: '0.8rem 1.2rem', borderRadius: '8px', cursor: 'pointer' }}>Close</button>
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.95rem', color: '#64748B', fontWeight: 700 }}>
          Don't have an account? <Link href="/register" style={{ color: '#1A1A1A', fontWeight: 900, textDecoration: 'none', marginLeft: '0.5rem', borderBottom: '2px solid #1A1A1A' }}>Register now</Link>
        </div>
      </div>

      <style jsx global>{`
        .login-panel {
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          border-radius: 40px;
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.5);
          animation: floatUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
          transform: translateY(40px);
        }
        
        @keyframes floatUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-input {
          width: 100%;
          padding: 1.25rem 1.4rem;
          background: rgba(255, 255, 255, 0.6);
          border: 2px solid rgba(255, 255, 255, 0.8);
          border-radius: 20px;
          font-size: 1.05rem;
          font-weight: 700;
          color: #1A1A1A;
          outline: none;
          transition: all 0.3s ease;
          box-shadow: inset 0 2px 5px rgba(0,0,0,0.02);
        }

        .login-input:focus {
          background: #FFFFFF;
          border-color: #49CBA4;
          box-shadow: 0 0 0 5px rgba(73, 203, 164, 0.15);
        }

        .login-input::placeholder {
          color: #94A3B8;
          font-weight: 600;
        }

        .login-btn {
          width: 100%;
          padding: 1.4rem;
          background: linear-gradient(135deg, #1A1A1A, #2D3748);
          color: #FFFFFF;
          border: none;
          border-radius: 22px;
          font-size: 1.2rem;
          font-weight: 900;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }

        .login-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
          background: linear-gradient(135deg, #2D3748, #1A1A1A);
        }
      `}</style>
    </div>
  );
}

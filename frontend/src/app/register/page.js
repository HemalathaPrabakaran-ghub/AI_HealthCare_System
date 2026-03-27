'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '', phone: '', email: '', password: '', role: 'Patient'
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        if (formData.role === 'Doctor') {
          router.push('/doctor/dashboard');
        } else {
          router.push('/patient/dashboard');
        }
      } else {
        alert('Registration failed: ' + (data.message || 'Could not save to Creator'));
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      alert('An external error occurred.');
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'var(--bg-main)' }}>

      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-dark)' }}>Create Account</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem', fontSize: '0.9rem' }}>Join the NextGen Health Network</p>
        </div>

        {/* Role Selector Tabs */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button 
            type="button"
            onClick={() => setFormData({...formData, role: 'Patient'})}
            style={{
              flex: 1, padding: '0.65rem', borderRadius: '6px', fontWeight: 500, fontSize: '0.9rem',
              border: formData.role === 'Patient' ? '1px solid var(--primary-green)' : '1px solid var(--card-border)',
              background: formData.role === 'Patient' ? '#ecfdf5' : '#f8fafc',
              color: formData.role === 'Patient' ? 'var(--primary-green)' : 'var(--text-muted)',
              cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            Patient
          </button>
          <button 
            type="button"
            onClick={() => setFormData({...formData, role: 'Doctor'})}
            style={{
              flex: 1, padding: '0.65rem', borderRadius: '6px', fontWeight: 500, fontSize: '0.9rem',
              border: formData.role === 'Doctor' ? '1px solid var(--primary-blue)' : '1px solid var(--card-border)',
              background: formData.role === 'Doctor' ? '#f0f9ff' : '#f8fafc',
              color: formData.role === 'Doctor' ? 'var(--primary-blue)' : 'var(--text-muted)',
              cursor: 'pointer', transition: 'all 0.2s'
            }}
          >
            Doctor
          </button>
        </div>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label className="input-label" htmlFor="username">Full Name</label>
            <input 
              id="username" name="username" type="text" className="input-field" 
              placeholder="John Doe" value={formData.username} onChange={handleChange} required
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="phone">Phone Number</label>
            <input 
              id="phone" name="phone" type="tel" className="input-field" 
              placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} required
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="email">Email Address</label>
            <input 
              id="email" name="email" type="email" className="input-field" 
              placeholder="patient@example.com" value={formData.email} onChange={handleChange} required
            />
          </div>
          
          <div className="input-group">
            <label className="input-label" htmlFor="password">Password</label>
            <input 
              id="password" name="password" type="password" className="input-field" 
              placeholder="••••••••" value={formData.password} onChange={handleChange} required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Registering...' : `Register as ${formData.role}`}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link href="/" style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>Sign in here</Link>
        </div>
      </div>
    </div>
  );
}

'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function BookAppointment() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [loading, setLoading] = useState(false);

  const doctors = [
    { id: 1, name: 'Dr. Stephen Strange', specialty: 'Neurology', fees: '$150', available: ['10:00 AM', '02:00 PM', '04:00 PM'] },
    { id: 2, name: 'Dr. Jane Foster', specialty: 'Cardiology', fees: '$200', available: ['09:00 AM', '11:30 AM'] },
    { id: 3, name: 'Dr. Bruce Banner', specialty: 'General Practice', fees: '$100', available: ['01:00 PM', '03:00 PM'] }
  ];

  const handleBook = async (doc, time) => {
    setLoading(true);
    try {
      const res = await fetch('/api/appointments/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ doctorId: doc.id, time }) });
      if (res.ok) alert(`Successfully requested appointment with ${doc.name} at ${time}. Preparing to sync with Zoho Creator.`);
      else alert('Booking failed');
    } catch(e) {
      alert('Error booking appointment.');
    }
    setLoading(false);
  }

  const filteredDoctors = selectedSpecialty === 'All' ? doctors : doctors.filter(d => d.specialty.includes(selectedSpecialty));

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '0.25rem', fontWeight: 800 }}>Physician Directory</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 600 }}>Find a specialist and secure your time slot instantly.</p>
        </div>
        <Link href="/patient/dashboard" style={{ padding: '0.75rem 1.5rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '99px', color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: 600, boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s' }}>
          ← Back to Dashboard
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {['All', 'General Practice', 'Neurology', 'Cardiology'].map(spec => (
          <button 
            key={spec} 
            onClick={() => setSelectedSpecialty(spec)}
            style={{
              padding: '0.65rem 1.5rem', borderRadius: '99px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              background: selectedSpecialty === spec ? 'var(--text-main)' : '#ffffff',
              color: selectedSpecialty === spec ? '#ffffff' : 'var(--text-muted)',
              border: selectedSpecialty === spec ? '1px solid var(--text-main)' : '1px solid var(--border-color)',
              boxShadow: selectedSpecialty === spec ? '0 4px 10px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            {spec}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
        {filteredDoctors.map(doc => (
           <div key={doc.id} className="card-3d" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: 800 }}>{doc.name}</h3>
                  <div style={{ display: 'inline-block', marginTop: '0.5rem', padding: '0.35rem 0.85rem', background: 'var(--light-blue)', borderRadius: '99px' }}>
                    <p style={{ color: 'var(--primary-blue)', fontSize: '0.8rem', fontWeight: 700 }}>{doc.specialty}</p>
                  </div>
                </div>
                <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-green)', fontWeight: 800 }}>
                  {doc.fees.replace('$', '')}
                </div>
              </div>
              
              <div style={{ paddingTop: '1.5rem', borderTop: '1px dashed var(--border-color)' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: 700 }}>Available Time Slots</p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {doc.available.map(time => (
                    <button 
                      key={time} 
                      onClick={() => handleBook(doc, time)}
                      disabled={loading}
                      style={{ padding: '0.6rem 1rem', fontSize: '0.85rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer', color: 'var(--text-main)', fontWeight: 700, transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
                      onMouseEnter={(e) => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)'; e.target.style.borderColor = 'var(--primary-blue)'; e.target.style.color = 'var(--primary-blue)'; }}
                      onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; e.target.style.borderColor = 'var(--border-color)'; e.target.style.color = 'var(--text-main)'; }}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
           </div>
        ))}
      </div>
    </div>
  )
}

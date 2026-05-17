'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function BookAppointment() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [loading, setLoading] = useState(false);
  const [bookedInfo, setBookedInfo] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);

  const doctors = [
    { id: 1, name: 'Dr. Vanitha Muralikumar', specialty: 'Neurology', fees: '$150', available: ['10:00 AM', '02:00 PM', '04:00 PM'] },
    { id: 2, name: 'Dr. Joseph Sebastian', specialty: 'Cardiology', fees: '$200', available: ['09:00 AM', '11:30 AM'] },
    { id: 3, name: 'Dr. Santosh Kumar', specialty: 'General Practice', fees: '$150', available: ['01:00 PM', '03:00 PM'] },
    { id: 4, name: 'Dr. Amalapaul', specialty: 'Gynacologist', fees: '$200', available: ['01:00 PM', '03:00 PM'] },
    { id: 5, name: 'Dr. Sarojini', specialty: 'Physician', fees: '$150', available: ['01:00 PM', '03:00 PM'] },
    { id: 6, name: 'Dr. Vimala', specialty: 'General Doctor', fees: '$250', available: ['01:00 PM', '03:00 PM'] },
    { id: 7, name: 'Dr. Sathish Kumar', specialty: 'Ornithologist', fees: '$200', available: ['01:00 PM', '03:00 PM'] },
    { id: 8, name: 'Dr. Sridhar', specialty: 'Orthologist', fees: '$200', available: ['01:00 PM', '03:00 PM'] },
    { id: 9, name: 'Dr. Aditi Rao', specialty: 'Neurology', fees: '$180', available: ['11:00 AM', '03:00 PM'] },
    { id: 10, name: 'Dr. Rajesh Khanna', specialty: 'Neurology', fees: '$160', available: ['09:00 AM', '12:00 PM'] },
    { id: 11, name: 'Dr. Sanjay Gupta', specialty: 'Cardiology', fees: '$220', available: ['10:30 AM', '02:30 PM'] },
    { id: 12, name: 'Dr. Priya Patel', specialty: 'Cardiology', fees: '$190', available: ['08:30 AM', '01:30 PM'] },
    { id: 13, name: 'Dr. Sameer Deshmukh', specialty: 'Neurology', fees: '$170', available: ['09:00 AM', '01:00 PM'] },
    { id: 14, name: 'Dr. Kavita Reddy', specialty: 'Neurology', fees: '$185', available: ['10:00 AM', '02:00 PM'] },
    { id: 15, name: 'Dr. Rohan Joshi', specialty: 'Neurology', fees: '$165', available: ['11:00 AM', '03:00 PM'] },
    { id: 16, name: 'Dr. Anjali Menon', specialty: 'Neurology', fees: '$195', available: ['08:00 AM', '12:00 PM'] },
    { id: 17, name: 'Dr. Varun Bhatia', specialty: 'Neurology', fees: '$175', available: ['09:30 AM', '01:30 PM'] },
    { id: 18, name: 'Dr. Neha Kapoor', specialty: 'Neurology', fees: '$180', available: ['10:30 AM', '02:30 PM'] },
    { id: 19, name: 'Dr. Siddharth Malhotra', specialty: 'Neurology', fees: '$200', available: ['11:30 AM', '03:30 PM'] },
    { id: 20, name: 'Dr. Pooja Hegde', specialty: 'Neurology', fees: '$190', available: ['09:00 AM', '04:00 PM'] },
    { id: 21, name: 'Dr. Manish Tiwari', specialty: 'Neurology', fees: '$160', available: ['08:30 AM', '12:30 PM'] },
    { id: 22, name: 'Dr. Shruti Iyer', specialty: 'Neurology', fees: '$175', available: ['10:00 AM', '03:00 PM'] },
    { id: 23, name: 'Dr. Amit Singhania', specialty: 'Cardiology', fees: '$210', available: ['09:00 AM', '01:00 PM'] },
    { id: 24, name: 'Dr. Riya Sen', specialty: 'Cardiology', fees: '$225', available: ['10:00 AM', '02:00 PM'] },
    { id: 25, name: 'Dr. Vishal Bhardwaj', specialty: 'Cardiology', fees: '$205', available: ['11:00 AM', '03:00 PM'] },
    { id: 26, name: 'Dr. Deepa Krishnan', specialty: 'Cardiology', fees: '$235', available: ['08:00 AM', '12:00 PM'] },
    { id: 27, name: 'Dr. Rahul Saxena', specialty: 'Cardiology', fees: '$215', available: ['09:30 AM', '01:30 PM'] },
    { id: 28, name: 'Dr. Shreya Verma', specialty: 'Cardiology', fees: '$220', available: ['10:30 AM', '02:30 PM'] },
    { id: 29, name: 'Dr. Akshay Bansal', specialty: 'Cardiology', fees: '$240', available: ['11:30 AM', '03:30 PM'] },
    { id: 30, name: 'Dr. Vidya Sundaram', specialty: 'Cardiology', fees: '$230', available: ['09:00 AM', '04:00 PM'] },
    { id: 31, name: 'Dr. Hrithik Marwah', specialty: 'Cardiology', fees: '$200', available: ['08:30 AM', '12:30 PM'] },
    { id: 32, name: 'Dr. Divya Aggarwal', specialty: 'Cardiology', fees: '$215', available: ['10:00 AM', '03:00 PM'] },
    { id: 33, name: 'Dr. Sandeep Varma', specialty: 'General Practice', fees: '$140', available: ['10:00 AM', '02:00 PM'] },
    { id: 34, name: 'Dr. Meenakshi Sharma', specialty: 'General Practice', fees: '$155', available: ['09:00 AM', '01:00 PM'] },
    { id: 35, name: 'Dr. Harish Chandra', specialty: 'General Practice', fees: '$145', available: ['11:00 AM', '03:00 PM'] },
    { id: 36, name: 'Dr. Lakshmi Narayan', specialty: 'General Practice', fees: '$160', available: ['08:00 AM', '12:00 PM'] },
    { id: 37, name: 'Dr. Suresh Gopinath', specialty: 'General Practice', fees: '$150', available: ['09:30 AM', '01:30 PM'] }
  ];

  const handleBook = async (doc, time) => {
    setLoading(true);
    try {
      const res = await fetch('/api/appointments/book', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ doctorId: doc.id, time }) 
      });
      if (res.ok) {
        setBookedSlots(prev => [...prev, `${doc.id}-${time}`]);
        setBookedInfo({ doctor: doc.name, time });

        // Save to localStorage for demo sync
        const newAppt = {
          id: Date.now(),
          time,
          patient: 'Hema', // Assuming demo user is Hema
          type: `${doc.specialty} Consultation`,
          status: 'Confirmed',
          initials: 'H',
          color: '#8b5cf6',
          insight: `New appointment booked for ${doc.name} at ${time}. AI is preparing the initial intake assessment.`
        };
        const existing = JSON.parse(localStorage.getItem('nextgen_appointments') || '[]');
        localStorage.setItem('nextgen_appointments', JSON.stringify([newAppt, ...existing]));
      } else {
        alert('Booking failed');
      }
    } catch (e) {
      alert('Error booking appointment.');
    }
    setLoading(false);
  }

  const filteredDoctors = selectedSpecialty === 'All' ? doctors : doctors.filter(d => d.specialty.includes(selectedSpecialty));

  return (
    <>
      <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '2.2rem', color: 'var(--text-main)', marginBottom: '0.2rem', fontWeight: 800 }}>Physician Directory</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600 }}>Find a specialist and secure your time slot instantly.</p>
          </div>
          <Link href="/patient/dashboard" style={{ padding: '0.6rem 1.25rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '99px', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600, boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s' }}>
            ← Back
          </Link>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {['All', 'General Practice', 'Neurology', 'Cardiology'].map(spec => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              style={{
                padding: '0.5rem 1.25rem', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {filteredDoctors.map(doc => (
            <div key={doc.id} className="card-3d" style={{ padding: '1.5rem' }}>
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

              <div style={{ paddingTop: '1.25rem', borderTop: '1px dashed var(--border-color)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 700 }}>Available Time Slots</p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {doc.available.map(time => {
                    const isBooked = bookedSlots.includes(`${doc.id}-${time}`);
                    return (
                      <button
                        key={time}
                        onClick={() => handleBook(doc, time)}
                        disabled={loading || isBooked}
                        style={{ 
                          padding: '0.6rem 1rem', 
                          fontSize: '0.85rem', 
                          background: isBooked ? '#f3f4f6' : '#ffffff', 
                          border: '1px solid var(--border-color)', 
                          borderRadius: '12px', 
                          cursor: isBooked ? 'not-allowed' : 'pointer', 
                          color: isBooked ? '#9ca3af' : 'var(--text-main)', 
                          fontWeight: 700, 
                          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                          opacity: isBooked ? 0.7 : 1
                        }}
                        onMouseEnter={(e) => { 
                          if (!isBooked) {
                            e.target.style.transform = 'translateY(-3px)'; 
                            e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)'; 
                            e.target.style.borderColor = 'var(--primary-blue)'; 
                            e.target.style.color = 'var(--primary-blue)'; 
                          }
                        }}
                        onMouseLeave={(e) => { 
                          if (!isBooked) {
                            e.target.style.transform = 'translateY(0)'; 
                            e.target.style.boxShadow = 'none'; 
                            e.target.style.borderColor = 'var(--border-color)'; 
                            e.target.style.color = 'var(--text-main)'; 
                          }
                        }}
                      >
                        {isBooked ? 'Unavailable' : time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Popup */}
      {bookedInfo && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            background: '#ffffff', padding: '1.5rem', borderRadius: '24px',
            boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.3)',
            textAlign: 'center', maxWidth: '400px', width: '90%',
            maxHeight: '80vh', overflowY: 'auto',
            position: 'relative',
            border: '1px solid rgba(255, 255, 255, 0.5)'
          }}>
            <div style={{
              width: '60px', height: '60px', background: '#ecfdf5', borderRadius: '20px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem',
              color: '#10b981', transform: 'rotate(-10deg)', boxShadow: '0 15px 35px rgba(16, 185, 129, 0.15)'
            }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 style={{ fontSize: '1.4rem', color: '#1A1A1A', marginBottom: '0.5rem', fontWeight: 900, letterSpacing: '-0.5px' }}>Booked!</h2>
            <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.5rem', fontWeight: 500 }}>
              Your appointment with <span style={{ color: '#1A1A1A', fontWeight: 800 }}>{bookedInfo.doctor}</span> at <span style={{ color: '#49CBA4', fontWeight: 800 }}>{bookedInfo.time}</span> has been confirmed.
            </p>
            <button
              onClick={() => setBookedInfo(null)}
              style={{
                width: '100%', padding: '0.8rem', background: 'linear-gradient(135deg, #1A1A1A, #444)', color: '#fff',
                border: 'none', borderRadius: '12px', fontSize: '1rem', fontWeight: 700,
                cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'translateY(-3px) scale(1.02)'; e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.3)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'translateY(0) scale(1)'; e.target.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)'; }}
            >
              Confirm and Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  )
}

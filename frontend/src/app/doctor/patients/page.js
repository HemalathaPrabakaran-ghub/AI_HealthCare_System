'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { STATIC_PATIENTS } from './patientsData';

export default function PatientDirectory() {
  const [search, setSearch] = useState('');
  const [dynamicPatients, setDynamicPatients] = useState([]);

  useEffect(() => {
    // Load appointments to find newly booked patients
    const appts = JSON.parse(localStorage.getItem('nextgen_appointments') || '[]');
    
    // Create unique patient entries for those who booked
    const newPatients = appts.map(a => ({
      id: `PT-${a.id.toString().slice(-4)}`, // Generate a dummy ID
      name: a.patient,
      age: 24, // Dummy age for Hema
      gender: 'Female',
      lastVisit: '27 Apr 2026',
      condition: a.type.replace(' Consultation', ''),
      status: 'Active',
      vitals: { bp: '120/80', heartRate: '75 bpm', temp: '98.6°F', spo2: '99%' },
      labs: [],
      history: []
    }));

    setDynamicPatients(newPatients);
  }, []);

  const allPatients = [...dynamicPatients, ...STATIC_PATIENTS];

  const filteredPatients = allPatients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Patient Directory</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 600 }}>Manage and search through your complete patient base.</p>
        </div>
        <div style={{ position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Search name or ID..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ 
              width: '320px', 
              padding: '0.85rem 1.25rem', 
              borderRadius: '14px', 
              border: '1px solid var(--border-color)', 
              outline: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              boxShadow: 'var(--shadow-sm)',
              transition: 'all 0.3s'
            }}
          />
          <span style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
        </div>
      </div>

      <div className="card-3d" style={{ background: 'white', padding: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700 }}>
              <th style={{ padding: '1rem 1.5rem' }}>PATIENT ID</th>
              <th>NAME</th>
              <th>AGE/GENDER</th>
              <th>LAST VISIT</th>
              <th>PRIMARY CONDITION</th>
              <th>STATUS</th>
              <th style={{ textAlign: 'right', paddingRight: '1.5rem' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((p, idx) => (
              <tr key={p.id + idx} className="hover-row" style={{ background: '#fafafa', borderRadius: '12px', transition: 'all 0.2s' }}>
                <td style={{ padding: '1.25rem 1.5rem', fontWeight: 700, color: 'var(--primary-blue)', borderRadius: '12px 0 0 12px' }}>
                  {p.id}
                  {idx < dynamicPatients.length && <span style={{ marginLeft: '0.5rem', fontSize: '0.65rem', background: 'var(--primary-blue)', color: 'white', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>NEW</span>}
                </td>
                <td style={{ fontWeight: 800, color: 'var(--text-main)' }}>{p.name}</td>
                <td style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>{p.age}y • {p.gender}</td>
                <td style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600 }}>{p.lastVisit}</td>
                <td style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600 }}>{p.condition}</td>
                <td>
                  <span style={{ 
                    padding: '0.35rem 0.85rem', 
                    borderRadius: '99px', 
                    fontSize: '0.75rem', 
                    fontWeight: 800,
                    background: p.status === 'Critical' ? '#fff1f2' : p.status === 'Stable' ? '#f0fdf4' : '#eff6ff',
                    color: p.status === 'Critical' ? '#e11d48' : p.status === 'Stable' ? '#16a34a' : '#2563eb'
                  }}>
                    {p.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right', paddingRight: '1.5rem', borderRadius: '0 12px 12px 0' }}>
                  <Link href={`/doctor/patients/${p.id}`} style={{ 
                    padding: '0.5rem 1rem', 
                    background: 'white', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: '8px', 
                    fontSize: '0.85rem', 
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textDecoration: 'none',
                    color: 'var(--text-main)',
                    display: 'inline-block'
                  }}>
                    View Records
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPatients.length === 0 && (
          <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>No patients found matching "{search}"</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .hover-row:hover {
          background: #f1f5f9 !important;
          transform: scale(1.002);
        }
      `}</style>
    </div>
  )
}

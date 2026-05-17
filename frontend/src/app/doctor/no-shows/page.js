'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { STATIC_PATIENTS } from '../patients/patientsData';

export default function NoShowsPage() {
  const [noShows, setNoShows] = useState([]);

  useEffect(() => {
    // 1. Get attendance log
    const attendance = JSON.parse(localStorage.getItem('nextgen_attendance_log') || '{}');
    const noShowIds = Object.keys(attendance).filter(id => attendance[id] === 'Not Attended');

    // 2. Get static appointments (mapped for display)
    const staticAppts = [
      { id: '1', patientId: 'PT-1089', name: 'Mrs. Lakshmi Devi', type: 'Neurology Consultation' },
      { id: '2', patientId: 'PT-1024', name: 'Mr. Ramesh Kumar', type: 'Cardiology Follow-up' },
      { id: '3', patientId: 'PT-1102', name: 'Arjun Singh', type: 'General Checkup' }
    ];

    // 3. Get dynamic appointments from localStorage
    const dynamicAppts = JSON.parse(localStorage.getItem('nextgen_appointments') || '[]');

    // 4. Merge and Filter
    const results = [];

    noShowIds.forEach(id => {
      // Check static
      const s = staticAppts.find(a => a.id === id);
      if (s) {
        results.push({
          ...s,
          date: '27 Apr 2026',
          status: 'No Show'
        });
      } else {
        // Check dynamic
        const d = dynamicAppts.find(a => a.id.toString() === id);
        if (d) {
          results.push({
            id: d.id,
            patientId: `PT-${d.id.toString().slice(-4)}`,
            name: d.patient,
            type: d.type,
            date: '27 Apr 2026',
            status: 'No Show'
          });
        }
      }
    });

    setNoShows(results);
  }, []);

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>Not Attended</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 600 }}>Patients who missed their scheduled appointments today.</p>
      </div>

      <div className="card-3d" style={{ background: 'white', padding: '0' }}>
        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Missed Encounters Log</h3>
        </div>

        <div style={{ padding: '0' }}>
          {noShows.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', background: '#f8fafc', borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem 2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>PATIENT NAME</th>
                  <th style={{ padding: '1rem 2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>RECORD ID</th>
                  <th style={{ padding: '1rem 2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>APPOINTMENT TYPE</th>
                  <th style={{ padding: '1rem 2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>DATE</th>
                  <th style={{ padding: '1rem 2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {noShows.map((patient, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <p style={{ fontWeight: 800, color: 'var(--text-main)' }}>{patient.name}</p>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--primary-blue)', fontWeight: 700 }}>{patient.patientId}</span>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>{patient.type}</span>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 700 }}>{patient.date}</span>
                    </td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <Link href={`/doctor/patients/${patient.patientId}`} style={{ textDecoration: 'none' }}>
                        <button style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'white', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}>View Record</button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
              <h3 style={{ fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>No missed appointments</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>All patients scheduled for today have either attended or are pending.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

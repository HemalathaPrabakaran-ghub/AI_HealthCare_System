'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { STATIC_PATIENTS } from '../patientsData';

export default function PatientRecords() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    // 1. Check static data
    let found = STATIC_PATIENTS.find(p => p.id === id);
    
    // 2. Check dynamic data from localStorage if not found
    if (!found) {
      const appts = JSON.parse(localStorage.getItem('nextgen_appointments') || '[]');
      const dynPatient = appts.find(a => `PT-${a.id.toString().slice(-4)}` === id);
      if (dynPatient) {
        found = {
          id,
          name: dynPatient.patient,
          age: 24,
          gender: 'Female',
          condition: dynPatient.type.replace(' Consultation', ''),
          vitals: { bp: '120/80', heartRate: '75 bpm', temp: '98.6°F', spo2: '99%' },
          labs: [],
          history: [{ date: '27 Apr 2026', event: 'New Booking', note: `Patient scheduled a ${dynPatient.type} through the portal.` }],
          insight: `Patient is a 24-year-old female presenting for a ${dynPatient.type}. No prior clinical history in system. AI recommends standard baseline vitals and initial assessment.`
        };
      }
    }

    setPatient(found || STATIC_PATIENTS[0]);
  }, [id]);

  if (!patient) return <div style={{ padding: '2rem' }}>Loading records...</div>;

  const labs = patient.labs || [];
  const history = patient.history || [];
  const insight = patient.insight || "Patient's BP is showing a slight upward trend over the last 3 months. HbA1c is in the pre-diabetic range. Recommendation: Consider metabolic screening.";

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <Link href="/doctor/patients" style={{ textDecoration: 'none', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '0.9rem' }}>← Back to Directory</Link>
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{patient.name}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 600 }}>Record ID: <span style={{ color: 'var(--primary-blue)' }}>{patient.id}</span> • {patient.gender}, {patient.age} years old</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ padding: '0.75rem 1.5rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '12px', fontWeight: 700 }}>Download PDF</button>
          <button className="btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '12px' }}>Schedule Follow-up</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '2rem' }}>
        {/* Sidebar: Vitals & Bio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card-3d" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Current Vitals</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>BP</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#e11d48' }}>{patient.vitals.bp}</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>HEART RATE</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-green)' }}>{patient.vitals.heartRate}</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>TEMP</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>{patient.vitals.temp}</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>SpO2</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-blue)' }}>{patient.vitals.spo2}</p>
              </div>
            </div>
          </div>

          <div className="card-3d" style={{ padding: '1.5rem', background: 'var(--primary-dark)', color: 'white' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>✨ Gemini Insights</h3>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', opacity: 0.9 }}>
              {insight}
            </p>
          </div>
        </div>

        {/* Main Content: History & Labs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Lab Results Table */}
          <div className="card-3d" style={{ background: 'white' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Recent Lab Results</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--primary-blue)', fontWeight: 700 }}>View Full History</span>
            </div>
            <div style={{ padding: '1.5rem' }}>
              {labs.length > 0 ? (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <th style={{ paddingBottom: '1rem' }}>TEST NAME</th>
                      <th style={{ paddingBottom: '1rem' }}>RESULT</th>
                      <th style={{ paddingBottom: '1rem' }}>NORMAL RANGE</th>
                      <th style={{ paddingBottom: '1rem' }}>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {labs.map((lab, i) => (
                      <tr key={i} style={{ borderBottom: i === labs.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                        <td style={{ padding: '1rem 0', fontWeight: 700, color: 'var(--text-main)' }}>{lab.test}</td>
                        <td style={{ fontWeight: 800, color: lab.status === 'High' ? '#e11d48' : 'var(--text-main)' }}>{lab.result}</td>
                        <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{lab.range}</td>
                        <td>
                          <span style={{ 
                            fontSize: '0.7rem', 
                            fontWeight: 800, 
                            color: lab.status === 'High' ? '#e11d48' : '#16a34a',
                            background: lab.status === 'High' ? '#fff1f2' : '#f0fdf4',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px'
                          }}>{lab.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '2rem' }}>No lab results available for this patient.</p>
              )}
            </div>
          </div>

          {/* Medical History Timeline */}
          <div className="card-3d" style={{ background: 'white', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.5rem' }}>Clinical Timeline</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {history.length > 0 ? history.map((h, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary-blue)', marginTop: '0.4rem', flexShrink: 0, zIndex: 2 }}></div>
                  {i !== history.length - 1 && <div style={{ position: 'absolute', left: '5.5px', top: '15px', bottom: '-20px', width: '1px', background: 'var(--border-color)', zIndex: 1 }}></div>}
                  <div>
                    <p style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-blue)', marginBottom: '0.25rem' }}>{h.date}</p>
                    <p style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>{h.event}</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{h.note}</p>
                  </div>
                </div>
              )) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No clinical history found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

'use client';
import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

export default function PatientRecords() {
  const [activeTab, setActiveTab] = useState('visits');
  const [patientData, setPatientData] = useState({
    name: 'Hema',
    records: [
      {
        id: 'REC-2024-001',
        date: '24 Apr 2026',
        type: 'Cardiology Consultation',
        doctor: 'Dr. Stephen Strange',
        notes: 'Follow-up on hypertension management. Blood pressure is stabilizing. Continued current medication.',
        aiSummary: 'Patient shows improvement in systolic readings. Recommended continuing 5mg Amlodipine. Next review in 3 months.',
        vitals: { bp: '135/85', hr: '72 bpm' }
      },
      {
        id: 'REC-2024-002',
        date: '10 Apr 2026',
        type: 'General Checkup',
        doctor: 'Dr. Joseph Sebastian',
        notes: 'Routine annual checkup. Reported minor fatigue.',
        aiSummary: 'Overall health is stable. Fatigue may be linked to low Vitamin D levels observed in recent labs.',
        vitals: { bp: '128/80', hr: '68 bpm' }
      }
    ],
    labs: [
      { date: '15 Apr 2026', test: 'Complete Blood Count (CBC)', status: 'Normal', result: 'All parameters within range' },
      { date: '15 Apr 2026', test: 'Vitamin D Level', status: 'Low', result: '15 ng/mL (Range: 30-100)' },
      { date: '10 Jan 2026', test: 'Lipid Profile', status: 'Normal', result: 'LDL: 95, HDL: 55' }
    ],
    prescriptions: [
      { date: '24 Apr 2026', drug: 'Amlodipine 5mg', dosage: 'Once daily', duration: '90 days' },
      { date: '10 Apr 2026', drug: 'Vitamin D3 2000 IU', dosage: 'Once daily', duration: '30 days' }
    ]
  });

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1A1A1A', marginBottom: '0.5rem' }}>Medical Records</h1>
        <p style={{ color: '#64748B', fontWeight: 600 }}>Securely manage and review your clinical history.</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #E0E0E0', paddingBottom: '1rem' }}>
        {['visits', 'labs', 'prescriptions'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.6rem 1.2rem',
              borderRadius: '10px',
              border: 'none',
              background: activeTab === tab ? '#E9F7F2' : 'transparent',
              color: activeTab === tab ? '#49CBA4' : '#64748B',
              fontWeight: 800,
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'all 0.2s'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {activeTab === 'visits' && patientData.records.map(rec => (
          <div key={rec.id} className="card-3d" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#49CBA4', textTransform: 'uppercase', letterSpacing: '1px' }}>{rec.date}</span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.25rem' }}>{rec.type}</h3>
                <p style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 700 }}>Physician: {rec.doctor}</p>
              </div>
              <div style={{ background: '#F8FAFC', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #EEF2F6', textAlign: 'right' }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94A3B8', marginBottom: '0.2rem' }}>Vitals</p>
                <p style={{ fontWeight: 900, fontSize: '0.9rem' }}>BP: {rec.vitals.bp} | HR: {rec.vitals.hr}</p>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.75rem', color: '#1A1A1A' }}>Clinical Notes</h4>
                <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: '1.6' }}>{rec.notes}</p>
              </div>
              <div style={{ background: '#F0F9FF', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(49, 165, 245, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1rem' }}>✨</span>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#31A5F5' }}>AI Insights Summary</h4>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#334155', lineHeight: '1.6', fontStyle: 'italic' }}>{rec.aiSummary}</p>
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'labs' && (
          <div className="card-3d" style={{ overflow: 'hidden', padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #EEF2F6' }}>
                <tr>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.85rem', fontWeight: 800, color: '#64748B' }}>Date</th>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.85rem', fontWeight: 800, color: '#64748B' }}>Test Name</th>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.85rem', fontWeight: 800, color: '#64748B' }}>Result</th>
                  <th style={{ padding: '1.25rem 2rem', fontSize: '0.85rem', fontWeight: 800, color: '#64748B' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {patientData.labs.map((lab, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '1.25rem 2rem', fontWeight: 700, fontSize: '0.9rem' }}>{lab.date}</td>
                    <td style={{ padding: '1.25rem 2rem', fontWeight: 800, fontSize: '0.95rem' }}>{lab.test}</td>
                    <td style={{ padding: '1.25rem 2rem', fontSize: '0.9rem', color: '#475569' }}>{lab.result}</td>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <span style={{ 
                        padding: '0.4rem 0.75rem', 
                        borderRadius: '8px', 
                        fontSize: '0.75rem', 
                        fontWeight: 900,
                        background: lab.status === 'Normal' ? '#E9F7F2' : '#FEF2F2',
                        color: lab.status === 'Normal' ? '#49CBA4' : '#EF4444'
                      }}>
                        {lab.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {patientData.prescriptions.map((rx, i) => (
              <div key={i} className="card-3d" style={{ padding: '1.5rem', borderLeft: '5px solid #49CBA4' }}>
                <p style={{ fontSize: '0.7rem', fontWeight: 900, color: '#94A3B8', marginBottom: '0.5rem' }}>ISSUED ON {rx.date}</p>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 850, marginBottom: '0.25rem', color: '#1A1A1A' }}>{rx.drug}</h3>
                <p style={{ fontWeight: 700, color: '#475569', fontSize: '0.9rem', marginBottom: '1rem' }}>{rx.dosage}</p>
                <div style={{ padding: '0.75rem', background: '#F8FAFC', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 700, color: '#64748B' }}>
                   Duration: {rx.duration}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

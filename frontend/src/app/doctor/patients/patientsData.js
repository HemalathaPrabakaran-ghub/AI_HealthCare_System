export const STATIC_PATIENTS = [
  { 
    id: 'PT-1024', 
    name: 'Ramesh Kumar', 
    age: 45, 
    gender: 'Male', 
    lastVisit: '24 Apr 2026', 
    condition: 'Chronic Hypertension', 
    status: 'Active',
    vitals: { bp: '142/90', heartRate: '78 bpm', temp: '98.6°F', spo2: '98%' },
    labs: [
      { test: 'Blood Glucose (HbA1c)', result: '5.8%', range: '4.0 - 5.6%', status: 'High' },
      { test: 'Total Cholesterol', result: '190 mg/dL', range: '< 200 mg/dL', status: 'Normal' }
    ],
    history: [{ date: '24 Apr 2026', event: 'Cardiology Consultation', note: 'Adjusted dosage of Amlodipine.' }]
  },
  { 
    id: 'PT-1089', 
    name: 'Lakshmi Devi', 
    age: 38, 
    gender: 'Female', 
    lastVisit: '26 Apr 2026', 
    condition: 'Chronic Migraine', 
    status: 'Critical',
    vitals: { bp: '110/70', heartRate: '82 bpm', temp: '99.1°F', spo2: '99%' },
    labs: [
      { test: 'MRI Brain', result: 'Clear', range: 'N/A', status: 'Normal' },
      { test: 'ESR', result: '22 mm/hr', range: '0 - 20 mm/hr', status: 'High' }
    ],
    history: [{ date: '26 Apr 2026', event: 'Neurology Review', note: 'Severe photophobia reported. Prescribed Sumatriptan.' }]
  },
  { 
    id: 'PT-1102', 
    name: 'Arjun Singh', 
    age: 29, 
    gender: 'Male', 
    lastVisit: '15 Apr 2026', 
    condition: 'Lower Back Pain', 
    status: 'Stable',
    vitals: { bp: '120/80', heartRate: '72 bpm', temp: '98.4°F', spo2: '99%' },
    labs: [
      { test: 'Vitamin D', result: '18 ng/mL', range: '30 - 100 ng/mL', status: 'Low' }
    ],
    history: [{ date: '15 Apr 2026', event: 'Physiotherapy', note: 'L4-L5 disc compression. Recommended core exercises.' }]
  },
  { 
    id: 'PT-1145', 
    name: 'Priya Sharma', 
    age: 52, 
    gender: 'Female', 
    lastVisit: '10 Apr 2026', 
    condition: 'Diabetes Type 2', 
    status: 'Active',
    vitals: { bp: '130/85', heartRate: '75 bpm', temp: '98.7°F', spo2: '97%' },
    labs: [
      { test: 'HbA1c', result: '7.2%', range: '4.0 - 5.6%', status: 'High' }
    ],
    history: [{ date: '10 Apr 2026', event: 'Endocrinology Visit', note: 'Started Metformin 500mg BID.' }]
  }
];

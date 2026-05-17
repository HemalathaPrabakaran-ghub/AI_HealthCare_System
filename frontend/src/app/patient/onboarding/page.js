'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PatientOnboarding() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uid, setUid] = useState(null);

  const [formData, setFormData] = useState({
    dateOfBirth: '',
    bloodGroup: '',
    gender: '',
    height: '',
    weight: '',
    allergies: '',
    existingConditions: '',
    emergencyContactName: '',
    emergencyContactNumber: '',
    address: ''
  });

  useEffect(() => {
    // Grab the UID from local storage to associate this profile data
    const storedUid = localStorage.getItem('userUID');
    if (!storedUid) {
      router.push('/'); // If no UID, they shouldn't be here
    } else {
      setUid(storedUid);
    }
  }, [router]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/onboarding/patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, uid })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Successfully updated profile, redirect to dashboard
        router.push('/patient/dashboard');
      } else {
        alert('Failed to save profile details: ' + (data.message || 'Unknown error'));
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while saving your profile.');
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', display: 'flex', justifyContent: 'center', background: 'var(--bg-main)' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '700px', padding: '2.5rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-dark)' }}>Patient Onboarding</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Please complete your profile details to proceed</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          
          <div className="input-group">
            <label className="input-label" htmlFor="dateOfBirth">Date of Birth</label>
            <input type="date" id="dateOfBirth" name="dateOfBirth" className="input-field" value={formData.dateOfBirth} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="gender">Gender</label>
            <select id="gender" name="gender" className="input-field" value={formData.gender} onChange={handleChange} required>
              <option value="">-Select-</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="bloodGroup">Blood Group</label>
            <select id="bloodGroup" name="bloodGroup" className="input-field" value={formData.bloodGroup} onChange={handleChange}>
              <option value="">-Select-</option>
              <option value="A+">A+</option><option value="A-">A-</option>
              <option value="B+">B+</option><option value="B-">B-</option>
              <option value="O+">O+</option><option value="O-">O-</option>
              <option value="AB+">AB+</option><option value="AB-">AB-</option>
            </select>
          </div>

          <div className="input-group">
             {/* Empty placeholder for alignment if needed, or put Height/Weight */}
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="height">Height (cm)</label>
            <input type="number" id="height" name="height" className="input-field" placeholder="175" value={formData.height} onChange={handleChange} />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="weight">Weight (kg)</label>
            <input type="number" id="weight" name="weight" className="input-field" placeholder="70" value={formData.weight} onChange={handleChange} />
          </div>

          <div className="input-group" style={{ gridColumn: '1 / -1' }}>
            <label className="input-label" htmlFor="allergies">Allergies</label>
            <textarea id="allergies" name="allergies" className="input-field" rows="3" placeholder="List any allergies..." value={formData.allergies} onChange={handleChange}></textarea>
          </div>

          <div className="input-group" style={{ gridColumn: '1 / -1' }}>
            <label className="input-label" htmlFor="existingConditions">Existing Conditions</label>
            <textarea id="existingConditions" name="existingConditions" className="input-field" rows="3" placeholder="e.g., Diabetes, Hypertension..." value={formData.existingConditions} onChange={handleChange}></textarea>
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="emergencyContactName">Emergency Contact Name</label>
            <input type="text" id="emergencyContactName" name="emergencyContactName" className="input-field" placeholder="Jane Doe" value={formData.emergencyContactName} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="emergencyContactNumber">Emergency Contact Number</label>
            <input type="tel" id="emergencyContactNumber" name="emergencyContactNumber" className="input-field" placeholder="+1 (555) 000-0000" value={formData.emergencyContactNumber} onChange={handleChange} required />
          </div>

          <div className="input-group" style={{ gridColumn: '1 / -1' }}>
            <label className="input-label" htmlFor="address">Address</label>
            <textarea id="address" name="address" className="input-field" rows="3" placeholder="Full residential address" value={formData.address} onChange={handleChange} required></textarea>
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Saving Profile...' : 'Complete Registration'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

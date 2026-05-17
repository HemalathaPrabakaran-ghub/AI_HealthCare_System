'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DoctorOnboarding() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uid, setUid] = useState(null);

  const [formData, setFormData] = useState({
    specialization: '',
    qualification: '',
    experienceYears: '',
    consultationFee: '',
    availableDays: '',
    availableTimings: '',
    bio: '',
    status: 'Active',
    profileImage: '' // Mocking image handling for now
  });

  useEffect(() => {
    const storedUid = localStorage.getItem('userUID');
    if (!storedUid) {
      router.push('/'); 
    } else {
      setUid(storedUid);
    }
  }, [router]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/onboarding/doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, uid })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push('/doctor/dashboard');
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
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '750px', padding: '2.5rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-dark)' }}>Doctor Profile Onboarding</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Set up your professional credentials and availability</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          
          <div className="input-group">
            <label className="input-label" htmlFor="specialization">Specialization</label>
            <select id="specialization" name="specialization" className="input-field" value={formData.specialization} onChange={handleChange} required>
              <option value="">-Select-</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Dermatology">Dermatology</option>
              <option value="General Practice">General Practice</option>
              <option value="Neurology">Neurology</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="Psychiatry">Psychiatry</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="qualification">Qualification</label>
            <input type="text" id="qualification" name="qualification" className="input-field" placeholder="e.g., MBBS, MD" value={formData.qualification} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="experienceYears">Experience (Years)</label>
            <input type="number" id="experienceYears" name="experienceYears" className="input-field" placeholder="5" value={formData.experienceYears} onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="consultationFee">Consultation Fee (₹)</label>
            <input type="number" id="consultationFee" name="consultationFee" className="input-field" placeholder="500" value={formData.consultationFee} onChange={handleChange} required />
          </div>

          <div className="input-group" style={{ gridColumn: '1 / -1' }}>
            <label className="input-label" htmlFor="availableDays">Available Days</label>
            <input type="text" id="availableDays" name="availableDays" className="input-field" placeholder="e.g., Monday - Friday" value={formData.availableDays} onChange={handleChange} required />
          </div>

          <div className="input-group" style={{ gridColumn: '1 / -1' }}>
            <label className="input-label" htmlFor="availableTimings">Available Timings</label>
            <textarea id="availableTimings" name="availableTimings" className="input-field" rows="2" placeholder="e.g., 10:00 AM - 02:00 PM, 05:00 PM - 09:00 PM" value={formData.availableTimings} onChange={handleChange} required></textarea>
          </div>

          <div className="input-group" style={{ gridColumn: '1 / -1' }}>
            <label className="input-label" htmlFor="bio">Professional Bio</label>
            <textarea id="bio" name="bio" className="input-field" rows="4" placeholder="Write a short biography about your medical career..." value={formData.bio} onChange={handleChange}></textarea>
          </div>

          {/* Simple mocking for file upload. A real implementation might upload to a bucket and save the URL. */}
          <div className="input-group">
            <label className="input-label" htmlFor="profileImage">Profile Image URL</label>
            <input type="text" id="profileImage" name="profileImage" className="input-field" placeholder="https://link-to-photo.jpg" value={formData.profileImage} onChange={handleChange} />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="status">Status</label>
            <select id="status" name="status" className="input-field" value={formData.status} onChange={handleChange} required>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
            <button type="submit" className="btn-primary" style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Publishing Profile...' : 'Complete Profile'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

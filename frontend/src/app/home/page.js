export default function Home() {
  return (
    <div style={{ padding: '3rem', textAlign: 'center', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-blue)' }}>Welcome to NextGen Healthcare</h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>You have successfully authenticated with Zoho Creator.</p>
      
      <div className="glass-panel" style={{ marginTop: '3rem', padding: '2rem', maxWidth: '600px', width: '100%' }}>
        <h3>Your personalized AI Dashboard will appear here.</h3>
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>The Symptom Checker chat interface will be integrated in the next phase.</p>
      </div>
    </div>
  )
}

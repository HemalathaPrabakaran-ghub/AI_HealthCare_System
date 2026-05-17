'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello, I am the **NextGen Health AI Assistant**. I'm here to examine your symptoms and guide you to the correct clinical care. **How can I help you feel better today?**" }
  ]);
  const [input, setInput] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const sendMessage = async () => {
    const messageToSend = input.trim();
    if (!messageToSend && images.length === 0) return;

    const userMsg = { role: 'user', text: messageToSend, images: [...images] };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setImages([]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageToSend,
          images: userMsg.images,
          history: messages.slice(1).map(m => ({ role: m.role, text: m.text }))
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to get response');
      }

      const data = await res.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: 'assistant', text: data.text }]);
      } else {
        throw new Error('No response text');
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', text: `**Error:** ${err.message}. Please try again.` }]);
    }
    setLoading(false);
  };

  return (
    <div className="animate-fade-in" style={{ height: 'calc(100vh - 180px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {/* Container with constrained width */}
      <div style={{ width: '100%', maxWidth: '850px', display: 'flex', flexDirection: 'column', height: '100%' }}>

        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1A1A1A' }}>AI Clinical Assistant</h1>
          <p style={{ color: '#666666', fontWeight: 600 }}>Secure clinical insights powered by Gemini 1.5</p>
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} style={{ flex: 1, background: '#ffffff', borderRadius: '28px', padding: '2.5rem', overflowY: 'auto', marginBottom: '1.5rem', border: '1px solid #E0E0E0', boxShadow: '0 10px 40px rgba(0,0,0,0.03)', scrollBehavior: 'smooth' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: '1.25rem' }}>
              <div style={{
                maxWidth: '85%',
                padding: '1rem 1.25rem',
                borderRadius: m.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                background: m.role === 'user' ? '#49CBA4' : '#F5F7F9',
                color: m.role === 'user' ? 'white' : '#1A1A1A',
                fontSize: '0.95rem',
                fontWeight: 500,
                lineHeight: '1.6',
                boxShadow: m.role === 'user' ? '0 4px 12px rgba(73, 203, 164, 0.2)' : 'none'
              }}>
                {m.images && m.images.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                    {m.images.map((img, idx) => (
                      <img key={idx} src={img} alt="Patient Upload" style={{ maxWidth: '100%', maxHeight: '180px', borderRadius: '12px' }} />
                    ))}
                  </div>
                )}
                <div className="markdown-content">
                  <ReactMarkdown>{m.text}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#49CBA4' }}>
              <div className="loader-dot"></div>
              <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>AI is thinking...</p>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: '0.75rem', border: '1px solid #E0E0E0', boxShadow: '0 15px 50px rgba(0,0,0,0.06)' }}>

          {images.length > 0 && (
            <div style={{ display: 'flex', gap: '0.75rem', padding: '0 1rem 1rem', borderBottom: '1px solid #f3f4f6', marginBottom: '1rem', flexWrap: 'wrap' }}>
              {images.map((img, idx) => (
                <div key={idx} style={{ position: 'relative' }}>
                  <img src={img} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '10px', border: '1px solid #E0E0E0' }} />
                  <button onClick={() => removeImage(idx)} style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#FF4D4D', color: 'white', border: 'none', borderRadius: '50%', width: '18px', height: '18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem' }}>
            <label style={{ cursor: 'pointer', padding: '0.7rem', borderRadius: '14px', background: '#F0F9F6', color: '#49CBA4', display: 'flex', alignItems: 'center', transition: 'all 0.2s' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
              <input type="file" multiple accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            </label>

            <input
              type="text"
              placeholder="What symptoms are you experiencing?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1, border: 'none', padding: '0.75rem', outline: 'none', fontSize: '1rem', fontWeight: 500, color: '#1A1A1A' }}
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              style={{ width: '45px', height: '45px', background: '#49CBA4', color: 'white', border: 'none', borderRadius: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', opacity: loading ? 0.6 : 1, transform: loading ? 'scale(0.95)' : 'scale(1)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polyline points="22 2 15 22 11 13 2 9 22 2" /></svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .markdown-content p { margin-bottom: 0.75rem; }
        .markdown-content ul, .markdown-content ol { margin-left: 1.25rem; margin-bottom: 0.75rem; }
        .markdown-content li { margin-bottom: 0.25rem; }
        .markdown-content strong { color: inherit; font-weight: 700; }
        
        .loader-dot {
          width: 8px;
          height: 8px;
          background: #49CBA4;
          border-radius: 50%;
          animation: pulse 1s infinite alternate;
        }
        @keyframes pulse {
          from { opacity: 0.4; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}

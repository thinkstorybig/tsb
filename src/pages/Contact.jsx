import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });


  const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${import.meta.env.VITE_CONTACT_EMAIL}`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: "[TSB 홈페이지] 새로운 강의/사역 문의입니다",
          _honey: "", // Honeypot field for spam
          _template: "table"
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="animate-fade-in text-center" style={{ paddingBottom: '4rem' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        
        <h1 className="font-serif text-title delay-100" style={{ marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>
          연락하기
        </h1>
        <p className="text-body-large text-muted delay-200" style={{ marginBottom: '2rem' }}>
          당신의 이야기를 들려주세요.<br/>강의 및 사역과 관련된 문의를 환영합니다.
        </p>

        <form 
          className="delay-300 animate-fade-in"
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="name" style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>이름</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required
              value={formData.name}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '1rem',
                border: '1px solid var(--color-text-muted)',
                borderRadius: '4px',
                background: 'transparent',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-text-main)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--color-text-muted)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="email" style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>이메일</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required
              value={formData.email}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '1rem',
                border: '1px solid var(--color-text-muted)',
                borderRadius: '4px',
                background: 'transparent',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-text-main)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--color-text-muted)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="message" style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>문의 내용</label>
            <textarea 
              id="message" 
              name="message" 
              required
              rows="6"
              value={formData.message}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '1rem',
                border: '1px solid var(--color-text-muted)',
                borderRadius: '4px',
                background: 'transparent',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                resize: 'none',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-text-main)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--color-text-muted)'}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={status === 'sending'}
            style={{ 
              width: '100%', 
              padding: '1.2rem', 
              fontSize: '1.1rem', 
              marginTop: '1rem',
              opacity: status === 'sending' ? 0.7 : 1,
              cursor: status === 'sending' ? 'not-allowed' : 'pointer'
            }}
          >
            {status === 'idle' && '메시지 보내기'}
            {status === 'sending' && '보내는 중...'}
            {status === 'success' && '메시지가 전송되었습니다!'}
            {status === 'error' && '전송 실패. 다시 시도해 주세요.'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;

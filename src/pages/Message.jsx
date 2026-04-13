import React from 'react';

const Message = () => {
  const messages = [
    {
      id: 1,
      title: '성품이 다듬어질 때 이야기가 시작됩니다',
      biblicalFigure: '다윗 (David)',
      content: '결함이 많은 인간이었으나, 깊은 통회와 하나님을 향한 정직한 성품으로 이스라엘의 위대한 왕이자 시편의 아름다운 고백들을 남길 수 있었습니다. 내면의 성품이 훌륭하면 인생의 악곡은 아름다운 선율을 연주합니다.',
    },
    {
      id: 2,
      title: '고비마다의 선택이 인생의 길을 엽니다',
      biblicalFigure: '아브라함 (Abraham)',
      content: '본토 친척 아비 집을 떠나는 결단, 그리고 이삭을 바치는 순종. 그의 매 순간의 선택은 단지 행동을 넘어 하나님을 신뢰하는 믿음이었습니다. 오늘의 선택이 내일 우리의 지명(地名)을 바꿉니다.',
    },
    {
      id: 3,
      title: '깊은 침묵 속에서 세밀한 음성을 듣습니다',
      biblicalFigure: '엘리야 (Elijah)',
      content: '크고 강한 바람이나 지진, 불 속이 아닌, 그 후의 가장 세밀한 음성 속에서 하나님의 임재를 경험했습니다. 소란스러운 세상일수록 조용한 침묵과 묵상이 우리의 진정한 정체성을 일깨웁니다.'
    }
  ];

  return (
    <div className="animate-fade-in text-center">
      <div className="container">
        
        <h1 className="font-serif text-title delay-100" style={{ marginBottom: '1.5rem' }}>
          Think Story Big
        </h1>
        <p className="text-body-large text-muted delay-200" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          삶은 하나님과 함께 써 내려가는 서사시입니다.<br/>
          성경 속 인물들의 삶에서 우리를 이끄는 영원한 메시지를 발견합니다.
        </p>

        <div className="grid grid-cols-2" style={{ gap: '2rem', textAlign: 'left' }}>
          {messages.map((msg, idx) => (
            <div 
              key={msg.id} 
              className={`animate-fade-in delay-${(idx + 1) * 100}`}
              style={{
                background: 'var(--color-bg)',
                border: '1px solid rgba(0,0,0,0.05)',
                padding: '3rem',
                borderRadius: '8px',
                transition: 'var(--transition-smooth)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.02)';
              }}
            >
              <div 
                className="font-serif" 
                style={{ 
                  fontSize: '1rem', 
                  color: 'var(--color-accent-strong)', 
                  letterSpacing: '0.1em', 
                  marginBottom: '1rem', 
                  textTransform: 'uppercase' 
                }}
              >
                Story of {msg.biblicalFigure}
              </div>
              <h2 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>
                {msg.title}
              </h2>
              <p className="text-body-large text-muted">
                {msg.content}
              </p>
            </div>
          ))}
          
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'var(--color-surface-soft)',
              padding: '3rem',
              borderRadius: '8px',
              textAlign: 'center'
            }}
          >
            <h2 className="font-serif text-subtitle" style={{ color: 'var(--color-text-main)', marginBottom: '1rem' }}>
              당신의 이야기는<br/>어떻게 쓰이고 있나요?
            </h2>
            <div style={{ width: '40px', height: '1px', background: 'var(--color-accent)', margin: '1rem auto' }} />
            <p className="text-muted">
              단순한 나열이 아닌, 의미 있는 스토리로.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Message;

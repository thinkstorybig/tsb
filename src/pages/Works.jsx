import React from 'react';

const Works = () => {
  const worksItems = [
    {
      title: '특강 및 강연',
      desc: '인문학적 통찰과 성경적 세계관을 접목하여, 기업, 대학, 공공기관 및 교회를 대상으로 "라이프 스토리", "리더십의 성품" 등 다양한 주제의 세미나를 진행합니다.',
      category: 'Lecture'
    },
    {
      title: '소그룹 워크숍',
      desc: '참여자 개개인의 인생 이야기를 나누고, 흩어진 삶의 흔적들을 하나의 진주 목걸이처럼 꿰어내는 체험형 스토리텔링 워크숍을 운영합니다.',
      category: 'Workshop'
    },
    {
      title: '영육 동행 사역',
      desc: '조치원성결교회 및 KHN과 함께 지역 사회의 어려운 이웃을 섬기고 위로하며, 사랑을 실천하는 선한 영향력 확산의 사역을 주도합니다.',
      category: 'Ministry'
    }
  ];

  return (
    <div className="animate-fade-in text-center">
      <div className="container">
        
        <h1 className="font-serif text-title delay-100" style={{ marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>
          활동 및 사역
        </h1>
        <p className="text-body-large text-muted delay-200" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          단순히 지식을 전하는 것을 넘어,<br/>
          한 사람의 닫힌 마음에 온기를 불어넣는 만남을 준비합니다.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-3 delay-300" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left', marginBottom: '2rem' }}>
          {worksItems.map((item, idx) => (
            <div 
              key={idx} 
              style={{
                background: 'var(--color-surface-soft)',
                padding: '3rem 2rem',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}
            >
              <div 
                className="font-serif" 
                style={{ fontSize: '0.9rem', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em' }}
              >
                {item.category}
              </div>
              <h2 className="font-serif" style={{ fontSize: '1.75rem', color: 'var(--color-text-main)' }}>
                {item.title}
              </h2>
              <p className="text-muted" style={{ lineHeight: 1.8 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div 
          className="delay-400"
          style={{
            borderTop: '1px solid rgba(0,0,0,0.05)',
            paddingTop: '2rem',
            textAlign: 'center'
          }}
        >
          <h2 className="font-serif" style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>
            함께 이야기를 나누고 싶으신가요?
          </h2>
          <a href="#contact" className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
            초청 및 강의 문의
          </a>
        </div>

      </div>
    </div>
  );
};

export default Works;

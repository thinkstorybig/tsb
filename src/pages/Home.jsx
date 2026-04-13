import React from 'react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <section style={{
        minHeight: '60vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        {/* Subtle decorative background blur */}
        <div style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, var(--color-surface-soft) 0%, transparent 70%)',
          zIndex: -1,
          opacity: 0.7,
        }} />
        
        <div className="container flex-col items-center">
          <h1 className="text-huge font-serif" style={{ marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>
            Think Story Big
          </h1>
          <h2 className="text-subtitle font-serif delay-100 animate-fade-in" style={{ marginBottom: '1.5rem', fontSize: '2rem', color: 'var(--color-accent)' }}>
            삶은 하나의 이야기입니다
          </h2>
          <p className="text-body-large delay-200 animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto 2rem', color: 'var(--color-text-muted)' }}>
            우리의 삶은 각자가 써 내려가는 한 편의 스토리입니다.<br/>
            깊이 있는 인문학적 성찰과 성경적 통찰을 통해,<br/>
            당신의 스토리가 지닌 진정한 가치와 의미를 이해하도록 돕습니다.
          </p>
          <div className="flex justify-center gap-md delay-300 animate-fade-in">
            <a href="#about" className="btn btn-primary">
              더 알아보기
            </a>
            <a href="#contact" className="btn">
              강의 및 사역 문의
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface-soft)' }}>
        <div className="container grid grid-cols-2 items-center">
          <div>
            <img 
              src="/md1.jpg" 
              alt="최명덕 목사" 
              style={{ width: '100%', borderRadius: '4px', objectFit: 'cover', aspectRatio: '4/5', filter: 'sepia(10%) contrast(90%)' }} 
            />
          </div>
          <div style={{ padding: 'var(--spacing-xl) 0' }}>
            <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-text-main)' }}>
              사람을 세우는<br/>따뜻한 시선
            </h2>
            <p className="text-body-large" style={{ marginBottom: '2rem', color: 'var(--color-text-muted)' }}>
              건국대학교에서 21년간 후학을 양성하고, 조치원성결교회에서 목회자로 섬기며 수많은 이들의 삶의 이야기를 함께 나누었습니다. 모든 사람의 이야기가 존중받는 세상을 꿈꿉니다.
            </p>
            <a href="#about" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--color-accent)', paddingBottom: '0.2rem', color: 'var(--color-accent)' }}>
              이야기 들여다보기 <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import React from 'react';

const About = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ backgroundColor: 'var(--color-text-main)', color: 'var(--color-bg)', padding: 'var(--spacing-xl) 0' }}>
        <div className="container">
          <h1 className="font-serif text-title animate-fade-in delay-100" style={{ marginBottom: '1rem', color: 'var(--color-bg)' }}>
            최명덕의 이야기
          </h1>
          <p className="text-body-large delay-200" style={{ color: 'rgba(253, 251, 247, 0.7)', maxWidth: '600px' }}>
            학자로서의 지성과 목회자로서의 따뜻한 마음으로, 
            사람을 바로 세우고 영혼을 위로하는 길을 걸어왔습니다.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section container">
        <div className="grid grid-cols-2 items-center" style={{ gap: '4rem' }}>
          <div>
            <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
              삶의 철학
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderLeft: '3px solid var(--color-accent)', paddingLeft: '2rem' }}>
              <div>
                <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>성품 (Character)</h3>
                <p>우리의 내면이자 정체성입니다. 누구와, 무엇과 교감하느냐에 따라 형성됩니다.</p>
              </div>
              <div>
                <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>선택 (Choice)</h3>
                <p>성품에 의해 결정되며, 선택의 순간이 모여 우리의 길을 엽니다.</p>
              </div>
              <div>
                <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>이야기 (Story)</h3>
                <p>선택들이 이어져 한 편의 이야기로 완성됩니다. 당신만의 고유한 서사가 만들어집니다.</p>
              </div>
              <div>
                <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>인생 (Life)</h3>
                <p>이야기가 곧 그 사람의 인생이 됩니다. 따뜻한 성품에서 시작된 훌륭한 이야기는 시대를 밝힙니다.</p>
              </div>
            </div>
          </div>
          <div>
            <img src="/md2.jpg" alt="강연 중인 최명덕 목사" style={{ width: '100%', borderRadius: '4px', filter: 'brightness(95%) sepia(5%)' }} />
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section container" style={{ background: 'var(--color-surface-soft)', padding: '2rem 1rem', borderRadius: '8px' }}>
        <h2 className="font-serif text-center" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
          걸어온 여정
        </h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Step 1 */}
          <div style={{ position: 'relative', paddingLeft: '2rem' }}>
            <div style={{ position: 'absolute', left: '-5px', top: '10px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-accent)' }} />
            <div style={{ position: 'absolute', left: '-1px', top: '25px', width: '2px', height: 'calc(100% + 2rem)', background: 'var(--color-text-muted)', opacity: 0.2 }} />
            
            <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-accent-strong)' }}>학업 및 준비기 (신학적 뿌리)</h3>
            <p className="text-body-large" style={{ marginTop: '1rem', color: 'var(--color-text-main)' }}>
              고등학교 2학년 시절, 설교를 통해 인격적으로 예수님을 영접하며 신학의 길을 결심했습니다. 
              30세 늦은 나이에 이스라엘로 유학을 떠나 석사 학위를 받았으며, 미국에서 학문의 깊이를 다졌습니다. 
              경제적 어려움 속에서도 이름 모를 후원자들의 사랑으로 기적처럼 학업을 마칠 수 있었습니다.
            </p>
          </div>

          {/* Step 2 */}
          <div style={{ position: 'relative', paddingLeft: '2rem' }}>
            <div style={{ position: 'absolute', left: '-5px', top: '10px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-accent)' }} />
            <div style={{ position: 'absolute', left: '-1px', top: '25px', width: '2px', height: 'calc(100% + 2rem)', background: 'var(--color-text-muted)', opacity: 0.2 }} />
            
            <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-accent-strong)' }}>교육자로서의 삶 (21년)</h3>
            <p className="text-body-large" style={{ marginTop: '1rem', color: 'var(--color-text-main)' }}>
              건국대학교 히브리학과 교수로 21년간 재직하며 후학을 양성했습니다. 
              기독 교수 모임 '킹덤 빌더(Kingdom Builder)'를 결성하고, 외국인 학생들을 위한 '글로벌 비전센터'를 설립하는 등 
              일반 대학 캠퍼스에 성경적 세계관을 전파하기 위해 헌신했습니다.
            </p>
          </div>

          {/* Step 3 */}
          <div style={{ position: 'relative', paddingLeft: '2rem' }}>
            <div style={{ position: 'absolute', left: '-5px', top: '10px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-accent)' }} />
            <div style={{ position: 'absolute', left: '-1px', top: '25px', width: '2px', height: 'calc(100% + 2rem)', background: 'var(--color-text-muted)', opacity: 0.2 }} />
            
            <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-accent-strong)' }}>목회자로서의 사역 (조치원성결교회 12년6개월)</h3>
            <p className="text-body-large" style={{ marginTop: '1rem', color: 'var(--color-text-main)' }}>
              교수 퇴임 후 현재 조치원성결교회 담임목사로 부임하여 12년6개월째 섬기고 있습니다. 
              순교자 김동훈 전도사의 역사를 발굴하고, 무릎 꿇는 새벽예배를 회복시켰습니다. 
              '예수님과의 만남-동행-동역'의 제자 훈련 시스템 등 말씀 중심의 목회를 전개하며, 
              나아가 KHN(Korea Hope Network) 회장 등을 역임하며 사회에 선한 영향력을 끼치는 것에 집중하고 있습니다.
            </p>
          </div>

          {/* Step 4 */}
          <div style={{ position: 'relative', paddingLeft: '2rem' }}>
            <div style={{ position: 'absolute', left: '-5px', top: '10px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-accent)' }} />
            
            <h3 className="font-serif text-subtitle" style={{ color: 'var(--color-accent-strong)' }}>세 번째 산을 오르며 (Think Story Big)</h3>
            <p className="text-body-large" style={{ marginTop: '1rem', color: 'var(--color-text-main)' }}>
              학자로서 치열하게 진리를 탐구하던 첫 번째 산, 목회자로서 영혼을 돌보고 헌신하던 두 번째 산을 지나 이제 새로운 세 번째 산을 오릅니다. 
              'Think Story Big'은 그동안 쌓아온 지성과 영성, 모든 통찰과 역량을 통합하여 세상과 소통하는 여정입니다. 
              단순히 지식을 전하는 것을 넘어, 사람들 각자의 삶에 숨겨진 보석 같은 이야기들을 발견하고, 
              어떻게 훌륭한 성품과 바른 선택이 은혜로운 인생의 서사로 빚어지는지를 나누며 더 깊고 넓은 선한 영향력을 펼쳐가고자 합니다.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;

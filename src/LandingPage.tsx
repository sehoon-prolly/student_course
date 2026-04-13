// LandingPage.tsx
// 랜딩 페이지: 히어로 → 기능 카드 3개 → 후기 → 푸터

// 이 컴포넌트가 받는 props(속성)의 타입 정의
// onStart: "지금 시작하기" 버튼을 눌렀을 때 호출할 함수
interface LandingPageProps {
  onStart: () => void
}

// 후기 데이터 타입
interface Testimonial {
  id: number
  name: string
  school: string
  text: string
}

function LandingPage({ onStart }: LandingPageProps) {
  // 후기 데이터 (실제 서비스에서는 서버에서 받아옵니다)
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: '김민준',
      school: '서울대학교 컴퓨터공학과 3학년',
      text: '수강신청 때마다 헷갈렸는데, 이 서비스 덕분에 졸업요건을 한눈에 파악할 수 있었어요.',
    },
    {
      id: 2,
      name: '이서연',
      school: '연세대학교 경영학과 2학년',
      text: '선배들 후기랑 시간표를 같이 볼 수 있어서 시간 낭비를 줄였어요. 강추합니다!',
    },
    {
      id: 3,
      name: '박지호',
      school: '고려대학교 기계공학과 4학년',
      text: '목표 학점을 설정하고 이수 현황을 추적하니 남은 학기 계획이 훨씬 명확해졌어요.',
    },
  ]

  return (
    <main>
      {/* ── 히어로 섹션 ───────────────────────── */}
      <section className="hero">
        <div className="hero-content">
          {/* 상단 작은 배지 */}
          <span className="hero-badge">수강 계획의 새로운 기준</span>

          {/* 메인 타이틀 */}
          <h1 className="hero-title">
            내 목표에 맞는<br />
            <span className="highlight">완벽한 수강 계획</span>을<br />
            세워보세요
          </h1>

          {/* 부제목 */}
          <p className="hero-subtitle">
            과목 정보, 이수 요건, 시간표를 한 곳에서 확인하고<br />
            나만의 학기 계획을 완성하세요.
          </p>

          {/* CTA 버튼 2개: primary(파란 배경) + secondary(테두리) */}
          <div className="hero-buttons">
            <button className="btn-primary" onClick={onStart}>
              지금 바로 시작하기
            </button>
            <button className="btn-secondary">
              더 알아보기
            </button>
          </div>
        </div>
      </section>

      {/* ── 기능 카드 섹션 ────────────────────── */}
      <section className="features">
        <div className="section-inner">
          <h2 className="section-title">이런 기능들을 제공해요</h2>
          <p className="section-subtitle">복잡한 수강신청, 이제 쉽고 체계적으로</p>

          {/* 3열 그리드 카드 (모바일에서는 1열로 바뀝니다) */}
          <div className="feature-cards">
            <div className="feature-card">
              <div className="card-icon">🔍</div>
              <h3>과목 통합 탐색</h3>
              <p>강의 평점, 교수 정보, 시간표를 한 화면에서 비교하세요. 흩어진 정보를 모아드립니다.</p>
            </div>
            <div className="feature-card">
              <div className="card-icon">🎯</div>
              <h3>목표 기반 추천</h3>
              <p>졸업 요건, 전공 필수, 원하는 진로를 입력하면 맞춤 과목을 추천해드립니다.</p>
            </div>
            <div className="feature-card">
              <div className="card-icon">📅</div>
              <h3>시각적 시간표 설계</h3>
              <p>드래그 앤 드롭으로 시간표를 구성하고, 충돌 여부를 실시간으로 확인하세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 후기 섹션 ─────────────────────────── */}
      <section className="testimonials">
        <div className="section-inner">
          <h2 className="section-title">실제 사용자 후기</h2>
          <p className="section-subtitle">이미 많은 학생들이 활용하고 있어요</p>

          <div className="testimonial-cards">
            {/* testimonials 배열을 map으로 순회해서 카드를 렌더링 */}
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card">
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  {/* 이름 첫 글자를 아바타로 표시 */}
                  <div className="author-avatar">{t.name[0]}</div>
                  <div>
                    <p className="author-name">{t.name}</p>
                    <p className="author-school">{t.school}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 푸터 ──────────────────────────────── */}
      <footer className="footer">
        <div className="section-inner">
          <p className="footer-logo">📚 수강플래너</p>
          <p className="footer-text">더 나은 학기를 위한 똑똑한 수강 계획</p>
          <p className="footer-copy">© 2026 수강플래너. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}

export default LandingPage

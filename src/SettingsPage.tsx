// SettingsPage.tsx
// 설정 페이지: 토글 3개, 언어 드롭다운, FAQ 아코디언, 계정 삭제 모달

import { useState } from 'react'

// FAQ 항목의 타입 정의
interface FaqItem {
  id: number
  question: string
  answer: string
}

function SettingsPage() {
  // ── 토글 상태 (true = 켜짐, false = 꺼짐) ──────────────
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [location, setLocation] = useState(false)

  // ── 언어 선택 상태 ─────────────────────────────────────
  const [language, setLanguage] = useState('ko')

  // ── 계정 삭제 모달 상태 ────────────────────────────────
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // ── FAQ 아코디언 상태 ──────────────────────────────────
  // 현재 열려있는 FAQ 항목의 id 저장 (null이면 모두 닫힘)
  const [openFaqId, setOpenFaqId] = useState<number | null>(null)

  // FAQ 데이터
  const faqItems: FaqItem[] = [
    {
      id: 1,
      question: '수강 계획은 저장되나요?',
      answer: '네, 로그인 후 계획을 저장하면 언제든지 다시 불러올 수 있어요. 로그인 없이도 브라우저에 임시 저장됩니다.',
    },
    {
      id: 2,
      question: '어떤 학교 과목 정보를 제공하나요?',
      answer: '현재 주요 대학교 20개 이상의 과목 정보를 제공하고 있으며, 지속적으로 확대하고 있습니다.',
    },
    {
      id: 3,
      question: '시간표 충돌은 어떻게 확인하나요?',
      answer: '과목을 추가할 때 자동으로 시간 충돌 여부를 감지하고 알림을 보내드립니다.',
    },
    {
      id: 4,
      question: '무료로 사용할 수 있나요?',
      answer: '기본 기능은 모두 무료입니다. 고급 추천 기능과 상세 분석 기능은 프리미엄 플랜에서 제공됩니다.',
    },
  ]

  // FAQ 클릭 핸들러
  // 이미 열린 항목을 누르면 닫고, 다른 항목을 누르면 해당 항목을 엶
  function handleFaqClick(id: number) {
    setOpenFaqId(openFaqId === id ? null : id)
  }

  return (
    <main className="settings-page">
      <div className="settings-inner">
        <h1 className="settings-title">설정</h1>

        {/* ── 기본 설정: 토글 3개 ─────────────────────── */}
        <section className="settings-section">
          <h2 className="settings-section-title">기본 설정</h2>

          {/* 알림 토글 */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">알림</span>
              <span className="setting-desc">수강신청 일정 및 공지 알림 받기</span>
            </div>
            {/* toggle.on 클래스가 있으면 파란색으로 바뀜 (App.css 참고) */}
            <button
              className={`toggle ${notifications ? 'on' : ''}`}
              onClick={() => setNotifications(!notifications)}
              aria-label="알림 토글"
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          {/* 다크 모드 토글 */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">다크 모드</span>
              <span className="setting-desc">어두운 화면으로 눈의 피로를 줄여요</span>
            </div>
            <button
              className={`toggle ${darkMode ? 'on' : ''}`}
              onClick={() => setDarkMode(!darkMode)}
              aria-label="다크 모드 토글"
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          {/* 위치 권한 토글 */}
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">위치 권한</span>
              <span className="setting-desc">캠퍼스 근처 강의실 안내에 사용돼요</span>
            </div>
            <button
              className={`toggle ${location ? 'on' : ''}`}
              onClick={() => setLocation(!location)}
              aria-label="위치 권한 토글"
            >
              <span className="toggle-thumb" />
            </button>
          </div>
        </section>

        {/* ── 언어 선택 드롭다운 ──────────────────────── */}
        <section className="settings-section">
          <h2 className="settings-section-title">언어</h2>
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">표시 언어</span>
              <span className="setting-desc">앱 전체에 적용되는 언어를 선택하세요</span>
            </div>
            {/* select 변경 시 language 상태를 업데이트 */}
            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="ko">한국어</option>
              <option value="en">English</option>
              <option value="ja">日本語</option>
              <option value="zh">中文</option>
            </select>
          </div>
        </section>

        {/* ── FAQ 아코디언 ─────────────────────────────── */}
        <section className="settings-section">
          <h2 className="settings-section-title">자주 묻는 질문</h2>
          <div className="faq-list">
            {faqItems.map((item) => (
              <div key={item.id} className="faq-item">
                {/* 질문 버튼: 클릭하면 해당 항목 열고/닫기 */}
                <button
                  className="faq-question"
                  onClick={() => handleFaqClick(item.id)}
                >
                  <span>{item.question}</span>
                  {/* open 클래스가 추가되면 CSS에서 180도 회전됨 */}
                  <span className={`faq-arrow ${openFaqId === item.id ? 'open' : ''}`}>
                    ▼
                  </span>
                </button>

                {/* 현재 열린 항목만 답변 표시 */}
                {openFaqId === item.id && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── 위험 구역: 계정 삭제 ─────────────────────── */}
        <section className="settings-section danger-zone">
          <h2 className="settings-section-title danger-title">위험 구역</h2>
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">계정 삭제</span>
              <span className="setting-desc">계정과 모든 데이터가 영구적으로 삭제됩니다</span>
            </div>
            <button className="btn-danger" onClick={() => setShowDeleteModal(true)}>
              계정 삭제
            </button>
          </div>
        </section>
      </div>

      {/* ── 계정 삭제 확인 모달 ────────────────────────── */}
      {/* showDeleteModal이 true일 때만 렌더링 */}
      {showDeleteModal && (
        // 오버레이(배경)를 클릭하면 모달 닫기
        <div className="modal-overlay" onClick={() => setShowDeleteModal(false)}>
          {/* e.stopPropagation(): 모달 내부 클릭이 오버레이 클릭으로 전파되지 않도록 막음 */}
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">정말 계정을 삭제하시겠어요?</h3>
            <p className="modal-text">
              계정을 삭제하면 저장된 수강 계획, 시간표, 모든 데이터가 영구적으로 삭제됩니다.
              이 작업은 되돌릴 수 없습니다.
            </p>
            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setShowDeleteModal(false)}>
                취소
              </button>
              <button className="btn-danger" onClick={() => setShowDeleteModal(false)}>
                삭제 확인
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default SettingsPage

// App.tsx
// 앱의 최상위 컴포넌트. 네비게이션 바와 현재 페이지를 관리합니다.
// 페이지 전환은 react-router 없이 useState로 간단하게 처리합니다.

import { useState } from 'react'
import './App.css'
import LandingPage from './LandingPage'
import SettingsPage from './SettingsPage'
import CoursesPage from './CoursesPage'

// 페이지 이름 타입: 3가지 중 하나여야 합니다
type Page = 'landing' | 'courses' | 'settings'

function App() {
  // 현재 보여줄 페이지를 state로 관리
  // 기본값은 'landing' (처음 접속하면 랜딩 페이지 표시)
  const [currentPage, setCurrentPage] = useState<Page>('landing')

  return (
    <div className="app">
      {/* ── 공통 네비게이션 바 ──────────────────────── */}
      <nav className="navbar">
        <div className="navbar-inner">
          {/* 로고 클릭 시 랜딩 페이지로 이동 */}
          <button className="nav-logo" onClick={() => setCurrentPage('landing')}>
            📚 수강플래너
          </button>

          <div className="nav-links">
            {/* active 클래스: 현재 페이지일 때 파란색 강조 */}
            <button
              className={`nav-link ${currentPage === 'courses' ? 'active' : ''}`}
              onClick={() => setCurrentPage('courses')}
            >
              과목 탐색
            </button>
            <button
              className={`nav-link ${currentPage === 'settings' ? 'active' : ''}`}
              onClick={() => setCurrentPage('settings')}
            >
              설정
            </button>
          </div>
        </div>
      </nav>

      {/* ── 현재 페이지 렌더링 ───────────────────────── */}
      {/* currentPage 값에 따라 해당 컴포넌트만 표시됩니다 */}

      {currentPage === 'landing' && (
        // onStart prop: 랜딩 페이지의 CTA 버튼을 누르면 과목 탐색 페이지로 이동
        <LandingPage onStart={() => setCurrentPage('courses')} />
      )}

      {currentPage === 'courses' && <CoursesPage />}

      {currentPage === 'settings' && <SettingsPage />}
    </div>
  )
}

export default App

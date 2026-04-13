// CoursesPage.tsx
// 과목 목록 페이지: 검색 + 필터 chips + 정렬 드롭다운 + 카드 리스트
// + 로딩 상태 + 빈 상태(empty state)

import { useState } from 'react'

// 과목 데이터의 타입 정의
interface Course {
  id: number
  name: string
  professor: string
  credits: number
  category: string  // '전공필수' | '전공선택' | '교양'
  rating: number
  time: string
  seats: number     // 잔여 좌석 수 (0이면 마감)
}

// 샘플 과목 데이터 (실제 서비스에서는 API로 받아옵니다)
const SAMPLE_COURSES: Course[] = [
  { id: 1, name: '데이터 구조',      professor: '김교수',  credits: 3, category: '전공필수', rating: 4.5, time: '월수 10:00-11:30', seats: 5  },
  { id: 2, name: '알고리즘',         professor: '이교수',  credits: 3, category: '전공필수', rating: 4.2, time: '화목 13:00-14:30', seats: 12 },
  { id: 3, name: '컴퓨터 네트워크',  professor: '박교수',  credits: 3, category: '전공선택', rating: 3.8, time: '월수 14:00-15:30', seats: 0  },
  { id: 4, name: '운영체제',         professor: '최교수',  credits: 3, category: '전공필수', rating: 4.7, time: '화목 10:00-11:30', seats: 3  },
  { id: 5, name: '영어 회화',        professor: 'Smith',   credits: 2, category: '교양',     rating: 4.0, time: '금 09:00-11:00',  seats: 20 },
  { id: 6, name: '경영학원론',       professor: '정교수',  credits: 3, category: '교양',     rating: 3.5, time: '월수 16:00-17:30', seats: 8  },
]

// 필터 chip 옵션들
const FILTER_OPTIONS = ['전체', '전공필수', '전공선택', '교양']

// 정렬 드롭다운 옵션들
const SORT_OPTIONS = [
  { value: 'rating', label: '평점 높은순' },
  { value: 'name',   label: '이름순'      },
  { value: 'seats',  label: '잔여석 많은순' },
]

// 카테고리에 따라 배지 CSS 클래스를 반환하는 함수
function getCategoryClass(category: string): string {
  if (category === '전공필수') return 'badge-required'
  if (category === '전공선택') return 'badge-elective'
  return 'badge-general'
}

function CoursesPage() {
  // ── 상태 정의 ──────────────────────────────────────────
  const [search, setSearch] = useState('')                // 검색어
  const [selectedFilter, setSelectedFilter] = useState('전체') // 선택된 필터
  const [sortBy, setSortBy] = useState('rating')          // 정렬 기준
  const [isLoading] = useState(false)                     // 로딩 여부 (현재는 false 고정)

  // ── 검색 + 필터 + 정렬 처리 ────────────────────────────
  // 1. filter: 검색어와 카테고리 조건에 맞는 과목만 선택
  // 2. sort: 선택된 기준으로 정렬
  const filteredCourses = SAMPLE_COURSES
    .filter((course) => {
      const matchesSearch =
        course.name.includes(search) || course.professor.includes(search)
      const matchesFilter =
        selectedFilter === '전체' || course.category === selectedFilter
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'name')   return a.name.localeCompare(b.name)
      if (sortBy === 'seats')  return b.seats - a.seats
      return 0
    })

  return (
    <main className="courses-page">
      <div className="courses-inner">
        <h1 className="courses-title">과목 탐색</h1>
        <p className="courses-subtitle">
          원하는 과목을 찾고, 나만의 수강 계획에 추가하세요
        </p>

        {/* ── 검색바 ──────────────────────────────────── */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="과목명 또는 교수명으로 검색하세요"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {/* 검색어가 있을 때만 지우기(✕) 버튼 표시 */}
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>
              ✕
            </button>
          )}
        </div>

        {/* ── 필터 chips + 정렬 드롭다운 ──────────────── */}
        <div className="filter-row">
          {/* 필터 chip 버튼들 */}
          <div className="filter-chips">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                // 선택된 chip에 'active' 클래스 추가 → 파란색으로 강조
                className={`chip ${selectedFilter === option ? 'active' : ''}`}
                onClick={() => setSelectedFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>

          {/* 정렬 드롭다운 */}
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 결과 수 표시 */}
        <p className="result-count">총 {filteredCourses.length}개의 과목</p>

        {/* ── 로딩 상태 ────────────────────────────────── */}
        {isLoading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>과목 정보를 불러오는 중...</p>
          </div>
        )}

        {/* ── 빈 상태 (검색 결과 없음) ─────────────────── */}
        {!isLoading && filteredCourses.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <h3>검색 결과가 없어요</h3>
            <p>다른 검색어나 필터를 사용해보세요</p>
            <button
              className="btn-secondary"
              onClick={() => {
                setSearch('')
                setSelectedFilter('전체')
              }}
            >
              필터 초기화
            </button>
          </div>
        )}

        {/* ── 과목 카드 리스트 ──────────────────────────── */}
        {!isLoading && filteredCourses.length > 0 && (
          <div className="course-cards">
            {filteredCourses.map((course) => (
              <div key={course.id} className="course-card">

                {/* 카드 상단: 카테고리 배지 + 과목명 + 평점 */}
                <div className="course-card-header">
                  <div>
                    <span className={`category-badge ${getCategoryClass(course.category)}`}>
                      {course.category}
                    </span>
                    <h3 className="course-name">{course.name}</h3>
                    <p className="course-professor">{course.professor} 교수</p>
                  </div>
                  <div className="course-rating">
                    ⭐ {course.rating.toFixed(1)}
                  </div>
                </div>

                {/* 카드 중단: 시간, 학점, 잔여석 */}
                <div className="course-card-body">
                  <span className="course-info">🕐 {course.time}</span>
                  <span className="course-info">📚 {course.credits}학점</span>
                  {/* 잔여석에 따라 색상 클래스 변경 */}
                  <span
                    className={`course-seats ${
                      course.seats === 0 ? 'seats-full' :
                      course.seats <= 5  ? 'seats-low'  : ''
                    }`}
                  >
                    {course.seats === 0 ? '마감' : `잔여 ${course.seats}석`}
                  </span>
                </div>

                {/* 수강 추가 버튼: 마감이면 비활성화 */}
                <button
                  className={`btn-add ${course.seats === 0 ? 'disabled' : ''}`}
                  disabled={course.seats === 0}
                >
                  {course.seats === 0 ? '수강 불가' : '+ 수강 계획에 추가'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default CoursesPage

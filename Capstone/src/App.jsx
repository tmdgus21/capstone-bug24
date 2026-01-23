import { Routes, Route, Link, useLocation } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Login from './pages/Login'
function App() {
  const location = useLocation()

  return (
    <div className="main-container">
      {/* 1. 왼쪽 사이드바 */}
      <aside className="sidebar">
        <Link to="/" className={`sidebar-icon ${location.pathname === '/' ? 'active' : ''}`}>
          🏠
        </Link>
        <Link to="/dashboard" className={`sidebar-icon ${location.pathname === '/dashboard' ? 'active' : ''}`}>
          📊
        </Link>
        <Link to="/settings" className={`sidebar-icon ${location.pathname === '/settings' ? 'active' : ''}`}>
          ⚙️
        </Link>
        {/* 추가하고 싶은 아이콘들을 여기에 넣으세요 */}
      </aside>



      {/* 2. 오른쪽 메인 영역 */}
      <main className="main-content">
        {/* 상단 헤더 (로고 & 로그인) */}
        <header className="header">
          <div className="logo">MyLogo</div>
          <Link to="/login" className="login-btn" style={{ textDecoration: 'none' }}>
            로그인
          </Link>
          
        </header>

        {/* 중앙 컨텐츠 - 라우팅으로 페이지 전환 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

import '../App.css'

function Dashboard() {
  return (
    <div className="content-body">
      <h1>📊 대시보드</h1>
      <p>여기서 데이터와 통계를 확인할 수 있습니다.</p>
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <h3>주요 지표</h3>
        <ul style={{ textAlign: 'left' }}>
          <li>사용자 수: 1,234명</li>
          <li>오늘 방문자: 56명</li>
          <li>활성 세션: 12개</li>
        </ul>
      </div>
    </div>
  )
}

export default Dashboard

import '../App.css'

function Settings() {
  return (
    <div className="content-body">
      <h1>⚙️ 설정</h1>
      <p>프로젝트 설정을 관리하는 페이지입니다.</p>
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px', maxWidth: '500px' }}>
        <h3>설정 옵션</h3>
        <div style={{ textAlign: 'left', marginTop: '15px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            <input type="checkbox" style={{ marginRight: '8px' }} />
            다크 모드 활성화
          </label>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            <input type="checkbox" style={{ marginRight: '8px' }} />
            알림 받기
          </label>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            <input type="checkbox" style={{ marginRight: '8px' }} />
            자동 저장
          </label>
        </div>
      </div>
    </div>
  )
}

export default Settings

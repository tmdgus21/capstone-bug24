import '../App.css'

function Login() {
  return (
    <div className="content-body">
      <h1>🔐 로그인</h1>
      <p>로그인 페이지입니다.</p>
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px', maxWidth: '400px' }}>
        <input 
          type="text" 
          placeholder="아이디" 
          style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input 
          type="password" 
          placeholder="비밀번호" 
          style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button className="test-btn" style={{ width: '100%' }}>로그인</button>
      </div>
    </div>
  )
}

export default Login
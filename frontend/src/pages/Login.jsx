import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ background: '#fff', padding: 24, borderRadius: 12, width: 360, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <h1 style={{ marginBottom: 16 }}>Login</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <label>Email</label>
              <input type="email" placeholder="seu@email.com" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <div>
              <label>Senha</label>
              <input type="password" placeholder="Sua senha" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <button type="submit" style={{ padding: '10px 14px', borderRadius: 8, background: '#2563eb', color: '#fff', border: 'none' }}>
              Entrar
            </button>
          </div>
        </form>
        <p style={{ marginTop: 12 }}>
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    </div>
  )
}

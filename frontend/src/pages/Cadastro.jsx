import { Link } from 'react-router-dom'

export default function Cadastro() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ background: '#fff', padding: 24, borderRadius: 12, width: 520, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <h1 style={{ marginBottom: 16 }}>Cadastro</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <div style={{ display: 'grid', gap: 12 }}>
            <div>
              <label>Nome</label>
              <input type="text" placeholder="Seu nome completo" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <div>
              <label>Email</label>
              <input type="email" placeholder="seu@email.com" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <div>
              <label>CPF</label>
              <input type="text" placeholder="000.000.000-00" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <div>
              <label>Telefone</label>
              <input type="text" placeholder="(11) 99999-9999" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <div>
              <label>Endereço</label>
              <input type="text" placeholder="Rua, número, bairro, cidade" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label>Senha</label>
                <input type="password" placeholder="Mínimo 6 caracteres" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
              </div>
              <div>
                <label>Confirmar Senha</label>
                <input type="password" placeholder="Confirme a senha" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button type="button" onClick={() => history.back()} style={{ flex: 1, padding: '10px 14px', borderRadius: 8, background: '#fff', color: '#111', border: '1px solid #ddd' }}>
                Voltar
              </button>
              <button type="submit" style={{ flex: 1, padding: '10px 14px', borderRadius: 8, background: '#16a34a', color: '#fff', border: 'none' }}>
                Criar Conta
              </button>
            </div>
          </div>
        </form>
        <p style={{ marginTop: 12 }}>
          Já tem conta? <Link to="/login">Fazer login</Link>
        </p>
      </div>
    </div>
  )
}

# Hotel Imperium - Backend API

API REST para gerenciamento de usuários do Hotel Imperium com integração ao Supabase.

## 🚀 Funcionalidades

- ✅ CRUD completo de usuários
- ✅ Soft delete (exclusão lógica)
- ✅ Validação de dados com Joi
- ✅ Hash de senhas com bcrypt
- ✅ Rate limiting para segurança
- ✅ Validação de CPF
- ✅ Tratamento de erros
- ✅ CORS configurado
- ✅ Helmet para segurança

## 📋 Estrutura da Tabela Usuarios

```sql
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    endereco VARCHAR(255),
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    cpf CHAR(11) NOT NULL UNIQUE,
    telefone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_by VARCHAR(100),
    deleted_at TIMESTAMP,
    active BOOLEAN DEFAULT true
);
```

## 🛠️ Instalação

1. **Instalar dependências:**
```bash
npm install
```

2. **Configurar variáveis de ambiente:**
```bash
# Renomeie o arquivo
mv env-template.txt .env

# Configure suas credenciais do Supabase
```

3. **Executar em desenvolvimento:**
```bash
npm run dev
```

4. **Executar em produção:**
```bash
npm start
```

## 📡 Endpoints da API

### Usuários

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/usuarios` | Criar usuário |
| GET | `/api/usuarios` | Listar usuários ativos |
| GET | `/api/usuarios/:id` | Buscar usuário por ID |
| PUT | `/api/usuarios/:id` | Atualizar usuário |
| DELETE | `/api/usuarios/:id` | Soft delete |
| PATCH | `/api/usuarios/:id/restore` | Restaurar usuário |
| POST | `/api/usuarios/login` | Login |

### Exemplos de Uso

#### Criar Usuário
```bash
POST /api/usuarios
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "123456",
  "cpf": "12345678901",
  "endereco": "Rua A, 123",
  "telefone": "11999999999"
}
```

#### Login
```bash
POST /api/usuarios/login
Content-Type: application/json

{
  "email": "joao@email.com",
  "senha": "123456"
}
```

#### Atualizar Usuário
```bash
PUT /api/usuarios/1
Content-Type: application/json

{
  "nome": "João Santos",
  "telefone": "11888888888"
}
```

## 🔒 Segurança

- **Rate Limiting**: 100 req/15min (geral), 5 req/15min (login)
- **Validação**: Todos os dados são validados
- **Hash de Senhas**: bcrypt com salt rounds 10
- **CORS**: Configurado para frontend
- **Helmet**: Headers de segurança

## 📊 Soft Delete

O sistema implementa soft delete, ou seja:
- `active = false` marca como deletado
- `deleted_at` registra quando foi deletado
- `deleted_by` registra quem deletou
- Usuários deletados não aparecem nas consultas normais
- Podem ser restaurados com `/restore`

## 🧪 Testes

```bash
# Health check
GET /health

# Resposta esperada:
{
  "success": true,
  "message": "API Hotel Imperium funcionando",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

## 📝 Variáveis de Ambiente

```env
# Supabase
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role

# Aplicação
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:3000
```

## 🚨 Próximos Passos

- [ ] Implementar JWT para autenticação
- [ ] Adicionar middleware de autenticação
- [ ] Implementar refresh tokens
- [ ] Adicionar logs estruturados
- [ ] Implementar testes automatizados
- [ ] Adicionar documentação Swagger



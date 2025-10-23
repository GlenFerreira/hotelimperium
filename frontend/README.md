# Hotel Imperium - Frontend

Frontend moderno para o sistema de gerenciamento de usuários do Hotel Imperium.

## 🚀 Tecnologias

- **React 18** - Biblioteca principal
- **Vite** - Build tool e dev server
- **React Router** - Roteamento
- **React Hook Form** - Gerenciamento de formulários
- **Axios** - Cliente HTTP
- **Lucide React** - Ícones
- **React Hot Toast** - Notificações
- **Tailwind CSS** - Estilização

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Button.jsx      # Botão customizado
│   │   ├── Input.jsx       # Input customizado
│   │   ├── Card.jsx        # Card container
│   │   └── Layout.jsx      # Layout principal
│   ├── pages/              # Páginas da aplicação
│   │   ├── Login.jsx       # Página de login
│   │   ├── Cadastro.jsx    # Página de cadastro
│   │   └── Dashboard.jsx   # Dashboard principal
│   ├── services/           # Serviços e integração
│   │   └── api.js          # Cliente HTTP
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Ponto de entrada
│   └── index.css           # Estilos globais
├── public/                 # Arquivos estáticos
├── package.json            # Dependências
├── vite.config.js          # Configuração do Vite
└── index.html              # HTML base
```

## 🛠️ Instalação

1. **Instalar dependências:**
```bash
cd frontend
npm install
```

2. **Configurar variáveis de ambiente:**
```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar .env com suas configurações
VITE_API_URL=http://localhost:3001
```

3. **Executar em desenvolvimento:**
```bash
npm run dev
```

4. **Build para produção:**
```bash
npm run build
```

## 🎨 Funcionalidades

### Páginas Implementadas

- ✅ **Login** - Autenticação de usuários
- ✅ **Cadastro** - Criação de novos usuários
- ✅ **Dashboard** - Listagem e gerenciamento de usuários

### Recursos

- 🔐 **Autenticação** - Login com validação
- 📝 **Formulários** - Validação em tempo real
- 🎨 **UI Moderna** - Design responsivo e acessível
- 📱 **Responsivo** - Funciona em todos os dispositivos
- 🔔 **Notificações** - Feedback visual para o usuário
- 🚀 **Performance** - Carregamento rápido com Vite

## 📡 Integração com API

O frontend está configurado para se comunicar com a API backend através do serviço `api.js`:

```javascript
// Exemplo de uso
import { userService } from './services/api'

// Login
const response = await userService.login({ email, senha })

// Criar usuário
const response = await userService.create(userData)

// Listar usuários
const response = await userService.list()
```

## 🎯 Próximos Passos

1. Configure a URL da API no arquivo `.env`
2. Execute `npm install` para instalar as dependências
3. Execute `npm run dev` para iniciar o servidor de desenvolvimento
4. Acesse `http://localhost:3000` no navegador

## 🔧 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Preview do build
- `npm run lint` - Linter do código

## 📱 Responsividade

O frontend foi desenvolvido com foco em responsividade:

- **Mobile First** - Otimizado para dispositivos móveis
- **Breakpoints** - Adaptação para tablets e desktops
- **Touch Friendly** - Interface otimizada para toque
- **Performance** - Carregamento rápido em todas as conexões
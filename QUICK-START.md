# 🚀 Início Rápido - LinkDB

## Instalação e Execução em 5 minutos

### 1. Pré-requisitos
- Node.js instalado
- MongoDB rodando (local ou Atlas)

### 2. Setup Automático
```bash
# Execute o setup automático
npm run setup
```

### 3. Configurar MongoDB
- **Local**: Certifique-se de que o MongoDB está rodando
- **Atlas**: Configure a URL no arquivo `.env`

### 4. Executar o Projeto
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client && npm start
```

### 5. Acessar o Site
- **URL**: http://localhost:3000
- **Senha de Acesso**: `100%batata123`

### 6. Dados de Exemplo (Opcional)
```bash
npm run sample-data
```

## 🔐 Credenciais de Teste
- **Admin**: admin@linkdb.com / admin123
- **Usuários**: user1@linkdb.com / user123

## 🎯 Funcionalidades Principais
- ✅ Sistema de acesso com senha
- ✅ Registro e login de usuários
- ✅ Compartilhamento de links
- ✅ Sistema de likes e comentários
- ✅ Interface similar ao SteamDB
- ✅ Upload de imagens
- ✅ Busca e filtros
- ✅ Design responsivo

## 🚀 Deploy
- **Heroku**: Conecte o repositório e configure as variáveis
- **Vercel**: Conecte o repositório e faça deploy
- **Netlify**: Conecte o repositório e configure o build

## 📞 Suporte
Se encontrar problemas, verifique:
1. MongoDB está rodando
2. Portas 3000 e 5000 estão livres
3. Todas as dependências foram instaladas
4. Arquivo `.env` está configurado

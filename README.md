# LinkDB - Database de Links

Um site similar ao SteamDB para compartilhamento de links com sistema de autenticação e interação social.

## 🚀 Funcionalidades

- **Sistema de Acesso**: Senha de acesso ao site (100%batata123)
- **Autenticação de Usuários**: Login/registro com email, senha e nick
- **Compartilhamento de Links**: Postagem de links com título, descrição e imagem
- **Sistema de Likes**: Curtidas nos posts
- **Comentários**: Sistema de comentários nos posts
- **Interface Moderna**: Design similar ao SteamDB com tema escuro
- **Filtros e Busca**: Pesquisa e filtros por categoria
- **Estatísticas**: Posts populares, recentes e contribuidores

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Banco de dados
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticação
- **bcryptjs** - Criptografia de senhas
- **Multer** - Upload de arquivos

### Frontend
- **React** - Biblioteca JavaScript
- **Axios** - Cliente HTTP
- **React Icons** - Ícones
- **CSS Inline** - Estilização

## 📦 Instalação

### Pré-requisitos
- Node.js (versão 14 ou superior)
- MongoDB (local ou Atlas)
- npm ou yarn

### Passos

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd linkdb
```

2. **Instale as dependências do backend**
```bash
npm install
```

3. **Instale as dependências do frontend**
```bash
cd client
npm install
cd ..
```

4. **Configure as variáveis de ambiente**
```bash
# Crie um arquivo .env na raiz do projeto
PORT=5000
MONGODB_URI=mongodb://localhost:27017/linkdb
JWT_SECRET=sua-chave-secreta-aqui
```

5. **Inicie o MongoDB**
```bash
# Se estiver usando MongoDB local
mongod
```

6. **Execute o projeto**

**Desenvolvimento:**
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

**Produção:**
```bash
npm start
```

## 🔐 Configuração de Acesso

- **Senha do Site**: `100%batata123`
- **Usuários**: Registre-se com email, senha e nick
- **Login**: Use suas credenciais para acessar

## 📱 Como Usar

1. **Acesso ao Site**
   - Digite a senha de acesso: `100%batata123`

2. **Registro/Login**
   - Crie uma conta ou faça login
   - Use email, senha e nick

3. **Compartilhar Links**
   - Clique em "Novo Post"
   - Preencha título, link e descrição
   - Adicione uma imagem (opcional)
   - Publique

4. **Interagir**
   - Curta posts com o botão de coração
   - Comente nos posts
   - Use a busca para encontrar conteúdo
   - Filtre por categoria

## 🏗️ Estrutura do Projeto

```
linkdb/
├── client/                 # Frontend React
│   ├── public/
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── contexts/       # Contextos (Auth)
│   │   ├── pages/          # Páginas
│   │   └── App.js
├── models/                 # Modelos MongoDB
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── public/                 # Arquivos estáticos
│   └── uploads/           # Imagens enviadas
├── server.js              # Servidor Express
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Autenticação
- `POST /api/verify-access` - Verificar acesso ao site
- `POST /api/register` - Registrar usuário
- `POST /api/login` - Login de usuário

### Posts
- `GET /api/posts` - Listar todos os posts
- `POST /api/posts` - Criar novo post
- `POST /api/posts/:id/like` - Curtir/descurtir post
- `POST /api/posts/:id/comments` - Adicionar comentário

### Usuário
- `GET /api/profile` - Perfil do usuário

## 🚀 Deploy

### Heroku
1. Crie uma conta no Heroku
2. Conecte seu repositório
3. Configure as variáveis de ambiente
4. Deploy automático

### Vercel/Netlify
1. Conecte o repositório
2. Configure o build command
3. Deploy

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Seu Nome - [seu-email@exemplo.com]

## 🙏 Agradecimentos

- SteamDB pela inspiração no design
- Comunidade React e Node.js
- MongoDB pela documentação excelente

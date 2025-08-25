const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Importar modelos
const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

// Conectar ao MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/linkdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const sampleData = async () => {
  try {
    console.log('🗑️ Limpando banco de dados...');
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});

    console.log('👥 Criando usuários de exemplo...');
    
    // Criar usuários
    const users = [];
    const userData = [
      { email: 'admin@linkdb.com', password: 'admin123', nick: 'Admin' },
      { email: 'user1@linkdb.com', password: 'user123', nick: 'João' },
      { email: 'user2@linkdb.com', password: 'user123', nick: 'Maria' },
      { email: 'user3@linkdb.com', password: 'user123', nick: 'Pedro' },
      { email: 'user4@linkdb.com', password: 'user123', nick: 'Ana' }
    ];

    for (const userInfo of userData) {
      const hashedPassword = await bcrypt.hash(userInfo.password, 10);
      const user = new User({
        email: userInfo.email,
        password: hashedPassword,
        nick: userInfo.nick
      });
      await user.save();
      users.push(user);
      console.log(`✅ Usuário criado: ${userInfo.nick}`);
    }

    console.log('\n📝 Criando posts de exemplo...');
    
    // Posts de exemplo
    const postsData = [
      {
        title: 'React - A Biblioteca JavaScript Mais Popular',
        link: 'https://reactjs.org',
        description: 'React é uma biblioteca JavaScript para criar interfaces de usuário. É mantida pelo Facebook e uma comunidade de desenvolvedores individuais e empresas.',
        author: users[1]._id
      },
      {
        title: 'Node.js - Runtime JavaScript',
        link: 'https://nodejs.org',
        description: 'Node.js é um runtime JavaScript construído no motor V8 do Chrome. Permite executar JavaScript no servidor.',
        author: users[2]._id
      },
      {
        title: 'MongoDB - Banco de Dados NoSQL',
        link: 'https://mongodb.com',
        description: 'MongoDB é um banco de dados NoSQL orientado a documentos que oferece alta performance, alta disponibilidade e escalabilidade fácil.',
        author: users[3]._id
      },
      {
        title: 'GitHub - Plataforma de Desenvolvimento',
        link: 'https://github.com',
        description: 'GitHub é uma plataforma de hospedagem de código-fonte e arquivos com controle de versão usando o Git.',
        author: users[4]._id
      },
      {
        title: 'Stack Overflow - Comunidade de Desenvolvedores',
        link: 'https://stackoverflow.com',
        description: 'Stack Overflow é um site de perguntas e respostas para programadores profissionais e entusiastas.',
        author: users[1]._id
      },
      {
        title: 'MDN Web Docs - Documentação Web',
        link: 'https://developer.mozilla.org',
        description: 'MDN Web Docs é uma plataforma de aprendizado para tecnologias web e o software que alimenta a web.',
        author: users[2]._id
      },
      {
        title: 'CSS-Tricks - Dicas e Truques CSS',
        link: 'https://css-tricks.com',
        description: 'CSS-Tricks é um site sobre CSS, HTML, JavaScript e tudo relacionado ao desenvolvimento web front-end.',
        author: users[3]._id
      },
      {
        title: 'Dev.to - Comunidade de Desenvolvedores',
        link: 'https://dev.to',
        description: 'Dev.to é uma comunidade de desenvolvedores de software que compartilham artigos, discussões e ajudam uns aos outros.',
        author: users[4]._id
      }
    ];

    const posts = [];
    for (const postData of postsData) {
      const post = new Post(postData);
      await post.save();
      posts.push(post);
      console.log(`✅ Post criado: ${postData.title}`);
    }

    console.log('\n💬 Criando comentários de exemplo...');
    
    // Comentários de exemplo
    const commentsData = [
      { content: 'Excelente recurso! Muito útil para desenvolvimento.', post: posts[0]._id, author: users[2]._id },
      { content: 'Já uso há anos, é realmente incrível!', post: posts[0]._id, author: users[3]._id },
      { content: 'Perfeito para aplicações em tempo real.', post: posts[1]._id, author: users[1]._id },
      { content: 'Muito bom para APIs REST.', post: posts[1]._id, author: users[4]._id },
      { content: 'Flexível e fácil de usar.', post: posts[2]._id, author: users[1]._id },
      { content: 'Ótimo para projetos que precisam escalar.', post: posts[2]._id, author: users[2]._id },
      { content: 'Essencial para qualquer desenvolvedor.', post: posts[3]._id, author: users[3]._id },
      { content: 'Melhor plataforma de versionamento!', post: posts[3]._id, author: users[4]._id },
      { content: 'Sempre encontro soluções lá.', post: posts[4]._id, author: users[1]._id },
      { content: 'Comunidade muito ativa e útil.', post: posts[4]._id, author: users[2]._id }
    ];

    for (const commentData of commentsData) {
      const comment = new Comment(commentData);
      await comment.save();
      
      // Adicionar comentário ao post
      const post = await Post.findById(commentData.post);
      post.comments.push(comment._id);
      await post.save();
      
      console.log(`✅ Comentário criado por ${users.find(u => u._id.equals(commentData.author)).nick}`);
    }

    console.log('\n❤️ Adicionando likes de exemplo...');
    
    // Adicionar likes aleatórios
    for (const post of posts) {
      const numLikes = Math.floor(Math.random() * 4) + 1; // 1-4 likes
      const randomUsers = users.sort(() => 0.5 - Math.random()).slice(0, numLikes);
      
      for (const user of randomUsers) {
        post.likes.push(user._id);
      }
      await post.save();
      console.log(`✅ ${numLikes} likes adicionados ao post: ${post.title}`);
    }

    console.log('\n🎉 Dados de exemplo criados com sucesso!');
    console.log('\n📊 Resumo:');
    console.log(`- ${users.length} usuários criados`);
    console.log(`- ${posts.length} posts criados`);
    console.log(`- ${commentsData.length} comentários criados`);
    console.log('\n🔐 Credenciais de teste:');
    console.log('Email: admin@linkdb.com | Senha: admin123');
    console.log('Email: user1@linkdb.com | Senha: user123');
    console.log('Email: user2@linkdb.com | Senha: user123');
    console.log('Email: user3@linkdb.com | Senha: user123');
    console.log('Email: user4@linkdb.com | Senha: user123');

  } catch (error) {
    console.error('❌ Erro ao criar dados de exemplo:', error);
  } finally {
    mongoose.connection.close();
  }
};

// Executar se chamado diretamente
if (require.main === module) {
  sampleData();
}

module.exports = sampleData;

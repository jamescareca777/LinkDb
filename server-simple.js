const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// In-memory storage (temporary)
let users = [];
let posts = [];
let comments = [];

// Site Access Password
const SITE_ACCESS_PASSWORD = '100%batata123';

// Multer configuration for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Middleware to check site access
const checkSiteAccess = (req, res, next) => {
  const { sitePassword } = req.body;
  if (sitePassword !== SITE_ACCESS_PASSWORD) {
    return res.status(401).json({ message: 'Senha de acesso incorreta' });
  }
  next();
};

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token não fornecido' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Site access verification
app.post('/api/verify-access', checkSiteAccess, (req, res) => {
  res.json({ message: 'Acesso permitido' });
});

// User registration
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, nick } = req.body;

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'Usuário já existe' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      nick,
      createdAt: new Date()
    };

    users.push(user);

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email, nick: user.nick },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      token,
      user: { id: user.id, email: user.email, nick: user.nick }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// User login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Usuário não encontrado' });
    }

    // Check password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Senha incorreta' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email, nick: user.nick },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login realizado com sucesso',
      token,
      user: { id: user.id, email: user.email, nick: user.nick }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Create post
app.post('/api/posts', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    const { title, link, description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const post = {
      id: Date.now().toString(),
      title,
      link,
      description,
      imageUrl,
      author: req.user.userId,
      authorNick: req.user.nick,
      likes: [],
      comments: [],
      createdAt: new Date()
    };

    posts.push(post);

    res.status(201).json({
      message: 'Post criado com sucesso',
      post
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Get all posts
app.get('/api/posts', async (req, res) => {
  try {
    const postsWithDetails = posts.map(post => ({
      ...post,
      author: users.find(u => u.id === post.author) || { nick: 'Usuário desconhecido' }
    }));

    res.json(postsWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Like/unlike post
app.post('/api/posts/:postId/like', authenticateToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const post = posts.find(p => p.id === postId);

    if (!post) {
      return res.status(404).json({ message: 'Post não encontrado' });
    }

    const likeIndex = post.likes.indexOf(req.user.userId);
    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
    } else {
      post.likes.push(req.user.userId);
    }

    res.json({ message: 'Like atualizado', likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Add comment
app.post('/api/posts/:postId/comments', authenticateToken, async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;

    const post = posts.find(p => p.id === postId);
    if (!post) {
      return res.status(404).json({ message: 'Post não encontrado' });
    }

    const comment = {
      id: Date.now().toString(),
      content,
      author: req.user.userId,
      authorNick: req.user.nick,
      postId,
      createdAt: new Date()
    };

    comments.push(comment);
    post.comments.push(comment.id);

    res.status(201).json({
      message: 'Comentário adicionado com sucesso',
      comment
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Get user profile
app.get('/api/profile', authenticateToken, async (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    const userPosts = posts.filter(p => p.author === req.user.userId);
    const userComments = comments.filter(c => c.author === req.user.userId);

    res.json({
      user: { id: user.id, email: user.email, nick: user.nick },
      posts: userPosts.length,
      comments: userComments.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Serve static files from client/build
app.use(express.static(path.join(__dirname, 'client', 'build')));

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

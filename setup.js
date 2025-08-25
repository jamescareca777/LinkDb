const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Configurando LinkDB...\n');

// Verificar se Node.js está instalado
try {
  const nodeVersion = process.version;
  console.log(`✅ Node.js ${nodeVersion} detectado`);
} catch (error) {
  console.error('❌ Node.js não encontrado. Instale o Node.js primeiro.');
  process.exit(1);
}

// Criar arquivo .env se não existir
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  const envContent = `PORT=5000
MONGODB_URI=mongodb://localhost:27017/linkdb
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Arquivo .env criado');
} else {
  console.log('✅ Arquivo .env já existe');
}

// Instalar dependências do backend
console.log('\n📦 Instalando dependências do backend...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependências do backend instaladas');
} catch (error) {
  console.error('❌ Erro ao instalar dependências do backend');
  process.exit(1);
}

// Instalar dependências do frontend
console.log('\n📦 Instalando dependências do frontend...');
try {
  execSync('cd client && npm install', { stdio: 'inherit' });
  console.log('✅ Dependências do frontend instaladas');
} catch (error) {
  console.error('❌ Erro ao instalar dependências do frontend');
  process.exit(1);
}

console.log('\n🎉 Setup concluído com sucesso!');
console.log('\n📋 Próximos passos:');
console.log('1. Certifique-se de que o MongoDB está rodando');
console.log('2. Execute: npm run dev (para desenvolvimento)');
console.log('3. Em outro terminal: cd client && npm start');
console.log('\n🔐 Senha de acesso: 100%batata123');
console.log('\n🌐 Acesse: http://localhost:3000');

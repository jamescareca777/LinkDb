# Configuração do MongoDB

## Opção 1: MongoDB Local

### Instalação no Windows
1. Baixe o MongoDB Community Server em: https://www.mongodb.com/try/download/community
2. Instale seguindo o assistente
3. Crie o diretório de dados: `mkdir C:\data\db`
4. Inicie o MongoDB: `mongod`

### Instalação no macOS
```bash
# Usando Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Instalação no Linux (Ubuntu)
```bash
# Importar chave pública
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Adicionar repositório
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Atualizar e instalar
sudo apt-get update
sudo apt-get install -y mongodb-org

# Iniciar serviço
sudo systemctl start mongod
sudo systemctl enable mongod
```

## Opção 2: MongoDB Atlas (Recomendado para produção)

1. Acesse: https://www.mongodb.com/atlas
2. Crie uma conta gratuita
3. Crie um novo cluster (gratuito)
4. Configure o acesso:
   - Database Access: Crie um usuário e senha
   - Network Access: Adicione seu IP ou 0.0.0.0/0 (todos)
5. Obtenha a string de conexão
6. Atualize o arquivo `.env`:

```env
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/linkdb?retryWrites=true&w=majority
```

## Verificação

Para verificar se o MongoDB está funcionando:

```bash
# Conectar ao MongoDB
mongosh

# Ou para versões antigas
mongo

# Listar bancos
show dbs

# Usar o banco linkdb
use linkdb

# Listar coleções
show collections
```

## Backup e Restore

### Backup
```bash
mongodump --db linkdb --out ./backup
```

### Restore
```bash
mongorestore --db linkdb ./backup/linkdb
```

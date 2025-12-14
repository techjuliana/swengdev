# Guia Rápido de Início

## Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 20+ (opcional, para desenvolvimento local)

## Início Rápido com Docker

```bash
# 1. Clone ou navegue até o diretório do projeto
cd projetonew

# 2. Inicie todos os serviços
docker-compose up --build

# 3. Acesse as aplicações:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:3001
# - Swagger Docs: http://localhost:3001/api-docs
```

## Desenvolvimento Local (sem Docker)

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Banco de Dados

Você precisa ter PostgreSQL rodando localmente ou usar Docker apenas para o banco:

```bash
docker-compose up postgres
```

## Executar Testes

### Backend
```bash
cd backend
npm test
npm run test:coverage
```

### Frontend
```bash
cd frontend
npm test
npm run test:coverage
```

## Estrutura de URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Swagger UI**: http://localhost:3001/api-docs
- **Health Check**: http://localhost:3001/health

## Comandos Úteis

```bash
# Parar todos os containers
docker-compose down

# Parar e remover volumes (limpar banco)
docker-compose down -v

# Ver logs
docker-compose logs -f

# Rebuild específico
docker-compose up --build backend
```

## Troubleshooting

### Porta já em uso
Se as portas 3000, 3001 ou 5432 estiverem em uso, altere no `docker-compose.yml`

### Erro de conexão com banco
Aguarde alguns segundos após iniciar o PostgreSQL. O backend aguarda o banco ficar saudável.

### Frontend não conecta ao backend
Verifique se a variável `VITE_API_URL` está correta no `docker-compose.yml`


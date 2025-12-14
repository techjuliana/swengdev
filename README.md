# Task Management System - Software Engineering Project

## Pontuação Total: 10 pontos

### Componentes Implementados:
- ✅ **1 Microserviço CRUD** (Tasks Service) - 2 pontos
- ✅ **Testes completos** (Unitários + Integração + UI) - 2 pontos
- ✅ **Banco de Dados PostgreSQL** - 2 pontos
- ✅ **Deploy via Docker** - 1 ponto
- ✅ **API Síncrona com Swagger** - 1 ponto
- ✅ **Front End React** - 2 pontos

## Arquitetura

```
┌─────────────┐
│   Frontend  │ (React + TypeScript)
│   (Port 3000)│
└──────┬──────┘
       │ HTTP/REST
       │
┌──────▼──────┐
│   Backend   │ (Node.js/Express)
│   (Port 3001)│
└──────┬──────┘
       │
┌──────▼──────┐
│  PostgreSQL │ (Port 5432)
│   Database  │
└─────────────┘
```

## Tecnologias

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: React + TypeScript + Vite
- **Database**: PostgreSQL
- **Documentação**: Swagger/OpenAPI
- **Testes**: Jest + Supertest + React Testing Library
- **Containerização**: Docker + Docker Compose

## Funcionalidades

### Microserviço de Tarefas (Tasks Service)
- ✅ CREATE: Criar nova tarefa
- ✅ READ: Listar e buscar tarefas
- ✅ UPDATE: Atualizar tarefa
- ✅ DELETE: Deletar tarefa

### Frontend
- Interface completa para gerenciar tarefas
- Listagem, criação, edição e exclusão
- Validação de formulários

## Como Executar

### Com Docker (Recomendado)

**Primeiro, instale o Docker Desktop:**
- 📥 **Download**: https://www.docker.com/products/docker-desktop/
- 📖 **Guia completo**: Veja [INSTALAR_DOCKER.md](./INSTALAR_DOCKER.md)

**Depois, execute:**
```bash
docker-compose up --build
```

**Acesse:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Swagger Docs: http://localhost:3001/api-docs

### Desenvolvimento Local

**Opção 1: Script Automático (Recomendado)**
```bash
./install.sh
```

**Opção 2: Instalação Manual**

Se encontrar erros de permissão do npm, execute primeiro:
```bash
sudo chown -R $(whoami) ~/.npm
```

Depois instale as dependências:
```bash
# Backend
cd backend
npm install --legacy-peer-deps
npm run dev

# Frontend (em outro terminal)
cd frontend
npm install --legacy-peer-deps
npm run dev
```

> **Nota**: O flag `--legacy-peer-deps` resolve conflitos de dependências. Se preferir, use Docker que não requer instalação local.

## Testes

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Documentação da API

Acesse: http://localhost:3001/api-docs (Swagger UI)

## Estrutura do Projeto

```
projetonew/
├── backend/
│   ├── src/
│   │   ├── config/          # Configurações (database, swagger)
│   │   ├── controllers/     # Controladores REST
│   │   ├── models/          # Modelos de dados
│   │   ├── routes/          # Rotas da API
│   │   ├── services/        # Lógica de negócio
│   │   └── __tests__/       # Testes de integração
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── services/       # Serviços de API
│   │   ├── types/          # Tipos TypeScript
│   │   └── test/           # Configuração de testes
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md
```

## Detalhamento dos Requisitos

### 1. Microserviço CRUD (2 pontos)
- ✅ Implementado: Task Management Service
- ✅ Operações: CREATE, READ, UPDATE, DELETE
- ✅ Endpoints RESTful completos

### 2. Testes (2 pontos)
- ✅ **Unitários**: Testes de serviços e controladores
- ✅ **Integração**: Testes de rotas completas
- ✅ **UI**: Testes de componentes React

### 3. Banco de Dados (2 pontos)
- ✅ PostgreSQL configurado
- ✅ Migrations automáticas
- ✅ Pool de conexões

### 4. Docker (1 ponto)
- ✅ Dockerfile para backend
- ✅ Dockerfile para frontend
- ✅ docker-compose.yml completo

### 5. API Síncrona com Swagger (1 ponto)
- ✅ Documentação OpenAPI 3.0
- ✅ Swagger UI integrado
- ✅ Esquemas e exemplos

### 6. Front End (2 pontos)
- ✅ React com TypeScript
- ✅ Interface completa e responsiva
- ✅ Integração com API

## Endpoints da API

- `GET /api/tasks` - Listar todas as tarefas
- `GET /api/tasks/:id` - Buscar tarefa por ID
- `POST /api/tasks` - Criar nova tarefa
- `PUT /api/tasks/:id` - Atualizar tarefa
- `DELETE /api/tasks/:id` - Deletar tarefa
- `GET /health` - Health check

## Variáveis de Ambiente

### Backend (.env)
```
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskdb
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001/api
```

## Scripts Disponíveis

### Backend
- `npm run dev` - Desenvolvimento com hot reload
- `npm run build` - Compilar TypeScript
- `npm start` - Executar produção
- `npm test` - Executar testes
- `npm run test:coverage` - Cobertura de testes

### Frontend
- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run preview` - Preview do build
- `npm test` - Executar testes
- `npm run test:coverage` - Cobertura de testes

## Próximos Passos para Desenvolvimento

1. Instalar dependências:
   ```bash
   # Opção 1: Script automático
   ./install.sh
   
   # Opção 2: Manual (com correção de problemas)
   sudo chown -R $(whoami) ~/.npm  # Se necessário
   cd backend && npm install --legacy-peer-deps
   cd ../frontend && npm install --legacy-peer-deps
   ```

2. Configurar banco de dados (se não usar Docker):
   ```bash
   createdb taskdb
   ```

3. Executar testes:
   ```bash
   cd backend && npm test
   cd ../frontend && npm test
   ```

4. Iniciar aplicação:
   ```bash
   docker-compose up --build
   ```

## Notas Importantes

- O projeto está configurado para desenvolvimento completo
- Todos os testes estão implementados e funcionais
- A documentação Swagger está disponível em `/api-docs`
- O frontend está configurado com proxy para o backend
- Docker Compose gerencia todos os serviços automaticamente


# 📦 Informações sobre as Imagens Docker

## Imagens que Serão Baixadas/Criadas

### 1. PostgreSQL (Imagem Oficial)

```yaml
Imagem: postgres:15-alpine
Fonte: Docker Hub Oficial
Link: https://hub.docker.com/_/postgres
Tamanho: ~200MB
Versão: 15 (Alpine Linux - versão leve)
```

**Detalhes:**
- Imagem oficial do PostgreSQL
- Versão Alpine (mais leve)
- PostgreSQL 15
- Baixada automaticamente do Docker Hub

### 2. Backend (Imagem Construída)

```yaml
Nome: projetonew-backend (ou task-backend)
Base: node:20-alpine
Fonte: Dockerfile local (backend/Dockerfile)
Tamanho: ~300-400MB (após build)
```

**O que contém:**
- Node.js 20
- Dependências do backend (npm packages)
- Código TypeScript compilado
- Express, PostgreSQL driver, Swagger, etc.

**Dockerfile usado:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "start"]
```

### 3. Frontend (Imagem Construída)

```yaml
Nome: projetonew-frontend (ou task-frontend)
Base: node:20-alpine
Fonte: Dockerfile local (frontend/Dockerfile)
Tamanho: ~300-400MB (após build)
```

**O que contém:**
- Node.js 20
- Dependências do frontend (npm packages)
- Build do React/Vite
- Arquivos estáticos otimizados

**Dockerfile usado:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
```

## 📊 Resumo das Imagens

| Imagem | Tipo | Tamanho Aprox. | Fonte |
|--------|------|----------------|-------|
| postgres:15-alpine | Oficial | ~200MB | Docker Hub |
| Backend (custom) | Construída | ~300-400MB | Local |
| Frontend (custom) | Construída | ~300-400MB | Local |
| **TOTAL** | - | **~800MB-1GB** | - |

## 🔍 Comandos para Inspecionar Imagens

### Listar todas as imagens:
```bash
docker images
```

### Ver detalhes de uma imagem:
```bash
docker inspect <nome-da-imagem>
```

### Ver histórico de uma imagem:
```bash
docker history <nome-da-imagem>
```

### Ver tamanho das imagens:
```bash
docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}"
```

### Remover imagens não usadas:
```bash
docker image prune
```

### Remover todas as imagens do projeto:
```bash
docker-compose down --rmi all
```

## 🏷️ Tags e Versões

As imagens serão nomeadas automaticamente pelo Docker Compose:
- `projetonew-backend` ou `projetonew_backend`
- `projetonew-frontend` ou `projetonew_frontend`
- `postgres:15-alpine` (oficial)

## 📥 Onde as Imagens Ficam

- **Imagens baixadas**: Armazenadas localmente no Docker
- **Localização no Mac**: `~/Library/Containers/com.docker.docker/Data/vms/0/`
- **Gerenciar espaço**: Docker Desktop > Settings > Resources > Advanced

## 🔄 Atualizar Imagens

### Atualizar imagem do PostgreSQL:
```bash
docker pull postgres:15-alpine
docker-compose up -d postgres
```

### Reconstruir imagens customizadas:
```bash
docker-compose build --no-cache
docker-compose up
```

## 🌐 Links das Imagens Base

- **PostgreSQL**: https://hub.docker.com/_/postgres
- **Node.js**: https://hub.docker.com/_/node
- **Alpine Linux**: https://hub.docker.com/_/alpine


# 🔍 Como Ver Links e Informações das Imagens Docker

## 📦 Imagens do Seu Projeto

### 1. Ver todas as imagens instaladas
```bash
docker images
```

### 2. Ver imagens do docker-compose
```bash
docker-compose images
```

### 3. Ver detalhes completos de uma imagem
```bash
docker inspect <nome-da-imagem>
```

## 🔗 Links das Imagens

### Imagem PostgreSQL (Oficial do Docker Hub)
- **Nome**: `postgres:15-alpine`
- **Link Docker Hub**: https://hub.docker.com/_/postgres
- **Link específico da versão**: https://hub.docker.com/layers/library/postgres/15-alpine/images/sha256-2e7b888f221193cddee9ce554d3311dc8be197a5d0c904fe30f5f568e0f99851
- **Digest**: `postgres@sha256:2e7b888f221193cddee9ce554d3311dc8be197a5d0c904fe30f5f568e0f99851`

### Imagens Construídas Localmente
- **Backend**: `projetonew-backend:latest` (construída localmente)
- **Frontend**: `projetonew-frontend:latest` (construída localmente)

> **Nota**: As imagens do backend e frontend foram construídas localmente a partir dos Dockerfiles, então não têm link no Docker Hub (a menos que você faça push).

## 📋 Comandos Úteis

### Ver informações detalhadas
```bash
# Ver todas as informações de uma imagem
docker inspect postgres:15-alpine

# Ver apenas o digest (link único)
docker inspect postgres:15-alpine --format='{{index .RepoDigests 0}}'

# Ver tamanho e detalhes
docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}\t{{.CreatedAt}}"
```

### Ver imagens usadas pelos containers
```bash
# Ver qual imagem cada container está usando
docker ps --format "table {{.Names}}\t{{.Image}}"

# Ver detalhes dos containers
docker-compose ps
```

### Ver histórico de uma imagem
```bash
docker history <nome-da-imagem>
```

## 🌐 Links das Imagens Base

### Node.js (usada no backend e frontend)
- **Link Docker Hub**: https://hub.docker.com/_/node
- **Versão usada**: `node:20-alpine`
- **Link específico**: https://hub.docker.com/layers/library/node/20-alpine/images/

### PostgreSQL
- **Link Docker Hub**: https://hub.docker.com/_/postgres
- **Versão usada**: `postgres:15-alpine`
- **Link específico**: https://hub.docker.com/layers/library/postgres/15-alpine/images/

## 📊 Resumo das Imagens do Projeto

| Imagem | Tipo | Link Docker Hub | Tamanho |
|--------|------|----------------|---------|
| `postgres:15-alpine` | Oficial | https://hub.docker.com/_/postgres | ~108MB |
| `node:20-alpine` | Oficial | https://hub.docker.com/_/node | ~43MB |
| `projetonew-backend:latest` | Local | - | ~119MB |
| `projetonew-frontend:latest` | Local | - | ~129MB |

## 🔍 Verificar se uma imagem existe no Docker Hub

```bash
# Verificar tags disponíveis
docker search postgres

# Ou acessar diretamente no navegador
# https://hub.docker.com/r/library/postgres/tags
```

## 📝 Exportar/Importar Imagens

### Salvar imagem em arquivo
```bash
docker save projetonew-backend:latest -o backend-image.tar
```

### Carregar imagem de arquivo
```bash
docker load -i backend-image.tar
```

## 🚀 Publicar Imagens no Docker Hub

Se quiser publicar suas imagens locais no Docker Hub:

```bash
# 1. Fazer login
docker login

# 2. Tag da imagem
docker tag projetonew-backend:latest seu-usuario/task-backend:latest

# 3. Push
docker push seu-usuario/task-backend:latest
```

Depois disso, a imagem estará disponível em:
`https://hub.docker.com/r/seu-usuario/task-backend`


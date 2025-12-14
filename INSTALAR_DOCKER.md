# 🐳 Guia de Instalação do Docker

## 📥 Como Instalar Docker no macOS

### Opção 1: Docker Desktop (Recomendado - Mais Fácil)

1. **Baixe o Docker Desktop para Mac:**
   - Acesse: https://www.docker.com/products/docker-desktop/
   - Ou baixe diretamente: https://desktop.docker.com/mac/main/amd64/Docker.dmg
   - **Link direto**: https://desktop.docker.com/mac/main/amd64/Docker.dmg

2. **Instale o Docker Desktop:**
   - Abra o arquivo `.dmg` baixado
   - Arraste o Docker para a pasta Applications
   - Abra o Docker Desktop da pasta Applications
   - Siga as instruções de instalação
   - **Requer reinicialização do Mac**

3. **Verifique a instalação:**
   ```bash
   docker --version
   docker-compose --version
   ```

### Opção 2: Via Homebrew (Terminal)

```bash
# Instalar Homebrew (se não tiver)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalar Docker Desktop via Homebrew
brew install --cask docker

# Iniciar Docker Desktop
open /Applications/Docker.app
```

## 🔍 Verificar Instalação

Após instalar, verifique se está funcionando:

```bash
docker --version
docker-compose --version
docker ps
```

## 📦 Imagens Docker que Serão Criadas

Quando você executar `docker-compose up --build`, serão criadas as seguintes imagens:

### 1. **Imagem do PostgreSQL** (Imagem Oficial)
- **Nome**: `postgres:15-alpine`
- **Fonte**: Docker Hub oficial
- **Link**: https://hub.docker.com/_/postgres
- **Tamanho**: ~200MB
- **Uso**: Banco de dados

### 2. **Imagem do Backend** (Construída Localmente)
- **Nome**: `projetonew-backend` (ou similar)
- **Base**: `node:20-alpine`
- **Fonte**: Construída a partir do `Dockerfile` em `backend/`
- **Tamanho**: ~300-400MB
- **Uso**: API REST do microserviço

### 3. **Imagem do Frontend** (Construída Localmente)
- **Nome**: `projetonew-frontend` (ou similar)
- **Base**: `node:20-alpine`
- **Fonte**: Construída a partir do `Dockerfile` em `frontend/`
- **Tamanho**: ~300-400MB
- **Uso**: Interface React

## 🚀 Como Usar Após Instalar

### 1. Iniciar todos os serviços:
```bash
cd /Users/julianabitencourt/projetonew
docker-compose up --build
```

### 2. Ver imagens criadas:
```bash
docker images
```

### 3. Ver containers rodando:
```bash
docker ps
```

### 4. Parar os serviços:
```bash
docker-compose down
```

### 5. Ver logs:
```bash
docker-compose logs -f
```

## 🔗 Links Úteis

- **Docker Desktop Download**: https://www.docker.com/products/docker-desktop/
- **Docker Hub**: https://hub.docker.com/
- **Documentação Docker**: https://docs.docker.com/
- **PostgreSQL Image**: https://hub.docker.com/_/postgres
- **Node.js Image**: https://hub.docker.com/_/node

## 📝 Notas Importantes

1. **Docker Desktop requer bastante memória RAM** (recomendado 4GB+)
2. **Primeira execução pode demorar** (baixa imagens base)
3. **Docker Desktop deve estar rodando** para usar comandos docker
4. **As imagens são baixadas automaticamente** na primeira vez

## ✅ Checklist de Instalação

- [ ] Docker Desktop instalado
- [ ] Docker Desktop rodando (ícone na barra de menu)
- [ ] `docker --version` funciona
- [ ] `docker-compose --version` funciona
- [ ] Navegou até o diretório do projeto
- [ ] Executou `docker-compose up --build`

## 🆘 Problemas Comuns

### Docker não inicia
- Verifique se o Docker Desktop está aberto
- Reinicie o Docker Desktop
- Verifique se há atualizações pendentes

### Erro de permissão
- Docker Desktop precisa de permissões de administrador
- Adicione seu usuário ao grupo docker (geralmente automático)

### Porta já em uso
- Altere as portas no `docker-compose.yml` se necessário
- Verifique o que está usando as portas: `lsof -i :3000`


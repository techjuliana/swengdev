# 🚀 Início Rápido com Docker

## 📥 PASSO 1: Instalar Docker Desktop

### Link Direto para Download:
👉 **https://www.docker.com/products/docker-desktop/**

Ou link direto para Mac (Intel/Apple Silicon):
- **Intel Mac**: https://desktop.docker.com/mac/main/amd64/Docker.dmg
- **Apple Silicon (M1/M2)**: https://desktop.docker.com/mac/main/arm64/Docker.dmg

### Instalação:
1. Baixe o arquivo `.dmg`
2. Abra e arraste Docker para Applications
3. Abra Docker Desktop da pasta Applications
4. Aguarde a inicialização (ícone na barra de menu)
5. ✅ Pronto!

## 🎯 PASSO 2: Executar o Projeto

```bash
# 1. Navegue até o projeto
cd /Users/julianabitencourt/projetonew

# 2. Inicie tudo
docker-compose up --build
```

**Primeira vez pode demorar** (baixa imagens ~1GB)

## 🌐 PASSO 3: Acessar

Após iniciar, acesse:
- ✅ **Frontend**: http://localhost:3000
- ✅ **Backend API**: http://localhost:3001/api
- ✅ **Swagger Docs**: http://localhost:3001/api-docs

## 📦 Imagens que Serão Criadas

1. **postgres:15-alpine** (~200MB)
   - Link: https://hub.docker.com/_/postgres
   
2. **Backend Custom** (~300-400MB)
   - Construída localmente do Dockerfile
   
3. **Frontend Custom** (~300-400MB)
   - Construída localmente do Dockerfile

**Total**: ~800MB-1GB na primeira execução

## 🛑 Parar o Projeto

```bash
# Pressione Ctrl+C no terminal
# Ou em outro terminal:
docker-compose down
```

## 📚 Mais Informações

- **Instalação detalhada**: [INSTALAR_DOCKER.md](./INSTALAR_DOCKER.md)
- **Informações das imagens**: [docker-images-info.md](./docker-images-info.md)
- **Comandos úteis**: [COMANDOS_DOCKER.md](./COMANDOS_DOCKER.md)


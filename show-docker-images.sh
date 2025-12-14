#!/bin/bash

echo "🐳 LINKS DAS IMAGENS DOCKER DO PROJETO"
echo "========================================"
echo ""

echo "📦 IMAGENS OFICIAIS (Docker Hub):"
echo "-----------------------------------"

# PostgreSQL
POSTGRES_DIGEST=$(docker inspect postgres:15-alpine --format='{{index .RepoDigests 0}}' 2>/dev/null)
if [ ! -z "$POSTGRES_DIGEST" ]; then
    echo "✅ PostgreSQL 15 Alpine:"
    echo "   Nome: postgres:15-alpine"
    echo "   Digest: $POSTGRES_DIGEST"
    echo "   Link: https://hub.docker.com/_/postgres"
    echo "   Link específico: https://hub.docker.com/layers/library/postgres/15-alpine/images/"
    echo ""
fi

# Node.js (se estiver baixado)
NODE_DIGEST=$(docker inspect node:20-alpine --format='{{index .RepoDigests 0}}' 2>/dev/null)
if [ ! -z "$NODE_DIGEST" ]; then
    echo "✅ Node.js 20 Alpine:"
    echo "   Nome: node:20-alpine"
    echo "   Digest: $NODE_DIGEST"
    echo "   Link: https://hub.docker.com/_/node"
    echo "   Link específico: https://hub.docker.com/layers/library/node/20-alpine/images/"
    echo ""
fi

echo "🏗️  IMAGENS CONSTRUÍDAS LOCALMENTE:"
echo "-----------------------------------"

# Backend
if docker images | grep -q "projetonew-backend"; then
    BACKEND_ID=$(docker images projetonew-backend:latest --format "{{.ID}}")
    BACKEND_SIZE=$(docker images projetonew-backend:latest --format "{{.Size}}")
    echo "✅ Backend:"
    echo "   Nome: projetonew-backend:latest"
    echo "   ID: $BACKEND_ID"
    echo "   Tamanho: $BACKEND_SIZE"
    echo "   Tipo: Construída localmente (sem link no Docker Hub)"
    echo "   Dockerfile: ./backend/Dockerfile"
    echo ""
fi

# Frontend
if docker images | grep -q "projetonew-frontend"; then
    FRONTEND_ID=$(docker images projetonew-frontend:latest --format "{{.ID}}")
    FRONTEND_SIZE=$(docker images projetonew-frontend:latest --format "{{.Size}}")
    echo "✅ Frontend:"
    echo "   Nome: projetonew-frontend:latest"
    echo "   ID: $FRONTEND_ID"
    echo "   Tamanho: $FRONTEND_SIZE"
    echo "   Tipo: Construída localmente (sem link no Docker Hub)"
    echo "   Dockerfile: ./frontend/Dockerfile"
    echo ""
fi

echo "📊 RESUMO:"
echo "-----------------------------------"
docker-compose images

echo ""
echo "🔗 LINKS ÚTEIS:"
echo "-----------------------------------"
echo "• Docker Hub PostgreSQL: https://hub.docker.com/_/postgres"
echo "• Docker Hub Node.js: https://hub.docker.com/_/node"
echo "• Docker Hub Alpine: https://hub.docker.com/_/alpine"
echo ""
echo "💡 Para publicar suas imagens no Docker Hub:"
echo "   1. docker login"
echo "   2. docker tag projetonew-backend:latest seu-usuario/task-backend:latest"
echo "   3. docker push seu-usuario/task-backend:latest"


#!/bin/bash

echo "🔧 Corrigindo permissões do npm..."
echo ""
echo "Opção 1: Corrigir permissões do cache (requer sudo)"
echo "Execute: sudo chown -R $(whoami) ~/.npm"
echo ""
echo "Opção 2: Limpar cache do npm (não requer sudo)"
echo "Execute: npm cache clean --force"
echo ""
echo "Opção 3: Usar cache em local diferente"
echo "Execute: npm config set cache ~/.npm-cache"
echo ""

read -p "Deseja tentar limpar o cache agora? (s/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    npm cache clean --force
    echo "✅ Cache limpo!"
fi

echo ""
echo "Agora tente instalar novamente:"
echo "  cd backend && npm install --legacy-peer-deps"
echo "  cd ../frontend && npm install --legacy-peer-deps"


#!/bin/bash

echo "🚀 Instalador do Task Management System"
echo "========================================"
echo ""

# Verificar se precisa corrigir permissões
if [ ! -w ~/.npm ]; then
    echo "⚠️  ATENÇÃO: Problema de permissão detectado no cache do npm"
    echo ""
    echo "Execute PRIMEIRO este comando (requer senha de admin):"
    echo "  sudo chown -R $(whoami) ~/.npm"
    echo ""
    read -p "Deseja tentar corrigir agora? (s/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Ss]$ ]]; then
        sudo chown -R $(whoami) ~/.npm
        if [ $? -eq 0 ]; then
            echo "✅ Permissões corrigidas!"
        else
            echo "❌ Falha ao corrigir permissões. Execute manualmente."
            exit 1
        fi
    else
        echo "⚠️  Pulando correção de permissões. Se houver erro, execute:"
        echo "   sudo chown -R $(whoami) ~/.npm"
    fi
    echo ""
fi

echo "📦 Instalando dependências do backend..."
cd backend
npm install --legacy-peer-deps
if [ $? -eq 0 ]; then
    echo "✅ Backend instalado com sucesso!"
else
    echo "❌ Erro ao instalar backend"
    echo "💡 Dica: Execute 'sudo chown -R $(whoami) ~/.npm' e tente novamente"
    exit 1
fi

echo ""
echo "📦 Instalando dependências do frontend..."
cd ../frontend
npm install --legacy-peer-deps
if [ $? -eq 0 ]; then
    echo "✅ Frontend instalado com sucesso!"
else
    echo "❌ Erro ao instalar frontend"
    echo "💡 Dica: Execute 'sudo chown -R $(whoami) ~/.npm' e tente novamente"
    exit 1
fi

cd ..
echo ""
echo "🎉 Instalação concluída!"
echo ""
echo "Para iniciar o projeto:"
echo "  Backend:  cd backend && npm run dev"
echo "  Frontend: cd frontend && npm run dev"
echo ""
echo "Ou use Docker (mais fácil): docker-compose up --build"


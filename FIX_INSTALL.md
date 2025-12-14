# 🔧 Correção de Problemas de Instalação

## ⚠️ Problema Principal: Permissão do Cache do NPM

O erro `EACCES` ocorre porque alguns arquivos no cache do npm pertencem ao root. 

### ✅ Solução Rápida (Requer senha de administrador)

Execute este comando **UMA VEZ** para corrigir permanentemente:

```bash
sudo chown -R $(whoami) ~/.npm
```

Ou se o erro mostrar um caminho específico:
```bash
sudo chown -R 501:20 "/Users/julianabitencourt/.npm"
```

**Depois disso, você pode instalar normalmente!**

## 📦 Instalação Após Corrigir Permissões

### Opção 1: Script Automático
```bash
./install.sh
```

### Opção 2: Manual
```bash
# Backend
cd backend
npm install --legacy-peer-deps
cd ..

# Frontend
cd frontend
npm install --legacy-peer-deps
cd ..
```

## 🐳 Alternativa: Docker (Recomendado se não quiser usar sudo)

Docker não requer correção de permissões e instala tudo automaticamente:

```bash
docker-compose up --build
```

**Vantagens do Docker:**
- ✅ Não precisa corrigir permissões
- ✅ Não precisa instalar Node.js localmente
- ✅ Ambiente isolado e consistente
- ✅ Funciona em qualquer sistema

## 🔍 Problema 2: Conflitos de Dependências

As versões já foram ajustadas. Se ainda houver conflitos, o flag `--legacy-peer-deps` resolve.

## 📝 Resumo dos Comandos

```bash
# 1. Corrigir permissões (execute UMA VEZ)
sudo chown -R $(whoami) ~/.npm

# 2. Instalar dependências
cd backend && npm install --legacy-peer-deps
cd ../frontend && npm install --legacy-peer-deps

# 3. Executar
cd backend && npm run dev  # Terminal 1
cd frontend && npm run dev  # Terminal 2
```

## ❓ Por que isso acontece?

Versões antigas do npm criavam arquivos no cache como root. Isso foi corrigido em versões mais recentes, mas o cache antigo ainda pode ter esses arquivos.


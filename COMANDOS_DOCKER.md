# 🐳 Comandos Docker Úteis

## 🚀 Comandos Básicos

### Iniciar o projeto
```bash
# Construir e iniciar todos os serviços
docker-compose up --build

# Iniciar em background (detached)
docker-compose up -d --build

# Apenas iniciar (sem rebuild)
docker-compose up
```

### Parar o projeto
```bash
# Parar containers
docker-compose stop

# Parar e remover containers
docker-compose down

# Parar, remover containers e volumes (limpa banco)
docker-compose down -v
```

## 📦 Gerenciar Imagens

### Ver imagens
```bash
# Listar todas as imagens
docker images

# Listar apenas imagens do projeto
docker images | grep projetonew

# Ver tamanho das imagens
docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}"
```

### Remover imagens
```bash
# Remover imagem específica
docker rmi <nome-da-imagem>

# Remover imagens não usadas
docker image prune

# Remover todas as imagens do projeto
docker-compose down --rmi all
```

## 🖥️ Gerenciar Containers

### Ver containers
```bash
# Containers rodando
docker ps

# Todos os containers (incluindo parados)
docker ps -a

# Containers do projeto
docker-compose ps
```

### Executar comandos dentro do container
```bash
# Backend
docker-compose exec backend sh
docker-compose exec backend npm test

# Frontend
docker-compose exec frontend sh
docker-compose exec frontend npm test

# Banco de dados
docker-compose exec postgres psql -U taskuser -d taskdb
```

### Ver logs
```bash
# Todos os serviços
docker-compose logs -f

# Serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres

# Últimas 100 linhas
docker-compose logs --tail=100
```

## 🔧 Rebuild e Atualização

### Reconstruir imagens
```bash
# Reconstruir todas
docker-compose build --no-cache

# Reconstruir serviço específico
docker-compose build --no-cache backend

# Reconstruir e reiniciar
docker-compose up --build --force-recreate
```

### Atualizar dependências
```bash
# Reconstruir após mudanças no package.json
docker-compose build --no-cache
docker-compose up
```

## 🧹 Limpeza

### Limpar tudo
```bash
# Parar e remover tudo
docker-compose down -v --rmi all

# Limpar sistema Docker (cuidado!)
docker system prune -a

# Limpar apenas volumes não usados
docker volume prune
```

### Ver uso de espaço
```bash
# Espaço usado por imagens, containers, volumes
docker system df

# Detalhado
docker system df -v
```

## 🔍 Inspeção e Debug

### Inspecionar container
```bash
# Informações detalhadas
docker inspect <container-name>

# Ver variáveis de ambiente
docker-compose exec backend env

# Ver processos rodando
docker-compose top
```

### Testar conectividade
```bash
# Testar conexão entre containers
docker-compose exec backend ping postgres

# Testar API
curl http://localhost:3001/health
curl http://localhost:3001/api/tasks
```

## 📊 Monitoramento

### Recursos usados
```bash
# Uso de CPU e memória
docker stats

# Apenas containers do projeto
docker stats $(docker-compose ps -q)
```

## 🛠️ Desenvolvimento

### Modo desenvolvimento (hot reload)
```bash
# O docker-compose.yml já está configurado para isso
# Mudanças no código são refletidas automaticamente
docker-compose up
```

### Executar testes
```bash
# Testes do backend
docker-compose exec backend npm test

# Testes do frontend
docker-compose exec frontend npm test

# Com cobertura
docker-compose exec backend npm run test:coverage
```

## 🔐 Banco de Dados

### Acessar PostgreSQL
```bash
# Terminal interativo
docker-compose exec postgres psql -U taskuser -d taskdb

# Comando direto
docker-compose exec postgres psql -U taskuser -d taskdb -c "SELECT * FROM tasks;"
```

### Backup do banco
```bash
# Criar backup
docker-compose exec postgres pg_dump -U taskuser taskdb > backup.sql

# Restaurar backup
docker-compose exec -T postgres psql -U taskuser taskdb < backup.sql
```

## 📝 Atalhos Úteis

```bash
# Reiniciar serviço específico
docker-compose restart backend

# Ver logs em tempo real de um serviço
docker-compose logs -f --tail=50 backend

# Executar comando único
docker-compose run --rm backend npm test

# Copiar arquivo para container
docker cp arquivo.txt task-backend:/app/
```


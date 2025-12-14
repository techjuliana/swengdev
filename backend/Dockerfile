FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# Instalar todas as dependências (incluindo dev) para build
RUN npm install

COPY . .

RUN npm run build

# Remover devDependencies após build para reduzir tamanho
RUN npm prune --production

EXPOSE 3001

CMD ["npm", "start"]


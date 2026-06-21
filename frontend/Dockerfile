# Estágio 1: Build da aplicação React
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Build da aplicação para produção
RUN npm run build

# Estágio 2: Servidor Nginx
FROM nginx:alpine

# Copiar os arquivos gerados no build para o Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuração personalizada do Nginx para lidar com React Router
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

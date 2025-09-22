# --- 1. Build Stage ---
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# --- 2. Production Stage ---
FROM nginx:stable-alpine
# Copia os arquivos estáticos gerados no build para a pasta que o Nginx serve
COPY --from=build /app/dist /usr/share/nginx/html
# Copia o arquivo de configuração do Nginx (que vamos criar a seguir)
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
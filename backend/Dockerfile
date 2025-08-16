# --- Build stage ---
FROM node:20-alpine AS build
WORKDIR /app

# 1) ставим зависимости
COPY package*.json ./
RUN npm install

# 2) копируем исходники и собираем
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# --- Runtime stage ---
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

# 3) ставим только прод-зависимости
COPY package*.json ./
RUN npm install --omit=dev

# 4) копируем сборку
COPY --from=build /app/dist ./dist

EXPOSE 4000
CMD ["node", "dist/index.js"]

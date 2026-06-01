# syntax=docker/dockerfile:1

# ─── Build stage: compile the static site ──────────────────────────────────────
FROM node:22-alpine AS build
WORKDIR /app

# Install deps first for better layer caching.
# .npmrc carries `legacy-peer-deps=true` so @astrojs/tailwind's conservative
# peer range resolves cleanly on a fresh install.
COPY package.json package-lock.json .npmrc ./
RUN npm ci

# Build the static output to /app/dist
COPY . .
RUN npm run build

# ─── Runtime stage: serve dist/ with nginx ─────────────────────────────────────
FROM nginx:1.27-alpine AS runtime

# Static assets
COPY --from=build /app/dist /usr/share/nginx/html
# Server config: gzip, asset caching, clean-URL fallback
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
# nginx:alpine already starts with `nginx -g 'daemon off;'`

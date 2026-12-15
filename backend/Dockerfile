# Stage 1: build tools, compile TypeScript and the native SQLite module.
FROM node:22-slim AS build
WORKDIR /app
# better-sqlite3 has no ready binary for this setup, so it is compiled here.
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

# Stage 2: no build tools, only production dependencies and compiled code.
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4000 \
    DB_PATH=/data/app.db

COPY package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

# There is no .git inside the image, so the commit hash comes from the build.
ARG GIT_COMMIT=
ENV GIT_COMMIT=$GIT_COMMIT

# The database lives in a volume, so it survives a new image.
RUN mkdir /data && chown node:node /data
VOLUME /data
USER node

EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD node -e "fetch('http://127.0.0.1:4000/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"

CMD ["node", "dist/server.js"]

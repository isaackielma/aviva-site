# Build the invited site and the public gate with Bun, then serve both with server.ts on $PORT.
FROM oven/bun:1.4.4 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM oven/bun:1.4.4
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/dist-gate ./dist-gate
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production
COPY server.ts ./
ENV PORT=8080
EXPOSE 8080
CMD ["bun", "server.ts"]

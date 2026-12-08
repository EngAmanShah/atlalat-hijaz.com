FROM node:22-bookworm-slim

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 3000
# The Next.js build reads content from the database, so it runs at container start
# (after Postgres is up), not during `docker build`.
CMD ["sh", "./docker-entrypoint.sh"]

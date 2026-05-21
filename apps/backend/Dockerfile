FROM node:20-alpine AS builder
WORKDIR /app

# Copy workspace root package files
COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY packages/shared/package*.json ./packages/shared/

# Install dependencies
RUN npm ci --only=production

FROM node:20-alpine
WORKDIR /app

# Copy dependencies from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/backend/node_modules ./apps/backend/node_modules

# Copy source code
COPY apps/backend/src ./apps/backend/src
COPY packages/shared ./packages/shared

WORKDIR /app/apps/backend

EXPOSE 3001

CMD ["node", "src/index.js"]

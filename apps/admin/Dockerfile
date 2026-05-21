FROM node:20-alpine AS builder
WORKDIR /app

# Copy workspace root package files
COPY package*.json ./
COPY apps/admin/package*.json ./apps/admin/
COPY packages/shared/package*.json ./packages/shared/

# Install dependencies
RUN npm ci --only=production

FROM node:20-alpine
WORKDIR /app

# Copy dependencies from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/admin/node_modules ./apps/admin/node_modules

# Copy build output (in real project, this would be dist/)
COPY apps/admin/src ./apps/admin/src
COPY packages/shared ./packages/shared

WORKDIR /app/apps/admin

EXPOSE 3002

CMD ["node", "src/Dashboard.js"]

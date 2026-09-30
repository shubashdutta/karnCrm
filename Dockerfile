###########################################################
#                      Build stage                        #
###########################################################
FROM node:24.16.0-bookworm-slim AS builder

WORKDIR /app

# Copy package files for the dependencies installation
COPY package.json pnpm-lock.yaml ./

# Enable corepack and pnpm and install dependencies with frozen lockfile to ensure reproducibility
RUN corepack enable pnpm \
 && pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build-time variables
ARG VITE_BASE_API
ENV VITE_BASE_API=${VITE_BASE_API}

# Build in production mode and allow enough memory for large builds
ENV NODE_OPTIONS=--max-old-space-size=4096
ENV HUSKY=0
ENV NODE_ENV=production

# Build the project using Vite directly to produce production assets
RUN corepack enable pnpm \
 && pnpm build





###########################################################
#                    Runtime stage                        #
###########################################################
FROM nginx:alpine3.23 AS runner

# Install curl for healthcheck
RUN apk add --no-cache curl

# Remove default config and nginx static assets
RUN rm /etc/nginx/conf.d/default.conf && rm -rf /usr/share/nginx/html/*

# Copy custom nginx config
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf

# Copy built assets from the build stage with correct ownership
COPY --from=builder --chown=nginx:nginx /app/dist /usr/share/nginx/html

# Set permissions to ensure nginx can read the files
RUN chmod -R 755 /usr/share/nginx/html

EXPOSE 80

# Healthcheck to ensure the container is actually serving traffic
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]

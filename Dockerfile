FROM node:20-alpine
WORKDIR /app
COPY package.json bun.lockb* yarn.lock* package-lock.json* ./
RUN if [ -f bun.lockb ]; then \
      echo "Using bun not installed in image. Install Bun manually in CI if desired."; \
    fi
COPY . .
RUN npm ci --production
RUN npm run build
EXPOSE 3000
CMD ["npm","run","start"]

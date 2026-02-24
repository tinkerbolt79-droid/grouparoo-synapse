# Base image
FROM node:16.20.2

# Set working directory
WORKDIR /grouparoo

# Set environment
ENV NODE_ENV=production
ENV PORT=3000
ENV WEB_SERVER=true

# Copy everything first
#COPY package.json package-lock.json ./
#COPY plugins ./plugins
#COPY scripts ./scripts
#COPY config ./config
COPY . .

# Install dependencies
RUN npm install

# Patch Grouparoo core for local plugin resolution
RUN node scripts/patch-core.js

# Expose port
EXPOSE 3000

# Start Grouparoo
CMD ["npm", "start"]

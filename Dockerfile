# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine

# Use a custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output from the builder stage
COPY --from=build /app/dist /usr/share/nginx/html

# The port is provided by Cloud Run as $PORT (default 8080)
# We will use a startup script to set the port in the config
EXPOSE 8080

CMD ["sh", "-c", "sed -i 's/LISTEN_PORT/'\"${PORT:-8080}\"'/g' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]

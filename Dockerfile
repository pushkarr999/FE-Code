FROM node:18-slim

# Create working directory
WORKDIR /app/dist

# Copy pre-built dist folder into container
COPY . .

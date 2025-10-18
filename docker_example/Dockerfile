# Minimal Dockerfile for MCP example (Node.js 18)
FROM node:18-alpine
WORKDIR /app
COPY entrypoint.js /app/entrypoint.js
RUN chmod +x /app/entrypoint.js
CMD ["node", "/app/entrypoint.js"]

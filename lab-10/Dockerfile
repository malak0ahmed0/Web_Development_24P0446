FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --omit=dev
COPY app.js server.js db.js ./
COPY models ./models
USER node
EXPOSE 5000
CMD ["node", "server.js"]


FROM node:26-slim
EXPOSE 3000
WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install --immutable

COPY . /app/

# Commands are run from docker-compose to use the same image for storybook and vite.

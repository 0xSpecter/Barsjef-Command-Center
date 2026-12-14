ARG NODE_VERSION=26
FROM node:${NODE_VERSION}-slim

ARG NPM_UPDATE_WARNING=false

EXPOSE 3000
WORKDIR /app

# node:26 bundles npm 11; silence the npm 12 upgrade notice until node:27 ships it.
ENV NPM_CONFIG_UPDATE_NOTIFIER=${NPM_UPDATE_WARNING}

COPY package.json package-lock.json ./

RUN npm ci

COPY . /app/

# Commands are run from docker-compose to use the same image for storybook and vite.

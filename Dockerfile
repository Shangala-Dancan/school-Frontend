FROM node:22-alpine

WORKDIR /app

# install dependecies

COPY package*.json ./

RUN npm install

# copy application 
COPY . .

EXPOSE 5173

CMD [ "npm","run","dev","--","--host","0.0.0.0" ]
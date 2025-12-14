# Makes the docker is running with node 25
FROM node:25-alpine

# Telling which is our working directory
WORKDIR /app

# Telling the docker image that this are our packages
COPY package*.json ./

# Installing the packages and creating the docker images
RUN npm install

# Copying everything else
COPY . .

RUN npm run build

EXPOSE 3000

CMD [ "npm" , "run" , "start" ] 
# Makes the docker is running with node 25

FROM node:20-alpine

# Telling which is our working directory
WORKDIR /app

# Telling the docker image that this are our packages
COPY package*.json ./

ARG DATABASE_URL
ARG SHADOWN_DATABASE_URL
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG SESSION_SECRET


ENV SHADOW_DATABASE_URL = ${SHADOWN_DATABASE_URL}
ENV DATABASE_URL=${DATABASE_URL}
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY = ${NEXT_PUBLIC_SUPABASE_ANON_KEY}
ENV NEXT_PUBLIC_SUPABASE_URL = ${NEXT_PUBLIC_SUPABASE_URL}
ENV SESSION_SECRET = ${SESSION_SECRET}

# Installing the packages and creating the docker images
RUN npm install

# Copying everything else
COPY . .

RUN npx prisma generate

RUN npm run build

EXPOSE 3000

CMD [ "npm","run","start"]
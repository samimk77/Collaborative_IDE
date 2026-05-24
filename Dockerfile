# BUILD THE FRONTEND [dist folder]
# COPY THE DIST FOLDER content in Backend/public folder

FROM node:20-alpine as frontend-builder

#Frontend folder ka sara content /app ke andar chala jaega
COPY ./Frontend /app 

#ISKE BAAD KA JITNA BHI KAAM KREGE WO /app folder me horhi hogi
WORKDIR /app

#node modules kyonki nahi jaarha coz humne usko dockerignore me daala hai toh ye command se node module sphirse ban jaega
RUN npm install

RUN npm run build

#build krne ke baad dist folder create hojaega

#NOW BUILD THE BACKEND

From node:20-alpine

#Backend ka sara code /app ke andar lejao
COPY ./Backend /app

WORKDIR /app
RUN npm install

#frontend ke dist folder se sbchiz backend ke public folder ke andar daaldo
COPY --from=frontend-builder /app/dist /app/public

#jab bhi image ko run krrhe honge to server run hojaega
CMD ["node","server.js"]
From node
# its denote backend folder as app 
WORKDIR /app 

# its root package.json file  for shared folder
COPY package*.json ./

RUN npm install

# gateway initialisation.
COPY ./services/auth/package*.json ./services/auth/

RUN cd services/auth $$ npm install

COPY services/auth ./services/auth
COPY shared ./shared

# for gateway working and server starting.
WORKDIR /app/services/auth

EXPOSE 8001

CMD ["npm","start"]

# command: in backend root : 

# docker build -f ./services/auth/Dockerfile -t auth-service .







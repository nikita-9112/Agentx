From node
# its denote backend folder as app 
WORKDIR /app 

# its root package.json file  for shared folder
COPY package*.json ./

RUN npm install

# gateway initialisation.
COPY ./gateway/package*.json ./gateway/

RUN cd gateway $$ npm install

COPY gateway ./gateway
COPY shared ./shared

# for gateway working and server starting.
WORKDIR /app/gateway

EXPOSE 8000

CMD ["npm","start"]

# command: in backend root : 
# docker build -f ./gateway/Dockerfile -t gateway .







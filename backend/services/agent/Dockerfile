From node
# its denote backend folder as app 
WORKDIR /app 

# its root package.json file  for shared folder
COPY package*.json ./

RUN npm install

# gateway initialisation.
COPY ./services/agent/package*.json ./services/agent/

RUN cd services/agent $$ npm install

COPY services/agent ./services/agent
COPY shared ./shared

# for gateway working and server starting.
WORKDIR /app/services/agent

EXPOSE 8003

CMD ["npm","start"]

# command: in backend root : 

# docker build -f ./services/agent/Dockerfile -t agent-service .







From node
# its denote backend folder as app 
WORKDIR /app 

# its root package.json file  for shared folder
COPY package*.json ./

RUN npm install

# gateway initialisation.
COPY ./services/chat/package*.json ./services/chat/

RUN cd services/chat $$ npm install

COPY services/chat ./services/chat
COPY shared ./shared

# for gateway working and server starting.
WORKDIR /app/services/chat

EXPOSE 8002

CMD ["npm","start"]

# command: in backend root : 

# docker build -f ./services/chat/Dockerfile -t chat-service .






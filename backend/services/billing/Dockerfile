From node
# its denote backend folder as app 
WORKDIR /app 

# its root package.json file  for shared folder
COPY package*.json ./

RUN npm install

# gateway initialisation.
COPY ./services/billing/package*.json ./services/billing/

RUN cd services/billing $$ npm install

COPY services/auth ./services/billing
COPY shared ./shared

# for gateway working and server starting.
WORKDIR /app/services/billing

EXPOSE 8004

CMD ["npm","start"]

# command: in backend root : 

# docker build -f ./services/billing/Dockerfile -t billing-service .







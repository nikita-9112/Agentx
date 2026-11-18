import { api } from "../utils/axios"

const sendMessage = async(payload) =>{
try{

  const {data} = await api.post("/agent/chat",payload);
  console.log(`send message api data : ${data}`);
  return data;
}catch(err){
  console.log(err);
  return null;
}
 
}

export default sendMessage;
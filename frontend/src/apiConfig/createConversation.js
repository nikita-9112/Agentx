import { api } from "../utils/axios"

export const createConversation = async () =>{
  try{
    const {data} = await api.get("/chat/create-conversation");
    console.log(data);
    return data;

  }catch(err){
    console.log(`conversation creation error : ${err}`);
    return[]
  }
}
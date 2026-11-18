import { api } from "../utils/axios"

const getMessages = async(id) =>{
  try{
    console.log("getmessages api called");
    console.log(`conversation id: ${id}`);
    const data = await api.get(`/chat/get-messages/${id}`)
    console.log(`getmessage api data : ${data}`);
    return data;
  }catch(err){
    console.log(err);
    return [];
  }
}

export default getMessages;
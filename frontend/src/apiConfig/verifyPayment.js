
import { api } from "../utils/axios"

export const verifyPayment = async (payload) =>{
  try{
    const {data} = await api.post("/billing/verify", payload);
    console.log(data);
    return data;

  }catch(err){
    console.log(`get conversation  error : ${err}`);
    return [];
  }
}
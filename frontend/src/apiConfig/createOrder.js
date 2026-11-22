
import { api } from "../utils/axios"

export const createOrder = async (plan) =>{
  try{
    const {data} = await api.post("/billing/create", {plan});
    console.log(data);
    return data;

  }catch(err){
    console.log(`get conversation  error : ${err}`);
    return [];
  }
}
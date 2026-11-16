import { api } from "../utils/axios"

export const getCurrentUser =  async() =>{

  try{
    const data = await api.get("/me");
    return data;
  }catch(err){
    console.log(err);
  }
}
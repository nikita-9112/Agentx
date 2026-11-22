import axios from "axios";
export const deductCredits = async(userId,agent) =>{
  try{

    const {data} = await axios.post(`${process.env.AUTH_SERVICE_URL}/deduct-credits`,{userId,agent});
    console.log(`inside deduct credits : the response is: ${data}`);
    return data;
  }catch(err){

    console.log(`error in deduct credit api is : ${err}`);
    return null;
  }
}
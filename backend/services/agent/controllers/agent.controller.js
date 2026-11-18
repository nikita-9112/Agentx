import axios from "axios";
import {graph} from "../graph/graph.js";
import { addMessage } from "../config/memory.js";


export const agent = async (req,res) =>{

  try{
    const {prompt, conversationId, agent} = req.body;

    // store message in database
    await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`,{
      conversationId, role:"user", content:prompt
    });

  
    
    // invoke graph 
    const result = await graph.invoke({
      prompt,
      conversationId,
      agent
    })


   const response =  result.aiResponse;
   await addMessage({conversationId, role:"user",content:prompt})
    
   await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`,{
    conversationId, role:"assistant", content:response
  });

  await addMessage({conversationId, role:"assistant",content:response})

   return res.status(200).json({data: `${response}`});

  }catch(err){
    console.log(`save message error: ${err}`);
    return res.status(500).json({message: `agent error : ${err}`});
  }
}
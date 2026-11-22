import axios from "axios";
import {graph} from "../graph/graph.js";
import { addMessage } from "../config/memory.js";


export const agent = async (req,res) =>{

  try{
    const userId = req.headers["x-user-id"]


    const {prompt, conversationId, agent} = req.body;
    const file = req.file;
    console.log(`file form req.file : ${file}`);

    // store message in database
    await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`,{
      conversationId, role:"user", content:prompt
    });

  
   
    
    // invoke graph 
    const result = await graph.invoke({
      prompt,
      conversationId,
      agent,
      userId,
      file
    })

// saving user message in redix
   await addMessage({conversationId, role:"user",content:prompt})
  // saving ai message in mongo db
   await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`,{
    conversationId, role:"assistant", content:result?.aiResponse, images:result?.images, artifacts: result?.artifacts
  });
// saving ai message in redix
  await addMessage({conversationId, role:"assistant",content:result.aiResponse})

  // returning response
   return res.status(200).json({
    answer: result?.aiResponse,
    images: result?.images ,
    artifacts : result?.artifacts
  });

  }catch(err){
    console.log(`save message error: ${err}`);
    return res.status(500).json({message: `agent error : ${err}`});
  }
}
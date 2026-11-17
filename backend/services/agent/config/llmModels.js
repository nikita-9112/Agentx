import 'dotenv/config';
import { ChatGroq } from "@langchain/groq";

const groq = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
})

export const getModel = async(agent) =>{
  
  switch (agent){

    case "search":
      return groq;

    case "coding":
      return groq;

    default:
      return groq;
  }
}
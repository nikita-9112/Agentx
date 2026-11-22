import 'dotenv/config';
import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const groq = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
})


const gemini = new ChatGoogleGenerativeAI({
  model: "gemini-3-flash-preview",
  temperature: 0,
  // apiKey: process.env.GOOGLE_API_KEY
});

export const getModel = async(agent) =>{
  
  switch (agent){

    case "search":
      return groq;

    case "coding" :
      return gemini;
    case "imgAnalyzer" :
      return gemini;

    default:
      return groq;
  }
}
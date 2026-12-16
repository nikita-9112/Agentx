import { getModel } from "../config/llmModels.js"

export const routerAgent = async (state) =>{

 
  if(state.file?.mimetype === "application/pdf"){
    console.log("inside pdfReg.")
    return {
      ...state,
      agent: "pdfRag"
    }
  }
  if(state.file?.mimetype.startsWith("image/")){
    console.log("inside image.")
    return {
      ...state,
      agent: "imgAnalyzer"
    }
  }
  if(state.agent  && state.agent !== 'auto'){
    return   {
      ...state, 
      agent :state.agent
    }
  }

  const llm =  getModel("router");
  const prompt = `you are an agent router .
  Available agents:
  -chat
  -search
  -pdf
  -ppt
  -coding
  -imgGen
  
  Rules:
  chat:
  General conversation, explaination, learning, questions.
  
  search:
  Current event, latest information, news, recent developments, internet lookup.
  
  coding:
  Generate code, debug code, build project, architecture, API design.
  
  pdf:
  Questions about generate PDFs, document context.
  
  ppt:
  Questions about generate ppts

  imgGen:
  Generate image, create image
  
  Return only one word:
  
  chat
  search
  coding
  ppt
  pdf
  imgGen
  
  User Query: ${state.prompt}
  `

  const response =  (await llm).invoke(prompt);
  console.log(`router agent response : ${response}`);
  
  return {
    ...state, 
    agent : response.content
  }
}
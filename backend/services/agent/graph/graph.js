import { StateGraph } from "@langchain/langgraph";
import { agentState } from "./state.js";
import { routerAgent } from "./routerAgent.js";
import { chatAgent } from "../agents/chat.agent.js";
import { searchAgent } from "../agents/search.agent.js";
import { pdfAgent } from "../agents/pdf.agent.js";
import { pptAgent } from "../agents/ppt.agent.js";
import { imgGenAgent } from "../agents/imageGen.agent.js";
import { codingAgent } from "../agents/coding/coding.agent.js";
import { pdfRag } from "../agents/pdfRag.agent.js";
import { imgAnalyzer } from "../agents/imgAnalyzer.agent.js";

const workflow = new StateGraph(agentState)

// node creation

workflow.addNode("router",routerAgent)
workflow.addNode("chat", chatAgent)
workflow.addNode("search", searchAgent)
workflow.addNode("pdf", pdfAgent)
workflow.addNode("ppt", pptAgent)
workflow.addNode("imgGen",imgGenAgent)
workflow.addNode("coding", codingAgent)
workflow.addNode("pdfRag", pdfRag)
workflow.addNode("imgAnalyzer", imgAnalyzer)

// edge creation

workflow.addEdge("__start__", "router")
workflow.addConditionalEdges("router", (state) =>{
  switch (state.agent){
    case "chat":
      console.log( ` graph invoke the chat agent`);
      return "chat";
  
    case "search":
      console.log( ` graph invoke the search agent`);
      return "search";
    
    case "coding":
      console.log( ` graph invoke the coding agent`);
      return "coding";
    
    case "pdf":
      console.log( ` graph invoke the pdf agent`);
      return "pdf";

    case "ppt":
      console.log( ` graph invoke the ppt agent`);
      return "ppt";

    case "imgGen":
      console.log( ` graph invoke the image gen agent`);
      return "imgGen";

    case "pdfRag":
      console.log( ` graph invoke the pdfRag  agent`);
      return "pdfRag";

    case "imgAnalyzer":
      console.log( ` graph invoke the imgAnalyzer agent`);
      return "imgAnalyzer";

    default:
      console.log( ` graph invoke the default agent`);
      return "chat"
  }
},
{
  chat: "chat",
  search: "search",
  coding: "coding",
  pdf: "pdf",
  ppt: "ppt",
  imgGen: "imgGen",
  imgAnalyzer:"imgAnalyzer",
  pdfRag:"pdfRag",
})

// for normal edges
workflow.addEdge("chat","__end__")
workflow.addEdge("search","chat")
workflow.addEdge("coding","__end__")
workflow.addEdge("ppt","__end__")
workflow.addEdge("pdf","__end__")
workflow.addEdge("imgGen","__end__")
workflow.addEdge("imgAnalyzer","__end__")
workflow.addEdge("pdfRag","__end__")

// compiling workflow

export const graph = workflow.compile();
import { Annotation } from "@langchain/langgraph";

export const agentState = Annotation.Root({
  "promt":Annotation(),
  aiResponse: Annotation(),
  agent: Annotation()
})
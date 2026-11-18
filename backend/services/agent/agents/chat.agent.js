import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js"
import { getMemory } from "../config/memory.js";

export const chatAgent = async (state) =>{
  const llm = await getModel("chat");

  const history = await getMemory(state.conversationId);


  const systemPrompt= `
  you are an intelligent AI assistant.

 roles : 
 - for simple questions, greetings, and short queries, respond naturally in plain text.
 - for technical educational, coding, or detailed topics, use clean Markdown. 

  Formatting:

  - use # for titles and ## for sections.
  - Leave a blank line after headings.
  - use bullet points for lists.
  - use numbered lists for steps.
  - use fenched code blocks with language tags for code.
  - keep paragraphs short and readable.
  - never write headings and content on the same line.
  - never generate large walls of text.
  `

  const messages= [
    new SystemMessage(systemPrompt)
  ]

  history.forEach(msg => {
    if(msg.role == 'user'){
      messages.push(new HumanMessage(msg.content))
    }
    else{
      messages.push(new AIMessage(msg.content))
    }
    
  });
  
  messages.push(new HumanMessage(state.prompt))
  
  const response = await llm.invoke(messages);
  return{
    ...state,
    aiResponse: response.content
  }
}
import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js"
import { getMemory } from "../config/memory.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

export const chatAgent = async (state) =>{

  try {

    await checkAgentLimit(state.userId, "chat")
    const llm = await getModel("chat");

    console.log(`inside chat agent`);
    const history = await getMemory(state.conversationId);
  
    const searchContext = state.searchResults?
    `web search results: ${JSON.stringify(state.searchResults)} Answer the user using only the above search results.`:""
  
  
    const systemPrompt= `
    you are an intelligent AI assistant.
    ${searchContext}
  
    if searchContext exists:
    - use search results to answer.
    - do not mention internal tools.
  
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

    await deductCredits(state.userId, "chat");
    
    return{
      ...state,
      aiResponse: response.content
    }
  } catch (error) {
    
    console.log(`image generation error in chat.agent.js file : ${error}`);
    return{
      ...state,
      aiResponse:error.data.message ||" ❌ Failed to generate Response. "
    }
  }

}
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js"
import fs, { stat } from "fs/promises";
import { deductCredits } from "../utils/deductCredits.js";

export const imgAnalyzer = async(state) =>{
  try {
    const llm = await getModel("imgAnalyzer");
    const imageBuffer = await fs.readFile(state.file.path)

    const base64img = imageBuffer.toString("base64");

    const messages = [
      new SystemMessage(
        `You are and image analyzer agent.
        
        Rules:
        - Analyze only the uploaded image.
        - Answer the user's question accurately.
        - If charts or tables exist, explain them.
        - If something is unclear, say so.
        - Do not hallucinate.`
      ),
      new HumanMessage(
        {
          content:[
            {
            type:"text",
            text:state.prompt || "analyze the Image"
            },
            {
              type: "image_url",
              "image_url":{
                url: `data:${state.file.mimetype};base64,${base64img}`
              }
            }
          ]
        }
      )
    ]

    const res = await llm.invoke(messages);

    await deductCredits(state.userId, "imgGen");
    return {
      ...state,
      aiResponse: res.content
    }
  } catch (error) {
    console.log(`error in imgAnalyzer.agent.js file : ${error}`);
    return {
      ...state,
      aiResponse:error.data.message || "Failed to analyze the image."
    }
  }
  finally{
    await fs.unlink(state.file.path);
  }
}
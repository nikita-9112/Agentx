import { data } from "react-router-dom";
import { getModel } from "../config/llmModels.js"
import { generatePPT } from "../utils/generatePPT.js";
import { uploadToS3 } from "../utils/uploadToS3.js";
import { getFromS3 } from "../utils/getFromS3.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

export const pptAgent = async (state) =>{
  try {
    
    await checkAgentLimit(state.userId, "ppt");
    const llm = await getModel("ppt");

    const prompt = `
    You are a professional presentation designer.
    
    Return Only valid JSON.
    Format:
    {
      "title": "",
      "subtitle":"",
      "slides":[
        {
          "title":"",
          "points":[
            "",
            "",
            "",
            "",
            "",
          ]
        }
      ]
    }
    
    
    Rules:
    - Generate exactly 6 content slides.
    - Each slide should have 4-6 concise builet points.
    - No markdown.
    - No explanation.
    - No code block.
    - Return ONLY JSON.

    Topic:

    ${state.prompt}
    `

    const res = await llm.invoke(prompt);
    const jsonRes = JSON.parse(res.content);

    console.log(jsonRes);

    const ppt = await generatePPT(jsonRes);
    
    const buffer = await ppt.write({
      outputType:"nodebuffer",
    });

    const filename = `ppt-${Date.now}.pptx`;

    await uploadToS3({
      filename,
      buffer,
      contentType:"application/vnd.openxmlformats-officedocument.presentationml.presentation"
    });

    const downloadUrl = await getFromS3({
      filename,
      expiresIn:24*60*60
    })

    await deductCredits(state.userId, "ppt");
    return {
      ...state,
      aiResponse:
      `
      # Presentation Generated:

      **${jsonRes.titile}**
      
      [Download PPT]
      ${downloadUrl}
      
      Link expires in 10 minutes.`
    }

  } catch (error) {
    console.log(`error in ppt.agent.js file : ${error}`) ;
    return{
      ...state,
      aiResponse:error.data.message ||" ❌ Failed to generate ppt. "
    }
  }
}
import {getModel} from "../config/llmModels.js";
import {uploadToS3} from "../utils/uploadToS3.js";
import axios from "axios";
import { getFromS3 } from "../utils/getFromS3.js";
import { deductCredits } from "../utils/deductCredits.js";

import { checkAgentLimit } from "../config/agentLimit.js";

export const imgGenAgent = async (state) =>{

  try {
    
    await checkAgentLimit(state.userId, "image");
    const llm = await getModel("image");

const res = await llm.invoke(`
You are an elite AI imae prompt engineer.
convert the user request into a highly detailed image generation prompt.

Requirements:
- cinematic lighting
- professional composition
- Ultra realistic
- High detail 
- Beautiful color palette
- sharp focus 
- BK quality
- Photorealistic
- Depth of field
- Professional photography
- Stunning visuals

Return only the image prompt.
User Request:
    - ${state.prompt}
`)

const prompt = res.content.trim();

const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`

const imageRes = await axios.get(imageUrl,{
  responseType:`arraybuffer`
});


const buffer = Buffer.from(imageRes.data);

const filename = `image-${Date.now()}.png`

console.log(` \n filename : ${filename}`)

// 1. Upload image to S3
await uploadToS3({
  filename,
  buffer,
  contentType: "image/png"
});

// 2. Generate signed download URL
const downloadUrl = await getFromS3({
  filename,
  expiresIn: 24 * 60 * 60
});

await deductCredits(state.userId, "imaGen");
return{
  ...state,
  aiResponse:`
   Image Generated Successfully
   ![Generated Image](${downloadUrl})
   [Download Image](${downloadUrl})
   Link expire in 10 minutes.
   `

}
  } catch (error) {
    
    console.log(`image generation error in imageGen.agent.js file : ${error}`);
    return{
      ...state,
      aiResponse:error.data.message ||" ❌ Failed to generate Image. "
    }
  }
  

}
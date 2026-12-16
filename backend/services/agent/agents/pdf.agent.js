import { getModel } from "../config/llmModels.js"
import { generatePdf } from "../utils/generatePdf.js";
import { getFromS3 } from "../utils/getFromS3.js";
import { uploadToS3 } from "../utils/uploadToS3.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

export const pdfAgent = async (state) =>{
  try {
    
    await checkAgentLimit(state.userId, "pdf");
    const llm = getModel("pdf");
    const prompt = `
    You are an expert document writer.
    
    Return ONLY valid JSON.
    Do Not return markdown.
    Do NOT return explanations.
    
    Structure:
    
    {
      "title":"",
      "subtitle":"",
      "sections":[
        {
          "heading":"",
          "points":[]
        }
      ],

    }
    
    Generate 4-8 sections.
    
    Each section should have 3-6 concise bullet points.
    
    Topic:
    ${state.prompt}
    `

    const res =  (await llm).invoke(prompt)

    console.log((await res).content);

    const jsonRes = JSON.parse((await res).content);

    const pdfBuffer = await generatePdf(jsonRes);
    const filename = `pdf-${Date.now()}.pdf`
   
    await uploadToS3({
      filename,
      buffer: pdfBuffer,
      contentType: "application/pdf"
    });
    const downloadUrl = await getFromS3({filename, expiresIn: 24*60*60})

    await deductCredits(state.userId, "pdf");
    return {
      ...state,
      aiResponse: `
      PDF Generated 
     ${jsonRes.title}
      [Download pdf]
      ${downloadUrl}
      
      Link expires in 10 minutes.`
    }

  } catch (error) {
    console.log(`error in pdf.agent.js file : ${error}`) ;
    return{
      ...state,
      aiResponse:error.data.message ||" ❌ Failed to generate PDF. "
    }
  }
}
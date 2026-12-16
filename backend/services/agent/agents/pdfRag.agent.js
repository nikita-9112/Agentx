import fs, { stat } from "fs";
import {PDFParse} from "pdf-parse";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters";
import { vectorStore } from "../config/vectorDb.js";
import { getModel } from "../config/llmModels.js";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { deductCredits } from "../utils/deductCredits.js";

export const pdfRag = async (state) =>{
  try {
    console.log("inside pdf rag agent");
    const buffer = fs.readFileSync(state.file.path);
    const pdf = new PDFParse({
      data:buffer
    })
    const result = await pdf.getText();
    const text = result.text;

    const spilliter = new RecursiveCharacterTextSplitter({
      chunkSize:1000,
      chunkOverlap:200
    });

    console.log(`the splitter is : ${spilliter}`);
    const docs =await spilliter.createDocuments([text]);
  
    const collectionName = `pdf-${Date.now()}`;

    console.log(`the docs is : ${docs}, and the collectionName is : ${collectionName}`);
    const store = await vectorStore(docs,collectionName);
    console.log(`the store is : ${store}`);

    const relevantDocs =  await  store.similaritySearch(state.prompt,5);

    const context = relevantDocs.map(d => d.pageContent).join("\n\n");

    const llm = await getModel("pdfRag");
    const messages = [
      new SystemMessage(
        `You are an PDF assistant.
        Rules:
        - Answer only from the uploaded PDF.
        - Never make up information.
        - If the answer is not preset in the PDF, reply: "I couldn't find this information in the uploaded PDF." 
        - User Markdown formatting.
        `
      ),
      new HumanMessage(`
      Context: ${context}
      Question: ${state.prompt}
      `)
    ]

    const response = await llm.invoke(messages);
    await deductCredits(state.userId, "pdf");


    return {
      ...state,
      aiResponse:response.content
    }
  } catch (error) {
    console.log(`error during analyzing the provided pdf, the error is : ${error}`);

    return{
      ...state,
      aiResponse:error.data.message ||"Failed to analyze the PDF."
    }
  }finally{

    fs.unlinkSync(state.file.path);

  }
}
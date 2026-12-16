import { getModel } from "../../config/llmModels.js"; // give as the normal llm model and coding llm model

import { classifyCodingIntent } from "./intents.js"; // to finding the intent.. what its mean code generation or assistent.

import { generateCode } from "./codeGeneration.js"; // this is used to generate the code [ CODE_GENERATION]

import { getCodingResponse } from "./codingResponse.js"; // this is used for code assistent : [CODE_DEBBUGING, CODE_REVIEW,ETC  ]

import { validateProject } from "./validateProject.js";

import { deductCredits } from "../../utils/deductCredits.js";
import { checkAgentLimit } from "../../config/agentLimit.js";


export const codingAgent = async (state) => {
  try {


    await checkAgentLimit(state.userId, "coding");
    // 1. Get the required models
    const intentLLM = await getModel("intent"); // give as normal llm
    const codingLLM = await getModel("coding"); // give as coding llm

    // 2. Classify user request according to intent
    const intent = await classifyCodingIntent(
      intentLLM,
      state.prompt
    );

    console.log("Detected intent:", intent);

    // 3. Handle code generation
    if (intent === "CODE_GENERATION") {
      console.log("Inside code generation");

      const project = await generateCode(
        codingLLM,
        state.prompt
      );

  

      // 5. Validate using Zod schema + custom checks
      const validatedProject = validateProject(project);
     
    

      console.log("Generated files:", validatedProject.files.map(file => file.name));

      await deductCredits(state.userId, "coding");
      return {
        ...state,
        aiResponse: "Project generated successfully.",
        artifacts: [
          {
            id: Date.now(),
            type: "Project",
            title: state.prompt.slice(0, 40),
            files: validatedProject.files || [],
          },
        ],
      };
    }

    // 5. Handle other coding requests
    const response = await getCodingResponse(
      codingLLM,
      intent,
      state.prompt
    );

    await deductCredits(state.userId, "coding");
    return {
      ...state,
      aiResponse: response,
      artifacts: [],
    };

  } catch (error) {
    console.error("Coding Agent Error:", error);
    

    return {
      ...state,
      aiResponse: error.data.message ||"Sorry, I encountered an error while processing your coding request. Please try again.",
      artifacts: [],
      error: error.message,
    };
  }
};
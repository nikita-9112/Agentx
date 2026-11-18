import { getModel } from "../config/llmModels.js"

export const codingAgent = async (state) =>{
  console.log(`hello from coding agent`)

  const intentLLM = await getModel("intent")
  const llm = await getModel("coding");

  const intentRes = await intentLLM.invoke(`
    you are an intent classifier .
    Return only one of these values.

    CODE_GENERATION
    CODE_REVIEW
    CODE_EXPLANATION
    DEBUGGING
    OPTIMIZATION
    CONVERSION
    dOCUMENTATION

    user request:
    ${state.prompt}
  `)

  const intent = intentRes.content
  console.log(intent);

  if(intent == "CODE_GENERATION"){
    const prompt = `
    You are an coding agent.
    generate the requested project.
    Default stack:
    - HTML
    - CSS
    - JavaScript
    
    use React/ Next.js/ vue only if explicitly requested.
    
    Rules:
    - responsive
    - modern UI
    - CSS Variables
    - Flexbox/Grid
    - Smooth Scroll
    - Hover Effects
    - Beautifyl Spacing
    - single page unless user asks otherwise.
    
    Return ONLY valid JSON.
    
    Schema: 
    {
      "files":[
        {
          "name":"index.html",
          "content":"..."
        },
        {
          "name":"style.css",
          "content":"..."
        },
        {
          "name":"script.js",
          "content":"..."
        }
      ]
    }
    Rules:

    - output must start with {
    - output must end with }
    - No markdown
    - No explaination
    - No extra text
    - No \'\'\'
    - Never mention intent

    user request:
    ${state.prompt}
    `

    const res = await llm.invoke(prompt);
    const content = JSON.parse(res.content)
    console.log(content);

    return{
      ...state,
      aiResponse: "code generated successfully.",
      artifacts:[
        {
          id: Date.now(),
          type: "Project",
          files: data.files || []
        }
      ]
    }


  }

  const res = await llm.invoke(`
  The user's request is:
  ${intent}
  Return Markdown only.
  Never generate project files.
  use headings like :
  # Overview
  ## Explaination
  ## Problems
  ## Improvements
  ## Best Practices
  ## Optimized Code (if neede)

  User Request :
  ${state.prompt}

  `)

  const data = res.content;
  return {
    ...state,
    aiResponse: data,
    artifacts:[]
  }
}
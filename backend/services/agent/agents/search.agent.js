import { searchTool } from "../config/tavily.js"

export const searchAgent = async (state) =>{
  try {
    console.log(`inside search agent`)
    const result = await searchTool.invoke({
      query:state.prompt
    })
    console.log(result);
    return {
      ...state,
      searchResults: result,
      images: result.images,

    }
  } catch (error) {
    return{
      ...state,
      searchResults:[],
      images: []
    }
  }
}
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const createConversation = async (req,res) =>{
  try{
    const userId = req.headers["x-user-id"]
    console.log(userId);
    
    const conversation = await Conversation.create({
      userId: userId
    })
   
    console.log(conversation);
    return res.status(200).json(conversation);
  }catch(err){
    console.error(err);
    return res.status(500).json({message:"create conversation error"});
  }
}
export const updateConversation = async (req,res) =>{
  try{
    const {id, title} = req.body
    const conversation = await Conversation.findByIdAndUpdate(id, {
      title
    })
    return res.status(200).json({message: "conversation updated", conversation});
  }catch(err){
    console.error(err);
    return res.status(500).json({message:"update conversation error"});
  }
}
export const getConversations = async (req,res) =>{
  try{
    const userId = req.headers["x-user-id"]
 
    const conversations = await Conversation.find({
      userId: userId
    }).sort({updatedAt: -1})
    
    console.log(conversations);
    return res.status(200).json(conversations);

  }catch(err){
    console.error(err);
    return res.status(500).json({message:"get conversations error"});
  }
}

export const saveMessage = async (req,res) =>{
  try{
    const {conversationId, role, content, images, artifacts} = req.body;
    const message = await Message.create({
      conversationId,
      content,
      role,
      images,
      artifacts
    })
    return res.status(200).json(message);
  }catch(err){
    console.log(`inside save- message controller : the error is ${err}`);
    return res.status(500).json({message: "can't save this message"});
  }
}
export const getMessages = async (req,res) =>{
  try{
    const conversationId = req.params.conversationId;

    const messages = await Message.find({
      conversationId
    })
  

    return res.status(200).json(messages);
  }catch(err){
    return res.status(500).json({message: "can't  get messages"});
  }
}
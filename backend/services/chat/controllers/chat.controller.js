import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const createConversation = async (req,res) =>{
  try{
    const userId = req.headers["x-user-id"]
    console.log(userId);
    if(!userId){

    }
    const conversation = await Conversation.create({
      userId: userId
    })
    return res.status(200).json({message: "conversation created"});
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
    console.log(userId);
    if(!userId){

    }
    const conversations = await Conversation.find({
      userId: userId
    }).sort({updatedAt: -1})
    
    return res.status(200).json(conversations);

  }catch(err){
    console.error(err);
    return res.status(500).json({message:"get conversations error"});
  }
}

export const saveMessage = async (req,res) =>{
  try{
    const {conversationId, role, content} = req.body;
    const message = await Message.create({
      conversationId,
      content,
      role
    })
    return res.status(200).json(message);
  }catch(err){
    return res.status(500).json({message: "can't save this message"});
  }
}
export const getMessages = async (req,res) =>{
  try{
    const {conversationId} = req.params.conversationId;
    const messages = await Message.find({
      conversationId
    }).sort({createdAt: -1})

    return res.status(200).json(messages);
  }catch(err){
    return res.status(500).json({message: "can't  get messages"});
  }
}
import NavBar from "./NavBar";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import getMessages from "../apiConfig/getMessage";
import { setArtifacts, setMessages } from "../redux/messageSlice";

const ChatArea = () =>{
  const {selectedConversation} = useSelector(state => state.conversation)
  const dispatch = useDispatch();

  useEffect(()=>{
    const getMsg = async () =>{

      if(selectedConversation){
       if(selectedConversation.title === "New Chat")  return;
        const {data} = await getMessages(selectedConversation?._id);
        console.log(data);
        dispatch(setMessages(data))
        const latestArtifactMessage = [...data].reverse().find(msg => msg.artifacts && msg.artifacts.length >0);

        console.log(latestArtifactMessage);
        dispatch(setArtifacts(latestArtifactMessage.artifacts || []))
      }
      
    }
    getMsg();
  }, [selectedConversation?._id])
  return(
    <div className="flex flex-1 flex-col h-full border border-white/10 text-white min-w-0">
        <NavBar/>
        <MessageList/>
        <ChatInput/>
    </div>
  )
}

export default ChatArea;
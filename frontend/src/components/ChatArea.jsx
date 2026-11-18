import NavBar from "./NavBar";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import getMessages from "../apiConfig/getMessage";
import { setMessages } from "../redux/messageSlice";

const ChatArea = () =>{
  const {selectedConversation} = useSelector(state => state.conversation)
  const dispatch = useDispatch();

  useEffect(()=>{
    const getMsg = async () =>{

      if(selectedConversation){
        const {data} = await getMessages(selectedConversation?._id);
        console.log(data);
        dispatch(setMessages(data))
      }
      
    }
    getMsg();
  }, [selectedConversation])
  return(
    <div className="flex flex-1 flex-col h-full border border-white text-white">
        <NavBar/>
        <MessageList/>
        <ChatInput/>
    </div>
  )
}

export default ChatArea;
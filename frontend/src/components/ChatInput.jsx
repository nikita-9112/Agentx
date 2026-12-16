import { Code2, FileText, Globe2, Image, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Send, X, Zap } from "lucide-react";
import { useState } from "react";
import sendMessage from "../apiConfig/sendMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage, setArtifacts, setIsLoading } from "../redux/messageSlice.js";
import {createConversation} from "../apiConfig/createConversation.js";
import { addConversation, setConversationTitle, setSelectConversation } from "../redux/conversationSlice";
import { updateConversation } from "../apiConfig/updateConversation.js";
import { useRef } from "react";


const ChatInput = () =>{

  const [value, setValue] = useState("");
  const [selAgent, setSelAgent]  = useState("auto")
  const {selectedConversation} = useSelector(state => state.conversation)
  const {messages, isLoading} = useSelector(state => state.message);
  const dispatch = useDispatch();
  const [selectedFile, setSelectedFile] = useState(null);
  const fileRef = useRef(null);

  const handleSendMessage = async() =>{
 
    dispatch(setIsLoading(true));
      if (!value.trim() ) return;
      let conversation = selectedConversation;

      if(!selectedConversation?._id){
        const cov = await createConversation();
        dispatch(setSelectConversation(cov));
        dispatch(addConversation(cov))
        conversation = cov;
      }

      if(conversation.title === "New Chat"){
        await updateConversation({id: conversation._id, title: value.trim()})
        dispatch(setConversationTitle({conversationId:conversation._id, title: value.trim().slice(0,40)}))
      }

      const formData = new FormData()
      formData.append("prompt",value.trim());
      formData.append("conversationId",conversation?._id)
      formData.append("agent",selAgent.toLowerCase())

      if(selectedFile){
        console.log(selectedFile);
        formData.append("file",selectedFile);
        console.log(formData);
      }
     
      try{
        
      dispatch(addMessage({
        role:"user",
         content:value.trim()
        }));
        setValue("");
        
        const data = await sendMessage(formData);
      
        console.log(`ai response in frontend : ${data}`);
          // 3. Add AI response to Redux 
        if (data) {

          console.log(data);
          
          if(selectedFile){
            setSelectedFile(null);
            fileRef.current.value = "";
          }
        

          dispatch(addMessage({
            role: "assistant",
            content: data?.answer,
            images: data?.images

          }));

          dispatch(setIsLoading(false));
          console.log(`messages are : ${messages}`);

          dispatch(setArtifacts(data?.artifacts ||[]))
          
        }
      }catch(err){
        console.error("Message sending failed:", err);
      }
   
  }

  const agent = [
    {id:"auto", icon: Zap, label:"Auto"},
    {id:"chat", icon: MessageSquare, label: "Chat"},
    {id:"coding", icon: Code2, label: "Coding"},
    {id:"pdf", icon: FileText, label: "PDF"},
    {id:"ppt", icon: Presentation, label: "PPT"},
    {id:"imgGen", icon: ImageIcon, label: "Image"},
    {id:"search", icon: Globe2, label: "Search"},

  ]

  return(
    <div className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]">
      <div className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">

        <div className="flex w-[80%] gap-2 pr-2 flex-wrap">
          {agent.map((ag) =>{
            const isActive = selAgent === ag.id;
            const Icon = ag.icon
             return(
              <div
              onClick={() =>setSelAgent(ag.id)}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all  cursor-pointer
              ${(isActive)
               ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
               :"bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]"}`} key={agent.id}>
                <Icon size={14} className={isActive? "text-white": "text-slate-500"} />
                {ag.label}
              </div>
             )
          })}
        </div>

{/* to show selcted image of pdf */}
        {selectedFile && 
        <div className="my-3">
          {console.log(`selected file is : ${URL.createObjectURL(selectedFile)}`)}
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            {
              selectedFile?.type === "application/pdf" ?
              <FileText size={16} className="text-red-400"/>
              :
              selectedFile?.type.startsWith("image/*") &&
               <img src={URL.createObjectURL(selectedFile)} className="h-10 w-10 rounded-xl object-cover mt-3 "/>
            }

            <div>
              <p className="text-xs text-white">
                {selectedFile?.name}
              </p>
              <p className="text-[10px] text-slate-500">
                {Math.ceil(selectedFile.size)}KB
              </p>
            </div>
            <button className="ml-2">
              <X className="text-slate-500 hover:text-white" onClick={() => {setSelectedFile(null); fileRef.current.value = ""}}/>
            </button>
          </div>
        </div>
        }
        <textarea 
        className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50" 
        placeholder="ask Anything"
        rows={3}
        onChange={(e) =>setValue(e.target.value)}
        value={value}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
          }
        }}
        />
        
        {/* attachment icons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">

          {/* for file and image input */}
            <input  type="file" accept=".pdf, image/*" hidden ref={fileRef} onChange={(e) => {
              const file = e.target.files[0]
              if(file){
                setSelectedFile(file)
              }
            }}/>


            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer"
            onClick={() =>fileRef.current.click()}>
              <Paperclip size={16}/>
            </button>


            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer">
              <Mic size={16}/>
            </button>
          </div>
          <button 
          disabled={!value.trim() || isLoading}
          onClick={handleSendMessage}
          className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 ${value.trim()? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white ":" bg-white/[0.05] text-slate-600  cursor-not-allowed "} `}>
            <Send size={13}/>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatInput;
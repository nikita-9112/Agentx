
import {
  Coins,
  LogOut,
  Menu,
  MessageSquare,
  PanelLeft,
  PanelRight,
  Plus,
  SquarePen,
  User,
  X
} from "lucide-react";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getConversations } from "../apiConfig/getConversations";
import { logout } from "../apiConfig/logout";

import {
  setConversations,
  setSelectConversation
} from "../redux/conversationSlice";

import { setUserData } from "../redux/userSlice";
import BillingDrawer from "./BillingDrawer";



const Sidebar = () => {

  const [collapsed, setCollapsed] = useState(false);
  const [userImgErr, setUserImgErr] = useState(false);

  const dispatch = useDispatch();

  const { conversations = [], selectedConversation } =
    useSelector(state => state.conversation);

  const { userData } = useSelector(state => state.user);
  const [showBilling, setShowBilling] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);


  // Fetch conversations
  useEffect(() => {

    const getConv = async () => {
      try {
        const data = await getConversations();

        dispatch(setConversations(data));

      } catch (error) {
        console.error("Failed to fetch conversations:", error);
      }
    };

    if (userData) {
      getConv();
    }

  }, [userData?.data?._id, dispatch]);


  // Create new conversation
  // const handleCreateConversation = async () => {

  //   try {
  //     const data = await createConversation();

  //     if (data) {
  //       dispatch(addConversation(data));
  //       dispatch(setSelectConversation(data));
  //     }

  //   } catch (error) {
  //     console.error("Failed to create conversation:", error);
  //   }

  // };
  const handleCreateConversation =  () => {
    dispatch(setSelectConversation(null));
  };


  // Logout
  const handleLogout = async () => {

    try {
      await logout();
      dispatch(setUserData(null));

    } catch (error) {
      console.error("Logout failed:", error);
    }

  };


  // Common icon button
  const iconButton =
    "flex items-center justify-center w-9 h-9 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all duration-150";


  // Collapsed sidebar
  if (collapsed) {

    return (

      <aside className="relative z-20 flex flex-col items-center  h-screen w-[60px] h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.08] py-4 gap-3">

        {/* Expand */}
        <button
          className={iconButton}
          onClick={() => setCollapsed(false)}
          title="Expand sidebar"
        >
          <PanelRight size={19} />
        </button>


        {/* New Chat */}
        <button
          className={iconButton}
          onClick={handleCreateConversation}
          title="New chat"
        >
          <Plus size={19} />
        </button>


        {/* Recent Conversations */}
        <div className="flex flex-col items-center gap-2 mt-2">

          {conversations.slice(0, 5).map(conv => {

            const isActive =
              selectedConversation?._id === conv._id;

            return (

              <button
                key={conv._id}
                onClick={() =>
                  dispatch(setSelectConversation(conv))
                }
                title={conv.title || "New chat"}
                className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all
                ${
                  isActive
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "text-slate-500 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <MessageSquare size={17} />
              </button>

            );

          })}

        </div>


        {/* User */}
        <div className="mt-auto">

          <button
            className={iconButton}
            title={userData?.data?.name || "Profile"}
          >
            <User size={19} />
          </button>

        </div>

      </aside>

    );

  }


  // Expanded sidebar
  return (

    <>

    <button className={`lg:hidden fixed top-3.5 left-4 z-50 left-4 z-50 flex items-center justify-center w-8 h-8 rounded-lg bg-[#0d0f14] border border-white/[0.06] text-slate-400 hover:text-slate-200 transition-colors duration-150 cursor-pointer`} onClick={() => setMobileOpen(true)}>
        <Menu size={14}/>
    </button>

    {mobileOpen && 
    <div  className="lg:hidden fixed insert-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(true)}/>
}

    <div  className={`fixed lg:static inset-y-0 left-0 z-50 w-[270px] h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.06] transition-transform duration-250
    ${mobileOpen? "translate-x-0": "-translate-x-full lg:translate-x-0"}`} >
  

    <aside className="relative z-20 flex flex-col w-[270px] h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.08] text-white">

      <div className="flex flex-col h-full">

        {/* Header */}
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.08]">

        <button onClick={() => setMobileOpen(false)}
        className="lg:hidden flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer">
          <X />
        </button>
        <button
            type="button"
            className={`${iconButton} relative z-50 cursor-pointer`}
            onClick={() => {
              setCollapsed(true);
            }}
            title="Collapse sidebar"
          >
            <PanelLeft size={19} />
          </button>
          <span className="text-[16px] font-semibold tracking-tight flex-1">
            multi-ai
          </span>

          <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
            {userData?.data?.plan || "Free"}
          </span>

          <button
            className={iconButton}
            onClick={handleCreateConversation}
            title="New conversation"
          >
            <SquarePen size={17} />
          </button>

        </div>


        {/* New Chat */}
        <div className="px-4 py-4">

          <button
            onClick={handleCreateConversation}
            className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-gradient-to-br from-indigo-500 to-violet-700 rounded-xl py-3 hover:opacity-90 transition-opacity"
          >
            <Plus size={17} />
            New Chat
          </button>

        </div>


        {/* Conversation Heading */}
        <div className="px-5 pt-2 pb-3 text-[10.5px] font-semibold uppercase tracking-widest text-slate-500">

          {conversations.length === 0
            ? "No Recent Conversations"
            : "Recents"}

        </div>


        {/* Conversations */}
        <div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none]">

          {conversations.map(conv => {

            const isActive =
              selectedConversation?._id === conv._id;

            return (

              <button
                key={conv._id}
                onClick={() =>
                  dispatch(setSelectConversation(conv))
                }
                className={`w-full flex items-center gap-2.5 mb-1 px-3 py-2.5 rounded-[10px] border text-left transition-colors
                ${
                  isActive
                    ? "bg-indigo-500/10 border-indigo-500/[0.18]"
                    : "bg-transparent border-transparent hover:bg-white/[0.04]"
                }`}
              >

                <div
                  className={`flex items-center justify-center shrink-0 w-7 h-7 rounded-lg
                  ${
                    isActive
                      ? "bg-indigo-500/15 text-indigo-400"
                      : "bg-white/[0.05] text-slate-500"
                  }`}
                >
                  <MessageSquare size={14} />
                </div>

                <span
                  className={`text-[13px] font-medium truncate
                  ${
                    isActive
                      ? "text-slate-100"
                      : "text-slate-300"
                  }`}
                >
                  {conv?.title || "new Chat"}
                </span>

              </button>

            );

          })}

        </div>


        {/* Divider */}
        <div className="mx-2.5 border-t border-white/[0.1]" />


        {/* User Profile */}
        <div className="px-3.5 py-3.5">

          {userData && (

            <div className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-colors">

              <div className="relative shrink-0">

                {userData?.data?.avatar && !userImgErr ? (

                  <img
                    className="w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25"
                    src={userData.data.avatar}
                    alt="User avatar"
                    onError={() => setUserImgErr(true)}
                  />

                ) : (

                  <div className="w-9 h-9 flex items-center justify-center rounded-[10px] bg-white/[0.05] border-2 border-indigo-500/25">
                    <User size={17} className="text-slate-400" />
                  </div>

                )}

              </div>


              <div className="flex-1 min-w-0">

                <p className="text-[13.5px] font-semibold text-slate-100 truncate">
                  {userData?.data?.name || "User"}
                </p>

                <p className="text-[11px] text-slate-500 mt-1">
                  {`${userData?.data?.plan} ` || "Free "}
                </p>

              </div>


              <div className="flex gap-1">

                <button
                onClick={() =>setShowBilling(true)}
                  className="flex items-center justify-center w-7 h-7 rounded-lg text-yellow-500 hover:bg-white/[0.08]"
                  title="Credits"
                >
                  <Coins size={16} />
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-white hover:bg-white/[0.08]"
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

     

    </aside>


   </div>
   <BillingDrawer open={showBilling} onclose={() => setShowBilling(false)}/>
    </>

  );

};


export default Sidebar;

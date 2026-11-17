
import React, { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../utils/firebase";
import { api } from "../utils/axios";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";
import Sidebar from "../components/Sidebar";
import ChatArea from "../components/ChatArea";
import Artifact from "../components/Artifact";

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {userData} = useSelector(state => state.user);
  const dispatch = useDispatch();

  const handleLogin = async (token) => {
    try {
      const response = await api.post(
        "/auth/login",
        { token },
        { withCredentials: true }
      );
    
      dispatch(setUserData(response.data));
    
    } catch (err) {
      console.error("Backend login error:", err);
      throw err;
    }
  };

  const googleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      // Step 1: Authenticate using Firebase
      const result = await signInWithPopup(auth, googleProvider);

      // Step 2: Get Firebase ID token
      const token = await result.user.getIdToken();

      // Step 3: Send token to backend
      const response = await handleLogin(token);

      console.log("Authenticated user:", response);

    } catch (err) {
      console.error("Authentication failed:", err);

      if (err.code === "auth/popup-closed-by-user") {
        setError("Login cancelled. Please try again.");
      } else if (err.code === "auth/popup-blocked") {
        setError("Popup blocked by browser. Please allow popups.");
      } else {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080D1A] relative overflow-hidden text-white">

      {/* Background Decorations */} 
      {/* for blurred blue circle on top  left corner */}
      <div className=" pointer-events-none absolute top-[-120px] left-[-100px] w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]" />

 {/* for blurred blue circle on bottom  right corner */}
      <div className="pointer-events-none absolute bottom-[-100px] right-[-80px] w-80 h-80 bg-violet-600/20 rounded-full blur-[100px]" />


      {/* Main Card */}
     {!userData ?
     <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-10  w-full max-w-md bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl ">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Welcome
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Welcome Back
          </h1>

          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Sign in to continue your journey.
            <br />
            Your workspace is waiting for you.
          </p>
        </div>

        {/* Google Login */}
        <button
          onClick={googleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-800 font-semibold py-3.5 px-5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-white/10 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              <span>Signing you in...</span>
            </>
          ) : (
            <>
              {/* Google Logo */}
              <svg
                className="w-5 h-5"
                viewBox="0 0 48 48"
              >
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" transform="translate(0 4)"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.91 46.98 31.77 46.98 24.55z"/>
                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.12.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z" transform="translate(0 0)"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>

              <span>Continue with Google</span>
            </>
          )}
        </button>

        {/* Error Message */}
        {error && (
          <div className="mt-4 bg-red-500/10 border border-red-500/20 text-red-300 text-sm rounded-xl px-4 py-3 text-center">
            {error}
          </div>
        )}

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-gray-500 text-xs">SECURE AUTHENTICATION</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Security Info */}
        <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
          <svg
            className="w-4 h-4 text-green-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11V7a4 4 0 018 0v4m-9 0h10a2 2 0 012 2v7a2 2 0 01-2 2H9a2 2 0 01-2-2v-7a2 2 0 012-2z"
            />
          </svg>
          Your authentication is protected and secure.
        </div>

      </div>  
      :
      <div className="flex w-full h-screen overflow-hidden relative z-10">

        <Sidebar />

        <div className="flex-1 min-w-0 h-full overflow-hidden">
          <ChatArea />
        </div>

        <Artifact />

      </div>
    } 
      

      {/* Footer */}
      <div className="absolute bottom-5 text-gray-500 text-xs text-center">
        © {new Date().getFullYear()} All rights reserved.
      </div>

    </div>
  );
};

export default Home;

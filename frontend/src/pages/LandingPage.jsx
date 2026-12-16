
import React from "react";

const agents = [
  {
    icon: "✦",
    name: "AI Chat",
    description: "Think, brainstorm, learn and get intelligent answers to anything.",
    color: "violet",
    tag: "CONVERSATIONAL AI",
    upcoming:false
  },
  {
    icon: "⌕",
    name: "AI Search",
    description: "Explore the web, discover information and find real answers.",
    color: "blue",
    tag: "WEB INTELLIGENCE",
    upcoming:false
  },
  {
    icon: "</>",
    name: "Coding Agent",
    description: "Generate code, debug errors and build projects faster.",
    color: "cyan",
    tag: "DEVELOPER TOOLS",
    upcoming:false
  },
  {
    icon: "▧",
    name: "Image Generation",
    description: "Turn your ideas and imagination into beautiful visuals.",
    color: "pink",
    tag: "CREATIVE STUDIO",
    upcoming:true
  },
  {
    icon: "▤",
    name: "PDF Creator",
    description: "Transform your ideas into structured, downloadable documents.",
    color: "orange",
    tag: "DOCUMENT AI",
    upcoming:true
  },
  {
    icon: "▥",
    name: "Presentation AI",
    description: "Create professional presentations with AI-generated content.",
    color: "green",
    tag: "SLIDE GENERATOR",
    upcoming:true
  },
];

const colorStyles = {
  violet: "bg-violet-500/10 text-violet-300 border-violet-400/20",
  blue: "bg-blue-500/10 text-blue-300 border-blue-400/20",
  cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-400/20",
  pink: "bg-pink-500/10 text-pink-300 border-pink-400/20",
  orange: "bg-orange-500/10 text-orange-300 border-orange-400/20",
  green: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
};

const LandingPage = ({ onEnter }) => {
  const handleEnter = () => {
    if (onEnter) onEnter();
  };

  return (
    <div className="min-h-screen bg-[#070910] text-white overflow-hidden selection:bg-violet-500/30">

      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-violet-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-[40%] -left-40 w-[400px] h-[400px] bg-blue-600/10 blur-[130px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-500/10 blur-[130px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className=" fixed top-0 left-0 w-full z-50 bg-[#0B0F19] border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[76px] flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <span className="text-xl font-bold">
              <svg
              className="w-5 h-5 text-white"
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
              </span>
            </div>

            {/* <div>
              <h1 className="font-semibold text-[17px] tracking-tight">
                MultiAgent<span className="text-violet-400"> AI</span>
              </h1>
              <p className="text-[10px] tracking-[2px] text-gray-500 uppercase">
                Intelligence, unified.
              </p>
            </div>
          </div> */}
            <div>
              <h1 className="font-semibold text-[17px] tracking-tight">
                <img src="/AgentX.png" className="w-[100px]"/>
              </h1>
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#agents" className="hover:text-white transition-colors">
              AI Agents
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
          </div>

          {/* Auth buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleEnter}
              className="hidden sm:block text-sm text-gray-300 hover:text-white transition-colors px-3 py-2"
            >
              Log in
            </button>

            <button
              onClick={handleEnter}
              className="px-4 sm:px-5 py-2.5 text-sm font-medium rounded-xl bg-white text-black hover:bg-gray-200 transition-all duration-200"
            >
              Get started <span className="ml-1">↗</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-24 md:pt-32 pb-20">

        <div className="text-center max-w-4xl mx-auto">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-400/20 bg-violet-500/[0.07] text-violet-300 text-xs sm:text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Your personal AI ecosystem
          </div>

          {/* Heading */}
          <h2 className="text-[42px] sm:text-6xl lg:text-[76px] font-semibold tracking-[-3px] leading-[1.08]">
            One platform.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
              Infinite intelligence.
            </span>
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mt-7 leading-8">
            Meet your AI-powered workspace. Chat, search, code, create images
            and build documents - all with intelligent agents working in one place.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
            <button
              onClick={handleEnter}
              className="group w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 font-medium text-sm shadow-xl shadow-violet-600/20 transition-all hover:-translate-y-0.5"
            >
              Explore your AI workspace
              <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">
                →
              </span>
            </button>

            <a
              href="#agents"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-gray-300 font-medium text-sm transition-colors text-center"
            >
              Discover AI agents
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 mt-7 text-xs text-gray-500">
            <span className="text-emerald-400">
            <svg
              className="w-5 h-5 text-white"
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
            </span>
            Multiple specialized agents. One seamless experience.
          </div>
        </div>

        {/* Workspace Preview */}
        <div className="relative max-w-5xl mx-auto mt-20">

          {/* Glow behind preview */}
          <div className="absolute inset-0 bg-violet-600/10 blur-[100px] rounded-full" />

          <div className="relative rounded-2xl border border-white/[0.09] bg-[#0c101b]/90 shadow-2xl shadow-black/40 overflow-hidden">

            {/* Window bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              </div>

              <span className="text-xs text-gray-500 tracking-wide">
                multiagent.ai / workspace
              </span>

              <div className="w-14" />
            </div>

            <div className="grid md:grid-cols-[210px_1fr] min-h-[390px]">

              {/* Sidebar */}
              <div className="hidden md:block border-r border-white/[0.06] p-4 bg-black/10">
                <div className="text-[10px] text-gray-500 uppercase tracking-[1.5px] mb-4 px-2">
                  Workspace
                </div>

                {[
                  ["✦", "AI Chat"],
                  ["⌕", "AI Search"],
                  ["</>", "Coding Agent"],
                  ["▧", "Image Studio"],
                  ["▤", "PDF Creator"],
                  ["▥", "Presentation AI"],
                ].map(([icon, name], i) => (
                  <div
                    key={name}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs mb-1 ${
                      i === 0
                        ? "bg-violet-500/10 text-violet-300 border border-violet-500/10"
                        : "text-gray-500"
                    }`}
                  >
                    <span>{icon}</span>
                    {name}
                  </div>
                ))}

                <div className="mt-8 border-t border-white/[0.06] pt-4 px-2">
                  <div className="text-[10px] text-gray-600 uppercase tracking-widest">
                    AI Status
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-xs text-gray-400">
                      Agents ready
                    </span>
                  </div>
                </div>
              </div>

              {/* Chat preview */}
              <div className="p-5 sm:p-8 flex flex-col">

                <div className="flex items-center gap-3 mb-8">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/10 flex items-center justify-center text-violet-300">
                    ✦
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-200">AI Assistant</p>
                    <p className="text-[10px] text-gray-500">Ready to help you</p>
                  </div>
                </div>

                <div className="max-w-lg space-y-5">

                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="px-4 py-3 rounded-2xl rounded-br-md bg-indigo-500/10 border border-indigo-400/10 text-sm text-indigo-100 max-w-[90%]">
                      Help me build a full-stack application and explain the architecture.
                    </div>
                  </div>

                  {/* AI message */}
                  <div className="flex gap-3">
                    <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-sm">
                      ✦
                    </div>

                    <div className="flex-1">
                      <div className="text-sm text-gray-300 leading-7">
                        Absolutely! Let's break your project into manageable parts.
                        I can help you plan the architecture, develop the backend,
                        build the frontend and debug along the way.
                      </div>

                      {/* Agent suggestions */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {[
                          "⌘ Coding Agent",
                          "⌕ AI Search",
                          "▧ Image Studio",
                        ].map((item) => (
                          <span
                            key={item}
                            className="text-[10px] sm:text-xs px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-gray-400"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fake input */}
                <div className="mt-auto pt-8">
                  <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                    <span className="text-gray-600 text-lg">＋</span>
                    <span className="text-sm text-gray-600 flex-1">
                      Ask anything, build anything...
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-violet-600/70 flex items-center justify-center text-sm">
                      ↑
                    </div>
                  </div>
                  <p className="text-center text-[10px] text-gray-600 mt-3">
                    AI can make mistakes. Verify important information.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Preview caption */}
          <p className="text-center text-xs text-gray-600 mt-5">
            A glimpse into your intelligent workspace
          </p>
        </div>
      </section>

      {/* agent */}
      
      {/* AI AGENTS SECTION */}
      <section id="agents" className="relative z-10 py-24 border-t border-white/[0.05]">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-16">
            <p className="text-violet-400 text-xs font-medium tracking-[3px] uppercase mb-4">
              Powerful tools. One workspace.
            </p>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Meet your AI agents
            </h2>

            <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
              Every agent is built for a different purpose.
              Choose your tool and let AI do the heavy lifting.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {agents.map((agent, index) => (
              <div
                key={agent.name}
                className="group relative p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.14] transition-all duration-300 hover:-translate-y-1"
              >

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/[0.04] to-blue-500/[0.04] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative">

                  <div className="flex items-start justify-between mb-7">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xl ${colorStyles[agent.color]}`}
                    >
                      {agent.icon}
                    </div>

                    <span className="text-xs text-gray-700 font-mono">
                      {!agent.upcoming &&
                       <span>
                        0{index + 1}
                      </span>}
                     
                      {agent.upcoming && 
                      <div className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all  cursor-pointer bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)] ">
                        upcoming
                      </div>}
                    </span>
                  </div>

                  <p className="text-[9px] sm:text-[10px] tracking-[2px] text-gray-500 uppercase mb-2">
                    {agent.tag}
                  </p>

                  <h3 className="text-lg font-medium text-gray-100 group-hover:text-white transition-colors">
                    {agent.name}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6 mt-3 min-h-[72px]">
                    {agent.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-xs text-gray-600">
                      Explore agent
                    </span>

                    <span className="text-gray-500 group-hover:text-violet-400 group-hover:translate-x-1 transition-all">
                      →
                    </span>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* FEATURES SECTION */}
      <section id="features" className="relative z-10 py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>
              <p className="text-blue-400 text-xs tracking-[3px] uppercase mb-4">
                Built for productivity
              </p>

              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                Everything you need.
                <br />
                <span className="text-gray-500">
                  Nothing you don't.
                </span>
              </h2>

              <p className="text-gray-400 leading-7 mt-6 max-w-lg">
                Stop switching between different AI tools.
                Bring your workflow, creativity and development
                into a single intelligent environment.
              </p>

              <button
                onClick={handleEnter}
                className="mt-8 px-6 py-3 rounded-xl bg-white text-black text-sm font-medium hover:bg-gray-200 transition-all"
              >
                Get started now ↗
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">

              {[
                {
                  icon: "⚡",
                  title: "One workspace",
                  desc: "Everything accessible in one place.",
                },
                {
                  icon: "◈",
                  title: "Specialized AI",
                  desc: "Dedicated agents for different tasks.",
                },
                {
                  icon: "⌘",
                  title: "Build faster",
                  desc: "Accelerate your coding workflow.",
                },
                {
                  icon: "✧",
                  title: "Create freely",
                  desc: "Turn ideas into something real.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="p-5 sm:p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
                >
                  <div className="text-xl text-violet-400 mb-5">
                    {feature.icon}
                  </div>

                  <h3 className="text-sm font-medium text-gray-200">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-6">
                    {feature.desc}
                  </p>
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>


      {/* FINAL CTA */}
      <section id="about" className="relative z-10 px-6 pb-24">

        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl border border-violet-400/10 bg-gradient-to-br from-violet-600/10 via-[#101426] to-blue-600/10 p-10 sm:p-16 text-center">

          <div className="absolute w-80 h-80 bg-violet-500/10 blur-[100px] rounded-full top-0 left-1/2 -translate-x-1/2" />

          <div className="relative">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-400/10 text-violet-300 text-xl mb-6">
            <svg
              className="w-5 h-5 text-white"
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

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Your ideas deserve
              <br />
              <span className="text-violet-400">more intelligence.</span>
            </h2>

            <p className="text-gray-400 mt-5 max-w-lg mx-auto leading-7">
              Start exploring a smarter way to think, create,
              develop and get things done.
            </p>

            <button
              onClick={handleEnter}
              className="mt-8 px-8 py-3.5 rounded-xl bg-white text-black font-medium text-sm hover:bg-gray-200 transition-all hover:-translate-y-0.5"
            >
              Enter your workspace →
            </button>
          </div>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.06]">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center text-xs">
            <svg
              className="w-5 h-5 text-white"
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

            <span className="text-sm text-gray-400">
            <img src="/AgentX.png" className="w-[100px]"/>
            </span>
          </div>

          <p className="text-xs text-gray-600 text-center">
            Built to bring intelligence together. © 2026
          </p>


        </div>
      </footer>



  </div>
  );
};

export default LandingPage;

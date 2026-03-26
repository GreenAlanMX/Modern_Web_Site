import { useState, useEffect } from "react";
import { ChevronDown, Code, Layout, Cpu, Sparkles, ArrowRight, Play } from "lucide-react"; 
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";
import { codeExample } from "../data/CodeExample";

const floatingCards = {
  "App.jsx": {
    title: "Logic Core",
    content: "Maneja el estado global y la integración con la IA de CodeFlow.",
    bgColor: "bg-blue-500/10",
    contentColor: "text-blue-300",
    icon: <Cpu className="w-5 h-5 text-blue-400" />
  },
  "Hero.jsx": {
    title: "Visual Impact",
    content: "Efectos visuales modernos con seguimiento de mouse y glassmorphism.",
    bgColor: "bg-purple-500/10",
    contentColor: "text-purple-300",
    icon: <Layout className="w-5 h-5 text-purple-400" />
  },
  "Navbar.jsx": {
    title: "Navigation",
    content: "Menú responsivo con desenfoque de fondo y transiciones suaves.",
    bgColor: "bg-cyan-500/10",
    contentColor: "text-cyan-300",
    icon: <Code className="w-5 h-5 text-cyan-400" />
  }
};

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activateTab, setActiveTab] = useState("App.jsx");

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const currentFloattingCard = floatingCards[activateTab];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950">
      
      {/* Luz Radial de Seguimiento */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none" 
        style={{
          background: `radial-linear(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`
        }}
      />

      {/* Luces de fondo */}
      <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* --- CONTENEDOR PRINCIPAL ACTUALIZADO --- */}
      <div className="max-w-7xl mx-auto relative w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* TEXTO DE INTRODUCCIÓN: Izquierda en LG, Centro en Mobile */}
        <div className="text-center lg:text-left flex-1 relative z-10 max-w-2xl">
          <div>
          <div className="inline-flex items-center space-x-2 px-3 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-blue-400"/>
            <span className="text-xs sm:text-sm text-blue-300 font-medium">
              Introducing Code Flow AI
            </span>
          </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            <span className="bg-linear-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block">
              Code Faster
              </span>
            <span className="bg-linear-to-b from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block my-2">
              Build Better
              </span>
            <span className="bg-linear-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block">
              With CodeFlow AI
              </span>
          </h1>

          <p className="text-md sm:text-lg text-gray-400 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Accelerate your development workflow with intelligent code
            completion, automated testing, and smart debugging. Ship
            production-ready code 10x faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-b from-blue-600 to-blue-400 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-102 flex items-center justify-center space-x-2">
              <span>Start Coding Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="group w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-lg font-semibold border border-white/10 transition-all flex items-center justify-center space-x-2">
              <Play className="w-4 h-4 fill-white" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>

        {/* VENTANA DEL IDE: Derecha en LG */}
        <div className="relative z-10 w-full lg:w-[55%] max-w-2xl flex items-center">
          <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10 w-full">
            <div className="bg-slate-900/40 backdrop-blur-sm rounded-lg overflow-hidden border border-white/5">
              
              {/* IDE HEADER */}
              <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                  <div className="w-2 h-2 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs text-gray-400 font-mono">CodeFlow AI</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </div>

              <div className="p-3 sm:p-4">
                <div className="flex space-x-1 mb-4">
                  {Object.keys(floatingCards).map((tab) => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 text-xs rounded-t-md transition-all ${
                        activateTab === tab 
                          ? "bg-blue-500/20 text-white border-b-2 border-blue-500" 
                          : "text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="relative overflow-hidden rounded-lg bg-black/20">
                  <SyntaxHighlighter
                    language="jsx"
                    style={nightOwl}
                    customStyle={{
                      margin: 0,
                      padding: '20px',
                      fontSize: '11px',
                      background: "transparent",
                    }}
                  >
                    {codeExample[activateTab]}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className={`hidden xl:flex flex-col absolute -right-16 top-1/2 -translate-y-1/2 w-64 backdrop-blur-xl rounded-xl p-5 border border-white/20 shadow-2xl transition-all duration-500 ${currentFloattingCard.bgColor}`}> 
              <div className="flex items-center space-x-3 mb-3">
                {currentFloattingCard.icon}
                <span className="text-sm font-medium text-white">{currentFloattingCard.title}</span>
              </div>
              <p className={`text-xs leading-relaxed ${currentFloattingCard.contentColor}`}>
                {currentFloattingCard.content}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
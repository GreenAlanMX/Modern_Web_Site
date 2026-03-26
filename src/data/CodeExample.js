export const codeExample = {
  "App.jsx": `
 import { useState } from "react";
 import { CodeFlow } from "@codeflow/ai";

 export default function App() {
  const [code, setCode] = useState("");

  const handleAICompletion = async () => {
    const suggestion = await CodeFlow.complete(code);
    setCode(suggestion);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <CodeEditor 
        value={code}
        onChange={setCode}
        onAI={handleAICompletion}
      />
    </div>
  );
 }
  `,
};

export const floatingCards = {
  "App.jsx" : {
    bgColor: "bg-blue-500/20",
    iconColor: "text-blue-400",
    textColor: "text-blue-200",
    contentColor: "text-blue-300",
    icon: "AI",
    title:"Smart Completion",
    content: "AI-powered code suggestions in real-time",
  },

  "Hero.jsx" : {
    bgColor: "bg-purple-500/20",
    iconColor: "text-purple-400",
    textColor: "text-purple-200",
    contentColor: "text-purple-300",
    icon: "AI",
    title:"Auto Animation",
    content: "AI-powered code suggestions in real-time",
  },
  "Navbar.jsx" : {
    bgColor: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    textColor: "text-emerald-200",
    contentColor: "text-blue-300",
    icon: "AI",
    title:"Smart Completion",
    content: "AI-powered code suggestions in real-time",
  }

}
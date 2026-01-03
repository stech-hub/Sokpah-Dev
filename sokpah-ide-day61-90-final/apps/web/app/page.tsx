
'use client'
import Editor from "@monaco-editor/react";
import { useState } from "react";

export default function IDE() {
  const [code, setCode] = useState("print('Hello Sokpah IDE')");
  const [output, setOutput] = useState("");

  const runCode = async () => {
    const res = await fetch("http://localhost:4000/run/python", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code })
    });
    const data = await res.json();
    setOutput(data.output);
  };

  return (
    <main style={{display:'flex', height:'100vh'}}>
      <div style={{flex:1}}>
        <Editor
          height="100%"
          defaultLanguage="python"
          value={code}
          onChange={(v) => setCode(v || "")}
          theme="vs-dark"
        />
      </div>
      <div style={{width:'30%', background:'#111', color:'#0f0', padding:'10px'}}>
        <button onClick={runCode}>Run</button>
        <pre>{output}</pre>
        <hr />
        <p>🤖 AI Assistant (coming next)</p>
      </div>
    </main>
  );
}


'use client'
import Editor from "@monaco-editor/react";
import { useState } from "react";

export default function IDE() {
  const [code, setCode] = useState("print('Hello Sokpah IDE')");

  return (
    <main style={{height:'100vh'}}>
      <Editor
        height="100%"
        defaultLanguage="python"
        value={code}
        onChange={(v) => setCode(v || "")}
        theme="vs-dark"
      />
    </main>
  );
}

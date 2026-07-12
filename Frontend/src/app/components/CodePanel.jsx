import { Editor } from "@monaco-editor/react";
import { SUPPORTED_LANGUAGES } from "../utils/constants";

export default function CodePanel({
  selectedLanguage,
  onMount,
}) {
  const extension = SUPPORTED_LANGUAGES.find((l) => l.id === selectedLanguage)?.extension || "js";

  return (
    <section className="flex-1 flex flex-col overflow-hidden bg-slate-900/20">
      {/* File tab bar */}
      <div className="h-9 bg-slate-950/60 border-b border-slate-800 px-4 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">workspace</span>
          <span className="text-slate-600 text-xs">/</span>
          <span className="text-xs font-semibold text-violet-400 flex items-center gap-1.5">
            <span>⚛️</span> index.{extension}
          </span>
        </div>
      </div>

      {/* Monaco editor */}
      <div className="flex-1 min-h-0 relative">
        <Editor
          height="100%"
          language={selectedLanguage}
          theme="vs-dark"
          onMount={onMount}
          options={{
            fontSize: 14,
            lineHeight: 22,
            fontFamily: "'JetBrains Mono', Consolas, 'Courier New', monospace",
            fontLigatures: false,
            minimap: { enabled: false },
            glyphMargin: true,
            lineNumbersMinChars: 3,
            padding: { top: 12, bottom: 12 },
            cursorBlinking: "blink",
            cursorStyle: "line",
            cursorWidth: 2,
            automaticLayout: true,
          }}
        />
      </div>
    </section>
  );
}

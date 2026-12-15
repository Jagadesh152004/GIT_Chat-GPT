import { useState, useRef, useEffect } from "react";
import { ArrowUp, Zap, AlignLeft, BookOpen } from "lucide-react";
import { ScreenshotUploadButton, ScreenshotPreview } from "./ScreenshotUpload";

const RESPONSE_LEVELS = [
  { id: 1, label: "Answer Only", icon: Zap },
  { id: 2, label: "One-Sentence Explanation", icon: AlignLeft },
  { id: 3, label: "Detailed Explanation", icon: BookOpen },
];

const ChatInput = ({
  selectedLevel,
  onSelectLevel,
  uploadedFile,
  previewUrl,
  onFileSelect,
  onClearFile,
  onSend,
  loading,
}) => {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [text]);

  const handleSubmit = () => {
    if (loading) return;
    if (!text.trim() && !uploadedFile) return;
    onSend(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handlePaste = (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) onFileSelect(file);
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-2xl border border-subtle bg-[#0F0F16] p-3 shadow-[0_0_40px_rgba(0,0,0,0.65)] transition focus-within:border-violet-500/50">
        {/* Screenshot Preview Strip */}
        <ScreenshotPreview
          file={uploadedFile}
          previewUrl={previewUrl}
          onRemove={onClearFile}
        />

        {/* Three-Level Answering System Selector */}
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5 border-b border-subtle pb-2.5">
          <span className="mr-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Depth:
          </span>
          {RESPONSE_LEVELS.map((tier) => {
            const Icon = tier.icon;
            const active = selectedLevel === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectLevel(tier.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.5)]"
                    : "bg-[#161622] text-slate-400 hover:text-white"
                }`}
              >
                <Icon className="h-3 w-3" />
                {tier.label}
              </button>
            );
          })}
        </div>

        {/* Input Row */}
        <div className="flex items-end gap-2.5">
          <ScreenshotUploadButton onFileSelect={onFileSelect} disabled={loading} />

          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={
              uploadedFile
                ? "Add optional context for your screenshot..."
                : "Ask anything or paste/upload a screenshot..."
            }
            className="max-h-40 flex-1 resize-none bg-transparent py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
          />

          <button
            type="button"
            disabled={loading || (!text.trim() && !uploadedFile)}
            onClick={handleSubmit}
            className="btn-violet-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white disabled:opacity-40 disabled:shadow-none"
            aria-label="Send message"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
import { useState } from "react";
import { User, Copy, Check, Cpu } from "lucide-react";
import BrandLogo from "./BrandLogo";

const LEVEL_BADGES = {
  1: "Answer Only",
  2: "One-Sentence Explanation",
  3: "Detailed Explanation",
};

const MessageBubble = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.sender === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-2xl rounded-2xl border border-violet-500/30 bg-[#17132B] px-4 py-3.5 text-sm text-white shadow-md">
          <div className="mb-1.5 flex items-center justify-end gap-2 text-[11px] text-violet-300/80">
            <span>You</span>
            <User className="h-3.5 w-3.5" />
          </div>

          {message.imageUrl && (
            <div className="mb-2.5 overflow-hidden rounded-xl border border-white/10">
              <img
                src={message.imageUrl}
                alt="Uploaded screenshot"
                className="max-h-64 w-auto object-contain bg-black/40"
              />
            </div>
          )}

          <p className="whitespace-pre-wrap break-words leading-relaxed">{message.text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="w-full max-w-3xl rounded-2xl border border-subtle bg-[#0F0F16] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
        {/* AI Card Header */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-subtle pb-3">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="xs" className="rounded-lg" />
            <span className="text-xs font-semibold text-white">Azure GPT-4</span>

            {message.level && (
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                {LEVEL_BADGES[message.level] || "Detailed Explanation"}
              </span>
            )}

            {message.ocrUsed && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-400">
                <Cpu className="h-3 w-3" />
                Vision OCR Optimized
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 rounded-lg border border-subtle bg-[#161622] px-2.5 py-1 text-xs text-slate-400 transition hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* AI Response Content */}
        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-200">
          {message.text}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
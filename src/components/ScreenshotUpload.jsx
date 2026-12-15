import { useRef } from "react";
import { ImagePlus, X, FileImage } from "lucide-react";

export const ScreenshotUploadButton = ({ onFileSelect, disabled }) => {
  const inputRef = useRef(null);

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        title="Upload Screenshot"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-[#161622] text-slate-300 transition hover:border-violet-500/50 hover:text-violet-300 disabled:opacity-50"
      >
        <ImagePlus className="h-5 w-5" />
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelect(file);
          e.target.value = "";
        }}
      />
    </>
  );
};

export const ScreenshotPreview = ({ file, previewUrl, onRemove }) => {
  if (!file || !previewUrl) return null;

  const sizeInKb = Math.max(1, Math.round(file.size / 1024));

  return (
    <div className="mb-3 flex items-center justify-between rounded-xl border border-violet-500/35 bg-[#13121E] p-2.5">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={previewUrl}
          alt="Screenshot preview"
          className="h-14 w-14 rounded-lg border border-subtle object-cover"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white truncate">
            <FileImage className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            <span className="truncate">{file.name}</span>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-400">
            {sizeInKb} KB • Ready for Azure Vision & GPT-4 analysis
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition"
        aria-label="Remove screenshot"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default ScreenshotPreview;
import { useEffect, useRef } from "react";
import { AlertCircle, X, Image as ImageIcon, Terminal, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import BrandLogo from "../components/BrandLogo";
import ChatInput from "../components/ChatInput";
import MessageBubble from "../components/MessageBubble";
import { useChat } from "../hooks/useChat";

const Chat = () => {
  const {
    conversations,
    activeConversationId,
    messages,
    selectedLevel,
    setSelectedLevel,
    uploadedFile,
    previewUrl,
    selectFile,
    clearFile,
    loading,
    loadingStage,
    error,
    setError,
    startNewChat,
    loadConversation,
    removeConversation,
    sendMessage,
  } = useChat();

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const starterPrompts = [
    {
      icon: ImageIcon,
      title: "Analyze a Screenshot",
      desc: "Upload a quiz question, UI bug, or chart for instant extraction.",
      prompt: "Explain the key error shown in my attached screenshot.",
    },
    {
      icon: Terminal,
      title: "Debug Stack Trace",
      desc: "Paste an Express or React error log and get a root-cause fix.",
      prompt: "Help me diagnose a CORS policy error between React and Express.",
    },
    {
      icon: HelpCircle,
      title: "Quick Answer Mode",
      desc: "Switch to Answer Only for direct, zero-fluff outputs.",
      prompt: "What is the time complexity of binary search?",
    },
  ];

  return (
    <MainLayout
      mode="dashboard"
      pageTitle="AI Chat Workspace"
      conversations={conversations}
      activeConversationId={activeConversationId}
      onNewChat={startNewChat}
      onSelectConversation={loadConversation}
      onDeleteConversation={removeConversation}
    >
      <div className="flex h-full flex-col">
        {/* Error Notification Banner */}
        {error && (
          <div className="mx-auto mt-3 w-full max-w-4xl px-4">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
                <Link
                  to="/settings"
                  className="underline font-semibold text-white hover:text-violet-300"
                >
                  Check API Settings
                </Link>
              </div>
              <button onClick={() => setError("")} className="text-rose-300 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Main Conversation Area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {messages.length === 0 ? (
            <div className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center text-center">
              <div className="mb-5">
                <BrandLogo size="lg" className="rounded-2xl" />
              </div>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                How can VisionPulse help today?
              </h2>
              <p className="mt-2 max-w-lg text-sm text-slate-400">
                Upload or paste a screenshot below, pick your explanation depth, and get
                structured Azure GPT-4 responses.
              </p>

              <div className="mt-8 grid w-full gap-3 sm:grid-cols-3 text-left">
                {starterPrompts.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => sendMessage(item.prompt)}
                      className="rounded-2xl border border-subtle bg-[#0F0F16] p-4 transition hover:border-violet-500/45 hover:bg-[#14141F]"
                    >
                      <Icon className="mb-2.5 h-5 w-5 text-violet-400" />
                      <div className="text-xs font-semibold text-white">{item.title}</div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-4xl space-y-5">
              {messages.map((msg, idx) => (
                <MessageBubble key={msg.id || idx} message={msg} />
              ))}

              {/* Premium Loading Animation Card */}
              {loading && (
                <div className="max-w-3xl rounded-2xl border border-violet-500/30 bg-[#0F0F16] p-5">
                  <div className="flex items-center gap-3">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
                    <span className="text-xs font-medium text-violet-300">
                      {loadingStage || "Azure GPT-4 is processing your request..."}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2.5 w-3/4 animate-pulse rounded-full bg-white/10" />
                    <div className="h-2.5 w-1/2 animate-pulse rounded-full bg-white/10" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Sticky Bottom Composer */}
        <div className="border-t border-subtle bg-[#07070B]/95 px-4 py-3.5 backdrop-blur-md">
          <ChatInput
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
            uploadedFile={uploadedFile}
            previewUrl={previewUrl}
            onFileSelect={selectFile}
            onClearFile={clearFile}
            onSend={sendMessage}
            loading={loading}
          />
          <p className="mt-2 text-center text-[11px] text-slate-500">
            AI responses may contain inaccuracies. Verify critical outputs.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};

export default Chat;
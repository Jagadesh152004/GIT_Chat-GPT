import { useState } from "react";
import { Menu } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

const MainLayout = ({
  mode = "dashboard", // "public" | "dashboard"
  pageTitle = "",
  conversations = [],
  activeConversationId = null,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  children,
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (mode === "public") {
    return (
      <div className="min-h-screen flex flex-col bg-[#07070B] text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#07070B] text-white">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNewChat={onNewChat}
        onSelectConversation={onSelectConversation}
        onDeleteConversation={onDeleteConversation}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Top Mobile / Context Header */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-subtle bg-[#07070B]/90 px-4 backdrop-blur-md lg:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="rounded-lg border border-subtle bg-[#0F0F16] p-2 text-slate-300 lg:hidden"
              aria-label="Open Navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-sm font-semibold text-slate-200 truncate">
              {pageTitle || "AI Workspace"}
            </h1>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            Azure GPT-4 • Multimodal
          </span>
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
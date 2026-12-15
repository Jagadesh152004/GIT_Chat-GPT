import { Link, useLocation } from "react-router-dom";
import {
  Plus,
  MessageSquare,
  SlidersHorizontal,
  Trash2,
  Image as ImageIcon,
  Home,
  X,
} from "lucide-react";
import BrandLogo from "./BrandLogo";

const Sidebar = ({
  conversations = [],
  activeConversationId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  mobileOpen,
  onCloseMobile,
}) => {
  const location = useLocation();
  const isSettings = location.pathname === "/settings";
  const isChat = location.pathname.startsWith("/chat");

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-subtle bg-[#0B0B11] transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-subtle px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <BrandLogo size="sm" />
            <div>
              <span className="block text-sm font-bold text-white leading-none">
                VisionPulse AI
              </span>
              <span className="text-[11px] text-slate-500">Azure GPT-4 Studio</span>
            </div>
          </Link>

          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* New Chat Primary Action */}
        <div className="p-4">
          <Link
            to="/chat"
            onClick={() => {
              onNewChat?.();
              onCloseMobile?.();
            }}
            className="btn-violet-gradient flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            New Chat
          </Link>
        </div>

        {/* Navigation Links (Matches Screenshot 2 Sidebar Active Pill Style) */}
        <div className="px-3 space-y-1">
          <Link
            to="/chat"
            onClick={onCloseMobile}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
              isChat
                ? "border border-violet-500/35 bg-violet-600/15 text-violet-300 shadow-[inset_0_0_12px_rgba(139,92,246,0.15)]"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            AI Chat Workspace
          </Link>

          <Link
            to="/settings"
            onClick={onCloseMobile}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
              isSettings
                ? "border border-violet-500/35 bg-violet-600/15 text-violet-300 shadow-[inset_0_0_12px_rgba(139,92,246,0.15)]"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            API Configuration
          </Link>

          <Link
            to="/"
            onClick={onCloseMobile}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          >
            <Home className="h-4 w-4" />
            Overview Home
          </Link>
        </div>

        {/* Previous Conversation History */}
        <div className="mt-6 flex-1 overflow-y-auto px-3">
          <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Previous Conversations
          </div>

          {conversations.length === 0 ? (
            <div className="mx-2 rounded-xl border border-subtle bg-[#0F0F16] p-3.5 text-xs text-slate-500">
              No saved sessions yet. Start a prompt or upload a screenshot to begin.
            </div>
          ) : (
            <div className="space-y-1">
              {conversations.map((conv) => {
                const isActive = activeConversationId === conv._id;
                return (
                  <div
                    key={conv._id}
                    className={`group flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                      isActive
                        ? "bg-[#161622] text-white border border-violet-500/30"
                        : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                    }`}
                  >
                    <button
                      onClick={() => {
                        onSelectConversation?.(conv._id);
                        onCloseMobile?.();
                      }}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    >
                      {conv.hasImage ? (
                        <ImageIcon className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                      ) : (
                        <MessageSquare className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      )}
                      <span className="truncate text-xs font-medium">
                        {conv.title || "Untitled Session"}
                      </span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation?.(conv._id);
                      }}
                      className="opacity-0 group-hover:opacity-100 rounded-md p-1 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400 transition"
                      title="Delete conversation"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Workspace Card */}
        <div className="border-t border-subtle p-4">
          <div className="rounded-xl border border-subtle bg-[#0F0F16] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300">Azure Foundry</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Ready
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              3-Tier Token Optimization Active
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
import { Link } from "react-router-dom";
import {
  Sparkles,
  ScanEye,
  Cpu,
  Database,
  Zap,
  AlignLeft,
  BookOpen,
  Layers,
  ShieldCheck,
  MessageSquare,
  SlidersHorizontal,
  Search,
  Bell,
  Upload,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import BrandLogo from "../components/BrandLogo";

const Home = () => {
  const features = [
    {
      icon: ScanEye,
      title: "Screenshot Intelligence",
      desc: "Upload or paste UI captures, MCQs, error logs, or diagrams for instant multimodal reasoning.",
    },
    {
      icon: Cpu,
      title: "Token-Optimized Pipeline",
      desc: "Extracts structured text via Azure Computer Vision before synthesis to cut redundant token overhead.",
    },
    {
      icon: Database,
      title: "Persistent Cloud Storage",
      desc: "Conversations sync to MongoDB while screenshot assets are archived securely in Azure Blob Storage.",
    },
  ];

  const steps = [
    {
      num: "1",
      title: "Upload Screenshot or Prompt",
      desc: "Drop an image or type a question directly into the dark workspace.",
    },
    {
      num: "2",
      title: "Vision + Token Optimization",
      desc: "Azure Computer Vision & GPT-4 process visual context with minimal token bloat.",
    },
    {
      num: "3",
      title: "Choose Response Depth",
      desc: "Receive an Answer Only, One-Sentence summary, or full Detailed Explanation.",
    },
  ];

  const levels = [
    {
      badge: "Level 1",
      title: "Answer Only",
      icon: Zap,
      example: "Option B — O(n log n)",
      desc: "Zero fluff. Returns the exact answer, option name, or final value immediately.",
    },
    {
      badge: "Level 2",
      title: "One-Sentence Explanation",
      icon: AlignLeft,
      example: "Merge sort divides the array recursively in log n levels and merges in linear time.",
      desc: "Concise under-50-word justification for rapid verification.",
    },
    {
      badge: "Level 3",
      title: "Detailed Explanation",
      icon: BookOpen,
      example: "Step 1: Recurrence relation T(n) = 2T(n/2) + O(n)...",
      desc: "Complete step-by-step breakdown covering root causes, logic, and edge cases.",
    },
  ];

  const techStack = [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "Azure AI Foundry GPT-4",
    "Azure Computer Vision",
    "MongoDB",
    "Azure Blob Storage",
  ];

  return (
    <MainLayout mode="public">
      {/* HERO SECTION WITH CURVED VIOLET HORIZON & FLOATING DASHBOARD PREVIEW */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24">
        {/* Top Ambient Glow */}
        <div className="hero-ambient-top pointer-events-none absolute inset-0" />

        {/* Subtle Star Specks */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 18% 22%, #e9d5ff 100%, transparent), radial-gradient(1px 1px at 78% 18%, #c4b5fd 100%, transparent), radial-gradient(1.5px 1.5px at 34% 38%, #a78bfa 100%, transparent), radial-gradient(1px 1px at 66% 35%, #f3e8ff 100%, transparent), radial-gradient(1px 1px at 86% 42%, #ddd6fe 100%, transparent)",
          }}
        />

        {/* Hero Center Copy */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            Azure AI Foundry & Computer Vision Platform
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.12]">
            Smarter Multimodal AI
            <br />
            Workflows for{" "}
            <span className="bg-gradient-to-r from-white via-violet-200 to-purple-400 bg-clip-text text-transparent">
              Instant Answers
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300/80 sm:text-base">
            Analyze screenshots, debug complex errors, and control response depth in one
            unified workspace. Extract insights, optimize tokens, and get answers in real time.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/chat"
              className="btn-violet-gradient inline-flex items-center justify-center rounded-full px-7 py-3 text-xs font-semibold text-white sm:text-sm"
            >
              Get Started
            </Link>

            <Link
              to="/settings"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-[#0C0B14]/80 px-7 py-3 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-violet-400/50 hover:text-white sm:text-sm"
            >
              Configure APIs
            </Link>
          </div>
        </div>

        {/* CURVED GLOWING HORIZON ARC + EMBEDDED WORKSPACE PREVIEW (Matches Reference Image 1) */}
        <div className="relative mt-14 sm:mt-16">
          {/* The Sweeping Curved Horizon Rim */}
          <div className="curved-horizon-rim pointer-events-none -top-10 sm:-top-14" />

          {/* Floating Glass SaaS Workspace Preview Card */}
          <div className="relative z-10 mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
            <div className="dashboard-preview-shell overflow-hidden rounded-2xl">
              <div className="grid min-h-[260px] md:grid-cols-[220px_1fr]">
                {/* Mini Left Sidebar */}
                <div className="hidden border-r border-white/[0.07] bg-[#0B0A12]/90 p-4 md:flex md:flex-col md:justify-between">
                  <div>
                    <div className="mb-5 flex items-center gap-2 px-1">
                      <BrandLogo size="xs" />
                      <span className="text-xs font-bold text-white">VisionPulse AI</span>
                    </div>

                    <div className="space-y-1.5">
                      <Link
                        to="/chat"
                        className="btn-violet-gradient flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-white"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        AI Workspace
                      </Link>
                      <Link
                        to="/settings"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-white/5 hover:text-white"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5 text-violet-400" />
                        API Configuration
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-[11px] text-slate-400">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 mr-1.5" />
                    Azure GPT-4 Ready
                  </div>
                </div>

                {/* Mini Main Dashboard Content */}
                <div className="p-4 sm:p-6">
                  {/* Top Bar inside Preview */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                    <div className="flex w-full max-w-xs items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400">
                      <Search className="h-3.5 w-3.5 text-slate-500" />
                      <span>Search prompts, screenshots, or logs...</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-slate-400">
                        <Bell className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
                        <div className="h-5 w-5 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500" />
                        <span className="text-[11px] font-medium text-slate-200">
                          Developer Studio
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Welcome & Quick Action Pills Row (Mirrors Bottom Row of Reference Image 1) */}
                  <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="text-lg font-bold text-white sm:text-xl">
                        Welcome back to VisionPulse
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Here&apos;s your multimodal Azure GPT-4 &amp; Vision workspace today.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to="/chat"
                        className="btn-violet-gradient rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white"
                      >
                        AI Active
                      </Link>
                      <Link
                        to="/chat"
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-slate-300 hover:border-violet-400/40 hover:text-white"
                      >
                        Answer Only
                      </Link>
                      <Link
                        to="/chat"
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-slate-300 hover:border-violet-400/40 hover:text-white"
                      >
                        Detailed Mode
                      </Link>
                      <Link
                        to="/chat"
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-slate-300 hover:border-violet-400/40 hover:text-white"
                      >
                        <Upload className="h-3 w-3 text-violet-400" />
                        Upload
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Key Capabilities</h2>
          <p className="mt-2 text-sm text-slate-400">
            Engineered as one unified dark workspace from visual capture to cloud persistence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-subtle bg-[#0C0B13] p-6 transition hover:border-violet-500/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600/15 border border-violet-500/30 text-violet-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-subtle bg-[#0C0B13] p-8 sm:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">How It Works</h2>
            <p className="mt-1 text-sm text-slate-400">
              Three streamlined stages from screenshot upload to structured GPT-4 output.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.num} className="flex items-start gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white shadow-[0_0_16px_rgba(124,58,237,0.6)]">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOKEN OPTIMIZATION SECTION */}
      <section id="token-optimization" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#121020] to-[#0C0B13] p-8 lg:grid-cols-2">
          <div>
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              Token Optimization Engine
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Lower Latency &amp; Token Spend Without Losing Context
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Instead of sending bloated system prompts and unbounded outputs on every query,
              the backend enforces strict response-tier token budgets (<code>max_tokens</code>{" "}
              scoped per level) and leverages Azure Computer Vision OCR text extraction when
              configured.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-subtle bg-[#050508] p-5">
              <span className="text-xs text-slate-500">Level 1 Token Cap</span>
              <div className="mt-1 text-2xl font-bold text-violet-400">~60 Tokens</div>
              <p className="mt-1 text-xs text-slate-400">Instant answer-only extraction</p>
            </div>
            <div className="rounded-xl border border-subtle bg-[#050508] p-5">
              <span className="text-xs text-slate-500">Credential Security</span>
              <div className="mt-1 flex items-center gap-1.5 text-lg font-bold text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
                100% Server
              </div>
              <p className="mt-1 text-xs text-slate-400">Zero keys in browser storage</p>
            </div>
          </div>
        </div>
      </section>

      {/* THREE-LEVEL ANSWERING SYSTEM */}
      <section id="three-level-system" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Three-Level Answering System
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Switch granularity on the fly inside the chat composer.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {levels.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.badge}
                className="flex flex-col justify-between rounded-2xl border border-subtle bg-[#0C0B13] p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300">
                      {item.badge}
                    </span>
                    <Icon className="h-4 w-4 text-violet-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
                </div>

                <div className="mt-5 rounded-xl border border-subtle bg-[#050508] p-3 font-mono text-xs text-slate-300">
                  {item.example}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section id="tech-stack" className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-subtle bg-[#0C0B13] p-8 text-center">
          <h2 className="text-xl font-bold text-white">Enterprise Cloud Stack</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-subtle bg-[#161622] px-4 py-2 text-xs font-medium text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
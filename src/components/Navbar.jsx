import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Token Optimization", href: "#token-optimization" },
    { label: "3-Level System", href: "#three-level-system" },
    { label: "Tech Stack", href: "#tech-stack" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.05] bg-[#050508]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <BrandLogo size="sm" />
          <span className="text-base font-bold tracking-tight text-white">
            VisionPulse AI
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300/90">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Pill CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/settings"
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/40 hover:text-white"
          >
            API Config
          </Link>
          <Link
            to="/chat"
            className="btn-violet-gradient rounded-full px-5 py-2 text-xs font-semibold text-white"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0B12] px-4 py-4 md:hidden space-y-3">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm text-slate-300 hover:text-violet-400"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/settings"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full border border-white/10 py-2 text-center text-sm text-slate-200"
            >
              API Configuration
            </Link>
            <Link
              to="/chat"
              onClick={() => setMobileOpen(false)}
              className="btn-violet-gradient w-full rounded-full py-2 text-center text-sm font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  return (
    <footer className="border-t border-subtle bg-[#07070B]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <BrandLogo size="xs" />
          <span className="text-sm font-semibold text-white">VisionPulse AI</span>
          <span className="text-xs text-slate-500">
            • Azure Foundry & Computer Vision Platform
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/chat" className="hover:text-white transition">
            AI Workspace
          </Link>
          <Link to="/settings" className="hover:text-white transition">
            API Configuration
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
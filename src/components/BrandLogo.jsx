import { useId } from "react";

const SIZE_CLASSES = {
  xs: "h-7 w-7",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
};

const SHADOW_CLASSES = {
  xs: "shadow-[0_0_12px_rgba(139,92,246,0.45)]",
  sm: "shadow-[0_0_18px_rgba(168,85,247,0.5)]",
  md: "shadow-[0_0_24px_rgba(139,92,246,0.5)]",
  lg: "shadow-[0_0_32px_rgba(168,85,247,0.55)]",
};

const BrandLogo = ({ size = "sm", className = "" }) => {
  const uid = useId();
  const bgId = `vp-bg-${uid}`;
  const lensId = `vp-lens-${uid}`;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm;
  const shadowClass = SHADOW_CLASSES[size] || SHADOW_CLASSES.sm;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${sizeClass} shrink-0 rounded-xl ${shadowClass} ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#D946EF" />
        </linearGradient>
        <linearGradient id={lensId} x1="12" y1="15" x2="28" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="36" height="36" rx="10" fill={`url(#${bgId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="34.5"
        height="34.5"
        rx="9.25"
        stroke="#FFFFFF"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />

      {/* Screenshot capture / OCR viewfinder brackets */}
      <path
        d="M10 15V11.5C10 10.67 10.67 10 11.5 10H15M25 10H28.5C29.33 10 30 10.67 30 11.5V15M30 25V28.5C30 29.33 29.33 30 28.5 30H25M15 30H11.5C10.67 30 10 29.33 10 28.5V25"
        stroke="#FFFFFF"
        strokeOpacity="0.92"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Computer Vision optical lens */}
      <path
        d="M12.2 20C15 15.4 25 15.4 27.8 20C25 24.6 15 24.6 12.2 20Z"
        fill="#FFFFFF"
        fillOpacity="0.16"
        stroke={`url(#${lensId})`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* AI GPT-4 neural pulse core */}
      <path
        d="M20 16.2L21 19L23.8 20L21 21L20 23.8L19 21L16.2 20L19 19L20 16.2Z"
        fill="#FFFFFF"
      />
      <circle cx="20" cy="20" r="1.15" fill="#38BDF8" />
    </svg>
  );
};

export default BrandLogo;

import type { ReactNode } from "react";

const iconClass = "size-14 text-brand";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
      {children}
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <IconFrame>
      <rect {...stroke} x="7" y="5" width="10" height="15.5" rx="2" />
      <rect {...stroke} x="9.5" y="2.5" width="5" height="4" rx="1" />
      <path {...stroke} d="M10 11h4M10 14.25h4M10 17.5h2.5" />
    </IconFrame>
  );
}

function HeadsetIcon() {
  return (
    <IconFrame>
      <path {...stroke} d="M5.5 13.5v-1.2A6.5 6.5 0 0 1 18.5 12.3v1.2" />
      <rect {...stroke} x="3.5" y="12.25" width="3.75" height="6.5" rx="1.75" />
      <rect {...stroke} x="16.75" y="12.25" width="3.75" height="6.5" rx="1.75" />
      <path {...stroke} d="M5.5 18.5v1A2.5 2.5 0 0 0 8 22h2.25" />
    </IconFrame>
  );
}

function BriefcaseIcon() {
  return (
    <IconFrame>
      <rect {...stroke} x="3.25" y="8" width="17.5" height="12.25" rx="2" />
      <path {...stroke} d="M9 8V6.25A2.25 2.25 0 0 1 11.25 4h1.5A2.25 2.25 0 0 1 15 6.25V8" />
      <path {...stroke} d="M3.25 13.25h17.5" />
      <path {...stroke} d="M9.5 16.25 11.25 18l3.25-3.5" />
    </IconFrame>
  );
}

function ThumbsUpIcon() {
  return (
    <IconFrame>
      <path
        {...stroke}
        d="M7.25 11.25v9.5H5a1.75 1.75 0 0 1-1.75-1.75v-6A1.75 1.75 0 0 1 5 11.25h2.25Z"
      />
      <path
        {...stroke}
        d="M7.25 11.25 10.4 5.15A2 2 0 0 1 12.15 4h.2a1.8 1.8 0 0 1 1.75 2.3L13.4 11.25h5.35a1.8 1.8 0 0 1 1.75 2.2l-1 6.85A1.9 1.9 0 0 1 17.6 22H7.25"
      />
    </IconFrame>
  );
}

function WalletIcon() {
  return (
    <IconFrame>
      <rect {...stroke} x="3.25" y="7.25" width="17.5" height="12.5" rx="2" />
      <path {...stroke} d="M3.25 10.5h17.5" />
      <circle {...stroke} cx="16.25" cy="15.25" r="1.35" />
    </IconFrame>
  );
}

const icons = [
  ClipboardIcon,
  HeadsetIcon,
  BriefcaseIcon,
  ThumbsUpIcon,
  WalletIcon,
] as const;

export function ProcessStepIcon({ index }: { index: number }) {
  const Icon = icons[index] ?? WalletIcon;
  return <Icon />;
}

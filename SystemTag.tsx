import { ReactNode } from "react";

export function Tag({ children, className = "", accentColor = "#D96C06" }: { children: ReactNode; className?: string; accentColor?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-[#F4EBD0]/70 border border-[#F4EBD0]/25 px-2 py-1 ${className}`}
    >
      <span className="w-1 h-1" style={{ backgroundColor: accentColor }} />
      {children}
    </span>
  );
}

export function GridBackdrop({ size = 64, opacity = 0.05 }: { size?: number; opacity?: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(244,235,208,1) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,235,208,1) 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
        opacity,
      }}
    />
  );
}

export function Noise({ opacity = 0.06 }: { opacity?: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none mix-blend-overlay"
      style={{
        opacity,
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        backgroundSize: "180px 180px",
      }}
    />
  );
}

export function CornerFrame() {
  return (
    <>
      <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#F4EBD0]/60" />
      <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#F4EBD0]/60" />
      <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#F4EBD0]/60" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#F4EBD0]/60" />
    </>
  );
}

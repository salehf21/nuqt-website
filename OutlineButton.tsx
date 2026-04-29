import { useRef, MouseEvent, ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  to?: string;
  href?: string;
  type?: "button" | "submit";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  variant?: "default" | "accent";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

const sizes = {
  sm: "px-4 py-2 text-[0.72rem]",
  md: "px-6 py-3 text-[0.78rem]",
  lg: "px-8 py-3.5 text-[0.82rem]",
};

export default function OutlineButton({
  to,
  href,
  type = "button",
  size = "md",
  block = false,
  variant = "default",
  children,
  className = "",
  onClick,
}: Props) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  const fillColor = variant === "accent" ? "#D96C06" : "#F4EBD0";
  const textColor = "#F4EBD0";
  const hoverTextColor = "#2F2F2F";

  const onMove = (e: MouseEvent) => {
    const el = wrap.current;
    const tx = inner.current;
    if (!el || !tx) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    tx.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
  };
  const onLeave = () => {
    if (inner.current) inner.current.style.transform = "translate(0,0)";
  };

  const cls = `group relative ${block ? "flex w-full" : "inline-flex"} items-center justify-center font-mono uppercase tracking-[0.18em] ${
    sizes[size]
  } border bg-transparent rounded-none overflow-hidden transition-colors duration-150 ease-[cubic-bezier(.7,0,.3,1)] active:translate-y-[1px] ${className}`;

  const body = (
    <span
      ref={wrap}
      className="inline-flex items-center justify-center w-full"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ color: textColor }}
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-[cubic-bezier(.7,0,.3,1)]"
        style={{ backgroundColor: fillColor }}
      />
      <span
        ref={inner}
        className="relative z-10 inline-flex items-center gap-2 transition-[transform,color] duration-150 ease-out group-hover:!text-[#2F2F2F]"
        style={{ color: textColor, ['--hover-color' as any]: hoverTextColor }}
      >
        <span className="text-[0.6rem] opacity-60 group-hover:opacity-100">[+]</span>
        {children}
      </span>
    </span>
  );

  const styleProp = { borderColor: "#F4EBD0", color: textColor } as const;

  if (to) return <Link to={to} className={cls} style={styleProp}>{body}</Link>;
  if (href) return <a href={href} className={cls} style={styleProp}>{body}</a>;
  return (
    <button type={type} onClick={onClick} className={cls} style={styleProp}>
      {body}
    </button>
  );
}

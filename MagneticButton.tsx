import { useRef, MouseEvent, ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  to?: string;
  href?: string;
  variant?: "primary" | "ghost";
  children: ReactNode;
  className?: string;
};

export default function MagneticButton({ to, href, variant = "primary", children, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "inline-flex items-center justify-center font-['Manrope'] text-sm px-7 py-3.5 rounded-full transition-all duration-500 will-change-transform active:scale-[0.97]";
  const styles =
    variant === "primary"
      ? "bg-[#D96C06] text-[#F4EBD0] hover:shadow-[0_0_40px_rgba(217, 108, 6,0.5)]"
      : "border border-[#F4EBD0]/15 text-[#F4EBD0] hover:border-[#F4EBD0]/40";

  const inner = (
    <span ref={ref} className="inline-block transition-transform duration-300 ease-out">
      {children}
    </span>
  );

  const cls = `${base} ${styles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </a>
  );
}

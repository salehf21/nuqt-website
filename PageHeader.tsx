import { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { GridBackdrop, Tag, Noise } from "./SystemTag";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-4 md:px-8 overflow-hidden border-b border-[#F4EBD0]/15">
      <GridBackdrop size={80} opacity={0.07} />
      <Noise opacity={0.06} />

      {/* coordinate corner labels */}
      <div className="absolute top-24 right-4 md:right-8 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/45">
        ORIGIN · 00.00
      </div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8">
          <Reveal><Tag accentColor="#3A7D44">{eyebrow}</Tag></Reveal>
          <Reveal delay={0.05}>
            <h1
              className="font-['Futura_PT'] text-[#F4EBD0] mt-6"
              style={{
                fontSize: "clamp(2.75rem, 8vw, 7.5rem)",
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
              }}
            >
              {title}
            </h1>
          </Reveal>
        </div>
        {subtitle && (
          <div className="lg:col-span-4 relative">
            <span className="block w-12 h-px bg-[#3A7D44] mb-4" />
            <Reveal delay={0.1}>
              <p className="font-mono text-[#F4EBD0]/65 text-[0.85rem] leading-relaxed uppercase tracking-wider">
                {subtitle}
              </p>
            </Reveal>
          </div>
        )}
      </div>

      {children && <Reveal delay={0.15}><div className="relative max-w-7xl mx-auto mt-10">{children}</div></Reveal>}
    </section>
  );
}

import { useState } from "react";
import { Reveal } from "./Reveal";
import { useLanguage } from "../contexts/LanguageContext";
import { GridBackdrop, Tag } from "./SystemTag";

export default function Systems() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);

  const services = [
    { key: "s1", code: "01" },
    { key: "s2", code: "02" },
    { key: "s3", code: "03" },
    { key: "s4", code: "04" },
    { key: "s5", code: "05" },
  ];

  return (
    <section className="relative bg-[#2F2F2F] border-t border-[#F4EBD0]/15 overflow-hidden">
      <GridBackdrop size={80} opacity={0.07} />

      {/* section header strip */}
      <div className="relative border-b border-[#F4EBD0]/15 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#D96C06]" /> SECTION · 01</span>
        <span className="hidden sm:inline">// {t("systems.label")}</span>
        <span>NODES · 05</span>
      </div>

      <div className="relative px-4 md:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-8">
        {/* Left: heading block (asymmetric) */}
        <div className="lg:col-span-7 lg:col-start-1">
          <Reveal>
            <Tag>SYSTEMS / WE / SHAPE</Tag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="font-['Futura_PT'] text-[#F4EBD0] mt-6"
              style={{
                fontSize: "clamp(2.75rem, 8vw, 7rem)",
                fontWeight: 700,
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
              }}
            >
              {t("systems.title")}
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 self-end relative">
          <div className="absolute -top-4 left-0 w-12 h-px bg-[#D96C06]" />
          <Reveal delay={0.1}>
            <p className="font-mono text-[#F4EBD0]/65 text-[0.85rem] leading-relaxed uppercase tracking-wider">
              {t("systems.desc")}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Service rows — brutalist framed list */}
      <div className="relative border-t border-[#F4EBD0]/15">
        {services.map((s, i) => {
          const isActive = active === i;
          return (
            <Reveal key={s.key} delay={i * 0.04}>
              <div
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className={`group relative grid grid-cols-12 gap-4 items-center px-4 md:px-8 py-6 md:py-10 border-b border-[#F4EBD0]/10 transition-colors duration-200 ${
                  isActive ? "bg-[#2F2F2F]" : "bg-transparent"
                }`}
              >
                {/* hover fill bar */}
                <span
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#D96C06] origin-top transition-transform duration-200 ${
                    isActive ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <span className="col-span-2 md:col-span-1 font-mono text-[#D96C06] text-[0.7rem] tracking-[0.25em]">
                  N·{s.code}
                </span>
                <h3
                  className="col-span-10 md:col-span-6 font-['Futura_PT'] text-[#F4EBD0]"
                  style={{
                    fontSize: "clamp(1.5rem, 4vw, 2.6rem)",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {t(`systems.${s.key}`)}
                </h3>
                <p className="col-span-12 md:col-span-4 md:col-start-8 font-mono text-[#F4EBD0]/65 text-[0.78rem] uppercase tracking-wider leading-relaxed">
                  {t(`systems.${s.key}.desc`)}
                </p>
                <span
                  className={`absolute right-4 md:right-8 top-1/2 -translate-y-1/2 font-mono text-[0.6rem] tracking-[0.3em] transition-all duration-200 ${
                    isActive ? "text-[#F4EBD0] opacity-100 translate-x-0" : "text-[#F4EBD0]/40 opacity-0 -translate-x-2"
                  }`}
                >
                  [ →&nbsp;ACTIVE ]
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

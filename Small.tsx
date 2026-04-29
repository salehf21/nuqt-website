import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { useLanguage } from "../contexts/LanguageContext";
import { GridBackdrop, Tag } from "./SystemTag";

export default function Small() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const principles = [
    { key: "p1", coord: { x: 0.25, y: 0.3 } },
    { key: "p2", coord: { x: 0.72, y: 0.55 } },
    { key: "p3", coord: { x: 0.4, y: 0.78 } },
  ];
  const center = { x: 0.5, y: 0.5 };

  return (
    <section className="relative bg-[#2F2F2F] border-t border-[#F4EBD0]/15 overflow-hidden">
      <GridBackdrop size={60} opacity={0.06} />

      {/* section header strip */}
      <div className="relative border-b border-[#F4EBD0]/15 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#D96C06]" /> SECTION · 02</span>
        <span className="hidden sm:inline">// {t("small.label")}</span>
        <span>NODES · 03</span>
      </div>

      <div className="relative grid lg:grid-cols-2">
        {/* Left panel */}
        <div className="relative px-4 md:px-10 py-20 md:py-28 border-r border-[#F4EBD0]/15">
          <Reveal>
            <Tag>SMALL / BY / DESIGN</Tag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="font-['Futura_PT'] text-[#F4EBD0] mt-6 mb-6"
              style={{
                fontSize: "clamp(2.5rem, 7vw, 6rem)",
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              {t("small.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-[#F4EBD0]/65 text-[0.85rem] leading-relaxed uppercase tracking-wider max-w-md mb-10">
              {t("small.desc")}
            </p>
          </Reveal>

          <ul className="space-y-0 border-t border-[#F4EBD0]/10">
            {principles.map((p, i) => (
              <Reveal key={p.key} delay={0.15 + i * 0.06}>
                <li
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  tabIndex={0}
                  className={`group relative grid grid-cols-12 gap-4 items-start py-6 border-b border-[#F4EBD0]/10 transition-colors duration-200 cursor-default ${
                    active === i ? "text-[#F4EBD0]" : "text-[#F4EBD0]/65 hover:text-[#F4EBD0]"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-[#D96C06] origin-top transition-transform duration-200 ${
                      active === i ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className="col-span-2 font-mono text-[#D96C06] text-[0.7rem] tracking-[0.25em] pl-3">
                    0{i + 1}
                  </span>
                  <div className="col-span-10">
                    <div
                      className="font-['Futura_PT'] text-[#F4EBD0]"
                      style={{ fontSize: "1.2rem", fontWeight: 700, lineHeight: 1.2 }}
                    >
                      {t(`small.${p.key}.title`)}
                    </div>
                    <div className="font-mono text-[#F4EBD0]/55 text-[0.75rem] mt-1.5 uppercase tracking-wider leading-relaxed">
                      {t(`small.${p.key}.desc`)}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right: brutalist coordinate grid */}
        <div className="relative min-h-[500px] lg:min-h-0">
          <div className="sticky top-0 h-screen flex items-center justify-center p-8">
            <div className="relative w-full max-w-[520px] aspect-square border border-[#F4EBD0]/15">
              <span className="absolute -top-3 left-3 bg-[#2F2F2F] px-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
                COORD/MAP · {(active + 1).toString().padStart(2, "0")}
              </span>

              <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full">
                {/* dense grid */}
                <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                  {Array.from({ length: 21 }).map((_, i) => (
                    <line key={`gx${i}`} x1={i * 50} y1={0} x2={i * 50} y2={1000} />
                  ))}
                  {Array.from({ length: 21 }).map((_, i) => (
                    <line key={`gy${i}`} x1={0} y1={i * 50} x2={1000} y2={i * 50} />
                  ))}
                </g>
                <g stroke="rgba(255,255,255,0.18)" strokeWidth="1">
                  <line x1={center.x * 1000} y1={0} x2={center.x * 1000} y2={1000} />
                  <line x1={0} y1={center.y * 1000} x2={1000} y2={center.y * 1000} />
                </g>

                <rect x={center.x * 1000 - 6} y={center.y * 1000 - 6} width="12" height="12" fill="#D96C06" />

                {principles.map((p, i) => {
                  const isActive = active === i;
                  return (
                    <g key={`pn${i}`}>
                      <motion.line
                        x1={center.x * 1000}
                        y1={center.y * 1000}
                        x2={p.coord.x * 1000}
                        y2={p.coord.y * 1000}
                        stroke={isActive ? "#D96C06" : "rgba(255,255,255,0.18)"}
                        strokeWidth={isActive ? 1.6 : 1}
                        strokeDasharray={isActive ? "0" : "3 6"}
                      />
                      <rect
                        x={p.coord.x * 1000 - (isActive ? 8 : 5)}
                        y={p.coord.y * 1000 - (isActive ? 8 : 5)}
                        width={isActive ? 16 : 10}
                        height={isActive ? 16 : 10}
                        fill={isActive ? "#fff" : "#08080c"}
                        stroke={isActive ? "#D96C06" : "rgba(255,255,255,0.5)"}
                        strokeWidth="1.4"
                        style={{ transition: "all 200ms" }}
                      />
                      <text
                        x={p.coord.x * 1000 + 22}
                        y={p.coord.y * 1000 + 6}
                        fill={isActive ? "#fff" : "rgba(255,255,255,0.55)"}
                        fontSize="20"
                        fontFamily="ui-monospace, monospace"
                      >
                        {`0${i + 1}`}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

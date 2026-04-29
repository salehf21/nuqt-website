import { Reveal } from "../components/Reveal";
import CtaSection from "../components/CtaSection";
import PageHeader from "../components/PageHeader";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { GridBackdrop, Tag } from "../components/SystemTag";

export default function About() {
  const { t } = useLanguage();
  const beliefs = ["b1", "b2", "b3", "b4"];
  const avoids = ["a1", "a2", "a3", "a4"];

  return (
    <>
      <PageHeader
        eyebrow={t("about.page.eyebrow")}
        title={<>{t("about.page.title")}</>}
        subtitle={t("about.page.subtitle")}
      />

      {/* Intro */}
      <section className="relative border-b border-[#F4EBD0]/15 bg-[#2F2F2F] overflow-hidden">
        <GridBackdrop size={60} opacity={0.05} />
        <div className="border-b border-[#F4EBD0]/10 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
          <span><span className="w-1.5 h-1.5 bg-[#D96C06] inline-block mr-2" />01 / INTRO</span>
          <span>// FROM/POINT</span>
        </div>
        <div className="grid lg:grid-cols-12 px-4 md:px-8 py-20">
          <div className="lg:col-span-4 border-r-0 lg:border-r border-[#F4EBD0]/10 lg:pr-8 mb-10 lg:mb-0">
            <Reveal>
              <div className="relative aspect-square max-w-[260px] border border-[#F4EBD0]/15">
                <span className="absolute -top-3 left-3 bg-[#2F2F2F] px-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">POINT/0</span>
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <g stroke="rgba(255,255,255,0.1)">
                    <line x1="100" y1="0" x2="100" y2="200" />
                    <line x1="0" y1="100" x2="200" y2="100" />
                  </g>
                  <rect x="97" y="97" width="6" height="6" fill="#D96C06" />
                  <motion.circle cx="100" cy="100" r="40" fill="none" stroke="rgba(217, 108, 6,0.5)" initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} />
                  <motion.circle cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="2 6" initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} viewport={{ once: true }} />
                </svg>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-8 lg:pl-10">
            <Reveal><Tag>YOUNG / STUDIO</Tag></Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-['Futura_PT'] text-[#F4EBD0] mt-5 mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>
                {t("about.intro.title")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-mono text-[#F4EBD0]/70 text-[0.88rem] leading-relaxed uppercase tracking-wider max-w-2xl">
                {t("about.intro.body")}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Believe — brutalist 4-cell grid */}
      <section className="relative border-b border-[#F4EBD0]/15 bg-[#2F2F2F] overflow-hidden">
        <div className="border-b border-[#F4EBD0]/10 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
          <span><span className="w-1.5 h-1.5 bg-[#D96C06] inline-block mr-2" />02 / BELIEFS</span>
          <span>4 / 4</span>
        </div>
        <div className="px-4 md:px-8 pt-16 pb-6">
          <Reveal>
            <h2 className="font-['Futura_PT'] text-[#F4EBD0] mb-12" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>
              {t("about.believe.title")}
            </h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#F4EBD0]/10">
          {beliefs.map((b, i) => (
            <Reveal key={b} delay={i * 0.04}>
              <div className={`group relative p-8 md:p-10 border-[#F4EBD0]/10 ${i < 2 ? "border-b" : ""} ${i % 2 === 0 ? "md:border-r" : ""} hover:bg-[#2F2F2F] transition-colors duration-200`}>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-mono text-[#D96C06] text-[0.72rem] tracking-[0.3em]">B·0{i + 1}</span>
                  <span className="font-mono text-[#F4EBD0]/30 text-[0.62rem] tracking-[0.3em] group-hover:text-[#F4EBD0] transition-colors duration-200">[ NODE ]</span>
                </div>
                <p className="font-['Futura_PT'] text-[#F4EBD0]" style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.7rem)", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.01em" }}>
                  {t(`about.believe.${b}`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How we think — schematic path */}
      <section className="relative border-b border-[#F4EBD0]/15 bg-[#2F2F2F] overflow-hidden">
        <GridBackdrop size={60} opacity={0.05} />
        <div className="border-b border-[#F4EBD0]/10 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
          <span><span className="w-1.5 h-1.5 bg-[#D96C06] inline-block mr-2" />03 / METHOD</span>
          <span>// PATH/MOTION</span>
        </div>
        <div className="px-4 md:px-8 py-20 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-['Futura_PT'] text-[#F4EBD0]" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>
                {t("about.think.title")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-mono text-[#F4EBD0]/70 text-[0.85rem] leading-relaxed uppercase tracking-wider mt-6">
                {t("about.think.body")}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7 relative border border-[#F4EBD0]/15 p-6">
            <span className="absolute -top-3 left-3 bg-[#2F2F2F] px-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">SCHEMATIC/01</span>
            <svg viewBox="0 0 600 160" className="w-full">
              <g stroke="rgba(255,255,255,0.08)">
                {Array.from({ length: 13 }).map((_, i) => (<line key={i} x1={i * 50} y1={0} x2={i * 50} y2={160} />))}
                {Array.from({ length: 5 }).map((_, i) => (<line key={i} x1={0} y1={i * 40} x2={600} y2={i * 40} />))}
              </g>
              <motion.path
                d="M 20 120 L 160 120 L 220 60 L 360 60 L 420 120 L 580 120"
                fill="none" stroke="#D96C06" strokeWidth="1.6"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }} viewport={{ once: true }}
              />
              {[[20,120,"point"],[160,120,"flow"],[220,60,"design"],[360,60,"build"],[420,120,"ship"],[580,120,"system"]].map(([x,y,lab],i)=>(
                <g key={i}>
                  <rect x={(x as number)-4} y={(y as number)-4} width="8" height="8" fill="#fff" />
                  <text x={(x as number)+10} y={(y as number)+4} fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="ui-monospace">{lab as string}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Avoid */}
      <section className="relative border-b border-[#F4EBD0]/15 bg-[#2F2F2F] overflow-hidden">
        <div className="border-b border-[#F4EBD0]/10 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
          <span><span className="w-1.5 h-1.5 bg-[#D96C06] inline-block mr-2" />04 / EXCLUDE</span>
          <span>// NULL/SET</span>
        </div>
        <div className="px-4 md:px-8 py-16">
          <Reveal>
            <h2 className="font-['Futura_PT'] text-[#F4EBD0] mb-10" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em" }}>
              {t("about.avoid.title")}
            </h2>
          </Reveal>
          <ul className="border-t border-[#F4EBD0]/10">
            {avoids.map((a, i) => (
              <Reveal key={a} delay={i * 0.04}>
                <li className="group grid grid-cols-12 gap-4 items-center py-5 border-b border-[#F4EBD0]/10 hover:bg-[#2F2F2F] transition-colors duration-200">
                  <span className="col-span-2 md:col-span-1 font-mono text-[#F4EBD0]/40 text-[0.7rem] tracking-[0.3em]">×0{i + 1}</span>
                  <p className="col-span-10 md:col-span-11 font-mono text-[#F4EBD0]/75 text-[0.88rem] uppercase tracking-wider line-through decoration-[#D96C06]/60 group-hover:text-[#F4EBD0]">
                    {t(`about.avoid.${a}`)}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

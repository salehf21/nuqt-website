import { useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import OutlineButton from "./OutlineButton";
import { Noise } from "./SystemTag";

declare global {
  interface Window {
    UnicornStudio?: { isInitialized?: boolean; init?: () => void };
  }
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const { t } = useLanguage();

  useEffect(() => {
    if (window.UnicornStudio?.init) {
      window.UnicornStudio.init();
      return;
    }
    window.UnicornStudio = { isInitialized: false };
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.9/dist/unicornStudio.umd.js";
    script.onload = () => window.UnicornStudio?.init?.();
    document.body.appendChild(script);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden" style={{ backgroundColor: "#2F2F2F" }}>
      {/* Unicorn background */}
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0" style={{ width: "100%", height: "100%" }} data-us-project="0q1i17Bl2AzsPLwHZDJi" />
      </motion.div>

      {/* hard grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(to right, #F4EBD0 1px, transparent 1px), linear-gradient(to bottom, #F4EBD0 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }} />
      <Noise opacity={0.08} />

      {/* scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, rgba(244,235,208,0.04) 0px, rgba(244,235,208,0.04) 1px, transparent 1px, transparent 3px)",
        }} />

      {/* corner system labels */}
      <div className="absolute top-24 left-4 md:left-8 z-10 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55 flex items-center gap-2">
        <span className="w-2 h-2" style={{ backgroundColor: "#D96C06" }} />
        N · 00 / HERO
      </div>
      <div className="absolute top-24 right-4 md:right-8 z-10 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
        ORIGIN · 0,0
      </div>
      <div className="absolute bottom-24 left-4 md:left-8 z-10 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
        // STUDIO/POINT
      </div>
      <div className="absolute bottom-24 right-4 md:right-8 z-10 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
        v0.1 · 2026
      </div>

      {/* SVG identity */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-70" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <g stroke="rgba(244,235,208,0.18)" strokeWidth="1">
          <line x1="0" y1="450" x2="1600" y2="450" />
          <line x1="800" y1="0" x2="800" y2="900" />
        </g>
        <g stroke="rgba(217,108,6,0.45)" strokeWidth="1" strokeDasharray="2 8">
          <line x1="180" y1="0" x2="180" y2="900" />
          <line x1="1420" y1="0" x2="1420" y2="900" />
        </g>
        <motion.path
          d="M 120 720 Q 600 580 800 450 T 1480 180"
          fill="none" stroke="#D96C06" strokeWidth="1.4" strokeOpacity="0.7"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: "easeInOut", delay: 0.3 }}
        />
        {[{cx:180,cy:180},{cx:1420,cy:180},{cx:180,cy:720},{cx:1420,cy:720},{cx:800,cy:450}].map((p,i)=>(
          <g key={i}>
            <rect x={p.cx-3} y={p.cy-3} width="6" height="6" fill="#F4EBD0" />
            <circle cx={p.cx} cy={p.cy} r="14" fill="none" stroke="rgba(244,235,208,0.3)" />
          </g>
        ))}
      </svg>

      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(47,47,47,0.2), transparent, #2F2F2F)" }} />

      {/* Brutalist headline mark */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 min-h-screen flex flex-col px-6 md:px-12"
      >
        <div className="flex-1 flex items-end pt-40">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55 border-l-2 pl-3 ml-auto md:ml-0"
            style={{ borderLeftColor: "#D96C06" }}
          >
            [ POINT — SYSTEM — MOTION ]<br />
            <span className="text-[#F4EBD0]/30">A digital studio. Built from one mark.</span>
          </motion.div>
        </div>

        {/* CTA + scroll */}
        <div className="pb-32 md:pb-40 flex flex-col items-start md:items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.7, 0, 0.3, 1] }}
            className="flex items-center gap-4"
          >
            <span className="hidden md:block w-12 h-px bg-[#F4EBD0]/40" />
            <OutlineButton to="/contact" size="lg">{t("hero.cta")}</OutlineButton>
            <span className="hidden md:block w-12 h-px bg-[#F4EBD0]/40" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#F4EBD0]/55 font-mono text-[0.6rem] tracking-[0.4em] uppercase"
      >
        <span>{t("hero.scroll")}</span>
        <motion.span
          className="block w-px h-8 bg-[#F4EBD0]/55"
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
    </section>
  );
}

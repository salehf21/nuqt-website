import { Reveal } from "./Reveal";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const { t, language } = useLanguage();

  const principles = [
    {
      title: t("work.principle1.title"),
      desc: t("work.principle1.desc"),
    },
    {
      title: t("work.principle2.title"),
      desc: t("work.principle2.desc"),
    },
    {
      title: t("work.principle3.title"),
      desc: t("work.principle3.desc"),
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-6 bg-[#2F2F2F] overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-[#D96C06]/10 blur-[140px] pointer-events-none"
      />

      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-40 right-1/4 w-[400px] h-[400px] rounded-full bg-[#D96C06]/08 blur-[120px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative">
        <Reveal>
          <span className="text-[#D96C06] font-['Manrope'] text-sm uppercase tracking-[0.25em]">
            {t("work.label")}
          </span>
        </Reveal>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 mt-8 mb-20">
          <Reveal delay={0.1}>
            <h2
              className="font-['Futura_PT'] text-[#F4EBD0]"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              {t("work.title")}
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p
              className="font-['Manrope'] text-[#F4EBD0]/70 mt-4 lg:mt-8"
              style={{ fontSize: "1.1rem", lineHeight: 1.75 }}
            >
              {t("work.desc")}
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={0.1 + i * 0.08}>
              <motion.div
                style={{ y: y3 }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-[#2F2F2F] to-[#2F2F2F] border border-[#F4EBD0]/[0.06] hover:border-[#F4EBD0]/[0.12] transition-all duration-700 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D96C06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10">
                  <h3
                    className="font-['Futura_PT'] text-[#F4EBD0] mb-3"
                    style={{ fontSize: "1.35rem", fontWeight: 700, lineHeight: 1.2 }}
                  >
                    {p.title}
                  </h3>
                  <p className="font-['Manrope'] text-[#F4EBD0]/60 text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <motion.div
                  className="absolute -bottom-12 -right-12 w-24 h-24 rounded-full bg-[#D96C06]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ y: y3 }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pt-12 border-t border-[#F4EBD0]/[0.08]">
            <div>
              <p className="font-['Futura_PT'] text-[#F4EBD0]" style={{ fontSize: "1.75rem", fontWeight: 700, lineHeight: 1.1 }}>
                {t("work.social.title")}
              </p>
              <p className="font-['Manrope'] text-[#F4EBD0]/55 text-sm mt-2">
                {t("work.social.desc")}
              </p>
            </div>
            <div className={`flex gap-3 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <a
                href="https://linkedin.com/company/nuqt"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#F4EBD0]/15 text-[#F4EBD0]/85 hover:text-[#F4EBD0] hover:border-[#D96C06] transition-all duration-500"
              >
                <Linkedin size={16} />
                <span className="font-['Manrope'] text-sm">{t("work.social.linkedin")}</span>
                <ArrowUpRight size={14} className="text-[#F4EBD0]/40 group-hover:text-[#FFD60A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
              </a>
              <a
                href="https://www.instagram.com/nuqtstudio?igsh=emNhankwbGl6dGV1"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#F4EBD0]/15 text-[#F4EBD0]/85 hover:text-[#F4EBD0] hover:border-[#D96C06] transition-all duration-500"
              >
                <Instagram size={16} />
                <span className="font-['Manrope'] text-sm">{t("work.social.instagram")}</span>
                <ArrowUpRight size={14} className="text-[#F4EBD0]/40 group-hover:text-[#FFD60A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

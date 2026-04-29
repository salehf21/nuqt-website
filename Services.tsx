import PageHeader from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import CtaSection from "../components/CtaSection";
import { useLanguage } from "../contexts/LanguageContext";
import { GridBackdrop } from "../components/SystemTag";

const SERVICES = ["product", "uxui", "web", "brand", "motion"];

export default function Services() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t("nav.services")}
        title={<>{t("services.page.title")}</>}
        subtitle={t("services.page.subtitle")}
      />

      <section className="relative bg-[#2F2F2F] border-b border-[#F4EBD0]/15 overflow-hidden">
        <GridBackdrop size={80} opacity={0.06} />
        <div className="border-b border-[#F4EBD0]/15 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
          <span><span className="w-1.5 h-1.5 bg-[#3A7D44] inline-block mr-2" />SERVICES / 05 NODES</span>
          <span className="hidden sm:inline">// SYSTEM/MAP</span>
          <span>2026</span>
        </div>

        <div className="relative">
          {SERVICES.map((s, i) => (
            <Reveal key={s} delay={(i % 3) * 0.04}>
              <article className="group relative grid grid-cols-12 gap-0 border-b border-[#F4EBD0]/15 hover:bg-[#2F2F2F] transition-colors duration-200">
                {/* number column */}
                <div className="col-span-12 md:col-span-2 border-b md:border-b-0 md:border-r border-[#F4EBD0]/15 p-6 md:p-8 flex md:block items-center justify-between">
                  <span className="font-mono text-[#3A7D44] text-[0.72rem] tracking-[0.3em]">N · 0{i + 1}</span>
                  <span className="font-mono text-[#F4EBD0]/35 text-[0.62rem] tracking-[0.3em] mt-0 md:mt-12 block">[ NODE/{i + 1} ]</span>
                </div>

                {/* title column */}
                <div className="col-span-12 md:col-span-5 border-b md:border-b-0 md:border-r border-[#F4EBD0]/15 p-6 md:p-10 flex flex-col justify-between gap-6">
                  <h3 className="font-['Futura_PT'] text-[#F4EBD0]" style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)", fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.03em" }}>
                    {t(`svc.${s}.title`)}
                  </h3>
                  <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#F4EBD0]/45 group-hover:text-[#F4EBD0] transition-colors duration-200">
                    <span className="w-6 h-px bg-white/30 group-hover:bg-[#3A7D44]" />
                    SCROLL ↓
                  </span>
                </div>

                {/* details */}
                <div className="col-span-12 md:col-span-5 grid grid-rows-3">
                  {(["do", "get", "why"] as const).map((k, ki) => (
                    <div key={k} className={`p-5 md:p-7 ${ki < 2 ? "border-b border-[#F4EBD0]/15" : ""}`}>
                      <p className="font-mono text-[#F4EBD0]/40 text-[0.6rem] uppercase tracking-[0.3em] mb-2">
                        // {t(`services.page.sec.${k}`)}
                      </p>
                      <p className="font-mono text-[#F4EBD0]/85 text-[0.82rem] uppercase tracking-wider leading-relaxed">
                        {t(`svc.${s}.${k}`)}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}

import { Reveal } from "./Reveal";
import OutlineButton from "./OutlineButton";
import { useLanguage } from "../contexts/LanguageContext";
import { GridBackdrop, Tag, CornerFrame } from "./SystemTag";

export default function CtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#2F2F2F] border-t border-[#F4EBD0]/15 overflow-hidden">
      <GridBackdrop size={80} opacity={0.06} />

      <div className="border-b border-[#F4EBD0]/15 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#D96C06]" /> SECTION · 03</span>
        <span className="hidden sm:inline">// CONTACT/INIT</span>
        <span>READY</span>
      </div>

      <div className="relative px-4 md:px-8 py-24 md:py-32">
        <div className="relative max-w-5xl mx-auto border border-[#F4EBD0]/15 p-8 md:p-14">
          <CornerFrame />

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Tag>POINT / ZERO</Tag>
              </Reveal>
              <Reveal delay={0.05}>
                <h2
                  className="font-['Futura_PT'] text-[#F4EBD0] mt-5"
                  style={{
                    fontSize: "clamp(2.25rem, 6.5vw, 5.5rem)",
                    fontWeight: 700,
                    lineHeight: 0.95,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {t("cta.title")}
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#F4EBD0]/15 lg:pl-8">
              <Reveal delay={0.1}>
                <p className="font-mono text-[#F4EBD0]/65 text-[0.85rem] leading-relaxed uppercase tracking-wider mb-8">
                  {t("cta.subtitle")}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <OutlineButton to="/contact" size="lg">{t("hero.cta")}</OutlineButton>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

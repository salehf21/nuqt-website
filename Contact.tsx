import PageHeader from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import OutlineButton from "../components/OutlineButton";
import { GridBackdrop, CornerFrame } from "../components/SystemTag";
import { useState } from "react";

function Field({
  label,
  name,
  code,
  type = "text",
  required = true,
  textarea = false,
}: {
  label: string;
  name: string;
  code: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(false);
  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2 font-mono text-[0.62rem] uppercase tracking-[0.3em]">
        <label className="text-[#F4EBD0]/55 flex items-center gap-2">
          <span className={`w-1.5 h-1.5 transition-colors duration-200 ${focused ? "bg-[#D96C06]" : filled ? "bg-[#3A7D44]" : "bg-[#F4EBD0]/20"}`} />
          {label}
        </label>
        <span className="text-[#F4EBD0]/30">{code}</span>
      </div>
      <div
        className={`relative border bg-[#2F2F2F] transition-colors duration-200 ${
          focused ? "border-[#D96C06]" : "border-[#F4EBD0]/20"
        }`}
      >
        {textarea ? (
          <textarea
            name={name}
            required={required}
            onFocus={() => setFocused(true)}
            onBlur={(e) => { setFocused(false); setFilled(!!e.target.value); }}
            className="w-full px-4 py-3.5 bg-transparent text-[#F4EBD0] outline-none font-mono text-[0.85rem] h-40 resize-none uppercase tracking-wider"
          />
        ) : (
          <input
            name={name}
            type={type}
            required={required}
            onFocus={() => setFocused(true)}
            onBlur={(e) => { setFocused(false); setFilled(!!e.target.value); }}
            className="w-full px-4 py-3.5 bg-transparent text-[#F4EBD0] outline-none font-mono text-[0.85rem] uppercase tracking-wider"
          />
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t("nav.contact")}
        title={<>{t("contact.title")}</>}
        subtitle={t("contact.subtitle")}
      />

      <section className="relative bg-[#2F2F2F] border-b border-[#F4EBD0]/15 overflow-hidden">
        <GridBackdrop size={60} opacity={0.05} />

        <div className="border-b border-[#F4EBD0]/15 px-4 md:px-8 py-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55">
          <span><span className="w-1.5 h-1.5 bg-[#3A7D44] inline-block mr-2" />CHANNEL / OPEN</span>
          <span>// FORM/INIT</span>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Info column */}
          <div className="lg:col-span-5 lg:border-r border-[#F4EBD0]/15 p-6 md:p-10">
            <Reveal>
              <h2 className="font-['Futura_PT'] text-[#F4EBD0] mb-10" style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.02em" }}>
                Direct lines.
              </h2>
            </Reveal>

            <div className="space-y-0 border-t border-[#F4EBD0]/10">
              {[
                { label: t("contact.info.email"), icon: Mail, value: "hello@nuqtstudio.com", href: "mailto:hello@nuqtstudio.com", code: "01" },
                { label: t("contact.info.phone"), icon: Phone, value: "+962 7 8888 0154", href: "tel:+962788880154", code: "02" },
                { label: t("contact.info.location"), icon: MapPin, value: t("contact.info.locationValue"), code: "03" },
              ].map((item, i) => {
                const Icon = item.icon;
                const inner = (
                  <div className="grid grid-cols-12 gap-3 items-center py-5 border-b border-[#F4EBD0]/10 group">
                    <span className="col-span-2 md:col-span-1 font-mono text-[#3A7D44] text-[0.7rem] tracking-[0.3em]">{item.code}</span>
                    <p className="col-span-3 font-mono text-[#F4EBD0]/45 text-[0.62rem] uppercase tracking-[0.3em]">// {item.label}</p>
                    <div className="col-span-7 md:col-span-8 flex items-center gap-3 text-[#F4EBD0] group-hover:text-[#FFD60A] transition-colors duration-200">
                      <Icon size={14} />
                      <span className="font-mono text-[0.88rem] uppercase tracking-wider">{item.value}</span>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={i} href={item.href} className="block">{inner}</a>
                ) : (
                  <div key={i}>{inner}</div>
                );
              })}
              <div className="grid grid-cols-12 gap-3 items-center py-5 border-b border-[#F4EBD0]/10">
                <span className="col-span-2 md:col-span-1 font-mono text-[#3A7D44] text-[0.7rem] tracking-[0.3em]">04</span>
                <p className="col-span-3 font-mono text-[#F4EBD0]/45 text-[0.62rem] uppercase tracking-[0.3em]">// {t("contact.info.elsewhere")}</p>
                <div className="col-span-7 md:col-span-8 flex gap-2">
                  <a href="https://linkedin.com/company/nuqt" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 border border-[#F4EBD0]/20 flex items-center justify-center text-[#F4EBD0]/80 hover:text-[#2F2F2F] hover:bg-[#F4EBD0] hover:border-[#F4EBD0] transition-all duration-200">
                    <Linkedin size={14} />
                  </a>
                  <a href="https://www.instagram.com/nuqtstudio?igsh=emNhankwbGl6dGV1" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 border border-[#F4EBD0]/20 flex items-center justify-center text-[#F4EBD0]/80 hover:text-[#2F2F2F] hover:bg-[#F4EBD0] hover:border-[#F4EBD0] transition-all duration-200">
                    <Instagram size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 p-6 md:p-10">
            <Reveal delay={0.1}>
              <form
                action="https://usebasin.com/f/bd2275fe47e9"
                method="POST"
                className="relative border border-[#F4EBD0]/20 p-6 md:p-10 bg-[#2F2F2F]"
              >
                <CornerFrame />

                <div className="flex items-center justify-between mb-8 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/55 border-b border-[#F4EBD0]/10 pb-4">
                  <span><span className="w-1.5 h-1.5 bg-[#3A7D44] inline-block mr-2" />FORM / N·01</span>
                  <span>// READY</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <Field label={t("contact.form.firstname")} name="firstname" code="A·01" />
                  <Field label={t("contact.form.lastname")} name="lastname" code="A·02" />
                </div>
                <div className="space-y-5">
                  <Field label={t("contact.form.email")} name="email" type="email" code="B·01" />
                  <Field label={t("contact.form.subject")} name="subject" code="C·01" />
                  <Field label={t("contact.form.message")} name="message" code="D·01" textarea />
                </div>

                <div className="pt-8 mt-8 border-t border-[#F4EBD0]/10 flex items-center justify-between flex-wrap gap-4">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#F4EBD0]/45">
                    [ FIELDS · 5 / 5 ]
                  </span>
                  <OutlineButton type="submit" size="lg">
                    {t("contact.form.submit")}
                  </OutlineButton>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

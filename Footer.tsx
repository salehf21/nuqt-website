import { Link } from "react-router";
import { Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const LOGO_URL = "https://res.cloudinary.com/dscd58mrb/image/upload/v1776285802/nuqt_g1j13l.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-[#F4EBD0]/15 bg-[#2F2F2F]">
      {/* system bar */}
      <div className="flex items-center justify-between px-4 md:px-8 py-2 border-b border-[#F4EBD0]/10 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/45">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#D96C06]" />
          END-OF-FILE
        </span>
        <span className="hidden sm:inline">// FOOTER · 04</span>
        <span>{currentYear}</span>
      </div>

      <div className="px-4 md:px-8 py-14 grid md:grid-cols-12 gap-10 border-b border-[#F4EBD0]/10">
        <div className="md:col-span-5">
          <Link to="/" className="inline-block hover:opacity-80 transition-opacity duration-200">
            <img src={LOGO_URL} alt="Nuqt Studio" className="h-9 w-auto" draggable={false} />
          </Link>
          <p className="font-mono text-[0.78rem] text-[#F4EBD0]/55 mt-6 max-w-sm leading-relaxed uppercase tracking-wider">
            {t("footer.tagline")}
          </p>
          <div className="flex gap-2 mt-8">
            <a
              href="https://linkedin.com/company/nuqt"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 border border-[#F4EBD0]/20 flex items-center justify-center text-[#F4EBD0]/70 hover:text-[#2F2F2F] hover:bg-[#F4EBD0] hover:border-[#F4EBD0] transition-all duration-200"
            >
              <Linkedin size={14} />
            </a>
            <a
              href="https://www.instagram.com/nuqtstudio?igsh=emNhankwbGl6dGV1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 border border-[#F4EBD0]/20 flex items-center justify-center text-[#F4EBD0]/70 hover:text-[#2F2F2F] hover:bg-[#F4EBD0] hover:border-[#F4EBD0] transition-all duration-200"
            >
              <Instagram size={14} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3 border-l border-[#F4EBD0]/8 pl-6">
          <h4 className="font-mono text-[#F4EBD0]/40 text-[0.65rem] uppercase tracking-[0.3em] mb-5">
            // {t("footer.nav")}
          </h4>
          <ul className="space-y-2.5">
            {[
              { to: "/", label: t("nav.home"), code: "00" },
              { to: "/about", label: t("nav.about"), code: "01" },
              { to: "/services", label: t("nav.services"), code: "02" },
              { to: "/contact", label: t("nav.contact"), code: "03" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="group flex items-center justify-between font-mono text-[0.78rem] uppercase tracking-wider text-[#F4EBD0]/75 hover:text-[#F4EBD0]">
                  <span>{l.label}</span>
                  <span className="text-[#D96C06] text-[0.65rem]">{l.code}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 border-l border-[#F4EBD0]/8 pl-6">
          <h4 className="font-mono text-[#F4EBD0]/40 text-[0.65rem] uppercase tracking-[0.3em] mb-5">
            // {t("footer.connect")}
          </h4>
          <ul className="space-y-2.5 font-mono text-[0.78rem] uppercase tracking-wider">
            <li>
              <a href="mailto:hello@nuqtstudio.com" className="text-[#F4EBD0]/75 hover:text-[#F4EBD0]">hello@nuqtstudio.com</a>
            </li>
            <li>
              <a href="tel:+962788880154" className="text-[#F4EBD0]/75 hover:text-[#F4EBD0]">+962 7 8888 0154</a>
            </li>
            <li className="text-[#F4EBD0]/55">AMMAN · JO</li>
          </ul>
        </div>
      </div>

      <div className="px-4 md:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#F4EBD0]/40">
        <p>© {currentYear} NUQT STUDIO · {t("footer.rights")}</p>
        <p>BUILT IN AMMAN · LAT 31.95</p>
      </div>
    </footer>
  );
}

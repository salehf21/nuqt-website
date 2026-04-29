import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import OutlineButton from "./OutlineButton";

const LOGO_URL = "https://res.cloudinary.com/dscd58mrb/image/upload/v1776285802/nuqt_g1j13l.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  const links = [
    { to: "/", label: t("nav.home"), end: true, code: "00" },
    { to: "/about", label: t("nav.about"), code: "01" },
    { to: "/services", label: t("nav.services"), code: "02" },
    { to: "/contact", label: t("nav.contact"), code: "03" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <motion.div
        initial={false}
        animate={{
          width: scrolled ? "min(96%, 72rem)" : "100%",
          marginTop: scrolled ? 14 : 0,
          scale: scrolled ? 0.99 : 1,
        }}
        transition={{ duration: 0.45, ease: [0.7, 0, 0.3, 1] }}
        style={{ originX: 0.5, originY: 0 }}
        className="pointer-events-auto mx-auto"
      >
        <motion.div
          initial={false}
          animate={{
            backgroundColor: scrolled ? "rgba(47,47,47,0.96)" : "rgba(47,47,47,0)",
            borderColor: scrolled ? "rgba(244,235,208,0.18)" : "rgba(244,235,208,0)",
          }}
          transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
          className="border w-full"
          style={{ borderBottomColor: "rgba(244,235,208,0.1)" }}
        >
          {/* top system bar */}
          <div className="flex items-center justify-between px-4 md:px-6 py-1.5 border-b font-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#F4EBD0]/45" style={{ borderBottomColor: "rgba(244,235,208,0.1)" }}>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 inline-block" style={{ backgroundColor: "#D96C06" }} />
              NUQT/SYS · v0.1
            </span>
            <span className="hidden sm:inline">AMMAN · 31.95° N · 35.93° E</span>
            <span>{language.toUpperCase()}</span>
          </div>

          <motion.div
            initial={false}
            animate={{
              paddingTop: scrolled ? 8 : 14,
              paddingBottom: scrolled ? 8 : 14,
            }}
            transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
            className="flex items-center justify-between gap-6 px-4 md:px-6"
          >
            <Link to="/" className="flex items-center transition-opacity duration-200 hover:opacity-80">
              <motion.img
                src={LOGO_URL}
                alt="Nuqt Studio"
                initial={false}
                animate={{ height: scrolled ? 26 : 36 }}
                transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
                style={{ width: "auto", imageRendering: "auto" }}
                draggable={false}
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `group relative px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] transition-colors duration-200 ${
                      isActive ? "text-[#D96C06]" : "text-[#F4EBD0]/55 hover:text-[#FFD60A]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="text-[0.55rem] mr-1.5" style={{ color: "#D96C06" }}>{l.code}</span>
                      {l.label}
                      <span
                        className={`absolute left-2 right-2 bottom-1 h-px origin-left transition-transform duration-200 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                        style={{ backgroundColor: isActive ? "#D96C06" : "#FFD60A" }}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={toggleLanguage}
                className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#F4EBD0]/70 hover:text-[#F4EBD0] border border-[#F4EBD0]/20 hover:border-[#F4EBD0] px-2.5 py-1.5 transition-all duration-200"
                aria-label="Toggle language"
              >
                <span className={language === "en" ? "text-[#F4EBD0]" : "text-[#F4EBD0]/40"}>EN</span>
                <span className="text-[#F4EBD0]/25 mx-1">/</span>
                <span className={language === "ar" ? "text-[#F4EBD0]" : "text-[#F4EBD0]/40"}>AR</span>
              </button>
              <OutlineButton to="/contact" size="sm">
                {t("header.cta")}
              </OutlineButton>
            </div>

            <button
              aria-label="Toggle menu"
              className="lg:hidden text-[#F4EBD0] p-2 border border-[#F4EBD0]/20 hover:border-[#F4EBD0]"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.7, 0, 0.3, 1] }}
            className="pointer-events-auto lg:hidden mx-3 mt-2 border border-[#F4EBD0]/15 p-5 flex flex-col gap-1"
            style={{ backgroundColor: "#2F2F2F" }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.25 }}
              >
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between border-b border-[#F4EBD0]/10 py-3 font-['Futura_PT'] text-2xl ${
                      isActive ? "text-[#D96C06]" : "text-[#F4EBD0]/55"
                    }`
                  }
                  style={{ fontWeight: 700 }}
                >
                  <span>{l.label}</span>
                  <span className="font-mono text-[0.7rem]" style={{ color: "#D96C06" }}>{l.code}</span>
                </NavLink>
              </motion.div>
            ))}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={toggleLanguage}
                className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-[#F4EBD0]/70 border border-[#F4EBD0]/20 px-2.5 py-1.5"
              >
                <span className={language === "en" ? "text-[#F4EBD0]" : "text-[#F4EBD0]/40"}>EN</span>
                <span className="text-[#F4EBD0]/25 mx-1">/</span>
                <span className={language === "ar" ? "text-[#F4EBD0]" : "text-[#F4EBD0]/40"}>AR</span>
              </button>
              <OutlineButton to="/contact" size="sm">{t("header.cta")}</OutlineButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

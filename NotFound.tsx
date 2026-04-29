import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <span className="text-[#D96C06] font-['Manrope'] text-sm uppercase tracking-[0.25em] mb-6">404</span>
      <h1 className="font-['Futura_PT'] text-[#F4EBD0] max-w-2xl" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 700, lineHeight: 1.05 }}>
        This page doesn't exist <span className="text-[#F4EBD0]/40">— yet.</span>
      </h1>
      <p className="font-['Manrope'] text-[#F4EBD0]/60 mt-6 max-w-md">
        The link may be old or the page moved. Head back to the studio.
      </p>
      <Link to="/" className="mt-10 inline-flex items-center font-['Manrope'] text-sm bg-[#D96C06] hover:bg-[#8C1C13] text-[#F4EBD0] px-7 py-3.5 rounded-full transition-all duration-500 hover:shadow-[0_0_40px_rgba(217, 108, 6,0.5)]">
        Back to home
      </Link>
    </section>
  );
}

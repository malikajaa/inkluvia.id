import { ArrowRight, LogIn, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Footer } from "../components/common/Footer";

export function PublicLayout({ children, onNavigate, onShowAuth }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const goHome = () => {
    setMobileOpen(false);
    onNavigate("landing");
  };

  return (
    <div className="app-shell flex min-h-screen flex-col text-navy-950">
      <SkipLink />
      <header className="sticky top-0 z-40 border-b border-softBlue-100 bg-white/92 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <BrandButton onClick={goHome} />

          <div className="hidden items-center gap-3 md:flex">
            <button type="button" onClick={goHome} className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-softBlue-50">
              Beranda
            </button>
            <button type="button" onClick={() => onNavigate("mitra")} className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-softBlue-50">
              Mitra
            </button>
            <button
              type="button"
              onClick={() => onShowAuth("login")}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-softBlue-200 bg-white px-4 text-sm font-bold text-navy-950 hover:bg-softBlue-50"
            >
              <LogIn size={18} aria-hidden="true" />
              Masuk
            </button>
            <button
              type="button"
              onClick={() => onShowAuth("register")}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800"
            >
              Daftar
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md border border-softBlue-200 bg-white text-navy-950 md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>

        {mobileOpen ? (
          <div className="border-t border-softBlue-100 bg-white px-4 py-4 md:hidden">
            <div className="mx-auto grid max-w-7xl gap-3">
              <button type="button" onClick={goHome} className="rounded-md px-3 py-3 text-left font-semibold text-slate-700">
                Beranda
              </button>
              <button type="button" onClick={() => { setMobileOpen(false); onNavigate("mitra"); }} className="rounded-md px-3 py-3 text-left font-semibold text-slate-700">
                Mitra
              </button>
              <button
                type="button"
                onClick={() => onShowAuth("login")}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-4 font-bold text-navy-950"
              >
                <LogIn size={18} aria-hidden="true" />
                Masuk
              </button>
              <button
                type="button"
                onClick={() => onShowAuth("register")}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-4 font-bold text-white"
              >
                Daftar
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </header>
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-950 focus:px-4 focus:py-3 focus:font-bold focus:text-white"
    >
      Lewati ke konten utama
    </a>
  );
}

function BrandButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-3 rounded-md text-left" aria-label="Inkluvia.id">
      <span className="grid h-10 w-10 place-items-center rounded-md bg-navy-950 text-white">
        <Sparkles size={20} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-lg font-bold leading-tight">Inkluvia.id</span>
        <span className="block text-xs font-medium text-slate-500">Inclusive Career Platform</span>
      </span>
    </button>
  );
}


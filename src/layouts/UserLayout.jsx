import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Footer } from "../components/common/Footer";

export function UserLayout({ children, activeView, onNavigate, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    ["Beranda", "beranda"],
    ["Cari Kerja", "smart-match"],
    ["Interview", "interview"],
    ["Pelatihan", "training"],
    ["Komunitas", "community"],
    ["Karier", "career-dashboard"],
    ["Profil", "profile"],
  ];

  return (
    <div className="app-shell flex min-h-screen flex-col text-navy-950">
      <SkipLink />
      <header className="sticky top-0 z-40 border-b border-softBlue-100 bg-white/92 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <BrandButton onClick={() => onNavigate("beranda")} />
          <div className="hidden items-center gap-3 xl:flex">
            {navItems.map(([label, view]) => (
              <NavButton key={view} label={label} view={view} activeView={activeView} onNavigate={onNavigate} />
            ))}
            <button type="button" onClick={() => onNavigate("subscription")} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-softBlue-100 to-softBlue-200 px-4 py-2 text-sm font-bold text-navy-950 hover:from-softBlue-200 hover:to-softBlue-300 transition-colors">
              <Sparkles size={16} className="text-softBlue-700" />
              Upgrade Pro
            </button>
            <button type="button" onClick={onLogout} className="rounded-md border border-softBlue-200 bg-white px-4 py-2 text-sm font-bold text-navy-950 hover:bg-softBlue-50">
              Keluar
            </button>
          </div>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md border border-softBlue-200 bg-white text-navy-950 xl:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Tutup menu user" : "Buka menu user"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>
        {mobileOpen ? (
          <MobileNav navItems={navItems} activeView={activeView} onNavigate={onNavigate} onClose={() => setMobileOpen(false)} onLogout={onLogout} />
        ) : null}
      </header>
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function SkipLink() {
  return (
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-950 focus:px-4 focus:py-3 focus:font-bold focus:text-white">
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
        <span className="block text-xs font-medium text-slate-500">Career Platform</span>
      </span>
    </button>
  );
}

function NavButton({ label, view, activeView, onNavigate }) {
  const active = activeView === view;
  return (
    <button
      type="button"
      onClick={() => onNavigate(view)}
      className={`rounded-md px-3 py-2 text-sm font-semibold ${active ? "bg-softBlue-50 text-navy-950" : "text-slate-700 hover:bg-softBlue-50 hover:text-navy-950"}`}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </button>
  );
}

function MobileNav({ navItems, activeView, onNavigate, onClose, onLogout }) {
  return (
    <div className="grid gap-2 border-t border-softBlue-100 bg-white px-4 py-4">
      {navItems.map(([label, view]) => {
        const active = activeView === view;
        return (
          <button
            key={view}
            type="button"
            onClick={() => {
              onClose();
              onNavigate(view);
            }}
            className={`rounded-md px-3 py-3 text-left font-semibold ${active ? "bg-softBlue-50 text-navy-950" : "text-slate-700"}`}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </button>
        );
      })}
      <button type="button" onClick={() => { onClose(); onNavigate("subscription"); }} className="mt-2 flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-softBlue-100 to-softBlue-200 px-4 py-3 font-bold text-navy-950 hover:from-softBlue-200 hover:to-softBlue-300">
        <Sparkles size={18} className="text-softBlue-700" />
        Upgrade Pro
      </button>
      <button type="button" onClick={onLogout} className="mt-2 rounded-md border border-softBlue-200 bg-white px-4 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
        Keluar
      </button>
    </div>
  );
}

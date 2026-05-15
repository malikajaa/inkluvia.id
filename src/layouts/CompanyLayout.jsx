import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Footer } from "../components/common/Footer";

export function CompanyLayout({ children, activeView, companyProfile, onNavigate, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    ["Dashboard", "company-dashboard"],
    ["Profil Perusahaan", "company-profile"],
    ["Posting Lowongan", "post-job"],
    ["Candidate List", "candidate-list"],
    ["Recruitment", "recruitment"],
    ["Company Setup", "company-onboarding"],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-navy-950">
      <SkipLink />
      <div className="lg:grid lg:min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r border-softBlue-100 bg-navy-950 p-6 text-white lg:block">
          <BrandBlock />
          <div className="mt-8 rounded-md border border-white/15 bg-white/10 p-4">
            <p className="text-sm font-bold text-softBlue-200">Company Panel</p>
            <p className="mt-2 text-lg font-bold">{companyProfile.companyName}</p>
            <p className="mt-1 text-sm text-softBlue-100">{companyProfile.industry}</p>
          </div>
          <div className="mt-8 grid gap-2">
            {navItems.map(([label, view]) => (
              <button
                key={view}
                type="button"
                onClick={() => onNavigate(view)}
                className={`rounded-md px-4 py-3 text-left font-bold ${activeView === view ? "bg-softBlue-300 text-navy-950" : "text-softBlue-100 hover:bg-white/10"}`}
                aria-current={activeView === view ? "page" : undefined}
              >
                {label}
              </button>
            ))}
          </div>
          <button type="button" onClick={onLogout} className="mt-8 w-full rounded-md border border-white/20 px-4 py-3 font-bold text-white hover:bg-white/10">
            Keluar
          </button>
        </aside>

        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-40 border-b border-softBlue-100 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:hidden">
            <div className="flex items-center justify-between">
              <BrandButton onClick={() => onNavigate("company-dashboard")} />
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-md border border-softBlue-200 bg-white text-navy-950"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? "Tutup menu company" : "Buka menu company"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
            {mobileOpen ? <MobileNav navItems={navItems} activeView={activeView} onNavigate={onNavigate} onClose={() => setMobileOpen(false)} onLogout={onLogout} /> : null}
          </header>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </div>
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

function BrandBlock() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-md bg-softBlue-300 text-navy-950">
        <Sparkles size={20} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-lg font-bold leading-tight">Inkluvia.id</span>
        <span className="block text-xs font-medium text-softBlue-100">Company Admin</span>
      </span>
    </div>
  );
}

function BrandButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-3 rounded-md text-left" aria-label="Inkluvia.id Company Panel">
      <span className="grid h-10 w-10 place-items-center rounded-md bg-navy-950 text-white">
        <Sparkles size={20} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-lg font-bold leading-tight">Inkluvia.id</span>
        <span className="block text-xs font-medium text-slate-500">Company Admin</span>
      </span>
    </button>
  );
}

function MobileNav({ navItems, activeView, onNavigate, onClose, onLogout }) {
  return (
    <div className="mt-4 grid gap-2 border-t border-softBlue-100 bg-white py-4">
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
      <button type="button" onClick={onLogout} className="rounded-md border border-softBlue-200 bg-white px-4 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
        Keluar
      </button>
    </div>
  );
}

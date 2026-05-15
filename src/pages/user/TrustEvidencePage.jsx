import { Award, BadgeCheck, FileText, Plus, ShieldCheck, Star, Trash2, Upload } from "lucide-react";
import { useState } from "react";

const badgeRules = [
  { id: "badge-ui", label: "UI Designer", skill: "Desain UI", icon: Star, color: "bg-softBlue-100 text-softBlue-700 border-softBlue-200" },
  { id: "badge-admin", label: "Admin Profesional", skill: "Administrasi", icon: BadgeCheck, color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { id: "badge-cs", label: "Customer Champion", skill: "Customer Service", icon: Award, color: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "badge-data", label: "Data Expert", skill: "Data Entry", icon: ShieldCheck, color: "bg-violet-50 text-violet-700 border-violet-200" },
  { id: "badge-copy", label: "Content Creator", skill: "Copywriting", icon: FileText, color: "bg-rose-50 text-rose-700 border-rose-200" },
];

export function TrustEvidencePage({ profile, assessmentResult, onNavigate }) {
  const [portfolios, setPortfolios] = useState([
    { id: 1, title: "Portofolio UI Mobile App", type: "Portofolio", date: "Apr 2026" },
  ]);
  const [certificates, setCertificates] = useState([
    { id: 1, title: "Sertifikat Accessibility Dasar", issuer: "Inkluvia Academy", date: "Mar 2026" },
  ]);
  const [newPortfolio, setNewPortfolio] = useState("");
  const [newCert, setNewCert] = useState({ title: "", issuer: "" });
  const [addingPort, setAddingPort] = useState(false);
  const [addingCert, setAddingCert] = useState(false);

  const earnedBadges = badgeRules.filter((b) => profile.skills.includes(b.skill));

  const addPortfolio = () => {
    if (!newPortfolio.trim()) return;
    setPortfolios((prev) => [...prev, { id: Date.now(), title: newPortfolio, type: "Portofolio", date: "Mei 2026" }]);
    setNewPortfolio("");
    setAddingPort(false);
  };

  const addCertificate = () => {
    if (!newCert.title.trim()) return;
    setCertificates((prev) => [...prev, { id: Date.now(), title: newCert.title, issuer: newCert.issuer || "Lembaga Eksternal", date: "Mei 2026" }]);
    setNewCert({ title: "", issuer: "" });
    setAddingCert(false);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-softBlue-500">Kredibilitas Profil</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Trust Evidence</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Portofolio, sertifikat, dan skill badge yang memperkuat profil Anda di mata perusahaan. Semakin lengkap, semakin tinggi Trust Score.
        </p>
      </div>

      {/* Trust Score */}
      <div className="mb-8 rounded-xl border-2 border-softBlue-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-navy-950">Trust Score Anda</h2>
            <p className="mt-1 text-sm text-slate-600">
              Dihitung dari assessment score, portofolio, sertifikat, dan skill yang dimiliki.
            </p>
          </div>
          <div className="min-w-[130px] rounded-xl bg-navy-950 p-5 text-center text-white">
            <p className="text-sm font-bold text-softBlue-200">Trust Score</p>
            <p className="mt-1 text-4xl font-extrabold">{assessmentResult.trustSeed}</p>
            <p className="mt-1 text-xs text-softBlue-300">dari 100</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex justify-between text-sm font-semibold text-slate-600 mb-2">
            <span>Progress Trust Evidence</span>
            <span>{assessmentResult.trustSeed}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-navy-950 transition-all duration-500"
              style={{ width: `${assessmentResult.trustSeed}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Tambahkan lebih banyak portofolio dan sertifikat untuk meningkatkan Trust Score Anda.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col gap-6">
          {/* Portofolio */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5 border-b border-softBlue-100 pb-4">
              <div className="flex items-center gap-3">
                <Upload className="text-softBlue-600" size={22} aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy-950">Portofolio</h2>
              </div>
              <button
                type="button"
                onClick={() => setAddingPort(true)}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800"
              >
                <Plus size={14} /> Tambah
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {portfolios.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-softBlue-100 bg-softBlue-50 p-4">
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-softBlue-600 shrink-0" />
                    <div>
                      <p className="font-bold text-navy-950 text-sm">{p.title}</p>
                      <p className="text-xs text-slate-500">{p.type} · {p.date}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPortfolios((prev) => prev.filter((x) => x.id !== p.id))}
                    className="text-slate-400 hover:text-rose-500 transition"
                    aria-label="Hapus portofolio"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {addingPort && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    placeholder="Nama portofolio..."
                    value={newPortfolio}
                    onChange={(e) => setNewPortfolio(e.target.value)}
                    className="flex-1 rounded-lg border border-softBlue-200 px-3 py-2 text-sm outline-none focus:border-softBlue-500"
                    autoFocus
                  />
                  <button type="button" onClick={addPortfolio} className="rounded-lg bg-navy-950 px-4 py-2 text-sm font-bold text-white hover:bg-navy-800">
                    Simpan
                  </button>
                  <button type="button" onClick={() => setAddingPort(false)} className="rounded-lg border border-softBlue-200 px-4 py-2 text-sm font-bold text-navy-950 hover:bg-softBlue-50">
                    Batal
                  </button>
                </div>
              )}
              {portfolios.length === 0 && !addingPort && (
                <p className="text-sm text-slate-500 text-center py-4">Belum ada portofolio. Tambahkan karya terbaik Anda.</p>
              )}
            </div>
          </div>

          {/* Sertifikat */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5 border-b border-softBlue-100 pb-4">
              <div className="flex items-center gap-3">
                <Award className="text-softBlue-600" size={22} aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy-950">Sertifikat</h2>
              </div>
              <button
                type="button"
                onClick={() => setAddingCert(true)}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800"
              >
                <Plus size={14} /> Tambah
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {certificates.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border border-emerald-100 bg-emerald-50 p-4">
                  <div className="flex items-center gap-3">
                    <Award size={18} className="text-emerald-600 shrink-0" />
                    <div>
                      <p className="font-bold text-navy-950 text-sm">{c.title}</p>
                      <p className="text-xs text-slate-500">{c.issuer} · {c.date}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCertificates((prev) => prev.filter((x) => x.id !== c.id))}
                    className="text-slate-400 hover:text-rose-500 transition"
                    aria-label="Hapus sertifikat"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {addingCert && (
                <div className="flex flex-col gap-2 mt-2">
                  <input
                    type="text"
                    placeholder="Nama sertifikat..."
                    value={newCert.title}
                    onChange={(e) => setNewCert((prev) => ({ ...prev, title: e.target.value }))}
                    className="rounded-lg border border-softBlue-200 px-3 py-2 text-sm outline-none focus:border-softBlue-500"
                    autoFocus
                  />
                  <input
                    type="text"
                    placeholder="Nama lembaga penerbit..."
                    value={newCert.issuer}
                    onChange={(e) => setNewCert((prev) => ({ ...prev, issuer: e.target.value }))}
                    className="rounded-lg border border-softBlue-200 px-3 py-2 text-sm outline-none focus:border-softBlue-500"
                  />
                  <div className="flex gap-2">
                    <button type="button" onClick={addCertificate} className="rounded-lg bg-navy-950 px-4 py-2 text-sm font-bold text-white hover:bg-navy-800">
                      Simpan
                    </button>
                    <button type="button" onClick={() => setAddingCert(false)} className="rounded-lg border border-softBlue-200 px-4 py-2 text-sm font-bold text-navy-950 hover:bg-softBlue-50">
                      Batal
                    </button>
                  </div>
                </div>
              )}
              {certificates.length === 0 && !addingCert && (
                <p className="text-sm text-slate-500 text-center py-4">Belum ada sertifikat. Tambahkan bukti keahlian Anda.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar: Skill Badges */}
        <aside className="flex flex-col gap-6">
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4 mb-5">
              <BadgeCheck className="text-softBlue-600" size={22} aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-950">Skill Badge</h2>
            </div>
            {earnedBadges.length > 0 ? (
              <div className="flex flex-col gap-3">
                {earnedBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div key={badge.id} className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${badge.color}`}>
                      <Icon size={18} aria-hidden="true" />
                      <span className="font-bold text-sm">{badge.label}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Badge akan muncul otomatis berdasarkan skill yang Anda miliki.</p>
            )}
            <button
              type="button"
              onClick={() => onNavigate("onboarding")}
              className="mt-5 w-full rounded-lg border border-softBlue-200 py-2.5 text-sm font-bold text-navy-950 hover:bg-softBlue-50 transition"
            >
              Perbarui Skill
            </button>
          </div>

          <div className="rounded-xl border border-softBlue-100 bg-softBlue-50 p-5">
            <h3 className="font-bold text-navy-950 mb-2">💡 Tips Trust Evidence</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li>• Tambahkan minimal 2 portofolio yang relevan</li>
              <li>• Sertifikat dari lembaga terkenal meningkatkan Trust Score</li>
              <li>• Lengkapi skill di profil agar badge otomatis muncul</li>
              <li>• Trust Score tinggi membuat profil lebih dilirik rekruter</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

import { BadgeCheck, BriefcaseBusiness, Edit3, MapPin, Star, User } from "lucide-react";

const badgeMap = {
  "Desain UI": { label: "UI Designer", color: "bg-softBlue-100 text-softBlue-700 border-softBlue-200" },
  "Administrasi": { label: "Admin Profesional", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  "Customer Service": { label: "Customer Champion", color: "bg-amber-50 text-amber-700 border-amber-200" },
  "Data Entry": { label: "Data Expert", color: "bg-violet-50 text-violet-700 border-violet-200" },
  "Copywriting": { label: "Content Creator", color: "bg-rose-50 text-rose-700 border-rose-200" },
  "Digital Marketing": { label: "Digital Marketer", color: "bg-teal-50 text-teal-700 border-teal-200" },
};

export function ProfilePage({ profile, assessmentResult, onNavigate }) {
  const badges = profile.skills
    .filter((s) => badgeMap[s])
    .map((s) => ({ skill: s, ...badgeMap[s] }));

  const completionFields = [profile.name, profile.location, profile.disability, profile.preference];
  const completion = Math.min(100, completionFields.filter(Boolean).length * 25);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Profil Saya</h1>
        <p className="mt-2 text-slate-600">Ringkasan profil, skill, dan kredibilitas karier Anda di Inkluvia.id.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
        {/* Main profile card */}
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-5 border-b border-softBlue-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy-950 text-white">
                  <User size={36} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy-950">{profile.name || "Nama belum diisi"}</h2>
                  <div className="mt-1 flex items-center gap-2 text-slate-600">
                    <MapPin size={14} aria-hidden="true" />
                    <span className="text-sm">{profile.location || "Lokasi belum diisi"}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-slate-600">
                    <BriefcaseBusiness size={14} aria-hidden="true" />
                    <span className="text-sm">{profile.preference || "Preferensi kerja belum diisi"}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("onboarding")}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-softBlue-200 bg-white px-4 text-sm font-bold text-navy-950 hover:bg-softBlue-50 transition"
              >
                <Edit3 size={15} />
                Edit Profil
              </button>
            </div>

            {/* Profile fields */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Disabilitas", value: profile.disability },
                { label: "Tujuan Karier", value: profile.goal === "work" ? "Ingin bekerja segera" : "Ingin belajar dulu" },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-lg bg-softBlue-50 p-4">
                  <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
                  <p className="mt-1 font-bold text-navy-950">{value || "-"}</p>
                </div>
              ))}
            </div>

            {/* Kelengkapan profil */}
            <div className="mt-6">
              <div className="flex justify-between text-sm font-semibold text-slate-600 mb-2">
                <span>Kelengkapan Profil</span>
                <span>{completion}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-navy-950 transition-all duration-500" style={{ width: `${completion}%` }} />
              </div>
            </div>
          </div>

          {/* Skill & Minat */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950 mb-4">Skill & Minat Pekerjaan</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-bold text-slate-500 mb-3">Skill Dimiliki</p>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.length > 0 ? profile.skills.map((s) => (
                    <span key={s} className="rounded-full bg-navy-950 px-3 py-1.5 text-xs font-bold text-white">{s}</span>
                  )) : <span className="text-sm text-slate-500">Belum ada skill dipilih.</span>}
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 mb-3">Minat Pekerjaan</p>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.length > 0 ? profile.interests.map((i) => (
                    <span key={i} className="rounded-full bg-softBlue-100 px-3 py-1.5 text-xs font-bold text-navy-950">{i}</span>
                  )) : <span className="text-sm text-slate-500">Belum ada minat dipilih.</span>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-6">
          {/* Trust Score */}
          <div className="rounded-xl bg-navy-950 p-6 text-white shadow-sm text-center">
            <BadgeCheck className="mx-auto text-softBlue-300" size={32} aria-hidden="true" />
            <h2 className="mt-3 text-lg font-bold">Trust Score</h2>
            <p className="mt-3 text-5xl font-extrabold">{assessmentResult.trustSeed}</p>
            <p className="mt-1 text-sm text-softBlue-200">dari 100</p>
            <button
              type="button"
              onClick={() => onNavigate("trust-evidence")}
              className="mt-5 w-full rounded-lg bg-white py-2.5 text-sm font-bold text-navy-950 hover:bg-softBlue-50 transition"
            >
              Kelola Trust Evidence
            </button>
          </div>

          {/* Assessment */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-950 mb-4">Hasil Assessment</h2>
            <div className="grid gap-3">
              {[
                { label: "Skor", value: `${assessmentResult.score}%` },
                { label: "Skill Level", value: assessmentResult.level },
                { label: "Skill Gap", value: assessmentResult.gapLabel },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between rounded-lg bg-softBlue-50 px-4 py-3">
                  <span className="text-sm font-semibold text-slate-600">{label}</span>
                  <span className="text-sm font-bold text-navy-950">{value}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate("assessment")}
              className="mt-4 w-full rounded-lg border border-softBlue-200 py-2.5 text-sm font-bold text-navy-950 hover:bg-softBlue-50 transition"
            >
              Ulangi Assessment
            </button>
          </div>

          {/* Skill Badges */}
          {badges.length > 0 && (
            <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Star className="text-amber-500" size={18} />
                <h2 className="text-lg font-bold text-navy-950">Skill Badge</h2>
              </div>
              <div className="flex flex-col gap-2">
                {badges.map((b) => (
                  <span key={b.skill} className={`rounded-lg border px-3 py-2 text-sm font-bold ${b.color}`}>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

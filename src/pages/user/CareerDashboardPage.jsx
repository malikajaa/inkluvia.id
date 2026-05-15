import { Award, BriefcaseBusiness, GraduationCap, Target, TrendingUp } from "lucide-react";

const incomeProjection = [
  { month: "Bln 1", value: 0 },
  { month: "Bln 3", value: 3500000 },
  { month: "Bln 6", value: 4500000 },
  { month: "Bln 12", value: 6000000 },
];

const formatRp = (val) =>
  val === 0 ? "Rp 0" : `Rp ${(val / 1000000).toFixed(1)} jt`;

export function CareerDashboardPage({ profile, assessmentResult, appliedJobs, enrolledTrainings, jobs, trainings }) {
  const completedTrainings = enrolledTrainings.length;
  const appliedCount = appliedJobs.length;
  const careerReadiness = Math.min(100, Math.round(assessmentResult.score * 0.5 + assessmentResult.trustSeed * 0.3 + completedTrainings * 10));
  const topMatch = jobs?.[0]?.match ?? 0;

  const milestones = [
    { label: "Profil Selesai", done: !!profile.name && !!profile.location },
    { label: "Assessment Selesai", done: assessmentResult.score > 0 },
    { label: "Pekerjaan Dilamar", done: appliedCount > 0 },
    { label: "Pelatihan Diikuti", done: completedTrainings > 0 },
    { label: "Trust Evidence Lengkap", done: assessmentResult.trustSeed >= 70 },
  ];

  const maxBar = Math.max(...incomeProjection.map((p) => p.value), 1);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-softBlue-500">Pemantauan Karier</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Career Dashboard</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Pantau perkembangan karier, estimasi pendapatan, dan pencapaian Anda di Inkluvia.id.
        </p>
      </div>

      {/* Top metrics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Target, label: "Career Readiness", value: `${careerReadiness}%`, color: "text-softBlue-600" },
          { icon: BriefcaseBusiness, label: "Pekerjaan Dilamar", value: appliedCount, color: "text-amber-600" },
          { icon: GraduationCap, label: "Pelatihan Diikuti", value: completedTrainings, color: "text-emerald-600" },
          { icon: TrendingUp, label: "Top Match", value: `${topMatch}%`, color: "text-violet-600" },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <Icon className={color} size={24} aria-hidden="true" />
            <p className="mt-3 text-3xl font-extrabold text-navy-950">{value}</p>
            <p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-6">
          {/* Career Readiness Score */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950 mb-5">Career Readiness Score</h2>
            <div className="flex items-center gap-6">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-8 border-softBlue-100">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(#1e3a5f ${careerReadiness * 3.6}deg, #e0eaf5 0deg)`,
                  }}
                />
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white">
                  <span className="text-2xl font-extrabold text-navy-950">{careerReadiness}%</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600 leading-6">
                  Career Readiness dihitung dari skor assessment, Trust Score, dan aktivitas pelatihan Anda.
                </p>
                <div className="mt-4 space-y-2">
                  {[
                    { label: "Skill Assessment", val: assessmentResult.score },
                    { label: "Trust Score", val: assessmentResult.trustSeed },
                    { label: "Pelatihan (×10)", val: Math.min(100, completedTrainings * 10) },
                  ].map(({ label, val }) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                        <span>{label}</span><span>{val}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-navy-950" style={{ width: `${val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Income Projection */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950 mb-2">Income Projection</h2>
            <p className="text-sm text-slate-500 mb-6">Estimasi pendapatan bulanan berdasarkan skill level dan peluang kerja.</p>
            <div className="flex items-end gap-3 h-36">
              {incomeProjection.map((p) => (
                <div key={p.month} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-bold text-navy-950">{formatRp(p.value)}</span>
                  <div
                    className="w-full rounded-t-lg bg-navy-950 transition-all duration-500"
                    style={{ height: `${(p.value / maxBar) * 100}%`, minHeight: p.value > 0 ? "8px" : "2px" }}
                  />
                  <span className="text-xs font-semibold text-slate-500">{p.month}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400 italic">* Proyeksi dummy berdasarkan target karier dan level assessment.</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Career Milestones */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5 border-b border-softBlue-100 pb-4">
              <Award className="text-softBlue-600" size={22} />
              <h2 className="text-xl font-bold text-navy-950">Career Milestones</h2>
            </div>
            <div className="flex flex-col gap-3">
              {milestones.map((m) => (
                <div key={m.label} className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${m.done ? "border-emerald-200 bg-emerald-50" : "border-slate-100 bg-slate-50"}`}>
                  <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${m.done ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"}`}>
                    {m.done ? "✓" : "○"}
                  </div>
                  <span className={`text-sm font-bold ${m.done ? "text-emerald-800" : "text-slate-500"}`}>{m.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg bg-softBlue-50 p-3 text-center">
              <p className="text-sm font-bold text-navy-950">
                {milestones.filter((m) => m.done).length} / {milestones.length} milestone selesai
              </p>
            </div>
          </div>

          {/* Skill Progress */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950 mb-4">Skill Development</h2>
            <div className="flex flex-col gap-4">
              {[
                { label: "Assessment Score", value: assessmentResult.score, color: "bg-navy-950" },
                { label: "Trust Score", value: assessmentResult.trustSeed, color: "bg-softBlue-600" },
                { label: "Career Readiness", value: careerReadiness, color: "bg-emerald-500" },
              ].map(({ label, value, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm font-semibold text-slate-600 mb-1.5">
                    <span>{label}</span><span>{value}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training summary */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-950 mb-4">Ringkasan Aktivitas</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Lamaran Dikirim", value: appliedCount },
                { label: "Pelatihan Aktif", value: completedTrainings },
                { label: "Skill Level", value: assessmentResult.level },
                { label: "Skill Gap", value: assessmentResult.gapLabel },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-lg bg-softBlue-50 p-3 text-center">
                  <p className="text-xs font-semibold text-slate-500">{label}</p>
                  <p className="mt-1 text-lg font-extrabold text-navy-950">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

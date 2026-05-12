import { LayoutDashboard, Search, BookOpen, Users, Edit3, TrendingUp, Flag, History, ChevronDown, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { careerMilestones } from "../../data/trainings";
import { useState } from "react";

export function BerandaPages({ profile, assessmentResult, jobs, trainings, appliedJobs = [], enrolledTrainings = [], onNavigate }) {
  const [historyFilter, setHistoryFilter] = useState("Semua");
  
  const historyItems = [];
  
  appliedJobs.forEach(id => {
    const job = jobs?.find(j => j.id === id);
    if (job) {
      historyItems.push({
        id: `job-${job.id}`,
        type: "Pekerjaan",
        title: job.title,
        subtitle: job.company,
        status: "Diproses",
        icon: <BriefcaseBusiness size={20} className="text-softBlue-600" />
      });
    }
  });

  enrolledTrainings.forEach(id => {
    const t = trainings?.find(t => t.id === id);
    if (t) {
      historyItems.push({
        id: `training-${t.id}`,
        type: "Pelatihan",
        title: t.title,
        subtitle: t.provider,
        status: `Progress: ${t.progress || 0}%`,
        icon: <GraduationCap size={20} className="text-emerald-600" />
      });
    }
  });

  const filteredHistory = historyItems.filter(item => historyFilter === "Semua" || item.type === historyFilter);
  // Hitung kelengkapan profil sederhana (nama, lokasi, jenis disabilitas, preferensi kerja)
  let filledFields = 0;
  if (profile.name) filledFields++;
  if (profile.location) filledFields++;
  if (profile.disability) filledFields++;
  if (profile.preference) filledFields++;
  
  // Asumsi ada 4 field utama untuk profil di onboarding, masing-masing 25%
  const completionPercentage = Math.min(100, filledFields * 25);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Beranda</h1>
        <p className="mt-3 text-lg text-slate-600">Selamat datang, jelajahi ringkasan status dan rekomendasi karier Anda.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-softBlue-100 pb-6">
              <div>
                <h2 className="text-2xl font-bold text-navy-950">Kelengkapan Profil</h2>
                <p className="mt-2 text-sm text-slate-600">Lengkapi profil Anda agar sistem dapat memberikan rekomendasi yang lebih akurat.</p>
              </div>
              <div className="min-w-[120px] rounded-xl bg-softBlue-50 p-4 text-center border border-softBlue-200">
                <p className="text-sm font-bold text-softBlue-600">Selesai</p>
                <p className="mt-1 text-3xl font-extrabold text-navy-950">{completionPercentage}%</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-navy-950" style={{ width: `${completionPercentage}%` }} />
              </div>
              <button 
                onClick={() => onNavigate("onboarding")} 
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-6 font-bold text-white transition hover:bg-navy-800"
              >
                <Edit3 size={18} aria-hidden="true" />
                {completionPercentage < 100 ? "Lengkapi Profil Sekarang" : "Perbarui Profil"}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-softBlue-100 pb-4">
              <div className="flex items-center gap-3">
                <Search className="text-softBlue-600" size={24} aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy-950">Smart Job Match</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {jobs?.slice(0, 2).map((job) => (
                <div key={job.id} className="rounded-lg border border-softBlue-100 bg-softBlue-50 p-5">
                  <h3 className="font-bold text-navy-950 line-clamp-1">{job.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{job.company}</p>
                  <p className="mt-3 inline-flex rounded bg-white px-2 py-1 text-sm font-bold text-softBlue-700 shadow-sm">{job.match}% Match</p>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate("smart-match")} className="mt-6 w-full rounded-lg border border-softBlue-200 py-3 text-sm font-bold text-navy-950 transition hover:bg-softBlue-50">
              Lihat Semua Pekerjaan
            </button>
          </div>

          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4">
              <TrendingUp className="text-softBlue-600" size={24} aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-950">Skill Development Tracking</h2>
            </div>
            <div className="mt-5 grid gap-5">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-slate-700">Assessment score</span>
                <span className="font-bold text-navy-950">{assessmentResult.score}%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-slate-700">Top job match</span>
                <span className="font-bold text-navy-950">{jobs[0]?.match ?? 0}%</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4">
              <Flag className="text-softBlue-600" size={24} aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-950">Career Milestones</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {careerMilestones.map((milestone) => (
                <article key={milestone.title} className="rounded-md border border-softBlue-100 p-4">
                  <span className="rounded-md bg-softBlue-50 px-3 py-1 text-xs font-bold text-navy-950">{milestone.status}</span>
                  <h3 className="mt-3 font-bold text-navy-950 text-sm">{milestone.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{milestone.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Riwayat Pendaftaran Section */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-softBlue-100 pb-4">
              <div className="flex items-center gap-3">
                <History className="text-softBlue-600" size={24} aria-hidden="true" />
                <h2 className="text-xl font-bold text-navy-950">Riwayat Pendaftaran</h2>
              </div>
              
              <div className="relative inline-block w-40">
                <select
                  value={historyFilter}
                  onChange={(e) => setHistoryFilter(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-softBlue-200 bg-slate-50 px-3 py-2 pr-10 text-sm font-bold text-navy-950 outline-none focus:border-softBlue-500 cursor-pointer"
                >
                  <option value="Semua">Semua</option>
                  <option value="Pelatihan">Pelatihan</option>
                  <option value="Pekerjaan">Pekerjaan</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {filteredHistory.length > 0 ? (
                filteredHistory.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-lg border border-softBlue-100 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.type === 'Pelatihan' ? 'bg-emerald-50' : 'bg-softBlue-50'}`}>
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-navy-950 text-sm line-clamp-1">{item.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.type} • {item.subtitle}</p>
                      </div>
                    </div>
                    <div>
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${
                        item.type === 'Pelatihan' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-lg bg-slate-50 p-6 text-center border border-slate-100">
                  <p className="text-sm text-slate-500">Belum ada riwayat pendaftaran untuk filter ini.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-6">
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4">
              <LayoutDashboard className="text-softBlue-600" size={24} aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-950">Status Kompetensi</h2>
            </div>
            <div className="mt-5">
              <p className="text-sm font-semibold text-slate-600">Skill Level saat ini:</p>
              <p className="text-3xl font-extrabold text-navy-950 mt-2">{assessmentResult.level}</p>
            </div>
            <button onClick={() => onNavigate("assessment")} className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg border border-softBlue-200 bg-white font-bold text-navy-950 transition hover:bg-softBlue-50">
              Ubah Assessment
            </button>
          </div>

          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4">
              <BookOpen className="text-softBlue-600" size={24} aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-950">Saran Pelatihan</h2>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {trainings?.slice(0, 2).map((training) => (
                <div key={training.id} className="rounded-lg border border-softBlue-100 bg-softBlue-50 p-4">
                  <h3 className="font-bold text-navy-950 line-clamp-1">{training.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{training.provider}</p>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate("training")} className="mt-5 w-full rounded-lg border border-softBlue-200 py-3 text-sm font-bold text-navy-950 transition hover:bg-softBlue-50">
              Jelajahi Pelatihan
            </button>
          </div>
          
          <div className="rounded-xl border border-softBlue-100 bg-navy-950 p-6 text-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-white/20 pb-4">
              <Users className="text-softBlue-300" size={24} aria-hidden="true" />
              <h2 className="text-xl font-bold">Komunitas</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-softBlue-50">Terhubung dengan mentor dan bergabung dengan forum diskusi untuk perkembangan karier Anda.</p>
            <button onClick={() => onNavigate("community")} className="mt-5 w-full rounded-lg bg-white py-3 text-sm font-bold text-navy-950 transition hover:bg-softBlue-50">
              Kunjungi Komunitas
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

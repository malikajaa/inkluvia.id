import { ArrowRight, CalendarDays, CheckCircle2, Clock, TrendingUp, XCircle } from "lucide-react";

const dummyInterviews = [
  {
    id: "interview-1",
    company: "PT Akses Digital Indonesia",
    position: "UI Designer Junior",
    date: "Senin, 19 Mei 2026",
    time: "10.00 - 11.00 WITA",
    type: "Online (Zoom)",
    status: "Menunggu Konfirmasi",
    notes: "Interview akan difasilitasi dengan interpreter bahasa isyarat jika dibutuhkan.",
  },
  {
    id: "interview-2",
    company: "Studio Cerita Digital",
    position: "Content Writer",
    date: "Kamis, 22 Mei 2026",
    time: "14.00 - 15.00 WITA",
    type: "Online (Google Meet)",
    status: "Dikonfirmasi",
    notes: "Brief dan pertanyaan interview akan dikirimkan 1 hari sebelum sesi.",
  },
];

const statusStyle = {
  "Dikonfirmasi": "bg-emerald-100 text-emerald-800",
  "Menunggu Konfirmasi": "bg-amber-100 text-amber-800",
  "Selesai": "bg-slate-100 text-slate-600",
  "Dibatalkan": "bg-rose-100 text-rose-700",
};

const applicationStages = [
  { key: "applied", label: "Dilamar", icon: CheckCircle2 },
  { key: "shortlisted", label: "Shortlist", icon: CheckCircle2 },
  { key: "interview", label: "Diundang Interview", icon: CalendarDays },
  { key: "offered", label: "Penawaran", icon: TrendingUp },
];

export function InterviewPage({ appliedJobs, jobs, onNavigate }) {
  const appliedList = appliedJobs.map((id) => {
    const job = jobs?.find((j) => j.id === id);
    return job ? { ...job, stage: job.id === "ui-designer-junior" ? "interview" : "shortlisted" } : null;
  }).filter(Boolean);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-softBlue-500">Proses Rekrutmen</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Interview & Status Lamaran</h1>
        <p className="mt-3 leading-7 text-slate-600">
          Pantau undangan interview, konfirmasi kehadiran, dan lihat status terbaru setiap lamaran Anda.
        </p>
      </div>

      {/* Jadwal Interview */}
      <div className="mb-8 rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4 mb-5">
          <CalendarDays className="text-softBlue-600" size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-navy-950">Jadwal Interview</h2>
        </div>
        <div className="flex flex-col gap-4">
          {dummyInterviews.map((iv) => (
            <article key={iv.id} className="rounded-xl border border-softBlue-100 p-5 transition hover:shadow-md">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-navy-950">{iv.position}</h3>
                  <p className="mt-1 font-semibold text-slate-700">{iv.company}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} aria-hidden="true" /> {iv.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} aria-hidden="true" /> {iv.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      🖥️ {iv.type}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-500 italic">"{iv.notes}"</p>
                </div>
                <div className="flex flex-col gap-2 sm:items-end">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap ${statusStyle[iv.status]}`}>
                    {iv.status}
                  </span>
                  {iv.status === "Menunggu Konfirmasi" && (
                    <div className="flex gap-2 mt-2">
                      <button
                        type="button"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800"
                      >
                        <CheckCircle2 size={14} /> Konfirmasi
                      </button>
                      <button
                        type="button"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 px-4 text-sm font-bold text-rose-700 hover:bg-rose-50"
                      >
                        <XCircle size={14} /> Tolak
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
          {dummyInterviews.length === 0 && (
            <div className="rounded-xl bg-slate-50 p-10 text-center">
              <CalendarDays className="mx-auto text-slate-300 mb-3" size={40} />
              <p className="font-bold text-slate-600">Belum ada undangan interview</p>
              <p className="text-sm text-slate-500 mt-1">Terus lamar pekerjaan untuk mendapat undangan interview.</p>
            </div>
          )}
        </div>
      </div>

      {/* Status Tracking */}
      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4 mb-5">
          <TrendingUp className="text-softBlue-600" size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-navy-950">Status Tracking Lamaran</h2>
        </div>
        <div className="flex flex-col gap-6">
          {appliedList.length > 0 ? appliedList.map((job) => {
            const stageIndex = applicationStages.findIndex((s) => s.key === job.stage);
            return (
              <div key={job.id} className="rounded-xl border border-softBlue-100 p-5">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-bold text-navy-950">{job.title}</h3>
                    <p className="text-sm text-slate-600">{job.company}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate("smart-match")}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-softBlue-200 px-3 text-sm font-bold text-navy-950 hover:bg-softBlue-50"
                  >
                    Detail <ArrowRight size={14} />
                  </button>
                </div>
                {/* Pipeline stages */}
                <div className="flex items-center gap-0">
                  {applicationStages.map((stage, idx) => {
                    const isActive = idx <= stageIndex;
                    const isCurrent = idx === stageIndex;
                    const Icon = stage.icon;
                    return (
                      <div key={stage.key} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${isCurrent ? "border-navy-950 bg-navy-950 text-white" : isActive ? "border-softBlue-400 bg-softBlue-100 text-softBlue-700" : "border-slate-200 bg-white text-slate-300"}`}>
                            <Icon size={14} aria-hidden="true" />
                          </div>
                          <span className={`text-xs font-semibold text-center leading-4 ${isCurrent ? "text-navy-950" : isActive ? "text-softBlue-700" : "text-slate-400"}`}>
                            {stage.label}
                          </span>
                        </div>
                        {idx < applicationStages.length - 1 && (
                          <div className={`mx-1 h-0.5 flex-1 ${idx < stageIndex ? "bg-softBlue-400" : "bg-slate-200"}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          }) : (
            <div className="rounded-xl bg-slate-50 p-10 text-center">
              <p className="font-bold text-slate-600">Belum ada lamaran aktif</p>
              <button
                type="button"
                onClick={() => onNavigate("smart-match")}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-navy-950 px-5 text-sm font-bold text-white hover:bg-navy-800"
              >
                Cari Pekerjaan <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

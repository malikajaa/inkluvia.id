import { History, ChevronDown, BriefcaseBusiness, GraduationCap, ArrowLeft } from "lucide-react";
import { useState } from "react";

export function HistoryPage({ jobs, trainings, appliedJobs = [], enrolledTrainings = [], onBack }) {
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
        icon: <BriefcaseBusiness size={24} className="text-softBlue-600" />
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
        icon: <GraduationCap size={24} className="text-emerald-600" />
      });
    }
  });

  const filteredHistory = historyItems.filter(item => historyFilter === "Semua" || item.type === historyFilter);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <button type="button" onClick={onBack} className="mb-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-softBlue-200 bg-white px-5 font-bold text-navy-950 shadow-sm transition hover:bg-softBlue-50">
        <ArrowLeft size={18} aria-hidden="true" />
        Kembali ke Beranda
      </button>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-softBlue-100 pb-8">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl flex items-center gap-3">
            <History className="text-softBlue-600" size={32} />
            Riwayat Pendaftaran
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">
            Lacak semua aktivitas lamaran kerja dan kelas pelatihan yang sedang Anda ikuti.
          </p>
        </div>
        
        <div className="relative inline-block w-48">
          <select
            value={historyFilter}
            onChange={(e) => setHistoryFilter(e.target.value)}
            className="w-full appearance-none rounded-lg border border-softBlue-200 bg-white px-4 py-3 pr-10 text-sm font-bold text-navy-950 shadow-sm outline-none focus:border-softBlue-500 focus:ring-1 focus:ring-softBlue-500 cursor-pointer"
          >
            <option value="Semua">Semua Riwayat</option>
            <option value="Pelatihan">Pelatihan Saja</option>
            <option value="Pekerjaan">Pekerjaan Saja</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center gap-5">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${item.type === 'Pelatihan' ? 'bg-emerald-50 border border-emerald-100' : 'bg-softBlue-50 border border-softBlue-100'}`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-navy-950 text-lg">{item.title}</h3>
                  <p className="text-sm font-medium text-slate-500 mt-1">{item.type} • {item.subtitle}</p>
                </div>
              </div>
              <div className="flex justify-end">
                <span className={`inline-flex rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap ${
                  item.type === 'Pelatihan' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl bg-slate-50 p-12 text-center border border-slate-200">
            <History className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-lg font-bold text-slate-600 mb-2">Belum ada riwayat aktivitas</p>
            <p className="text-sm text-slate-500">Anda belum mendaftar {historyFilter === "Semua" ? "pekerjaan atau pelatihan" : historyFilter.toLowerCase()} apa pun.</p>
          </div>
        )}
      </div>
    </section>
  );
}

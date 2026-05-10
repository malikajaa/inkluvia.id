import { ArrowLeft, ArrowRight, Bookmark, BriefcaseBusiness, Clock3, LayoutDashboard, MapPin, Search, Send, SlidersHorizontal, WalletCards } from "lucide-react";
import { DashboardFact, DetailBlock, InfoList } from "../../components/common/Cards";

export function SmartMatchPage({
  profile,
  result,
  jobs,
  jobFilter,
  savedJobs,
  appliedJobs,
  onFilterChange,
  onViewDetail,
  onToggleSave,
  onApply,
  onOpenTraining,
  onOpenCareer,
}) {
  const bestMatch = jobs[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">User Career Platform</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Smart Match Dashboard</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Rekomendasi pekerjaan berdasarkan profil, Skill Classification, preferensi kerja, dan minat pekerjaan.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onOpenTraining} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
            Lihat Training
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        <aside className="grid content-start gap-4">
          <div className="rounded-md bg-navy-950 p-5 text-white shadow-soft">
            <LayoutDashboard className="text-softBlue-300" size={30} aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">Ringkasan kandidat</h2>
            <div className="mt-5 grid gap-3">
              <DashboardFact label="Nama" value={profile.name || "Pengguna"} />
              <DashboardFact label="Skill Level" value={result.level} />
              <DashboardFact label="Preferensi" value={profile.preference} />
              <DashboardFact label="Trust seed" value={`${result.trustSeed}/100`} />
            </div>
          </div>
          <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={20} className="text-navy-950" aria-hidden="true" />
              <h2 className="text-lg font-bold text-navy-950">Filter pekerjaan</h2>
            </div>
            <div className="mt-4 grid gap-2">
              {["Semua", "Remote", "Hybrid", "On-site"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  className={`flex min-h-11 items-center justify-between rounded-md border px-4 py-2 text-left font-bold ${
                    jobFilter === filter ? "border-navy-950 bg-softBlue-50 text-navy-950" : "border-softBlue-100 bg-white text-slate-700 hover:bg-softBlue-50"
                  }`}
                  aria-pressed={jobFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          {bestMatch ? (
            <div className="rounded-md border border-softBlue-100 bg-softBlue-50 p-5">
              <p className="text-sm font-bold text-slate-500">Best match</p>
              <h3 className="mt-2 text-xl font-bold text-navy-950">{bestMatch.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{bestMatch.company}</p>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-softBlue-500" style={{ width: `${bestMatch.match}%` }} />
              </div>
              <p className="mt-3 font-bold text-navy-950">{bestMatch.match}% match</p>
            </div>
          ) : null}
          <button type="button" onClick={onOpenCareer} className="inline-flex min-h-12 items-center justify-center rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
            Buka Career Dashboard
          </button>
        </aside>

        <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex flex-col gap-4 border-b border-softBlue-100 pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-navy-950">Rekomendasi pekerjaan</h2>
              <p className="mt-2 text-slate-600">{jobs.length} pekerjaan sesuai filter aktif.</p>
            </div>
            <div className="flex min-h-12 items-center gap-2 rounded-md bg-softBlue-50 px-4 font-bold text-navy-950">
              <Search size={18} aria-hidden="true" />
              Personalized filtering
            </div>
          </div>
          <div className="mt-5 grid gap-4">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                saved={savedJobs.includes(job.id)}
                applied={appliedJobs.includes(job.id)}
                onViewDetail={() => onViewDetail(job.id)}
                onToggleSave={() => onToggleSave(job.id)}
                onApply={() => onApply(job.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function JobDetailPage({ job, profile, saved, applied, onBack, onToggleSave, onApply }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <button type="button" onClick={onBack} className="mb-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
        <ArrowLeft size={18} aria-hidden="true" />
        Kembali ke Smart Match
      </button>
      <div className="grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
        <article className="rounded-md border border-softBlue-100 bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-5 border-b border-softBlue-100 pb-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-softBlue-500">Job Detail</p>
              <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{job.title}</h1>
              <p className="mt-3 text-lg font-semibold text-slate-700">{job.company}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[job.location, job.workType, job.level, job.salary].map((item) => (
                  <span key={item} className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">{item}</span>
                ))}
              </div>
            </div>
            <div className="rounded-md bg-navy-950 px-5 py-4 text-center text-white">
              <p className="text-sm font-bold text-softBlue-200">Match</p>
              <p className="mt-1 text-3xl font-bold">{job.match}%</p>
            </div>
          </div>
          <div className="mt-7 grid gap-7">
            <DetailBlock title="Deskripsi pekerjaan" items={[job.description]} />
            <DetailBlock title="Tanggung jawab" items={job.responsibilities} />
            <DetailBlock title="Kualifikasi" items={job.requirements} />
            <DetailBlock title="Dukungan aksesibilitas" items={job.accommodations} />
          </div>
        </article>
        <aside className="grid content-start gap-4">
          <div className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
            <BriefcaseBusiness className="text-softBlue-300" size={30} aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">Aksi lamaran</h2>
            <div className="mt-6 grid gap-3">
              <button type="button" onClick={onToggleSave} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-3 font-bold text-white hover:bg-white/15">
                <Bookmark size={18} aria-hidden="true" />
                {saved ? "Tersimpan" : "Simpan pekerjaan"}
              </button>
              <button type="button" onClick={onApply} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-softBlue-300 px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-200">
                <Send size={18} aria-hidden="true" />
                {applied ? "Lamaran terkirim" : "Apply sekarang"}
              </button>
            </div>
          </div>
          <InfoList title="Tag pekerjaan" items={job.tags} />
          <DashboardFact label="Kandidat" value={profile.name || "Pengguna"} light />
        </aside>
      </div>
    </section>
  );
}

function JobCard({ job, saved, applied, onViewDetail, onToggleSave, onApply }) {
  return (
    <article className="rounded-md border border-softBlue-100 p-4 transition hover:border-softBlue-200 hover:bg-softBlue-50/50">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-xl font-bold text-navy-950">{job.title}</h3>
          <p className="mt-2 font-semibold text-slate-700">{job.company}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold text-slate-600">
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-2"><MapPin size={15} aria-hidden="true" />{job.location}</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-2"><Clock3 size={15} aria-hidden="true" />{job.posted}</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-2"><WalletCards size={15} aria-hidden="true" />{job.salary}</span>
          </div>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600">{job.description}</p>
        </div>
        <div className="min-w-[150px] rounded-md bg-softBlue-50 p-4 text-center">
          <p className="text-sm font-bold text-slate-500">Match</p>
          <p className="mt-1 text-3xl font-bold text-navy-950">{job.match}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-softBlue-500" style={{ width: `${job.match}%` }} />
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onViewDetail} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
          Lihat detail
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" onClick={onToggleSave} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
          <Bookmark size={18} aria-hidden="true" />
          {saved ? "Tersimpan" : "Simpan"}
        </button>
        <button type="button" onClick={onApply} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
          <Send size={18} aria-hidden="true" />
          {applied ? "Sudah apply" : "Apply"}
        </button>
      </div>
    </article>
  );
}

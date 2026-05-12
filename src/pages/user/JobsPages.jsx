import { ArrowLeft, ArrowRight, Bookmark, BriefcaseBusiness, Clock3, MapPin, Send, WalletCards, ChevronDown, X, UploadCloud, FileText, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { DetailBlock, InfoList } from "../../components/common/Cards";

export function SmartMatchPage({
  jobs,
  jobFilter,
  savedJobs,
  appliedJobs,
  onFilterChange,
  onViewDetail,
  onToggleSave,
  onApply,
  onContinue,
}) {
  const [applyingJobId, setApplyingJobId] = useState(null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-softBlue-100 pb-8">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Cari Pekerjaan</h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Temukan pekerjaan yang paling sesuai dengan kualifikasi dan preferensi Anda.
          </p>
        </div>
        
        <div className="relative inline-block w-48">
          <select
            value={jobFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="w-full appearance-none rounded-lg border border-softBlue-200 bg-white px-4 py-3 pr-10 text-sm font-bold text-navy-950 shadow-sm outline-none focus:border-softBlue-500 focus:ring-1 focus:ring-softBlue-500 cursor-pointer"
          >
            <option value="Semua">Semua Tipe Pekerjaan</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            saved={savedJobs.includes(job.id)}
            applied={appliedJobs.includes(job.id)}
            onViewDetail={() => onViewDetail(job.id)}
            onToggleSave={() => onToggleSave(job.id)}
            onApply={() => appliedJobs.includes(job.id) ? onApply(job.id) : setApplyingJobId(job.id)}
          />
        ))}
        {jobs.length === 0 && (
          <div className="rounded-xl border border-softBlue-100 bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-600">Tidak ada pekerjaan yang sesuai dengan filter.</p>
          </div>
        )}
      </div>

      <div className="mt-10 flex justify-end pt-6 border-t border-softBlue-100">
        <button type="button" onClick={onContinue} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy-950 px-8 font-bold text-white transition hover:bg-navy-800">
          Selesai & Ke Beranda
        </button>
      </div>

      {applyingJobId && (
        <ApplicationModal 
          job={jobs.find(j => j.id === applyingJobId)}
          onClose={() => setApplyingJobId(null)} 
          onSubmit={() => { onApply(applyingJobId); setApplyingJobId(null); }} 
        />
      )}
    </section>
  );
}

export function JobDetailPage({ job, saved, applied, onBack, onToggleSave, onApply }) {
  const [isApplying, setIsApplying] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <button type="button" onClick={onBack} className="mb-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-softBlue-200 bg-white px-5 font-bold text-navy-950 shadow-sm transition hover:bg-softBlue-50">
        <ArrowLeft size={18} aria-hidden="true" />
        Kembali ke Daftar Pekerjaan
      </button>
      
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <article className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 border-b border-softBlue-100 pb-8 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{job.title}</h1>
              <p className="mt-2 text-xl font-semibold text-slate-700">{job.company}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {[job.location, job.workType, job.level, job.salary].map((item) => (
                  <span key={item} className="rounded-full bg-softBlue-50 px-4 py-2 text-sm font-bold text-navy-950 border border-softBlue-100">{item}</span>
                ))}
              </div>
            </div>
            <div className="flex min-w-[120px] flex-col items-center justify-center rounded-xl bg-softBlue-50 p-4 border border-softBlue-200">
              <p className="text-sm font-bold uppercase tracking-wider text-softBlue-600">Match</p>
              <p className="mt-1 text-4xl font-extrabold text-navy-950">{job.match}%</p>
            </div>
          </div>
          <div className="mt-8 space-y-10">
            <DetailBlock title="Deskripsi pekerjaan" items={[job.description]} />
            <DetailBlock title="Tanggung jawab" items={job.responsibilities} />
            <DetailBlock title="Kualifikasi & Persyaratan" items={job.requirements} />
            {job.hardSkills && (
              <DetailBlock title="Keahlian Teknis Spesifik (Hard Skills)" items={job.hardSkills} />
            )}
            {job.supportedDisabilities && (
              <DetailBlock title="Prioritas Dukungan Aksesibilitas (Disabilitas)" items={job.supportedDisabilities} />
            )}
            <DetailBlock title="Fasilitas Aksesibilitas Kerja" items={job.accommodations} />
          </div>
        </article>
        
        <aside className="flex flex-col gap-6">
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-softBlue-100 pb-4">
              <BriefcaseBusiness className="text-softBlue-600" size={24} aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy-950">Aksi Lamaran</h2>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <button type="button" onClick={() => applied ? onApply() : setIsApplying(true)} className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-5 font-bold text-white shadow-sm transition hover:bg-navy-800">
                <Send size={20} aria-hidden="true" />
                {applied ? "Lamaran Terkirim" : "Kirim Lamaran"}
              </button>
              <button type="button" onClick={onToggleSave} className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg border-2 border-softBlue-200 bg-white px-5 font-bold text-navy-950 transition hover:bg-softBlue-50">
                <Bookmark size={20} aria-hidden="true" className={saved ? "fill-navy-950" : ""} />
                {saved ? "Disimpan" : "Simpan Pekerjaan"}
              </button>
            </div>
          </div>
          
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <InfoList title="Tag Pekerjaan" items={job.tags} />
          </div>
        </aside>
      </div>

      {isApplying && (
        <ApplicationModal
          job={job}
          onClose={() => setIsApplying(false)}
          onSubmit={() => { onApply(job.id); setIsApplying(false); }}
        />
      )}
    </section>
  );
}

function JobCard({ job, saved, applied, onViewDetail, onToggleSave, onApply }) {
  return (
    <article className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm transition-all hover:border-softBlue-300 hover:shadow-md">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex-1 cursor-pointer" onClick={onViewDetail}>
          <h3 className="text-2xl font-bold text-navy-950 hover:text-softBlue-600 transition">{job.title}</h3>
          <p className="mt-1 text-lg text-slate-700">{job.company}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-3 py-1.5 border border-slate-200"><MapPin size={16} aria-hidden="true" className="text-slate-400" />{job.location}</span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-3 py-1.5 border border-slate-200"><Clock3 size={16} aria-hidden="true" className="text-slate-400" />{job.posted}</span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-3 py-1.5 border border-slate-200"><WalletCards size={16} aria-hidden="true" className="text-slate-400" />{job.salary}</span>
          </div>
          {job.supportedDisabilities && (
            <div className="mt-3 flex flex-wrap gap-2">
              {job.supportedDisabilities.map(disability => (
                <span key={disability} className="inline-flex items-center rounded bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                  Prioritas: {disability}
                </span>
              ))}
            </div>
          )}
          <p className="mt-4 leading-7 text-slate-600 line-clamp-2">{job.description}</p>
        </div>
        
        <button 
          onClick={onViewDetail}
          className="group flex min-w-[140px] flex-col items-center justify-center rounded-xl bg-gradient-to-br from-softBlue-50 to-white p-5 border border-softBlue-200 hover:border-softBlue-500 transition-all cursor-pointer"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-softBlue-600 group-hover:text-softBlue-700">Sesuai</p>
          <p className="mt-1 text-3xl font-extrabold text-navy-950 group-hover:text-softBlue-600">{job.match}%</p>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-softBlue-200">
            <div className="h-full rounded-full bg-softBlue-600 group-hover:bg-softBlue-500" style={{ width: `${job.match}%` }} />
          </div>
        </button>
      </div>
      
      <div className="mt-6 flex gap-3 pt-6 border-t border-softBlue-100">
        <button type="button" onClick={onApply} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-navy-950 px-4 font-bold text-white transition hover:bg-navy-800">
          <Send size={18} aria-hidden="true" />
          {applied ? "Terkirim" : "Lamar Cepat"}
        </button>
        <button type="button" onClick={onToggleSave} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-softBlue-200 bg-white px-4 font-bold text-navy-950 transition hover:bg-softBlue-50">
          <Bookmark size={18} aria-hidden="true" className={saved ? "fill-navy-950" : ""} />
          {saved ? "Disimpan" : "Simpan"}
        </button>
      </div>
    </article>
  );
}

function ApplicationModal({ job, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between border-b border-softBlue-100 p-6">
          <div>
            <h2 className="text-xl font-bold text-navy-950">Lamar Pekerjaan</h2>
            <p className="text-sm text-slate-600 mt-1">{job?.title} di {job?.company}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-navy-950">
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-4 flex gap-3">
            <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
            <div>
              <p className="font-bold text-emerald-800 text-sm">Data Profil Otomatis Terlampir</p>
              <p className="text-emerald-600 text-xs mt-1">Nama, informasi kontak, dan data asesmen kompetensi Anda akan otomatis dikirimkan ke perusahaan.</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-navy-950 mb-2">Curriculum Vitae (CV) *</label>
            <div className="border-2 border-dashed border-softBlue-200 rounded-lg p-6 text-center hover:bg-softBlue-50 hover:border-softBlue-400 transition cursor-pointer">
              <UploadCloud className="mx-auto text-softBlue-500 mb-2" size={24} />
              <p className="text-sm font-semibold text-navy-950">Klik untuk unggah CV</p>
              <p className="text-xs text-slate-500 mt-1">PDF, DOCX (Maks. 5MB)</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-navy-950 mb-2">Sertifikat Pendukung (Opsional)</label>
            <div className="border-2 border-dashed border-softBlue-200 rounded-lg p-6 text-center hover:bg-softBlue-50 hover:border-softBlue-400 transition cursor-pointer">
              <FileText className="mx-auto text-softBlue-500 mb-2" size={24} />
              <p className="text-sm font-semibold text-navy-950">Klik untuk unggah sertifikat</p>
              <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG (Maks. 5MB)</p>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-navy-950 mb-2">Surat Pengantar / Cover Letter (Opsional)</label>
            <textarea 
              className="w-full rounded-lg border border-softBlue-200 p-3 text-sm focus:border-softBlue-500 focus:ring-1 focus:ring-softBlue-500 outline-none"
              rows={4}
              placeholder="Tuliskan pesan singkat kepada rekruter mengapa Anda cocok untuk posisi ini..."
            ></textarea>
          </div>
        </div>
        
        <div className="border-t border-softBlue-100 p-6 flex justify-end gap-3 bg-slate-50 rounded-b-xl">
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg border border-softBlue-200 bg-white font-bold text-slate-700 hover:bg-slate-50">
            Batal
          </button>
          <button onClick={onSubmit} className="px-5 py-2.5 rounded-lg bg-navy-950 font-bold text-white flex items-center gap-2 hover:bg-navy-800">
            <Send size={16} />
            Kirim Lamaran Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}

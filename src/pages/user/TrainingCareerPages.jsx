import { ArrowLeft, ArrowRight, BookOpenCheck, CheckCircle2, Award, Star, ChevronDown } from "lucide-react";
import { useState } from "react";
import { careerMilestones } from "../../data/trainings";
import { DashboardFact, InfoList, MetricCard, ProgressRow } from "../../components/common/Cards";

export function TrainingPage({ profile, result, trainings, onBack, onContinue, onViewDetail }) {
  const recommendedPath = result.score <= 70 || profile.goal === "learn" ? "Smart Skill Pathway" : "Skill booster";
  const [filterMode, setFilterMode] = useState("Semua");

  const filteredTrainings = trainings.filter(
    (t) => filterMode === "Semua" || t.mode === filterMode
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Training Recommendation</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Smart Skill Pathway</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Rekomendasi pelatihan disusun dari skill gap, minat pekerjaan, dan target karier.</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="grid content-start gap-4">
          <div className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
            <BookOpenCheck className="text-softBlue-300" size={32} aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold">{recommendedPath}</h2>
            <p className="mt-3 leading-7 text-softBlue-100">Fokus belajar: memperkuat area gap agar match pekerjaan dan Trust Evidence meningkat.</p>
            <div className="mt-6 grid gap-3">
              <DashboardFact label="Skill Level" value={result.level} />
              <DashboardFact label="Skill Gap" value={result.gapLabel} />
              <DashboardFact label="Target kerja" value={profile.interests[0] || "Belum dipilih"} />
            </div>
          </div>
        </aside>
        <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-5">
            <h2 className="text-2xl font-bold text-navy-950">Pelatihan yang direkomendasikan</h2>
            <div className="relative inline-block w-48">
              <select
                value={filterMode}
                onChange={(e) => setFilterMode(e.target.value)}
                className="w-full appearance-none rounded-lg border border-softBlue-200 bg-white px-4 py-2.5 pr-10 text-sm font-bold text-navy-950 shadow-sm outline-none focus:border-softBlue-500 focus:ring-1 focus:ring-softBlue-500 cursor-pointer"
              >
                <option value="Semua">Semua Format</option>
                <option value="Online">Online</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                <ChevronDown size={18} />
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            {filteredTrainings.map((training) => (
              <TrainingCard key={training.id} training={training} onClick={() => onViewDetail(training.id)} />
            ))}
            {filteredTrainings.length === 0 && (
              <div className="rounded-xl border border-softBlue-100 bg-white p-8 text-center shadow-sm">
                <p className="text-sm font-semibold text-slate-600">Tidak ada pelatihan dengan format {filterMode}.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mt-10 flex justify-end pt-6 border-t border-softBlue-100">
        <button type="button" onClick={onContinue} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy-950 px-8 font-bold text-white transition hover:bg-navy-800">
          Lanjut ke Rekomendasi Pekerjaan
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}



function StarRating({ rating, count }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Star
        key={i}
        size={16}
        className={i <= Math.round(rating) ? "fill-yellow-400 text-yellow-400" : "fill-slate-100 text-slate-200"}
      />
    );
  }
  return (
    <div className="flex items-center gap-2">
      <div className="flex">{stars}</div>
      <span className="text-sm font-bold text-slate-700">{rating}</span>
      <span className="text-xs text-slate-500">({count} ulasan)</span>
    </div>
  );
}

function TrainingCard({ training, onClick }) {
  return (
    <article className="rounded-md border border-softBlue-100 p-4 transition-all hover:border-softBlue-300 hover:shadow-md cursor-pointer bg-white" onClick={onClick}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-xl font-bold text-navy-950 hover:text-softBlue-600 transition">{training.title}</h3>
          <p className="mt-1 font-semibold text-slate-700">{training.provider}</p>
          <div className="mt-2">
            <StarRating rating={training.rating} count={training.reviewsCount} />
          </div>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600 line-clamp-2">{training.description || training.reason}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[training.duration, training.mode, training.level, training.skillTarget].map((item) => (
              <span key={item} className="rounded-md bg-softBlue-50 px-3 py-1.5 text-xs font-bold text-navy-950 border border-softBlue-100">{item}</span>
            ))}
          </div>
          {training.hasCertificate && (
            <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
              <Award size={16} />
              Sertifikat Tersedia
            </div>
          )}
        </div>
        <div className="min-w-[160px] rounded-md bg-softBlue-50 p-4 text-center border border-softBlue-100">
          <p className="text-sm font-bold text-slate-500">Progress</p>
          <p className="mt-1 text-3xl font-extrabold text-navy-950">{training.progress}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-softBlue-600" style={{ width: `${training.progress}%` }} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function TrainingDetailPage({ training, onBack, onEnroll }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <button type="button" onClick={onBack} className="mb-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-softBlue-200 bg-white px-5 font-bold text-navy-950 shadow-sm transition hover:bg-softBlue-50">
        <ArrowLeft size={18} aria-hidden="true" />
        Kembali ke Daftar Pelatihan
      </button>

      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col gap-6 border-b border-softBlue-100 pb-8 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{training.title}</h1>
            <p className="mt-2 text-xl font-semibold text-slate-700">{training.provider}</p>
            <div className="mt-4">
              <StarRating rating={training.rating} count={training.reviewsCount} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {[training.duration, training.mode, training.level, training.skillTarget].map((item) => (
                <span key={item} className="rounded-full bg-softBlue-50 px-4 py-2 text-sm font-bold text-navy-950 border border-softBlue-100">{item}</span>
              ))}
            </div>
          </div>
          {training.hasCertificate && (
            <div className="flex min-w-[140px] flex-col items-center justify-center rounded-xl bg-emerald-50 p-4 border border-emerald-200">
              <Award size={32} className="text-emerald-600 mb-2" />
              <p className="text-sm font-bold text-center text-emerald-700">Bersertifikat</p>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-navy-950 mb-4">Tentang Pelatihan Ini</h2>
              <p className="leading-relaxed text-slate-600">{training.description}</p>
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-navy-950 mb-4">Modul Pembelajaran</h2>
              <ul className="space-y-3">
                {training.modules.map((module, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-softBlue-100 text-xs font-bold text-navy-950">
                      {index + 1}
                    </span>
                    <span className="leading-6">{module}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-950 mb-4">Benefit Pelatihan</h2>
              <ul className="space-y-3">
                {training.benefits?.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside>
            <div className="rounded-xl border border-softBlue-100 bg-softBlue-50 p-6 sticky top-24">
              <h3 className="font-bold text-navy-950 mb-2">Mengapa Anda butuh ini?</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">{training.reason}</p>
              
              <button onClick={onEnroll} className="w-full inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy-950 px-6 font-bold text-white transition hover:bg-navy-800">
                Lanjutkan Belajar
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

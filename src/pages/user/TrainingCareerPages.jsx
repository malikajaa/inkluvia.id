import { ArrowLeft, ArrowRight, BarChart3, BookOpenCheck, TrendingUp } from "lucide-react";
import { careerMilestones } from "../../data/trainings";
import { DashboardFact, InfoList, MetricCard, ProgressRow } from "../../components/common/Cards";

export function TrainingPage({ profile, result, trainings, onBack, onOpenCareer }) {
  const recommendedPath = result.score <= 70 || profile.goal === "learn" ? "Smart Skill Pathway" : "Skill booster";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Training Recommendation</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Smart Skill Pathway</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Rekomendasi pelatihan disusun dari skill gap, minat pekerjaan, dan target karier.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onBack} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
            <ArrowLeft size={18} aria-hidden="true" />
            Smart Match
          </button>
          <button type="button" onClick={onOpenCareer} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
            Career Dashboard
            <ArrowRight size={18} aria-hidden="true" />
          </button>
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
          <h2 className="text-2xl font-bold text-navy-950">Pelatihan yang direkomendasikan</h2>
          <div className="mt-5 grid gap-4">
            {trainings.map((training) => (
              <TrainingCard key={training.id} training={training} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CareerDashboardPage({ profile, result, jobs, savedCount, appliedCount, trainings, onBack, onOpenSmartMatch }) {
  const topMatch = jobs[0]?.match ?? 0;
  const averageTrainingProgress = Math.round(trainings.reduce((total, training) => total + training.progress, 0) / trainings.length);
  const incomeProjection = result.level === "Advanced" ? "Rp5 - 7 juta" : result.level === "Intermediate" ? "Rp4 - 6 juta" : "Rp3 - 4 juta";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Career Dashboard</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Progress karier pengguna</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Pantau progress skill, aktivitas lamaran, income projection, dan milestone karier.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onBack} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
            <ArrowLeft size={18} aria-hidden="true" />
            Training
          </button>
          <button type="button" onClick={onOpenSmartMatch} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
            Smart Match
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Career readiness" value={`${result.score}%`} />
        <MetricCard label="Top match" value={`${topMatch}%`} />
        <MetricCard label="Lamaran" value={appliedCount} />
        <MetricCard label="Income projection" value={incomeProjection} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex items-center gap-2">
            <TrendingUp size={22} className="text-navy-950" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy-950">Skill development tracking</h2>
          </div>
          <div className="mt-6 grid gap-5">
            <ProgressRow label="Assessment score" value={result.score} />
            <ProgressRow label="Training progress" value={averageTrainingProgress} />
            <ProgressRow label="Trust Evidence seed" value={result.trustSeed} />
            <ProgressRow label="Top job match" value={topMatch} />
          </div>
        </div>
        <aside className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
          <BarChart3 className="text-softBlue-300" size={32} aria-hidden="true" />
          <h2 className="mt-5 text-2xl font-bold">Ringkasan aktivitas</h2>
          <div className="mt-6 grid gap-3">
            <DashboardFact label="Pengguna" value={profile.name || "Pengguna"} />
            <DashboardFact label="Pekerjaan tersimpan" value={savedCount} />
            <DashboardFact label="Pelatihan aktif" value={trainings.length} />
            <DashboardFact label="Pathway" value={result.pathway} />
          </div>
        </aside>
      </div>
      <div className="mt-6 rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
        <h2 className="text-2xl font-bold text-navy-950">Career milestones</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {careerMilestones.map((milestone) => (
            <article key={milestone.title} className="rounded-md border border-softBlue-100 p-4">
              <span className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">{milestone.status}</span>
              <h3 className="mt-4 font-bold text-navy-950">{milestone.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{milestone.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainingCard({ training }) {
  return (
    <article className="rounded-md border border-softBlue-100 p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-xl font-bold text-navy-950">{training.title}</h3>
          <p className="mt-2 font-semibold text-slate-700">{training.provider}</p>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">{training.reason}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[training.duration, training.mode, training.level, training.skillTarget].map((item) => (
              <span key={item} className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">{item}</span>
            ))}
          </div>
        </div>
        <div className="min-w-[160px] rounded-md bg-softBlue-50 p-4 text-center">
          <p className="text-sm font-bold text-slate-500">Progress</p>
          <p className="mt-1 text-3xl font-bold text-navy-950">{training.progress}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-softBlue-500" style={{ width: `${training.progress}%` }} />
          </div>
        </div>
      </div>
      <InfoList title="Modul utama" items={training.modules} />
    </article>
  );
}

import { ArrowLeft, ArrowRight, ClipboardList, MapPin, Target, Users } from "lucide-react";
import { assessmentQuestions } from "../../data/constants";
import { DashboardFact, InfoList, MetricCard } from "../../components/common/Cards";
import { FormActions } from "../../components/common/FormControls";
import { ProgressList } from "../../components/common/ProgressList";

export function AssessmentPage({ profile, assessment, result, onAssessmentChange, onBack, onContinue }) {
  const updateScore = (key, value) => onAssessmentChange({ ...assessment, [key]: Number(value) });

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
      <aside className="rounded-md bg-navy-950 p-6 text-white shadow-soft lg:p-8">
        <p className="text-sm font-bold uppercase text-softBlue-300">Skill Classification</p>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Skill Assessment</h1>
        <p className="mt-4 leading-7 text-softBlue-100">Skor diklasifikasikan menjadi Basic, Intermediate, atau Advanced.</p>
        <ProgressList activeIndex={2} />
        <div className="mt-8 grid gap-3 rounded-md bg-white/10 p-4">
          <div className="flex items-center gap-2 text-softBlue-100">
            <Users size={18} aria-hidden="true" />
            <span className="font-semibold">{profile.name || "Pengguna"}</span>
          </div>
          <div className="flex items-center gap-2 text-softBlue-100">
            <MapPin size={18} aria-hidden="true" />
            <span className="font-semibold">{profile.location || "Lokasi belum diisi"}</span>
          </div>
          <div className="flex items-center gap-2 text-softBlue-100">
            <Target size={18} aria-hidden="true" />
            <span className="font-semibold">{profile.goal === "work" ? "Ingin bekerja segera" : "Ingin belajar dulu"}</span>
          </div>
        </div>
      </aside>

      <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-7 lg:p-8">
        <div className="flex flex-col gap-4 border-b border-softBlue-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-navy-950">Assessment kesiapan skill</h2>
            <p className="mt-2 text-slate-600">Skor rata-rata saat ini: {result.score}</p>
          </div>
          <span className="inline-flex h-12 items-center justify-center rounded-md bg-softBlue-100 px-4 font-bold text-navy-950">
            {result.level}
          </span>
        </div>
        <div className="mt-6 grid gap-5">
          {assessmentQuestions.map((question) => (
            <div key={question.id} className="rounded-md border border-softBlue-100 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-bold text-navy-950">{question.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{question.description}</p>
                </div>
                <span className="rounded-md bg-navy-950 px-3 py-2 text-sm font-bold text-white">{assessment[question.id]}</span>
              </div>
              <input
                className="mt-4 w-full accent-softBlue-500"
                type="range"
                min="0"
                max="100"
                value={assessment[question.id]}
                onChange={(event) => updateScore(question.id, event.target.value)}
                aria-label={question.title}
              />
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 rounded-md bg-softBlue-50 p-4 sm:grid-cols-3">
          <MetricCard label="Skill Level" value={result.level} />
          <MetricCard label="Skill Gap" value={result.gapLabel} />
          <MetricCard label="Rekomendasi" value={result.pathway} />
        </div>
        <FormActions onBack={onBack} onContinue={onContinue} continueLabel="Lihat hasil klasifikasi" />
      </div>
    </section>
  );
}

export function ResultPage({ profile, result, onBack, onRestart, onContinue }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-md border border-softBlue-100 bg-white p-6 shadow-soft sm:p-8">
          <p className="text-sm font-bold uppercase text-softBlue-500">Hasil Skill Classification</p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Profil kompetensi awal sudah terbentuk</h1>
          <p className="mt-4 leading-7 text-slate-600">Hasil ini menjadi dasar Smart Match, training, dan career progress.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <MetricCard label="Skor rata-rata" value={result.score} />
            <MetricCard label="Skill Level" value={result.level} />
            <MetricCard label="Trust seed" value={`${result.trustSeed}/100`} />
          </div>
          <div className="mt-8 rounded-md bg-softBlue-50 p-5">
            <h2 className="text-xl font-bold text-navy-950">Skill gap analysis</h2>
            <p className="mt-3 leading-7 text-slate-700">{result.summary}</p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoList title="Skill terpilih" items={profile.skills} />
            <InfoList title="Minat pekerjaan" items={profile.interests} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onBack} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
              <ArrowLeft size={18} aria-hidden="true" />
              Ubah assessment
            </button>
            <button type="button" onClick={onRestart} className="inline-flex min-h-12 items-center justify-center rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
              Ubah onboarding
            </button>
            <button type="button" onClick={onContinue} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
              Lanjut ke Smart Match
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <aside className="rounded-md bg-navy-950 p-6 text-white shadow-soft sm:p-8">
          <ClipboardList className="text-softBlue-300" size={32} aria-hidden="true" />
          <h2 className="mt-5 text-2xl font-bold">Basis rekomendasi berikutnya</h2>
          <div className="mt-6 grid gap-4">
            <DashboardFact label="Preferensi kerja" value={profile.preference} />
            <DashboardFact label="Lokasi" value={profile.location || "Belum diisi"} />
            <DashboardFact label="Pathway" value={result.pathway} />
            <DashboardFact label="Skill gap" value={result.gapLabel} />
          </div>
        </aside>
      </div>
    </section>
  );
}

import { ArrowLeft, ArrowRight, ClipboardList, MapPin, Target, Users } from "lucide-react";
import { assessmentQuestions } from "../../data/constants";
import { DashboardFact, InfoList, MetricCard } from "../../components/common/Cards";
import { FormActions } from "../../components/common/FormControls";

export function AssessmentPage({ profile, assessment, result, onAssessmentChange, onBack, onContinue }) {
  const updateScore = (key, value) => onAssessmentChange({ ...assessment, [key]: Number(value) });

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Skill Assessment</h1>
        <p className="mt-3 text-slate-600">Evaluasi keahlian Anda untuk mendapatkan rekomendasi yang lebih presisi.</p>
      </div>

      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-soft sm:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-softBlue-100 pb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy-950">Pertanyaan Penilaian</h2>
            <p className="mt-1 text-slate-600">Skor rata-rata: <span className="font-bold text-navy-950">{result.score}</span></p>
          </div>
          <span className="inline-flex h-10 items-center justify-center rounded-lg bg-softBlue-100 px-4 text-sm font-bold text-navy-950">
            {result.level}
          </span>
        </div>

        <div className="grid gap-6">
          {assessmentQuestions.map((question) => (
            <div key={question.id} className="rounded-lg border border-softBlue-100 bg-softBlue-50/30 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-navy-950">{question.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{question.description}</p>
                </div>
                <span className="rounded-md bg-white border border-softBlue-200 px-4 py-2 text-sm font-bold text-navy-950 shadow-sm">{assessment[question.id]}</span>
              </div>
              <input
                className="mt-6 w-full accent-softBlue-500"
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

        <div className="mt-8 pt-6 border-t border-softBlue-100 flex justify-end">
          <button type="button" onClick={onContinue} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy-950 px-8 font-bold text-white transition hover:bg-navy-800">
            Selesaikan Assessment
          </button>
        </div>
      </div>
    </section>
  );
}

export function ResultPage({ profile, result, onBack, onRestart, onContinue }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-soft sm:p-10">
        <div className="text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-softBlue-100 mb-6">
            <ClipboardList className="text-softBlue-600" size={32} aria-hidden="true" />
          </span>
          <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Profil Kompetensi Terbentuk</h1>
          <p className="mt-4 text-lg text-slate-600">Hasil ini menjadi dasar Smart Match, pelatihan, dan perkembangan karier Anda.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <MetricCard label="Skor Rata-rata" value={result.score} />
          <MetricCard label="Skill Level" value={result.level} />
          <MetricCard label="Trust Seed" value={`${result.trustSeed}/100`} />
        </div>

        <div className="mt-8 rounded-xl bg-softBlue-50 p-6 border border-softBlue-100">
          <h2 className="text-xl font-bold text-navy-950 flex items-center gap-2">
            <Target size={20} className="text-softBlue-600" />
            Analisis Skill Gap
          </h2>
          <p className="mt-3 leading-7 text-slate-700">{result.summary}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <InfoList title="Skill Terpilih" items={profile.skills} />
          <InfoList title="Minat Pekerjaan" items={profile.interests} />
        </div>

        <div className="mt-10 flex flex-col justify-end gap-4 sm:flex-row border-t border-softBlue-100 pt-8">
          <button type="button" onClick={onRestart} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-softBlue-200 bg-white px-6 py-3 font-bold text-navy-950 transition hover:bg-softBlue-50">
            Ulangi Assessment dari Awal
          </button>
          <button type="button" onClick={onBack} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-softBlue-200 bg-white px-6 py-3 font-bold text-navy-950 transition hover:bg-softBlue-50">
            Ubah Assessment
          </button>
          <button type="button" onClick={onContinue} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy-950 px-8 py-3 font-bold text-white transition hover:bg-navy-800">
            Lanjut ke Pelatihan
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

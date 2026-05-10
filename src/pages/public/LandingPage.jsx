import { ArrowRight, CheckCircle2, HeartHandshake, LayoutDashboard } from "lucide-react";
import { features, userSteps } from "../../data/constants";
import { FeatureCard, MetricCard } from "../../components/common/Cards";

export function LandingPage({ onStart }) {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-10 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:px-8 lg:pb-16 lg:pt-14">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-softBlue-200 bg-white px-3 py-2 text-sm font-bold text-navy-900 shadow-sm">
            <HeartHandshake size={18} aria-hidden="true" />
            Platform karier inklusif berbasis skill
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-navy-950 sm:text-5xl lg:text-6xl">
            Inkluvia.id
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
            Prototype frontend untuk membantu penyandang disabilitas mengembangkan skill, menemukan pekerjaan yang sesuai,
            dan membangun karier berkelanjutan bersama perusahaan inklusif.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-navy-950 px-6 text-base font-bold text-white hover:bg-navy-800"
            >
              Mulai Prototype
              <ArrowRight size={20} aria-hidden="true" />
            </button>
            <a
              href="#fitur"
              className="inline-flex h-14 items-center justify-center rounded-md border border-softBlue-200 bg-white px-6 text-base font-bold text-navy-950 hover:bg-softBlue-50"
            >
              Lihat Fitur
            </a>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {["Skill development", "Job matching", "Career growth"].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-md bg-white px-3 py-3 text-sm font-bold text-slate-700 shadow-sm">
                <CheckCircle2 className="text-softBlue-500" size={18} aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between border-b border-softBlue-100 pb-4">
            <div>
              <p className="text-sm font-bold text-softBlue-500">Smart Match Preview</p>
              <h2 className="mt-1 text-2xl font-bold text-navy-950">Dashboard Kandidat</h2>
            </div>
            <LayoutDashboard className="text-navy-900" size={28} aria-hidden="true" />
          </div>
          <div className="mt-5 grid gap-4">
            <div className="rounded-md bg-softBlue-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-navy-950">UI Designer Junior</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">PT Akses Digital Indonesia</p>
                </div>
                <span className="rounded-md bg-navy-950 px-3 py-2 text-sm font-bold text-white">86%</span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
                <div className="h-full w-[86%] rounded-full bg-softBlue-500" />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <MetricCard label="Trust Score" value="78" />
              <MetricCard label="Skill Level" value="Intermediate" />
            </div>
          </div>
        </div>
      </section>

      <section id="fitur" className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase text-softBlue-500">Fitur MVP</p>
            <h2 className="mt-3 text-3xl font-bold text-navy-950">Fokus pada alur inti pengguna</h2>
            <p className="mt-4 leading-7 text-slate-600">Prototype frontend only dengan dummy data dan local state.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase text-softBlue-500">User Workflow</p>
            <h2 className="mt-3 text-3xl font-bold text-navy-950">Dibangun bertahap dari onboarding sampai karier</h2>
          </div>
          <div className="grid gap-3">
            {userSteps.map((step, index) => (
              <div key={step} className="flex items-center gap-4 rounded-md border border-softBlue-100 bg-white p-4 shadow-sm">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-softBlue-100 font-bold text-navy-950">
                  {index + 1}
                </span>
                <span className="font-bold text-navy-950">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

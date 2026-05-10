import { CheckCircle2 } from "lucide-react";

export function MetricCard({ label, value }) {
  return (
    <div className="rounded-md border border-softBlue-100 bg-white p-4">
      <p className="text-sm font-bold text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-bold text-navy-950">{value}</p>
    </div>
  );
}

export function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <article className="rounded-md border border-softBlue-100 bg-white p-5 shadow-sm">
      <span className="grid h-12 w-12 place-items-center rounded-md bg-softBlue-100 text-navy-950">
        <Icon size={23} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-navy-950">{feature.title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
    </article>
  );
}

export function InfoList({ title, items }) {
  return (
    <div className="rounded-md border border-softBlue-100 p-4">
      <h3 className="font-bold text-navy-950">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {(items.length ? items : ["Belum dipilih"]).map((item) => (
          <span key={item} className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DashboardFact({ label, value, light = false }) {
  return (
    <div className={`rounded-md p-4 ${light ? "bg-softBlue-50" : "border border-white/15 bg-white/10"}`}>
      <p className={`text-sm font-bold ${light ? "text-slate-500" : "text-softBlue-200"}`}>{label}</p>
      <p className={`mt-2 text-lg font-bold ${light ? "text-navy-950" : "text-white"}`}>{value}</p>
    </div>
  );
}

export function DetailBlock({ title, items }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-navy-950">{title}</h2>
      <ul className="mt-3 grid gap-3 leading-7 text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <CheckCircle2 className="mt-1 shrink-0 text-softBlue-500" size={18} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProgressRow({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="font-bold text-navy-950">{label}</p>
        <p className="font-bold text-slate-600">{value}%</p>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-softBlue-50">
        <div className="h-full rounded-full bg-softBlue-500" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

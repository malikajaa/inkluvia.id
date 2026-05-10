import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export function TextField({ label, placeholder, type = "text", value, onChange }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-navy-950">
      {label}
      <input
        className="h-12 rounded-md border border-softBlue-200 px-4 py-3 font-medium text-slate-800"
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={onChange}
      />
    </label>
  );
}

export function SelectField({ label, value, onChange, options }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-navy-950">
      {label}
      <select
        className="h-12 rounded-md border border-softBlue-200 bg-white px-4 py-3 font-medium text-slate-800"
        value={value}
        onChange={onChange}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function TagSelector({ title, options, selected, onToggle }) {
  return (
    <div className="mt-7">
      <h3 className="text-base font-bold text-navy-950">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              className={`rounded-md border px-4 py-3 text-sm font-bold ${
                active
                  ? "border-navy-950 bg-navy-950 text-white"
                  : "border-softBlue-200 bg-white text-navy-950 hover:bg-softBlue-50"
              }`}
              aria-pressed={active}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function OptionCard({ title, description, active, onClick, icon: Icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border p-4 text-left transition ${
        active ? "border-navy-950 bg-softBlue-50 shadow-sm" : "border-softBlue-100 bg-white hover:bg-softBlue-50"
      }`}
      aria-pressed={active}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-md bg-navy-950 text-white">
          <Icon size={21} aria-hidden="true" />
        </span>
        {active ? <CheckCircle2 className="text-softBlue-500" size={22} aria-hidden="true" /> : null}
      </div>
      <h3 className="mt-4 font-bold text-navy-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </button>
  );
}

export function FormActions({ onBack, onContinue, continueLabel }) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Kembali
      </button>
      <button
        type="button"
        onClick={onContinue}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800"
      >
        {continueLabel}
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

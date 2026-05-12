import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import {
  disabilityOptions,
  jobInterestOptions,
  skillOptions,
  workPreferenceOptions,
} from "../../data/constants";
import { OptionCard, SelectField, TagSelector, TextField } from "../../components/common/FormControls";

export function UserOnboardingPage({ profile, onProfileChange, onBack, onContinue }) {
  const updateProfile = (key, value) => onProfileChange({ ...profile, [key]: value });
  const toggleListValue = (key, value) => {
    const current = profile[key];
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    onProfileChange({ ...profile, [key]: next });
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-soft sm:p-8">
        <div className="mb-8 border-b border-softBlue-100 pb-6">
          <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">Lengkapi Profil Anda</h1>
          <p className="mt-2 text-sm text-slate-600">
            Data ini membantu kami memberikan rekomendasi pekerjaan dan pelatihan terbaik untuk Anda.
          </p>
        </div>

        <h2 className="text-xl font-bold text-navy-950">Apa tujuan utama Anda?</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <OptionCard
            title="Ingin bekerja segera"
            description="Fokus pada rekomendasi pekerjaan."
            active={profile.goal === "work"}
            onClick={() => updateProfile("goal", "work")}
            icon={BriefcaseBusiness}
          />
          <OptionCard
            title="Ingin belajar dulu"
            description="Fokus pada pelatihan & pengembangan skill."
            active={profile.goal === "learn"}
            onClick={() => updateProfile("goal", "learn")}
            icon={GraduationCap}
          />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <TextField label="Nama lengkap" value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} />
          <TextField label="Lokasi" value={profile.location} onChange={(event) => updateProfile("location", event.target.value)} />
          <SelectField label="Jenis disabilitas (Opsional)" value={profile.disability} onChange={(event) => updateProfile("disability", event.target.value)} options={disabilityOptions} />
          <SelectField label="Preferensi kerja" value={profile.preference} onChange={(event) => updateProfile("preference", event.target.value)} options={workPreferenceOptions} />
        </div>

        <div className="mt-8 space-y-6">
          <TagSelector title="Skill yang dimiliki" options={skillOptions} selected={profile.skills} onToggle={(value) => toggleListValue("skills", value)} />
          <TagSelector title="Minat pekerjaan" options={jobInterestOptions} selected={profile.interests} onToggle={(value) => toggleListValue("interests", value)} />
        </div>

        <div className="mt-10 flex justify-end pt-6 border-t border-softBlue-100">
          <button type="button" onClick={onContinue} className="inline-flex h-12 items-center justify-center rounded-lg bg-navy-950 px-8 font-bold text-white transition hover:bg-navy-800">
            Simpan & Lanjut ke Assessment
          </button>
        </div>
      </div>
    </section>
  );
}

import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import {
  disabilityOptions,
  jobInterestOptions,
  skillOptions,
  workPreferenceOptions,
} from "../../data/constants";
import { FormActions, OptionCard, SelectField, TagSelector, TextField } from "../../components/common/FormControls";
import { ProgressList } from "../../components/common/ProgressList";

export function UserOnboardingPage({ profile, onProfileChange, onBack, onContinue }) {
  const updateProfile = (key, value) => onProfileChange({ ...profile, [key]: value });
  const toggleListValue = (key, value) => {
    const current = profile[key];
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    onProfileChange({ ...profile, [key]: next });
  };

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
      <aside className="rounded-md bg-white p-6 shadow-soft lg:p-8">
        <p className="text-sm font-bold uppercase text-softBlue-500">User Side</p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">QuickStart Onboarding</h1>
        <p className="mt-4 leading-7 text-slate-600">
          Profil awal digunakan untuk Skill Classification dan rekomendasi Smart Match.
        </p>
        <ProgressList activeIndex={1} tone="light" />
      </aside>

      <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-7 lg:p-8">
        <h2 className="text-2xl font-bold text-navy-950">Tujuan utama</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <OptionCard
            title="Ingin bekerja segera"
            description="Fokus pada Smart Match dan rekomendasi pekerjaan."
            active={profile.goal === "work"}
            onClick={() => updateProfile("goal", "work")}
            icon={BriefcaseBusiness}
          />
          <OptionCard
            title="Ingin belajar dulu"
            description="Fokus pada Smart Skill Pathway dan training recommendation."
            active={profile.goal === "learn"}
            onClick={() => updateProfile("goal", "learn")}
            icon={GraduationCap}
          />
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <TextField label="Nama lengkap" value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} />
          <TextField label="Lokasi" value={profile.location} onChange={(event) => updateProfile("location", event.target.value)} />
          <SelectField label="Disability type" value={profile.disability} onChange={(event) => updateProfile("disability", event.target.value)} options={disabilityOptions} />
          <SelectField label="Preferensi kerja" value={profile.preference} onChange={(event) => updateProfile("preference", event.target.value)} options={workPreferenceOptions} />
        </div>

        <TagSelector title="Skill yang dimiliki" options={skillOptions} selected={profile.skills} onToggle={(value) => toggleListValue("skills", value)} />
        <TagSelector title="Minat pekerjaan" options={jobInterestOptions} selected={profile.interests} onToggle={(value) => toggleListValue("interests", value)} />
        <FormActions onBack={onBack} onContinue={onContinue} continueLabel="Lanjut ke Skill Assessment" />
      </div>
    </section>
  );
}

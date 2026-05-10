import { Building2 } from "lucide-react";
import {
  accommodationOptions,
  hiringNeedOptions,
  industryOptions,
  workPreferenceOptions,
} from "../../data/constants";
import { FormActions, SelectField, TagSelector, TextField } from "../../components/common/FormControls";

export function CompanyOnboardingPage({ companyProfile, onCompanyProfileChange, onBack, onContinue }) {
  const updateCompanyProfile = (key, value) => onCompanyProfileChange({ ...companyProfile, [key]: value });
  const toggleListValue = (key, value) => {
    const current = companyProfile[key];
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    onCompanyProfileChange({ ...companyProfile, [key]: next });
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-md border border-softBlue-100 bg-white p-6 shadow-soft sm:p-8">
        <div className="rounded-md bg-softBlue-50 p-5">
          <Building2 className="text-navy-950" size={32} aria-hidden="true" />
          <h1 className="mt-4 text-3xl font-bold text-navy-950">QuickStart Company</h1>
          <p className="mt-3 leading-7 text-slate-600">
            Lengkapi konteks perusahaan untuk memulai pencarian kandidat dan mengelola rekrutmen inklusif.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <TextField label="Nama perusahaan" value={companyProfile.companyName} onChange={(event) => updateCompanyProfile("companyName", event.target.value)} />
          <TextField label="Lokasi perusahaan" value={companyProfile.location} onChange={(event) => updateCompanyProfile("location", event.target.value)} />
          <SelectField label="Industri" value={companyProfile.industry} onChange={(event) => updateCompanyProfile("industry", event.target.value)} options={industryOptions} />
          <SelectField label="Mode kerja utama" value={companyProfile.workMode} onChange={(event) => updateCompanyProfile("workMode", event.target.value)} options={workPreferenceOptions} />
        </div>

        <TagSelector title="Kebutuhan hiring" options={hiringNeedOptions} selected={companyProfile.hiringNeeds} onToggle={(value) => toggleListValue("hiringNeeds", value)} />
        <TagSelector title="Dukungan aksesibilitas yang tersedia" options={accommodationOptions} selected={companyProfile.accommodations} onToggle={(value) => toggleListValue("accommodations", value)} />
        <FormActions onBack={onBack} onContinue={onContinue} continueLabel="Buka Employer Dashboard" />
      </div>
    </section>
  );
}

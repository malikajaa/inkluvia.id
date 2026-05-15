import { Briefcase, Building2, CheckCircle2, Edit3, Globe, MapPin, Shield, Tag, Users } from "lucide-react";
import { useState } from "react";
import { accommodationOptions, hiringNeedOptions, industryOptions, workPreferenceOptions } from "../../data/constants";

export function CompanyProfilePage({ companyProfile, onCompanyProfileChange, onNavigate }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(companyProfile);

  const update = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }));
  const toggleList = (key, value) => {
    setDraft((prev) => {
      const current = prev[key] || [];
      return { ...prev, [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] };
    });
  };

  const save = () => {
    onCompanyProfileChange(draft);
    setEditing(false);
  };

  const cp = editing ? draft : companyProfile;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Company Admin</p>
          <h1 className="mt-2 text-3xl font-bold text-navy-950">Profil Perusahaan</h1>
        </div>
        {!editing ? (
          <button
            type="button"
            onClick={() => { setDraft(companyProfile); setEditing(true); }}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-softBlue-200 bg-white px-4 text-sm font-bold text-navy-950 hover:bg-softBlue-50"
          >
            <Edit3 size={15} /> Edit Profil
          </button>
        ) : (
          <div className="flex gap-2">
            <button type="button" onClick={save} className="inline-flex h-10 items-center gap-2 rounded-lg bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800">
              <CheckCircle2 size={15} /> Simpan
            </button>
            <button type="button" onClick={() => setEditing(false)} className="inline-flex h-10 items-center px-4 text-sm font-bold text-slate-600 rounded-lg border border-slate-200 hover:bg-slate-50">
              Batal
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col gap-6">
          {/* Identitas perusahaan */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5 border-b border-softBlue-100 pb-4">
              <Building2 className="text-softBlue-600" size={22} />
              <h2 className="text-xl font-bold text-navy-950">Identitas Perusahaan</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Nama Perusahaan", key: "companyName", icon: Building2 },
                { label: "Lokasi", key: "location", icon: MapPin },
              ].map(({ label, key, icon: Icon }) => (
                <div key={key}>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">{label}</label>
                  {editing ? (
                    <input
                      type="text"
                      value={cp[key] || ""}
                      onChange={(e) => update(key, e.target.value)}
                      className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
                    />
                  ) : (
                    <div className="flex items-center gap-2 rounded-lg bg-softBlue-50 px-3 py-2.5">
                      <Icon size={14} className="text-slate-500" />
                      <span className="text-sm font-semibold text-navy-950">{cp[key] || "-"}</span>
                    </div>
                  )}
                </div>
              ))}
              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-700">Industri</label>
                {editing ? (
                  <select
                    value={cp.industry || ""}
                    onChange={(e) => update("industry", e.target.value)}
                    className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
                  >
                    {industryOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg bg-softBlue-50 px-3 py-2.5">
                    <Tag size={14} className="text-slate-500" />
                    <span className="text-sm font-semibold text-navy-950">{cp.industry || "-"}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-700">Mode Kerja</label>
                {editing ? (
                  <select
                    value={cp.workMode || ""}
                    onChange={(e) => update("workMode", e.target.value)}
                    className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
                  >
                    {workPreferenceOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg bg-softBlue-50 px-3 py-2.5">
                    <Globe size={14} className="text-slate-500" />
                    <span className="text-sm font-semibold text-navy-950">{cp.workMode || "-"}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Kebutuhan Hiring */}
          <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5 border-b border-softBlue-100 pb-4">
              <Briefcase className="text-softBlue-600" size={22} />
              <h2 className="text-xl font-bold text-navy-950">Kebutuhan Hiring</h2>
            </div>
            {editing ? (
              <div className="flex flex-wrap gap-2">
                {hiringNeedOptions.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => toggleList("hiringNeeds", o)}
                    className={`rounded-full border px-3 py-1.5 text-sm font-bold transition ${(cp.hiringNeeds || []).includes(o) ? "border-navy-950 bg-navy-950 text-white" : "border-softBlue-200 bg-white text-navy-950 hover:bg-softBlue-50"}`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {(cp.hiringNeeds || []).map((n) => (
                  <span key={n} className="rounded-full bg-navy-950 px-3 py-1.5 text-sm font-bold text-white">{n}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Aksesibilitas */}
        <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm self-start">
          <div className="flex items-center gap-3 mb-5 border-b border-softBlue-100 pb-4">
            <Shield className="text-softBlue-600" size={22} />
            <h2 className="text-xl font-bold text-navy-950">Dukungan Aksesibilitas</h2>
          </div>
          <p className="text-sm text-slate-600 mb-4">Fitur aksesibilitas yang disediakan perusahaan untuk karyawan dengan disabilitas.</p>
          {editing ? (
            <div className="flex flex-wrap gap-2">
              {accommodationOptions.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => toggleList("accommodations", o)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${(cp.accommodations || []).includes(o) ? "border-emerald-500 bg-emerald-500 text-white" : "border-softBlue-200 bg-white text-navy-950 hover:bg-softBlue-50"}`}
                >
                  {o}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(cp.accommodations || []).map((a) => (
                <span key={a} className="flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 size={12} /> {a}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 rounded-lg bg-softBlue-50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users size={16} className="text-softBlue-600" />
              <span className="text-sm font-bold text-navy-950">Inklusivitas Score</span>
            </div>
            <p className="text-3xl font-extrabold text-navy-950">{Math.min(100, (cp.accommodations?.length || 0) * 17)}%</p>
            <p className="text-xs text-slate-500 mt-1">Berdasarkan jumlah dukungan aksesibilitas yang disediakan</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PostJobPage({ onNavigate }) {
  const [form, setForm] = useState({
    title: "", location: "", workType: "Remote", salary: "", level: "Junior", description: "",
  });
  const [posted, setPosted] = useState(false);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handlePost = () => {
    if (!form.title.trim() || !form.description.trim()) return;
    setPosted(true);
  };

  if (posted) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 mx-auto mb-6">
          <CheckCircle2 className="text-emerald-500" size={40} />
        </div>
        <h1 className="text-3xl font-bold text-navy-950">Lowongan Berhasil Diposting!</h1>
        <p className="mt-3 text-slate-600">Lowongan "{form.title}" akan segera muncul di Smart Match kandidat yang relevan.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => { setPosted(false); setForm({ title: "", location: "", workType: "Remote", salary: "", level: "Junior", description: "" }); }}
            className="rounded-lg border border-softBlue-200 px-5 py-2.5 font-bold text-navy-950 hover:bg-softBlue-50"
          >
            Posting Lagi
          </button>
          <button
            type="button"
            onClick={() => onNavigate("candidate-list")}
            className="rounded-lg bg-navy-950 px-5 py-2.5 font-bold text-white hover:bg-navy-800"
          >
            Lihat Kandidat
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-softBlue-500">Company Admin</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-950">Posting Lowongan</h1>
        <p className="mt-2 text-slate-600">Buat lowongan baru yang akan dicocokkan dengan kandidat inklusif.</p>
      </div>
      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-bold text-slate-700">Nama Posisi *</label>
            <input
              type="text"
              placeholder="cth. UI Designer Junior"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-700">Lokasi</label>
            <input
              type="text"
              placeholder="cth. Makassar / Remote"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-700">Mode Kerja</label>
            <select
              value={form.workType}
              onChange={(e) => update("workType", e.target.value)}
              className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
            >
              {["Remote", "Hybrid", "On-site"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-700">Range Gaji</label>
            <input
              type="text"
              placeholder="cth. Rp 4-6 juta"
              value={form.salary}
              onChange={(e) => update("salary", e.target.value)}
              className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-700">Level</label>
            <select
              value={form.level}
              onChange={(e) => update("level", e.target.value)}
              className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500"
            >
              {["Entry", "Junior", "Mid", "Senior"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-bold text-slate-700">Deskripsi Pekerjaan *</label>
            <textarea
              rows={5}
              placeholder="Jelaskan tanggung jawab, kualifikasi, dan dukungan aksesibilitas yang tersedia..."
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="w-full rounded-lg border border-softBlue-200 px-3 py-2.5 text-sm outline-none focus:border-softBlue-500 resize-none"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end border-t border-softBlue-100 pt-5">
          <button
            type="button"
            onClick={handlePost}
            disabled={!form.title.trim() || !form.description.trim()}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-navy-950 px-8 font-bold text-white hover:bg-navy-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <Briefcase size={18} /> Posting Lowongan
          </button>
        </div>
      </div>
    </section>
  );
}

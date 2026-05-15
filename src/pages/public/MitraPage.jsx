import { Building2, GraduationCap, Heart, Mail, Users } from "lucide-react";
import { mitraList } from "../../data/mitra";

const typeIcon = {
  "Lembaga Pelatihan": GraduationCap,
  "Komunitas Disabilitas": Heart,
  "Perusahaan Inklusif": Building2,
  "UMKM": Users,
  "UMKM Kreatif": Users,
};

export function MitraPage() {
  const types = [...new Set(mitraList.map((m) => m.type))];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-bold uppercase text-softBlue-500">Ekosistem Inkluvia.id</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
          Mitra Platform
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Inkluvia.id berkolaborasi dengan lembaga pelatihan, perusahaan inklusif, UMKM, dan komunitas disabilitas untuk membangun ekosistem karier yang setara dan berkelanjutan.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Mitra", value: mitraList.length },
          { label: "Perusahaan Inklusif", value: mitraList.filter((m) => m.type === "Perusahaan Inklusif").length },
          { label: "Lembaga Pelatihan", value: mitraList.filter((m) => m.type === "Lembaga Pelatihan").length },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl border border-softBlue-100 bg-white p-6 text-center shadow-sm">
            <p className="text-4xl font-extrabold text-navy-950">{value}</p>
            <p className="mt-2 text-sm font-semibold text-slate-600">{label}</p>
          </div>
        ))}
      </div>

      {/* Grouped by type */}
      <div className="flex flex-col gap-10">
        {types.map((type) => {
          const Icon = typeIcon[type] ?? Building2;
          const filtered = mitraList.filter((m) => m.type === type);
          return (
            <div key={type}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-950 text-white">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold text-navy-950">{type}</h2>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((mitra) => (
                  <MitraCard key={mitra.id} mitra={mitra} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-12 rounded-2xl bg-navy-950 p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Ingin Menjadi Mitra Inkluvia.id?</h2>
        <p className="mt-3 text-softBlue-100">
          Bergabunglah dengan ekosistem inklusif kami. Hubungi tim Inkluvia untuk informasi program kemitraan.
        </p>
        <a
          href="mailto:partner@inkluvia.id"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-navy-950 transition hover:bg-softBlue-50"
        >
          <Mail size={18} />
          partner@inkluvia.id
        </a>
      </div>
    </section>
  );
}

function MitraCard({ mitra }) {
  return (
    <article className="flex flex-col rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${mitra.color}`}>
          {mitra.logo}
        </span>
        <div>
          <h3 className="font-bold text-navy-950">{mitra.name}</h3>
          <p className="text-xs font-semibold text-softBlue-600">{mitra.type}</p>
        </div>
      </div>

      <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">{mitra.description}</p>

      <div className="mt-4 border-t border-softBlue-100 pt-4">
        <p className="text-xs font-bold uppercase text-slate-500 mb-2">Program</p>
        <div className="flex flex-wrap gap-2">
          {mitra.programs.map((p) => (
            <span key={p} className="rounded-md bg-softBlue-50 px-2 py-1 text-xs font-semibold text-navy-950 border border-softBlue-100">
              {p}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
        <span className="font-bold text-navy-950">Kemitraan: </span>{mitra.partnership}
      </div>

      <div className="mt-4 flex gap-3">
        <a
          href={`mailto:${mitra.contact}`}
          className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-navy-950 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          <Mail size={14} />
          Hubungi
        </a>
        <button
          type="button"
          className="flex-1 h-10 rounded-lg border border-softBlue-200 text-sm font-bold text-navy-950 transition hover:bg-softBlue-50"
        >
          Lihat Program
        </button>
      </div>
    </article>
  );
}

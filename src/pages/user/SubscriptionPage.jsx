import { CheckCircle2, Sparkles, X, CreditCard } from "lucide-react";

export function SubscriptionPage({ onBack, onSubscribe }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-navy-950 sm:text-5xl">Maksimalkan Peluang Karier Anda</h1>
        <p className="mt-4 text-xl text-slate-600">Upgrade ke Inkluvia Pro untuk mendapatkan akses penuh ke Smart Matching, Pelatihan Bersertifikat, dan prioritas lamaran.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Paket Gratis */}
        <div className="rounded-2xl border border-softBlue-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-navy-950">Inkluvia Basic</h2>
          <p className="mt-2 text-slate-600">Akses dasar untuk memulai pencarian kerja.</p>
          <div className="mt-6 flex items-baseline text-5xl font-extrabold text-navy-950">
            Gratis
          </div>
          <p className="mt-1 text-sm text-slate-500">Selamanya</p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3 text-slate-700">
              <CheckCircle2 className="text-emerald-500" size={20} />
              <span>Profil Pengguna Inklusif</span>
            </li>
            <li className="flex items-center gap-3 text-slate-700">
              <CheckCircle2 className="text-emerald-500" size={20} />
              <span>1x Skill Assessment Dasar / bulan</span>
            </li>
            <li className="flex items-center gap-3 text-slate-700">
              <CheckCircle2 className="text-emerald-500" size={20} />
              <span>Rekomendasi Pekerjaan (Terbatas)</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <X className="text-slate-300" size={20} />
              <span>Akses Modul Pelatihan</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <X className="text-slate-300" size={20} />
              <span>Sertifikasi Kemampuan</span>
            </li>
            <li className="flex items-center gap-3 text-slate-400">
              <X className="text-slate-300" size={20} />
              <span>Simulasi Interview Eksklusif</span>
            </li>
          </ul>

          <button onClick={onBack} className="mt-10 w-full rounded-xl border-2 border-softBlue-200 bg-white py-4 font-bold text-navy-950 transition hover:bg-softBlue-50">
            Tetap di Basic
          </button>
        </div>

        {/* Paket Pro */}
        <div className="relative rounded-2xl border-2 border-softBlue-500 bg-navy-950 p-8 shadow-xl">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-yellow-400 px-4 py-1 text-sm font-extrabold text-yellow-950 shadow-md flex items-center gap-1 border border-yellow-300">
            <Sparkles size={16} /> Paling Populer
          </div>
          <h2 className="text-2xl font-bold text-white">Inkluvia Pro</h2>
          <p className="mt-2 text-softBlue-100">Buka semua fitur Smart Matching & Pelatihan.</p>
          <div className="mt-6 flex items-baseline text-5xl font-extrabold text-white">
            Rp 49.000
            <span className="ml-1 text-xl font-medium text-softBlue-200">/bulan</span>
          </div>

          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-softBlue-400" size={20} />
              <span>Smart Job Matching Tanpa Batas</span>
            </li>
            <li className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-softBlue-400" size={20} />
              <span>Laporan Gap Skill Mendalam</span>
            </li>
            <li className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-softBlue-400" size={20} />
              <span>Akses Penuh ke Semua Pelatihan</span>
            </li>
            <li className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-softBlue-400" size={20} />
              <span>Sertifikat Kelulusan Terverifikasi</span>
            </li>
            <li className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-softBlue-400" size={20} />
              <span>Prioritas Rekomendasi ke Perusahaan</span>
            </li>
            <li className="flex items-center gap-3 text-white">
              <CheckCircle2 className="text-softBlue-400" size={20} />
              <span>1x Simulasi Interview / bulan</span>
            </li>
          </ul>

          <button onClick={onSubscribe} className="mt-10 w-full rounded-xl bg-white py-4 font-bold text-navy-950 shadow-xl transition hover:bg-softBlue-50 flex justify-center items-center gap-2">
            <CreditCard size={20} className="text-softBlue-600" />
            Berlangganan Sekarang
          </button>
        </div>
      </div>
    </section>
  );
}

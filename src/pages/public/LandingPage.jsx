import { ArrowRight, HeartHandshake, CheckCircle2, Briefcase, Brain, GraduationCap, Users } from "lucide-react";
import { useState, useEffect } from "react";

const features = [
  {
    id: 1,
    title: "Smart Job Matching",
    icon: <Briefcase size={28} />,
    description: "Algoritma cerdas kami menghubungkan Anda dengan lowongan kerja yang paling sesuai secara otomatis.",
    benefits: [
      "Pencocokan akurat berdasarkan keahlian teknis (Hard Skills)",
      "Memastikan dukungan aksesibilitas yang tepat di perusahaan",
      "Rekomendasi pekerjaan diperbarui secara real-time"
    ]
  },
  {
    id: 2,
    title: "Asesmen Kompetensi Inklusif",
    icon: <Brain size={28} />,
    description: "Ketahui tingkat keahlian Anda saat ini dengan sistem asesmen yang ramah untuk semua ragam disabilitas.",
    benefits: [
      "Laporan gap skill yang detail dan transparan",
      "Format pengerjaan tes yang fleksibel sesuai aksesibilitas",
      "Membantu memetakan arah karier Anda selanjutnya"
    ]
  },
  {
    id: 3,
    title: "Pelatihan & Sertifikasi",
    icon: <GraduationCap size={28} />,
    description: "Tingkatkan nilai tawar dan portofolio Anda melalui berbagai modul pembelajaran bersertifikat.",
    benefits: [
      "Rekomendasi kelas yang dikurasi sesuai hasil asesmen",
      "Pilihan format belajar yang beragam (Online/Hybrid/On-site)",
      "Sertifikat resmi dari mitra penyedia tepercaya"
    ]
  },
  {
    id: 4,
    title: "Komunitas & Mentoring",
    icon: <Users size={28} />,
    description: "Bangun jaringan profesional yang kuat bersama sesama talenta hebat dan mentor berpengalaman.",
    benefits: [
      "Forum diskusi aman untuk berbagi pengalaman",
      "Kesempatan sesi 1-on-1 dengan mentor profesional",
      "Dukungan penuh dari ekosistem yang suportif"
    ]
  }
];

export function LandingPage({ onStart }) {
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000); // 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section (Transparent / Glass) */}
      <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-softBlue-200 to-softBlue-500 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
          <div className="mx-auto max-w-3xl bg-white/40 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/50 shadow-sm">
            <h1 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl mb-4 leading-tight">
              Membangun Kesetaraan,<br />
              <span className="text-softBlue-600">Mewujudkan Impian</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
              Inkluvia adalah platform yang menghubungkan talenta penyandang disabilitas dengan peluang kerja inklusif melalui <i>smart-matching</i> dan pelatihan bersertifikat.
            </p>
            <div className="mt-8 flex items-center justify-center gap-x-6">
              <button
                onClick={onStart}
                className="rounded-full bg-navy-950 px-8 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:bg-navy-800 hover:-translate-y-1 flex items-center gap-2"
              >
                Mulai Sekarang <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section (Auto-Rotating) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-navy-950 sm:text-4xl">Fitur Unggulan Inkluvia</h2>
          <p className="mt-4 text-lg text-slate-600">Teknologi kami dirancang khusus untuk mendukung kemajuan karier Anda.</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-softBlue-100 to-transparent opacity-80 blur-xl transition-all duration-1000"></div>
            <img 
              src="/assets/inclusive_team.png" 
              alt="Tim inklusif berkolaborasi" 
              className="relative rounded-[2rem] shadow-2xl w-full object-cover aspect-square md:aspect-[4/3] lg:aspect-square ring-1 ring-slate-900/5 transition-opacity duration-500"
            />
            {/* Floating indicator */}
            <div className="absolute -bottom-6 right-6 bg-white rounded-2xl shadow-xl p-5 border border-softBlue-100 flex items-center gap-4 animate-bounce">
              <div className="h-12 w-12 rounded-full bg-softBlue-100 flex items-center justify-center text-softBlue-600 transition-all duration-500">
                {features[activeFeature].icon}
              </div>
              <div>
                <p className="text-sm font-bold text-navy-950">Sedang Aktif</p>
                <p className="text-xs font-semibold text-softBlue-600">{features[activeFeature].title}</p>
              </div>
            </div>
          </div>
          
          {/* Content Side */}
          <div className="flex flex-col justify-center min-h-[420px]">
            {/* Tab indicators */}
            <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
              {features.map((feat, index) => (
                <button 
                  key={feat.id}
                  onClick={() => setActiveFeature(index)}
                  className={`h-3 rounded-full transition-all duration-500 ease-out ${
                    activeFeature === index ? "w-16 bg-navy-950" : "w-8 bg-softBlue-200 hover:bg-softBlue-400"
                  }`}
                  aria-label={`Lihat fitur ${feat.title}`}
                />
              ))}
            </div>

            {/* Changing Content */}
            <div className="transition-all duration-500 ease-in-out transform">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-softBlue-50 rounded-xl text-softBlue-600 border border-softBlue-100">
                  {features[activeFeature].icon}
                </div>
                <h3 className="text-3xl font-extrabold text-navy-950 leading-tight">
                  {features[activeFeature].title}
                </h3>
              </div>
              
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                {features[activeFeature].description}
              </p>
              
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h4 className="font-bold text-navy-950 mb-4 text-sm uppercase tracking-wider">Benefit untuk Anda:</h4>
                <ul className="space-y-4">
                  {features[activeFeature].benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={20} />
                      <span className="font-medium text-lg leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

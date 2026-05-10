import { BadgeCheck, BriefcaseBusiness, Building2, GraduationCap, ShieldCheck, Users } from "lucide-react";

export const features = [
  {
    title: "Skill Classification",
    description: "Assessment awal untuk memetakan level skill, minat kerja, dan gap kompetensi.",
    icon: BadgeCheck,
  },
  {
    title: "Smart Match",
    description: "Rekomendasi pekerjaan dengan persentase kecocokan berdasarkan profil pengguna.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Trust Evidence",
    description: "Portofolio, sertifikat, dan badge skill untuk memperkuat kredibilitas kandidat.",
    icon: ShieldCheck,
  },
  {
    title: "Smart Skill Pathway",
    description: "Roadmap belajar dan rekomendasi pelatihan untuk pengguna yang ingin meningkatkan skill.",
    icon: GraduationCap,
  },
];

export const roleOptions = [
  {
    id: "job-seeker",
    label: "Job Seeker",
    description: "Cari pekerjaan, ikuti assessment, dan bangun karier.",
    icon: Users,
  },
  {
    id: "company",
    label: "Company",
    description: "Temukan kandidat disabilitas yang sesuai kebutuhan.",
    icon: Building2,
  },
];

export const userSteps = [
  "Registrasi akun",
  "QuickStart Onboarding",
  "Skill Assessment",
  "Smart Match",
  "Career Dashboard",
];

export const skillOptions = ["Desain UI", "Administrasi", "Customer Service", "Data Entry", "Copywriting", "Digital Marketing"];
export const jobInterestOptions = ["UI Designer", "Admin Online", "Customer Support", "Data Entry Staff", "Content Writer"];
export const workPreferenceOptions = ["Remote", "Hybrid", "On-site"];
export const disabilityOptions = ["Tidak ingin menyebutkan", "Tunarungu", "Tunanetra", "Daksa", "Neurodivergent", "Lainnya"];
export const industryOptions = ["Teknologi", "UMKM", "Pendidikan", "Layanan Pelanggan", "Nonprofit"];
export const hiringNeedOptions = ["UI Designer", "Admin Online", "Customer Support", "Data Entry Staff", "Content Writer"];
export const accommodationOptions = ["Remote", "Hybrid", "Brief tertulis", "Interview online", "Jam fleksibel", "Ruang kerja tenang"];

export const assessmentQuestions = [
  {
    id: "tools",
    title: "Penguasaan tools kerja",
    description: "Kemampuan menggunakan tools utama sesuai minat pekerjaan.",
  },
  {
    id: "portfolio",
    title: "Kesiapan portofolio",
    description: "Kelengkapan contoh karya, sertifikat, atau pengalaman yang bisa ditunjukkan.",
  },
  {
    id: "communication",
    title: "Komunikasi profesional",
    description: "Kesiapan menjelaskan kemampuan, kebutuhan kerja, dan proses kolaborasi.",
  },
  {
    id: "problemSolving",
    title: "Problem solving",
    description: "Kemampuan memahami masalah, mencoba solusi, dan mengevaluasi hasil.",
  },
];

export const defaultProfile = {
  name: "Salsabila Rahma",
  location: "Makassar",
  goal: "work",
  disability: "Tidak ingin menyebutkan",
  preference: "Remote",
  skills: ["Desain UI", "Data Entry"],
  interests: ["UI Designer"],
};

export const defaultCompanyProfile = {
  companyName: "PT Akses Digital Indonesia",
  location: "Makassar",
  industry: "Teknologi",
  workMode: "Remote",
  hiringNeeds: ["UI Designer", "Admin Online"],
  accommodations: ["Remote", "Brief tertulis", "Interview online"],
};

export const defaultAssessment = {
  tools: 72,
  portfolio: 64,
  communication: 78,
  problemSolving: 70,
};

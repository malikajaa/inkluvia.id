export function calculateAssessmentResult(assessment, profile) {
  const scores = Object.values(assessment);
  const score = Math.round(scores.reduce((total, item) => total + item, 0) / scores.length);
  const level = score <= 40 ? "Basic" : score <= 70 ? "Intermediate" : "Advanced";
  const gapLabel = score <= 40 ? "Tinggi" : score <= 70 ? "Sedang" : "Rendah";
  const pathway = profile.goal === "learn" || score <= 70 ? "Smart Skill Pathway" : "Smart Match";
  const trustSeed = Math.min(96, Math.round(score * 0.72 + profile.skills.length * 5 + profile.interests.length * 4));
  const summary =
    score <= 40
      ? "Pengguna membutuhkan penguatan skill dasar, portofolio awal, dan latihan komunikasi profesional sebelum masuk rekomendasi kerja."
      : score <= 70
        ? "Pengguna sudah memiliki fondasi kompetensi yang cukup, tetapi masih perlu memperkuat portofolio dan beberapa area skill agar match pekerjaan meningkat."
        : "Pengguna memiliki kesiapan skill yang kuat dan bisa diarahkan ke rekomendasi pekerjaan dengan dukungan Trust Evidence.";

  return { score, level, gapLabel, pathway, trustSeed, summary };
}

export function calculateJobMatches(jobs, profile, result) {
  return jobs
    .map((job) => {
      const skillOverlap = job.tags.filter((tag) => profile.skills.includes(tag)).length;
      const interestMatch = profile.interests.includes(job.category) ? 8 : 0;
      const preferenceMatch = profile.preference === job.workType ? 6 : 0;
      const readinessBoost = result.level === "Advanced" ? 5 : result.level === "Intermediate" ? 2 : -4;
      const match = Math.max(
        42,
        Math.min(98, job.baseMatch + skillOverlap * 4 + interestMatch + preferenceMatch + readinessBoost),
      );

      return { ...job, match };
    })
    .sort((first, second) => second.match - first.match);
}

import { ArrowLeft, ArrowRight, Bookmark, ClipboardList, Send, UserCheck, UserRoundSearch } from "lucide-react";
import { DashboardFact, InfoList, MetricCard } from "../../components/common/Cards";

export function EmployerDashboardPage({
  companyProfile,
  candidates,
  shortlistedCandidates,
  interviewCandidates,
  onViewCandidate,
  onToggleShortlist,
  onInviteInterview,
}) {
  const pipeline = [
    ["Screening", candidates.length],
    ["Shortlist", shortlistedCandidates.length],
    ["Interview", interviewCandidates.length],
    ["Offer", 1],
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase text-softBlue-500">Company Admin Panel</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Employer Dashboard</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          {companyProfile.companyName} dapat melihat kandidat, melakukan shortlist, mengundang interview, dan memantau pipeline rekrutmen.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {pipeline.map(([label, value]) => (
          <MetricCard key={label} label={label} value={value} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
        <CandidateList
          candidates={candidates}
          shortlistedCandidates={shortlistedCandidates}
          interviewCandidates={interviewCandidates}
          onViewCandidate={onViewCandidate}
          onToggleShortlist={onToggleShortlist}
          onInviteInterview={onInviteInterview}
        />

        <aside className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
          <ClipboardList className="text-softBlue-300" size={32} aria-hidden="true" />
          <h2 className="mt-5 text-2xl font-bold">Recruitment Management</h2>
          <div className="mt-5 rounded-md border border-white/15 bg-white/10 p-4">
            <p className="text-sm font-bold text-softBlue-200">Profil perusahaan</p>
            <p className="mt-2 text-lg font-bold">{companyProfile.companyName}</p>
            <p className="mt-1 text-sm leading-6 text-softBlue-100">
              {companyProfile.industry} · {companyProfile.location} · {companyProfile.workMode}
            </p>
          </div>
          <div className="mt-6 grid gap-3">
            {pipeline.map(([label, value], index) => (
              <div key={label} className="rounded-md border border-white/15 bg-white/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold">{label}</p>
                  <span className="rounded-md bg-softBlue-300 px-3 py-1.5 text-sm font-bold text-navy-950">{value}</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full rounded-full bg-softBlue-300" style={{ width: `${Math.max(24, 100 - index * 18)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export function CandidateListPage(props) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-softBlue-500">Candidate List</p>
        <h1 className="mt-3 text-3xl font-bold text-navy-950">Kandidat yang direkomendasikan</h1>
      </div>
      <CandidateList {...props} />
    </section>
  );
}

export function RecruitmentPage({ candidates, shortlistedCandidates, interviewCandidates, onOpenCandidates }) {
  const rows = [
    ["Total kandidat", candidates.length],
    ["Shortlist", shortlistedCandidates.length],
    ["Interview", interviewCandidates.length],
    ["Offer dummy", 1],
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Recruitment Management</p>
          <h1 className="mt-3 text-3xl font-bold text-navy-950">Pipeline rekrutmen</h1>
        </div>
        <button type="button" onClick={onOpenCandidates} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
          Candidate List
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {rows.map(([label, value]) => (
          <MetricCard key={label} label={label} value={value} />
        ))}
      </div>
      <div className="mt-6 rounded-md border border-softBlue-100 bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-bold text-navy-950">Status pipeline dummy</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {["Screening", "Shortlist", "Interview", "Offer"].map((stage, index) => (
            <div key={stage} className="rounded-md bg-softBlue-50 p-4">
              <p className="font-bold text-navy-950">{stage}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-softBlue-500" style={{ width: `${100 - index * 20}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CandidateDetailPage({ candidate, shortlisted, invited, onBack, onToggleShortlist, onInviteInterview }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button type="button" onClick={onBack} className="mb-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
        <ArrowLeft size={18} aria-hidden="true" />
        Kembali
      </button>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-md border border-softBlue-100 bg-white p-6 shadow-soft sm:p-8">
          <p className="text-sm font-bold uppercase text-softBlue-500">Candidate Detail</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">{candidate.name}</h1>
          <p className="mt-3 text-lg font-semibold text-slate-700">{candidate.role}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <MetricCard label="Match" value={`${candidate.match}%`} />
            <MetricCard label="Trust Score" value={candidate.trustScore} />
            <MetricCard label="Skill Level" value={candidate.level} />
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <InfoList title="Skill kandidat" items={candidate.skills} />
            <InfoList title="Trust Evidence" items={candidate.evidence} />
          </div>
          <div className="mt-6 rounded-md bg-softBlue-50 p-5">
            <h2 className="text-xl font-bold text-navy-950">Kebutuhan akomodasi kerja</h2>
            <p className="mt-3 leading-7 text-slate-700">{candidate.accommodation}</p>
          </div>
        </article>
        <aside className="grid content-start gap-4">
          <div className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
            <UserCheck className="text-softBlue-300" size={32} aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold">Aksi rekrutmen</h2>
            <div className="mt-6 grid gap-3">
              <button type="button" onClick={onToggleShortlist} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-3 font-bold text-white hover:bg-white/15">
                <Bookmark size={18} aria-hidden="true" />
                {shortlisted ? "Masuk shortlist" : "Shortlist kandidat"}
              </button>
              <button type="button" onClick={onInviteInterview} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-softBlue-300 px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-200">
                <Send size={18} aria-hidden="true" />
                {invited ? "Interview diundang" : "Invite interview"}
              </button>
            </div>
          </div>
          <DashboardFact label="Status awal" value={candidate.status} light />
          <DashboardFact label="Shortlist" value={shortlisted ? "Ya" : "Belum"} light />
          <DashboardFact label="Interview" value={invited ? "Diundang" : "Belum"} light />
        </aside>
      </div>
    </section>
  );
}

function CandidateList({ candidates, shortlistedCandidates, interviewCandidates, onViewCandidate, onToggleShortlist, onInviteInterview }) {
  return (
    <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-center gap-2 border-b border-softBlue-100 pb-5">
        <UserRoundSearch size={22} className="text-navy-950" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-navy-950">Candidate List</h2>
      </div>
      <div className="mt-5 grid gap-4">
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            shortlisted={shortlistedCandidates.includes(candidate.id)}
            invited={interviewCandidates.includes(candidate.id)}
            onView={() => onViewCandidate(candidate.id)}
            onToggleShortlist={() => onToggleShortlist(candidate.id)}
            onInviteInterview={() => onInviteInterview(candidate.id)}
          />
        ))}
      </div>
    </div>
  );
}

function CandidateCard({ candidate, shortlisted, invited, onView, onToggleShortlist, onInviteInterview }) {
  return (
    <article className="rounded-md border border-softBlue-100 p-4 transition hover:bg-softBlue-50/50">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="text-xl font-bold text-navy-950">{candidate.name}</h3>
          <p className="mt-2 font-semibold text-slate-700">{candidate.role}</p>
          <p className="mt-2 text-sm font-bold text-slate-500">{candidate.location}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {candidate.skills.map((skill) => (
              <span key={skill} className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">{skill}</span>
            ))}
          </div>
        </div>
        <div className="min-w-[145px] rounded-md bg-softBlue-50 p-4 text-center">
          <p className="text-sm font-bold text-slate-500">Match</p>
          <p className="mt-1 text-3xl font-bold text-navy-950">{candidate.match}%</p>
          <p className="mt-2 text-sm font-bold text-slate-600">Trust {candidate.trustScore}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onView} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
          Lihat detail
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" onClick={onToggleShortlist} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
          <Bookmark size={18} aria-hidden="true" />
          {shortlisted ? "Shortlisted" : "Shortlist"}
        </button>
        <button type="button" onClick={onInviteInterview} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
          <Send size={18} aria-hidden="true" />
          {invited ? "Interview" : "Invite"}
        </button>
      </div>
    </article>
  );
}

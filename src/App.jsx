import { useMemo, useState } from "react";
import {
  defaultAssessment,
  defaultCompanyProfile,
  defaultProfile,
  roleOptions,
} from "./data/constants";
import { jobRecommendations } from "./data/jobs";
import { trainingRecommendations } from "./data/trainings";
import { communityPosts, mentors, webinars } from "./data/community";
import { candidateProfiles } from "./data/candidates";
import { calculateAssessmentResult } from "./utils/assessment";
import { calculateJobMatches } from "./utils/jobMatching";
import { PublicLayout } from "./layouts/PublicLayout";
import { UserLayout } from "./layouts/UserLayout";
import { CompanyLayout } from "./layouts/CompanyLayout";
import { LandingPage } from "./pages/public/LandingPage";
import { AuthPage } from "./pages/public/AuthPage";
import { UserOnboardingPage } from "./pages/user/UserOnboardingPage";
import { AssessmentPage, ResultPage } from "./pages/user/AssessmentPages";
import { JobDetailPage, SmartMatchPage } from "./pages/user/JobsPages";
import { CareerDashboardPage, TrainingPage } from "./pages/user/TrainingCareerPages";
import { CommunityPage } from "./pages/user/CommunityPage";
import { CompanyOnboardingPage } from "./pages/company/CompanyOnboardingPage";
import {
  CandidateDetailPage,
  CandidateListPage,
  EmployerDashboardPage,
  RecruitmentPage,
} from "./pages/company/CompanyDashboardPages";

function App() {
  const [activeRole, setActiveRole] = useState("public");
  const [activeView, setActiveView] = useState("landing");
  const [authMode, setAuthMode] = useState("register");
  const [selectedRole, setSelectedRole] = useState("job-seeker");
  const [profile, setProfile] = useState(defaultProfile);
  const [companyProfile, setCompanyProfile] = useState(defaultCompanyProfile);
  const [assessment, setAssessment] = useState(defaultAssessment);
  const [jobFilter, setJobFilter] = useState("Semua");
  const [savedJobs, setSavedJobs] = useState(["ui-designer-junior"]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(jobRecommendations[0].id);
  const [joinedCommunities, setJoinedCommunities] = useState(["forum-portfolio"]);
  const [bookedMentors, setBookedMentors] = useState([]);
  const [shortlistedCandidates, setShortlistedCandidates] = useState(["cand-salsa"]);
  const [interviewCandidates, setInterviewCandidates] = useState(["cand-bima"]);
  const [selectedCandidateId, setSelectedCandidateId] = useState(candidateProfiles[0].id);

  const roleLabel = useMemo(
    () => roleOptions.find((role) => role.id === selectedRole)?.label ?? "Job Seeker",
    [selectedRole],
  );
  const assessmentResult = useMemo(() => calculateAssessmentResult(assessment, profile), [assessment, profile]);
  const matchedJobs = useMemo(
    () => calculateJobMatches(jobRecommendations, profile, assessmentResult),
    [profile, assessmentResult],
  );
  const filteredJobs = useMemo(
    () => matchedJobs.filter((job) => jobFilter === "Semua" || job.workType === jobFilter),
    [matchedJobs, jobFilter],
  );
  const selectedJob = matchedJobs.find((job) => job.id === selectedJobId) ?? matchedJobs[0];
  const selectedCandidate = candidateProfiles.find((candidate) => candidate.id === selectedCandidateId) ?? candidateProfiles[0];

  const navigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showAuth = (mode = "register") => {
    setActiveRole("public");
    setAuthMode(mode);
    navigate("auth");
  };

  const enterPrototype = () => {
    if (selectedRole === "company") {
      setActiveRole("company");
      navigate("company-dashboard");
      return;
    }
    setActiveRole("user");
    navigate("onboarding");
  };

  const logout = () => {
    setActiveRole("public");
    navigate("landing");
  };

  const toggleSavedJob = (jobId) => {
    setSavedJobs((current) => (current.includes(jobId) ? current.filter((id) => id !== jobId) : [...current, jobId]));
  };

  const applyJob = (jobId) => {
    setAppliedJobs((current) => (current.includes(jobId) ? current : [...current, jobId]));
  };

  const toggleCommunityJoin = (communityId) => {
    setJoinedCommunities((current) =>
      current.includes(communityId) ? current.filter((id) => id !== communityId) : [...current, communityId],
    );
  };

  const bookMentor = (mentorId) => {
    setBookedMentors((current) => (current.includes(mentorId) ? current : [...current, mentorId]));
  };

  const toggleShortlist = (candidateId) => {
    setShortlistedCandidates((current) =>
      current.includes(candidateId) ? current.filter((id) => id !== candidateId) : [...current, candidateId],
    );
  };

  const inviteInterview = (candidateId) => {
    setInterviewCandidates((current) => (current.includes(candidateId) ? current : [...current, candidateId]));
  };

  if (activeRole === "company") {
    return (
      <CompanyLayout
        activeView={activeView}
        companyProfile={companyProfile}
        onNavigate={navigate}
        onLogout={logout}
      >
        {renderCompanyView({
          activeView,
          companyProfile,
          setCompanyProfile,
          candidates: candidateProfiles,
          shortlistedCandidates,
          interviewCandidates,
          selectedCandidate,
          selectedCandidateId,
          setSelectedCandidateId,
          navigate,
          toggleShortlist,
          inviteInterview,
        })}
      </CompanyLayout>
    );
  }

  if (activeRole === "user") {
    return (
      <UserLayout activeView={activeView} onNavigate={navigate} onLogout={logout}>
        {renderUserView({
          activeView,
          profile,
          setProfile,
          assessment,
          setAssessment,
          assessmentResult,
          filteredJobs,
          matchedJobs,
          jobFilter,
          setJobFilter,
          selectedJob,
          setSelectedJobId,
          savedJobs,
          appliedJobs,
          toggleSavedJob,
          applyJob,
          joinedCommunities,
          bookedMentors,
          toggleCommunityJoin,
          bookMentor,
          navigate,
        })}
      </UserLayout>
    );
  }

  return (
    <PublicLayout onNavigate={navigate} onShowAuth={showAuth}>
      {activeView === "auth" ? (
        <AuthPage
          authMode={authMode}
          selectedRole={selectedRole}
          roleLabel={roleLabel}
          onModeChange={setAuthMode}
          onRoleChange={setSelectedRole}
          onBack={() => navigate("landing")}
          onContinue={enterPrototype}
        />
      ) : (
        <LandingPage onStart={() => showAuth("register")} />
      )}
    </PublicLayout>
  );
}

function renderUserView(props) {
  const {
    activeView,
    profile,
    setProfile,
    assessment,
    setAssessment,
    assessmentResult,
    filteredJobs,
    matchedJobs,
    jobFilter,
    setJobFilter,
    selectedJob,
    setSelectedJobId,
    savedJobs,
    appliedJobs,
    toggleSavedJob,
    applyJob,
    joinedCommunities,
    bookedMentors,
    toggleCommunityJoin,
    bookMentor,
    navigate,
  } = props;

  switch (activeView) {
    case "assessment":
      return (
        <AssessmentPage
          profile={profile}
          assessment={assessment}
          result={assessmentResult}
          onAssessmentChange={setAssessment}
          onBack={() => navigate("onboarding")}
          onContinue={() => navigate("result")}
        />
      );
    case "result":
      return (
        <ResultPage
          profile={profile}
          result={assessmentResult}
          onBack={() => navigate("assessment")}
          onRestart={() => navigate("onboarding")}
          onContinue={() => navigate("smart-match")}
        />
      );
    case "smart-match":
      return (
        <SmartMatchPage
          profile={profile}
          result={assessmentResult}
          jobs={filteredJobs}
          jobFilter={jobFilter}
          savedJobs={savedJobs}
          appliedJobs={appliedJobs}
          onFilterChange={setJobFilter}
          onViewDetail={(jobId) => {
            setSelectedJobId(jobId);
            navigate("job-detail");
          }}
          onToggleSave={toggleSavedJob}
          onApply={applyJob}
          onOpenTraining={() => navigate("training")}
          onOpenCareer={() => navigate("career-dashboard")}
        />
      );
    case "job-detail":
      return (
        <JobDetailPage
          job={selectedJob}
          profile={profile}
          saved={savedJobs.includes(selectedJob.id)}
          applied={appliedJobs.includes(selectedJob.id)}
          onBack={() => navigate("smart-match")}
          onToggleSave={() => toggleSavedJob(selectedJob.id)}
          onApply={() => applyJob(selectedJob.id)}
        />
      );
    case "training":
      return (
        <TrainingPage
          profile={profile}
          result={assessmentResult}
          trainings={trainingRecommendations}
          onBack={() => navigate("smart-match")}
          onOpenCareer={() => navigate("career-dashboard")}
        />
      );
    case "career-dashboard":
      return (
        <CareerDashboardPage
          profile={profile}
          result={assessmentResult}
          jobs={matchedJobs}
          savedCount={savedJobs.length}
          appliedCount={appliedJobs.length}
          trainings={trainingRecommendations}
          onBack={() => navigate("training")}
          onOpenSmartMatch={() => navigate("smart-match")}
        />
      );
    case "community":
      return (
        <CommunityPage
          posts={communityPosts}
          webinars={webinars}
          mentors={mentors}
          joinedCommunities={joinedCommunities}
          bookedMentors={bookedMentors}
          onToggleJoin={toggleCommunityJoin}
          onBookMentor={bookMentor}
          onBack={() => navigate("career-dashboard")}
        />
      );
    case "onboarding":
    default:
      return (
        <UserOnboardingPage
          profile={profile}
          onProfileChange={setProfile}
          onBack={() => navigate("smart-match")}
          onContinue={() => navigate("assessment")}
        />
      );
  }
}

function renderCompanyView(props) {
  const {
    activeView,
    companyProfile,
    setCompanyProfile,
    candidates,
    shortlistedCandidates,
    interviewCandidates,
    selectedCandidate,
    selectedCandidateId,
    setSelectedCandidateId,
    navigate,
    toggleShortlist,
    inviteInterview,
  } = props;

  const candidateProps = {
    candidates,
    shortlistedCandidates,
    interviewCandidates,
    onViewCandidate: (candidateId) => {
      setSelectedCandidateId(candidateId);
      navigate("candidate-detail");
    },
    onToggleShortlist: toggleShortlist,
    onInviteInterview: inviteInterview,
  };

  switch (activeView) {
    case "company-onboarding":
      return (
        <CompanyOnboardingPage
          companyProfile={companyProfile}
          onCompanyProfileChange={setCompanyProfile}
          onBack={() => navigate("company-dashboard")}
          onContinue={() => navigate("company-dashboard")}
        />
      );
    case "candidate-list":
      return <CandidateListPage {...candidateProps} />;
    case "candidate-detail":
      return (
        <CandidateDetailPage
          candidate={selectedCandidate}
          shortlisted={shortlistedCandidates.includes(selectedCandidateId)}
          invited={interviewCandidates.includes(selectedCandidateId)}
          onBack={() => navigate("candidate-list")}
          onToggleShortlist={() => toggleShortlist(selectedCandidateId)}
          onInviteInterview={() => inviteInterview(selectedCandidateId)}
        />
      );
    case "recruitment":
      return (
        <RecruitmentPage
          candidates={candidates}
          shortlistedCandidates={shortlistedCandidates}
          interviewCandidates={interviewCandidates}
          onOpenCandidates={() => navigate("candidate-list")}
        />
      );
    case "company-dashboard":
    default:
      return <EmployerDashboardPage companyProfile={companyProfile} {...candidateProps} />;
  }
}

export default App;

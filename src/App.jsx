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
import { MitraPage } from "./pages/public/MitraPage";
import { UserOnboardingPage } from "./pages/user/UserOnboardingPage";
import { BerandaPages } from "./pages/user/BerandaPages";
import { AssessmentPage, ResultPage } from "./pages/user/AssessmentPages";
import { JobDetailPage, SmartMatchPage } from "./pages/user/JobsPages";
import { TrainingPage, TrainingDetailPage } from "./pages/user/TrainingCareerPages";
import { SubscriptionPage } from "./pages/user/SubscriptionPage";
import { HistoryPage } from "./pages/user/HistoryPage";
import { CommunityPage, ForumDetailPage } from "./pages/user/CommunityPage";
import { TrustEvidencePage } from "./pages/user/TrustEvidencePage";
import { ProfilePage } from "./pages/user/ProfilePage";
import { InterviewPage } from "./pages/user/InterviewPage";
import { CareerDashboardPage } from "./pages/user/CareerDashboardPage";
import { CompanyOnboardingPage } from "./pages/company/CompanyOnboardingPage";
import {
  CandidateDetailPage,
  CandidateListPage,
  EmployerDashboardPage,
  RecruitmentPage,
} from "./pages/company/CompanyDashboardPages";
import { CompanyProfilePage, PostJobPage } from "./pages/company/CompanyExtendedPages";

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
  const [appliedJobs, setAppliedJobs] = useState(["ui-designer-junior"]);
  const [selectedJobId, setSelectedJobId] = useState(jobRecommendations[0].id);
  const [enrolledTrainings, setEnrolledTrainings] = useState([trainingRecommendations[0].id]);
  const [selectedTrainingId, setSelectedTrainingId] = useState(trainingRecommendations[0].id);
  const [joinedCommunities, setJoinedCommunities] = useState(["forum-portfolio"]);
  const [bookedMentors, setBookedMentors] = useState([]);
  const [registeredWebinars, setRegisteredWebinars] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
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
  const selectedTraining = trainingRecommendations.find((t) => t.id === selectedTrainingId) ?? trainingRecommendations[0];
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

  const enrollTraining = (trainingId) => {
    setEnrolledTrainings((current) => (current.includes(trainingId) ? current : [...current, trainingId]));
  };

  const toggleCommunityJoin = (communityId) => {
    setJoinedCommunities((current) =>
      current.includes(communityId) ? current.filter((id) => id !== communityId) : [...current, communityId],
    );
  };

  const bookMentor = (mentorId) => {
    setBookedMentors((current) => (current.includes(mentorId) ? current : [...current, mentorId]));
  };

  const registerWebinar = (webinarId) => {
    setRegisteredWebinars((current) => (current.includes(webinarId) ? current : [...current, webinarId]));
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
          selectedTraining,
          setSelectedTrainingId,
          savedJobs,
          appliedJobs,
          enrolledTrainings,
          toggleSavedJob,
          applyJob,
          enrollTraining,
          joinedCommunities,
          bookedMentors,
          registeredWebinars,
          selectedPostId,
          setSelectedPostId,
          toggleCommunityJoin,
          bookMentor,
          registerWebinar,
          navigate,
        })}
      </UserLayout>
    );
  }

  if (activeRole === "public") {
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
        ) : activeView === "mitra" ? (
          <MitraPage />
        ) : (
          <LandingPage onStart={() => showAuth("register")} />
        )}
      </PublicLayout>
    );
  }

  return null;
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
    selectedTraining,
    setSelectedTrainingId,
    savedJobs,
    appliedJobs,
    enrolledTrainings,
    toggleSavedJob,
    applyJob,
    enrollTraining,
    joinedCommunities,
    bookedMentors,
    registeredWebinars,
    selectedPostId,
    setSelectedPostId,
    toggleCommunityJoin,
    bookMentor,
    registerWebinar,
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
          onBack={() => navigate("beranda")}
          onContinue={() => navigate("result")}
        />
      );
    case "result":
      return (
        <ResultPage
          profile={profile}
          result={assessmentResult}
          onBack={() => navigate("assessment")}
          onRestart={() => navigate("beranda")}
          onContinue={() => navigate("training")}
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
          onContinue={() => navigate("beranda")}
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
          onBack={() => navigate("assessment")}
          onContinue={() => navigate("smart-match")}
          onViewDetail={(id) => {
            setSelectedTrainingId(id);
            navigate("training-detail");
          }}
        />
      );
    case "training-detail":
      return (
        <TrainingDetailPage
          training={selectedTraining}
          onBack={() => navigate("training")}
          onEnroll={() => { enrollTraining(selectedTraining.id); alert("Berhasil mendaftar pelatihan!"); navigate("history"); }}
        />
      );
    case "history":
      return (
        <HistoryPage
          jobs={filteredJobs}
          trainings={trainingRecommendations}
          appliedJobs={appliedJobs}
          enrolledTrainings={enrolledTrainings}
          onBack={() => navigate("beranda")}
        />
      );

    case "community":
      if (selectedPostId) {
        const post = communityPosts.find((p) => p.id === selectedPostId);
        return (
          <ForumDetailPage
            post={post}
            joinedCommunities={joinedCommunities}
            onToggleJoin={toggleCommunityJoin}
            onBack={() => setSelectedPostId(null)}
          />
        );
      }
      return (
        <CommunityPage
          posts={communityPosts}
          webinars={webinars}
          mentors={mentors}
          joinedCommunities={joinedCommunities}
          bookedMentors={bookedMentors}
          registeredWebinars={registeredWebinars}
          onToggleJoin={toggleCommunityJoin}
          onBookMentor={bookMentor}
          onRegisterWebinar={registerWebinar}
          onViewPost={(postId) => setSelectedPostId(postId)}
          onBack={() => navigate("beranda")}
        />
      );
    case "onboarding":
      return (
        <UserOnboardingPage
          profile={profile}
          onProfileChange={setProfile}
          onBack={() => navigate("beranda")}
          onContinue={() => navigate("assessment")}
        />
      );
    case "subscription":
      return (
        <SubscriptionPage 
          onBack={() => navigate("beranda")}
          onSubscribe={() => { alert("Pembayaran berhasil! Akun Anda kini berstatus Pro."); navigate("beranda"); }}
        />
      );
    case "trust-evidence":
      return (
        <TrustEvidencePage
          profile={profile}
          assessmentResult={assessmentResult}
          onNavigate={navigate}
        />
      );
    case "profile":
      return (
        <ProfilePage
          profile={profile}
          assessmentResult={assessmentResult}
          onNavigate={navigate}
        />
      );
    case "interview":
      return (
        <InterviewPage
          appliedJobs={appliedJobs}
          jobs={filteredJobs}
          onNavigate={navigate}
        />
      );
    case "career-dashboard":
      return (
        <CareerDashboardPage
          profile={profile}
          assessmentResult={assessmentResult}
          appliedJobs={appliedJobs}
          enrolledTrainings={enrolledTrainings}
          jobs={filteredJobs}
          trainings={trainingRecommendations}
        />
      );
    case "beranda":
    default:
      return (
        <BerandaPages
          profile={profile}
          onProfileChange={setProfile}
          assessmentResult={assessmentResult}
          jobs={filteredJobs}
          trainings={trainingRecommendations}
          appliedJobs={appliedJobs}
          enrolledTrainings={enrolledTrainings}
          onNavigate={navigate}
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
    case "company-profile":
      return (
        <CompanyProfilePage
          companyProfile={companyProfile}
          onCompanyProfileChange={setCompanyProfile}
          onNavigate={navigate}
        />
      );
    case "post-job":
      return (
        <PostJobPage onNavigate={navigate} />
      );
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

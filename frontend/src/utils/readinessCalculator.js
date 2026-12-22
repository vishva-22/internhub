// ============================================================
// Career Readiness Calculator (7 Categories, Total = 100 pts)
// Deterministic, transparent calculation separated from UI.
// ============================================================

export const READINESS_WEIGHTS = {
  programming: 20,
  dsa: 15,
  projects: 15,
  resume: 15,
  technical: 15,
  communication: 10,
  interview: 10,
};

function getSkillPoints(level) {
  if (level === 'proficient') return 1;
  if (level === 'learning') return 0.5;
  return 0;
}

export function calculateReadiness(profile, targetRole) {
  const coreSkills = targetRole?.coreSkills || ['Python', 'SQL', 'Git', 'REST APIs'];

  // 1. Programming & Role Skills (20 pts)
  const coreScoreRatio =
    coreSkills.reduce((sum, skill) => sum + getSkillPoints(profile.skills?.[skill] || 'none'), 0) /
    Math.max(1, coreSkills.length);
  const programmingScore = Math.round(coreScoreRatio * READINESS_WEIGHTS.programming);

  // 2. Data Structures & Algorithms (15 pts)
  const dsaGoal = targetRole?.recommendedDsaCount || 120;
  const dsaSolvedRatio = Math.min(1, (profile.dsaSolved || 0) / dsaGoal);
  const dsaTopicValues = Object.values(profile.dsaTopics || {});
  const dsaTopicsRatio =
    dsaTopicValues.length > 0
      ? dsaTopicValues.filter(Boolean).length / dsaTopicValues.length
      : 0;
  const dsaScore = Math.round(
    (dsaSolvedRatio * 0.6 + dsaTopicsRatio * 0.4) * READINESS_WEIGHTS.dsa
  );

  // 3. Projects (15 pts)
  const projects = profile.projects || [];
  const projectCountRatio = Math.min(1, projects.length / 3);
  const readmeCount = projects.filter((p) => p.hasLiveDemoOrReadme).length;
  const readmeRatio = projects.length > 0 ? readmeCount / projects.length : 0;
  const projectsScore = Math.round(
    (projectCountRatio * 0.65 + readmeRatio * 0.35) * READINESS_WEIGHTS.projects
  );

  // 4. Resume Preparation (15 pts)
  const resumeKeys = [
    'singlePageAts',
    'quantifiedImpact',
    'githubLinkedinLinks',
    'skillsCourseworkSection',
    'tailoredSummary',
  ];
  const resumeChecked = resumeKeys.filter((key) => Boolean(profile.resume?.[key])).length;
  const resumeScore = Math.round((resumeChecked / resumeKeys.length) * READINESS_WEIGHTS.resume);

  // 5. Technical Knowledge (15 pts)
  const techValues = Object.values(profile.technicalKnowledge || {});
  const techRatio = techValues.length > 0 ? techValues.filter(Boolean).length / techValues.length : 0;
  const technicalScore = Math.round(techRatio * READINESS_WEIGHTS.technical);

  // 6. Communication Skills (10 pts)
  const commValues = Object.values(profile.communication || {});
  const commRatio = commValues.length > 0 ? commValues.filter(Boolean).length / commValues.length : 0;
  const communicationScore = Math.round(commRatio * READINESS_WEIGHTS.communication);

  // 7. Interview Preparation (10 pts)
  const prep = profile.interviewPrep || {};
  const prepChecks = [
    prep.starStories,
    prep.hrQuestionsPracticed,
    prep.systemDesignBasics,
    prep.liveCodingPractice,
  ];
  const prepCheckRatio = prepChecks.filter(Boolean).length / prepChecks.length;
  const mockRatio = Math.min(1, (prep.mockInterviewsCount || 0) / 3);
  const interviewScore = Math.round(
    (prepCheckRatio * 0.6 + mockRatio * 0.4) * READINESS_WEIGHTS.interview
  );

  const pillars = [
    {
      id: 'programming',
      label: 'Programming Skills',
      score: programmingScore,
      maxScore: READINESS_WEIGHTS.programming,
      percent: Math.round((programmingScore / READINESS_WEIGHTS.programming) * 100),
      formula: `Core skills mastery (${Math.round(coreScoreRatio * 100)}%) × ${READINESS_WEIGHTS.programming} pts`,
    },
    {
      id: 'dsa',
      label: 'Data Structures & Algorithms',
      score: dsaScore,
      maxScore: READINESS_WEIGHTS.dsa,
      percent: Math.round((dsaScore / READINESS_WEIGHTS.dsa) * 100),
      formula: `60% problems solved (${profile.dsaSolved || 0}/${dsaGoal}) + 40% topic coverage`,
    },
    {
      id: 'projects',
      label: 'Projects',
      score: projectsScore,
      maxScore: READINESS_WEIGHTS.projects,
      percent: Math.round((projectsScore / READINESS_WEIGHTS.projects) * 100),
      formula: `65% project count (${Math.min(projects.length, 3)}/3) + 35% README/demo quality`,
    },
    {
      id: 'resume',
      label: 'Resume Preparation',
      score: resumeScore,
      maxScore: READINESS_WEIGHTS.resume,
      percent: Math.round((resumeScore / READINESS_WEIGHTS.resume) * 100),
      formula: `${resumeChecked}/${resumeKeys.length} ATS resume checklist items × ${READINESS_WEIGHTS.resume} pts`,
    },
    {
      id: 'technical',
      label: 'Technical Knowledge',
      score: technicalScore,
      maxScore: READINESS_WEIGHTS.technical,
      percent: Math.round((technicalScore / READINESS_WEIGHTS.technical) * 100),
      formula: `Core CS & web fundamentals checklist × ${READINESS_WEIGHTS.technical} pts`,
    },
    {
      id: 'communication',
      label: 'Communication Skills',
      score: communicationScore,
      maxScore: READINESS_WEIGHTS.communication,
      percent: Math.round((communicationScore / READINESS_WEIGHTS.communication) * 100),
      formula: `Written & verbal communication checklist × ${READINESS_WEIGHTS.communication} pts`,
    },
    {
      id: 'interview',
      label: 'Interview Preparation',
      score: interviewScore,
      maxScore: READINESS_WEIGHTS.interview,
      percent: Math.round((interviewScore / READINESS_WEIGHTS.interview) * 100),
      formula: `60% prep habits + 40% mock interviews (${Math.min(prep.mockInterviewsCount || 0, 3)}/3)`,
    },
  ];

  const totalScore = pillars.reduce((sum, p) => sum + p.score, 0);

  let statusLabel = 'Building Foundations';
  if (totalScore >= 80) statusLabel = 'Placement Ready';
  else if (totalScore >= 60) statusLabel = 'Strong Progress';
  else if (totalScore >= 40) statusLabel = 'Developing Momentum';

  const suggestions = buildSuggestions(profile, targetRole, pillars, coreSkills);

  return {
    totalScore,
    statusLabel,
    pillars,
    suggestions,
  };
}

function buildSuggestions(profile, targetRole, pillars, coreSkills) {
  const list = [];

  const missingCore = coreSkills.filter((s) => (profile.skills?.[s] || 'none') === 'none');
  if (missingCore.length > 0) {
    list.push({
      id: 'sug-skills',
      category: 'Programming Skills',
      priority: 'High',
      action: `Start building hands-on basics in ${missingCore.slice(0, 2).join(' and ')} for ${targetRole?.title || 'your goal role'}.`,
      targetPath: '/skill-gap',
    });
  }

  if ((profile.dsaSolved || 0) < (targetRole?.recommendedDsaCount || 120)) {
    list.push({
      id: 'sug-dsa',
      category: 'DSA',
      priority: 'Medium',
      action: `Solve 15–20 more problems across Trees, Graphs, or Sliding Window to lift your DSA score.`,
      targetPath: '/roadmap',
    });
  }

  if (!profile.resume?.quantifiedImpact) {
    list.push({
      id: 'sug-resume',
      category: 'Resume',
      priority: 'High',
      action: 'Add quantified outcomes (latency, users, records) to your project bullet points.',
      targetPath: '/readiness',
    });
  }

  const weakProjects = (profile.projects || []).filter((p) => !p.hasLiveDemoOrReadme);
  if (weakProjects.length > 0 || (profile.projects || []).length < 3) {
    list.push({
      id: 'sug-projects',
      category: 'Projects',
      priority: 'Medium',
      action: 'Document existing projects with clear READMEs or add a 3rd deployed full-stack project.',
      targetPath: '/profile',
    });
  }

  const lowestPillar = [...pillars].sort((a, b) => a.percent - b.percent)[0];
  if (lowestPillar && lowestPillar.percent < 65) {
    list.push({
      id: 'sug-lowest',
      category: lowestPillar.label,
      priority: 'Recommended',
      action: `Your lowest category is ${lowestPillar.label} (${lowestPillar.percent}%). Completing 1–2 items here boosts overall readiness fastest.`,
      targetPath: '/readiness',
    });
  }

  return list.slice(0, 4);
}

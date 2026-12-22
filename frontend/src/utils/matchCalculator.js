// ============================================================
// Deterministic Opportunity Match & Skill Gap Analysis
// Note: This uses transparent rule-based scoring, NOT an AI model.
// ============================================================

export function calculateOpportunityMatch(opportunity, profile, readinessScore) {
  const required = opportunity.requiredSkills || [];
  const preferred = opportunity.preferredSkills || [];

  const matchedSkills = [];
  const learningSkills = [];
  const missingSkills = [];

  let weightedPoints = 0;

  required.forEach((skill) => {
    const level = profile.skills?.[skill] || 'none';
    if (level === 'proficient') {
      matchedSkills.push(skill);
      weightedPoints += 1;
    } else if (level === 'learning') {
      learningSkills.push(skill);
      weightedPoints += 0.55;
    } else {
      missingSkills.push(skill);
    }
  });

  const preferredMatches = preferred.filter(
    (skill) => (profile.skills?.[skill] || 'none') !== 'none'
  );

  // Skill match accounts for 75%, preferred skills 10%, readiness alignment 15%
  const requiredRatio = required.length > 0 ? weightedPoints / required.length : 0.7;
  const preferredRatio = preferred.length > 0 ? preferredMatches.length / preferred.length : 0.5;
  const readinessRatio = Math.min(1, readinessScore / 80);

  const matchPercent = Math.min(
    99,
    Math.max(20, Math.round(requiredRatio * 75 + preferredRatio * 10 + readinessRatio * 15))
  );

  let tier = 'Stretch Role';
  if (matchPercent >= 80) tier = 'Strong Match';
  else if (matchPercent >= 62) tier = 'Good Match';
  else if (matchPercent >= 45) tier = 'Growing Fit';

  const reasons = [];
  if (matchedSkills.length > 0) {
    reasons.push(`Strong proficiency in ${matchedSkills.slice(0, 3).join(', ')}`);
  }
  if (learningSkills.length > 0) {
    reasons.push(`Currently learning ${learningSkills.slice(0, 2).join(', ')}`);
  }
  if (preferredMatches.length > 0) {
    reasons.push(`Bonus alignment on ${preferredMatches.join(', ')}`);
  }
  if (reasons.length === 0) {
    reasons.push('Entry-level role open to building core skills on the job');
  }

  return {
    matchPercent,
    tier,
    matchedSkills,
    learningSkills,
    missingSkills,
    preferredMatches,
    reasons,
    skillsToImprove: [...missingSkills, ...learningSkills].slice(0, 4),
  };
}

export function analyzeRoleSkillGap(role, profile) {
  const required = role?.coreSkills || [];
  const haveSkills = [];
  const learningSkills = [];
  const missingSkills = [];

  let earned = 0;

  required.forEach((skill) => {
    const level = profile.skills?.[skill] || 'none';
    if (level === 'proficient') {
      haveSkills.push(skill);
      earned += 1;
    } else if (level === 'learning') {
      learningSkills.push(skill);
      earned += 0.5;
    } else {
      missingSkills.push(skill);
    }
  });

  const coveragePercent =
    required.length > 0 ? Math.round((earned / required.length) * 100) : 0;

  return {
    required,
    haveSkills,
    learningSkills,
    missingSkills,
    coveragePercent,
  };
}

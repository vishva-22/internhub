// ============================================================
// Application Analytics Calculator (6 Status Pipeline)
// ============================================================

import { APPLICATION_STATUSES } from '../data/mockData';

export function calculateApplicationAnalytics(applications, savedIds) {
  const countsByStatus = APPLICATION_STATUSES.reduce((acc, status) => {
    acc[status] = 0;
    return acc;
  }, {});

  (applications || []).forEach((app) => {
    if (countsByStatus[app.status] !== undefined) {
      countsByStatus[app.status] += 1;
    }
  });

  const totalApplied = (applications || []).length;
  const totalSaved = (savedIds || []).length;
  const shortlistedCount = countsByStatus['Shortlisted'] || 0;
  const interviewCount = countsByStatus['Interview'] || 0;
  const selectedCount = countsByStatus['Selected'] || 0;
  const rejectedCount = countsByStatus['Rejected'] || 0;

  const progressedCount = shortlistedCount + interviewCount + selectedCount;
  const progressionRate =
    totalApplied > 0 ? Math.round((progressedCount / totalApplied) * 100) : 0;

  const distribution = APPLICATION_STATUSES.map((status) => ({
    status,
    count: countsByStatus[status],
    percent: totalApplied > 0 ? Math.round((countsByStatus[status] / totalApplied) * 100) : 0,
  }));

  return {
    totalApplied,
    totalSaved,
    shortlistedCount,
    interviewCount,
    selectedCount,
    rejectedCount,
    progressedCount,
    progressionRate,
    countsByStatus,
    distribution,
  };
}

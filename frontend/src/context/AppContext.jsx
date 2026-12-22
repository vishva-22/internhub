import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEMO_PROFILE,
  INITIAL_ACTIVITY,
  INITIAL_APPLICATIONS,
  INITIAL_SAVED_IDS,
  OPPORTUNITIES,
  TARGET_ROLES,
} from '../data/mockData';
import { calculateReadiness } from '../utils/readinessCalculator';
import { calculateOpportunityMatch } from '../utils/matchCalculator';
import { calculateApplicationAnalytics } from '../utils/analyticsCalculator';
import { fetchOpportunities } from '../services/jobService';
import {
  createApplication,
  toggleSavedJob,
  updateApplicationRecord,
} from '../services/applicationService';
import { saveStudentProfile } from '../services/profileService';
import { logoutStudent } from '../services/authService';
import { USE_MOCK_DATA } from '../services/api';

const STORAGE_KEYS = {
  session: 'internhub_demo_session_v2',
  profile: 'internhub_demo_profile_v2',
  saved: 'internhub_demo_saved_v2',
  applications: 'internhub_demo_apps_v2',
  activity: 'internhub_demo_activity_v2',
  roadmap: 'internhub_demo_roadmap_v2',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted preview modes
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Non-sensitive demo session flag only (NO password or token stored)
  const [session, setSession] = useState(() => readStorage(STORAGE_KEYS.session, null));
  const [profile, setProfile] = useState(() => readStorage(STORAGE_KEYS.profile, DEMO_PROFILE));
  const [opportunities, setOpportunities] = useState(OPPORTUNITIES);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsError, setJobsError] = useState('');
  const [savedIds, setSavedIds] = useState(() =>
    readStorage(STORAGE_KEYS.saved, INITIAL_SAVED_IDS)
  );
  const [applications, setApplications] = useState(() =>
    readStorage(STORAGE_KEYS.applications, INITIAL_APPLICATIONS)
  );
  const [activity, setActivity] = useState(() =>
    readStorage(STORAGE_KEYS.activity, INITIAL_ACTIVITY)
  );
  const [completedRoadmapIds, setCompletedRoadmapIds] = useState(() =>
    readStorage(STORAGE_KEYS.roadmap, ['prog-1', 'web-1', 'git-1'])
  );

  // Sync non-sensitive demo state to localStorage for refresh persistence
  useEffect(() => {
    writeStorage(STORAGE_KEYS.session, session);
  }, [session]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.saved, savedIds);
  }, [savedIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.applications, applications);
  }, [applications]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.activity, activity);
  }, [activity]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.roadmap, completedRoadmapIds);
  }, [completedRoadmapIds]);

  // Load opportunities via service layer (shows real fetch architecture)
  const reloadOpportunities = async () => {
    setJobsLoading(true);
    setJobsError('');
    try {
      const data = await fetchOpportunities();
      setOpportunities(Array.isArray(data) ? data : OPPORTUNITIES);
    } catch (err) {
      setJobsError(err.message || 'Could not load opportunities right now.');
    } finally {
      setJobsLoading(false);
    }
  };

  useEffect(() => {
    reloadOpportunities();
  }, []);

  const addActivity = (title, detail, type = 'general') => {
    const newItem = {
      id: `act-${Date.now()}`,
      title,
      detail,
      timestamp: 'Just now',
      type,
    };
    setActivity((prev) => [newItem, ...prev].slice(0, 12));
  };

  const targetRole = useMemo(
    () => TARGET_ROLES.find((r) => r.id === profile.targetRoleId) || TARGET_ROLES[0],
    [profile.targetRoleId]
  );

  const readiness = useMemo(
    () => calculateReadiness(profile, targetRole),
    [profile, targetRole]
  );

  const enrichedOpportunities = useMemo(() => {
    return opportunities.map((opp) => ({
      ...opp,
      match: calculateOpportunityMatch(opp, profile, readiness.totalScore),
    }));
  }, [opportunities, profile, readiness.totalScore]);

  const analytics = useMemo(
    () => calculateApplicationAnalytics(applications, savedIds),
    [applications, savedIds]
  );

  const signInDemo = (userDisplay) => {
    setSession({
      active: true,
      displayName: userDisplay.displayName || profile.fullName,
      identifier: userDisplay.identifier || profile.email,
      signedInAt: new Date().toISOString(),
    });
  };

  const registerDemo = (profileSeed) => {
    const nextProfile = {
      ...profile,
      ...profileSeed,
    };
    setProfile(nextProfile);
    setSession({
      active: true,
      displayName: profileSeed.fullName,
      identifier: profileSeed.email,
      signedInAt: new Date().toISOString(),
    });
    addActivity('Created student profile', `${profileSeed.college} · ${profileSeed.degree}`, 'profile');
  };

  const signOut = async () => {
    await logoutStudent();
    setSession(null);
  };

  const updateProfile = async (updater) => {
    const next = typeof updater === 'function' ? updater(profile) : { ...profile, ...updater };
    setProfile(next);
    await saveStudentProfile(next);
  };

  const handleToggleSave = async (opportunityId) => {
    const exists = savedIds.includes(opportunityId);
    const opp = opportunities.find((item) => item.id === opportunityId);
    setSavedIds((prev) =>
      exists ? prev.filter((id) => id !== opportunityId) : [opportunityId, ...prev]
    );
    await toggleSavedJob(opportunityId, exists);
    if (opp) {
      addActivity(
        exists ? 'Removed saved job' : 'Saved opportunity',
        `${opp.title} at ${opp.company}`,
        'save'
      );
    }
  };

  const handleApply = async (opportunityId, note = '') => {
    const existing = applications.find((item) => item.opportunityId === opportunityId);
    if (existing) return existing;

    const record = await createApplication(opportunityId, note);
    setApplications((prev) => [record, ...prev]);
    const opp = opportunities.find((item) => item.id === opportunityId);
    if (opp) {
      addActivity('Applied to opportunity', `${opp.title} at ${opp.company}`, 'apply');
    }
    return record;
  };

  const handleUpdateApplicationStatus = async (applicationId, newStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== applicationId || app.status === newStatus) return app;
        return {
          ...app,
          status: newStatus,
          history: [
            ...(app.history || []),
            {
              status: newStatus,
              date: today,
              note: `Status updated to ${newStatus}.`,
            },
          ],
        };
      })
    );
    await updateApplicationRecord(applicationId, { status: newStatus });

    const appItem = applications.find((a) => a.id === applicationId);
    const opp = opportunities.find((o) => o.id === appItem?.opportunityId);
    if (opp) {
      addActivity(`Status changed to ${newStatus}`, `${opp.title} at ${opp.company}`, 'status');
    }
  };

  const handleUpdateApplicationNote = async (applicationId, note) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === applicationId ? { ...app, note } : app))
    );
    await updateApplicationRecord(applicationId, { note });
  };

  const handleDeleteApplication = (applicationId) => {
    setApplications((prev) => prev.filter((app) => app.id !== applicationId));
  };

  const toggleRoadmapTopic = (topicId, topicTitle) => {
    setCompletedRoadmapIds((prev) => {
      const done = prev.includes(topicId);
      if (!done && topicTitle) {
        addActivity('Completed roadmap topic', topicTitle, 'roadmap');
      }
      return done ? prev.filter((id) => id !== topicId) : [...prev, topicId];
    });
  };

  const value = {
    isDemoMode: USE_MOCK_DATA,
    session,
    isAuthenticated: Boolean(session?.active),
    profile,
    targetRole,
    targetRoles: TARGET_ROLES,
    readiness,
    opportunities: enrichedOpportunities,
    jobsLoading,
    jobsError,
    reloadOpportunities,
    savedIds,
    applications,
    analytics,
    activity,
    completedRoadmapIds,
    signInDemo,
    registerDemo,
    signOut,
    updateProfile,
    addActivity,
    toggleSave: handleToggleSave,
    applyToOpportunity: handleApply,
    updateApplicationStatus: handleUpdateApplicationStatus,
    updateApplicationNote: handleUpdateApplicationNote,
    deleteApplication: handleDeleteApplication,
    toggleRoadmapTopic,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside an AppProvider.');
  }
  return ctx;
}

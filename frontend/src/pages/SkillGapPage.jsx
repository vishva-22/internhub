import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock3, XCircle } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { ROADMAP_CATEGORIES } from '../data/mockData';
import { analyzeRoleSkillGap } from '../utils/matchCalculator';

export default function SkillGapPage() {
  const { profile, targetRoles, targetRole, updateProfile } = useApp();
  const gap = analyzeRoleSkillGap(targetRole, profile);

  const setSkillLevel = (skill, level) => {
    updateProfile((prev) => ({
      ...prev,
      skills: { ...prev.skills, [skill]: level },
    }));
  };

  // Match missing/learning skills to relevant roadmap topics
  const gapSet = new Set([...gap.missingSkills, ...gap.learningSkills]);
  const recommendedTopics = ROADMAP_CATEGORIES.flatMap((cat) =>
    cat.topics
      .filter((t) => gapSet.has(t.skill))
      .map((t) => ({ ...t, categoryTitle: cat.title }))
  );

  return (
    <DashboardLayout
      title="Skill Gap Analysis"
      subtitle="Compare your current skills against your target career role"
    >
      {/* Role Selector + Coverage Progress */}
      <section className="card-surface p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <label
              htmlFor="skill-gap-role"
              className="text-xs font-semibold uppercase tracking-wide text-[#6941C6]"
            >
              Selected Career Role
            </label>
            <select
              id="skill-gap-role"
              value={profile.targetRoleId}
              onChange={(e) => updateProfile({ targetRoleId: e.target.value })}
              className="focus-ring mt-1.5 block w-full min-w-[260px] rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#25233A]"
            >
              {targetRoles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#77758A]">{targetRole.subtitle}</p>
          </div>

          <div className="md:w-72">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#25233A]">Skill coverage</span>
              <span className="tabular-nums font-bold text-[#6941C6]">{gap.coveragePercent}%</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F4F0FF]">
              <div
                className="h-full rounded-full bg-[#6941C6] transition-all duration-300"
                style={{ width: `${gap.coveragePercent}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-[#77758A]">
              {gap.haveSkills.length} proficient · {gap.learningSkills.length} learning ·{' '}
              {gap.missingSkills.length} missing
            </p>
          </div>
        </div>
      </section>

      {/* Three-column Skill Comparison */}
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card-surface p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Proficient ({gap.haveSkills.length})
          </div>
          <div className="mt-4 space-y-2">
            {gap.haveSkills.length > 0 ? (
              gap.haveSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-emerald-900">{skill}</span>
                  <button
                    type="button"
                    onClick={() => setSkillLevel(skill, 'learning')}
                    className="text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    Edit
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#77758A]">Mark skills you are confident using.</p>
            )}
          </div>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#6941C6]">
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            Currently Learning ({gap.learningSkills.length})
          </div>
          <div className="mt-4 space-y-2">
            {gap.learningSkills.length > 0 ? (
              gap.learningSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center justify-between rounded-xl border border-[#D8CCF7] bg-[#F4F0FF] px-3 py-2 text-sm"
                >
                  <span className="font-medium text-[#25233A]">{skill}</span>
                  <button
                    type="button"
                    onClick={() => setSkillLevel(skill, 'proficient')}
                    className="text-xs font-semibold text-[#6941C6] hover:underline"
                  >
                    Mark Proficient
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#77758A]">No required skills currently in progress.</p>
            )}
          </div>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-rose-700">
            <XCircle className="h-4 w-4" aria-hidden="true" />
            Missing Skills ({gap.missingSkills.length})
          </div>
          <div className="mt-4 space-y-2">
            {gap.missingSkills.length > 0 ? (
              gap.missingSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-rose-900">{skill}</span>
                  <button
                    type="button"
                    onClick={() => setSkillLevel(skill, 'learning')}
                    className="text-xs font-semibold text-rose-700 hover:underline"
                  >
                    Start Learning
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs text-emerald-700">
                Awesome! You have started every core skill for this role.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Recommended Learning Topics */}
      <section className="card-surface mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#25233A]">
              Recommended Learning Topics to Close Gaps
            </h2>
            <p className="text-xs text-[#77758A]">
              Focused modules from the Learning Roadmap matching your missing or in-progress skills
            </p>
          </div>
          <Link
            to="/roadmap"
            className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-[#6941C6] hover:underline"
          >
            Full Roadmap
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {recommendedTopics.length > 0 ? (
            recommendedTopics.map((topic) => (
              <div
                key={topic.id}
                className="rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#6941C6]">{topic.categoryTitle}</span>
                  <span className="text-[#77758A]">{topic.timeEstimate}</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#25233A]">{topic.title}</p>
                <p className="mt-1 text-xs text-[#77758A]">{topic.description}</p>
                <p className="mt-2 text-xs font-medium text-[#25233A]">
                  Mini-project: {topic.miniProject}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#77758A]">
              All required skills for this role are marked proficient! Visit the roadmap to deepen
              interview prep or system fundamentals.
            </p>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

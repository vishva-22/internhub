import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, ChevronDown, ChevronUp, Info, Plus, Square, Trash2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { CircularGauge, HorizontalBarList } from '../components/ProgressCharts';
import { useApp } from '../context/AppContext';
import { RESUME_BULLET_EXAMPLES, ROLE_INTERVIEW_QUESTIONS } from '../data/mockData';

const DSA_TOPIC_LABELS = {
  arraysHashing: 'Arrays & Hashing',
  twoPointersSliding: 'Two Pointers & Sliding Window',
  linkedListStacks: 'Linked Lists & Stacks',
  treesBst: 'Trees & BST',
  graphsBfsDfs: 'Graphs (BFS / DFS)',
  dynamicProgramming: 'Dynamic Programming',
};

const RESUME_LABELS = {
  singlePageAts: 'Single-page ATS-friendly format',
  quantifiedImpact: 'Quantified project results (metrics / scale)',
  githubLinkedinLinks: 'Working GitHub & LinkedIn links',
  skillsCourseworkSection: 'Clear skills & coursework section',
  tailoredSummary: 'Summary tailored to target role',
};

const TECH_LABELS = {
  dbmsSql: 'DBMS, Joins & Normalization',
  oopDesign: 'OOP Design Principles',
  osFundamentals: 'OS Processes, Threads & Deadlocks',
  computerNetworks: 'Computer Networks (DNS, TCP/IP)',
  httpRestBasics: 'HTTP Methods & REST API Lifecycle',
};

const COMM_LABELS = {
  selfIntroPracticed: 'Practiced 60-second self-introduction',
  projectStoryClear: 'Can explain top 2 projects clearly',
  clearEmailsNotes: 'Comfortable writing concise follow-up emails',
  peerCodeReviewExp: 'Discussed code choices with peers or mentors',
};

const INTERVIEW_LABELS = {
  starStories: 'Prepared 4 STAR behavioral stories',
  hrQuestionsPracticed: 'Practiced common HR questions',
  systemDesignBasics: 'Reviewed beginner API/DB design basics',
  liveCodingPractice: 'Practiced explaining code aloud while solving',
};

export default function ReadinessPage() {
  const { profile, targetRole, targetRoles, readiness, updateProfile } = useApp();
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectStack, setNewProjectStack] = useState('');
  const [openQuestionId, setOpenQuestionId] = useState(null);

  const cycleSkill = (skill) => {
    const current = profile.skills?.[skill] || 'none';
    const next = current === 'none' ? 'learning' : current === 'learning' ? 'proficient' : 'none';
    updateProfile((prev) => ({
      ...prev,
      skills: { ...prev.skills, [skill]: next },
    }));
  };

  const toggleNestedFlag = (section, key) => {
    updateProfile((prev) => ({
      ...prev,
      [section]: { ...prev[section], [key]: !prev[section]?.[key] },
    }));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;
    const item = {
      id: `proj-${Date.now()}`,
      title: newProjectTitle.trim(),
      stack: newProjectStack.trim() || 'HTML/CSS · JavaScript',
      description: 'Added via Career Readiness tracker.',
      repoUrl: '',
      hasLiveDemoOrReadme: false,
    };
    updateProfile((prev) => ({ ...prev, projects: [item, ...(prev.projects || [])] }));
    setNewProjectTitle('');
    setNewProjectStack('');
  };

  const interviewQuestions =
    ROLE_INTERVIEW_QUESTIONS[targetRole.id] || ROLE_INTERVIEW_QUESTIONS['python-django'];

  return (
    <DashboardLayout
      title="Career Readiness Meter"
      subtitle="Track 7 career categories and see exactly how your score is calculated"
    >
      {/* Top Overview + Visual Chart */}
      <section className="card-surface grid gap-6 p-6 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col items-center gap-4 sm:flex-row lg:col-span-5">
          <CircularGauge value={readiness.totalScore} size={156} label={readiness.statusLabel} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6941C6]">
              Target Career Role
            </p>
            <select
              aria-label="Select target career role"
              value={profile.targetRoleId}
              onChange={(e) => updateProfile({ targetRoleId: e.target.value })}
              className="focus-ring mt-1.5 w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm font-semibold text-[#25233A]"
            >
              {targetRoles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-[#77758A]">
              Role benchmark: <strong>{targetRole.readinessBenchmark}%</strong> readiness
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <HorizontalBarList
            items={readiness.pillars.map((p) => ({
              label: p.label,
              percent: p.percent,
              valueText: `${p.score} / ${p.maxScore} pts (${p.percent}%)`,
            }))}
          />
        </div>
      </section>

      {/* Transparent Formula Explanation */}
      <section className="mt-6 rounded-2xl border border-[#E9E5F2] bg-[#F4F0FF]/60 p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#25233A]">
          <Info className="h-4 w-4 text-[#6941C6]" aria-hidden="true" />
          How your readiness score is calculated (100 points total)
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {readiness.pillars.map((p) => (
            <div key={p.id} className="rounded-xl border border-[#E9E5F2] bg-white p-3">
              <p className="text-xs font-bold text-[#25233A]">
                {p.label} ({p.maxScore} pts)
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#77758A]">{p.formula}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 7-Category Controls */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* 1. Programming Skills */}
        <section className="card-surface p-5">
          <h2 className="text-base font-bold text-[#25233A]">1. Programming &amp; Core Skills</h2>
          <p className="mt-1 text-xs text-[#77758A]">
            Click any required skill to cycle: None → Learning → Proficient.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {targetRole.coreSkills.map((skill) => {
              const level = profile.skills?.[skill] || 'none';
              const style =
                level === 'proficient'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : level === 'learning'
                  ? 'border-[#D8CCF7] bg-[#F4F0FF] text-[#6941C6]'
                  : 'border-[#E9E5F2] bg-[#F9F8FC] text-[#77758A]';
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => cycleSkill(skill)}
                  className={`focus-ring flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium transition ${style}`}
                >
                  <span>{skill}</span>
                  <span className="text-xs font-semibold capitalize">{level}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. DSA */}
        <section className="card-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#25233A]">2. Data Structures &amp; Algorithms</h2>
            <span className="tabular-nums text-sm font-bold text-[#6941C6]">
              {profile.dsaSolved} / {targetRole.recommendedDsaCount}
            </span>
          </div>
          <div className="mt-3">
            <label htmlFor="dsa-slider" className="text-xs text-[#77758A]">
              Problems solved so far
            </label>
            <input
              id="dsa-slider"
              type="range"
              min="0"
              max={Math.max(200, targetRole.recommendedDsaCount)}
              value={profile.dsaSolved || 0}
              onChange={(e) => updateProfile({ dsaSolved: Number(e.target.value) })}
              className="mt-2 w-full accent-[#6941C6]"
            />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {Object.entries(DSA_TOPIC_LABELS).map(([key, label]) => (
              <ChecklistItem
                key={key}
                checked={Boolean(profile.dsaTopics?.[key])}
                label={label}
                onToggle={() => toggleNestedFlag('dsaTopics', key)}
              />
            ))}
          </div>
        </section>

        {/* 3. Projects */}
        <section className="card-surface p-5">
          <h2 className="text-base font-bold text-[#25233A]">3. Projects Portfolio</h2>
          <p className="mt-1 text-xs text-[#77758A]">
            Aim for 3+ projects with clear READMEs or live demos.
          </p>

          <form onSubmit={handleAddProject} className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={newProjectTitle}
              onChange={(e) => setNewProjectTitle(e.target.value)}
              placeholder="Project title"
              className="focus-ring flex-1 rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={newProjectStack}
              onChange={(e) => setNewProjectStack(e.target.value)}
              placeholder="Tech stack"
              className="focus-ring sm:w-40 rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="focus-ring inline-flex items-center justify-center gap-1 rounded-xl bg-[#6941C6] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#5935B0]"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {(profile.projects || []).map((proj) => (
              <div
                key={proj.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#25233A]">{proj.title}</p>
                  <p className="truncate text-xs text-[#77758A]">{proj.stack}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateProfile((prev) => ({
                        ...prev,
                        projects: prev.projects.map((p) =>
                          p.id === proj.id
                            ? { ...p, hasLiveDemoOrReadme: !p.hasLiveDemoOrReadme }
                            : p
                        ),
                      }))
                    }
                    className={`focus-ring rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      proj.hasLiveDemoOrReadme
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-[#E9E5F2] bg-white text-[#77758A]'
                    }`}
                  >
                    {proj.hasLiveDemoOrReadme ? 'README Ready' : 'Mark README'}
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${proj.title}`}
                    onClick={() =>
                      updateProfile((prev) => ({
                        ...prev,
                        projects: prev.projects.filter((p) => p.id !== proj.id),
                      }))
                    }
                    className="focus-ring rounded-lg p-1.5 text-[#77758A] hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Resume Preparation */}
        <section className="card-surface p-5">
          <h2 className="text-base font-bold text-[#25233A]">4. Resume Preparation</h2>
          <div className="mt-4 space-y-2">
            {Object.entries(RESUME_LABELS).map(([key, label]) => (
              <ChecklistItem
                key={key}
                checked={Boolean(profile.resume?.[key])}
                label={label}
                onToggle={() => toggleNestedFlag('resume', key)}
              />
            ))}
          </div>
        </section>

        {/* 5. Technical Knowledge */}
        <section className="card-surface p-5">
          <h2 className="text-base font-bold text-[#25233A]">5. Technical Knowledge</h2>
          <div className="mt-4 space-y-2">
            {Object.entries(TECH_LABELS).map(([key, label]) => (
              <ChecklistItem
                key={key}
                checked={Boolean(profile.technicalKnowledge?.[key])}
                label={label}
                onToggle={() => toggleNestedFlag('technicalKnowledge', key)}
              />
            ))}
          </div>
        </section>

        {/* 6. Communication Skills */}
        <section className="card-surface p-5">
          <h2 className="text-base font-bold text-[#25233A]">6. Communication Skills</h2>
          <div className="mt-4 space-y-2">
            {Object.entries(COMM_LABELS).map(([key, label]) => (
              <ChecklistItem
                key={key}
                checked={Boolean(profile.communication?.[key])}
                label={label}
                onToggle={() => toggleNestedFlag('communication', key)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* 7. Interview Preparation + Study Desk Visual */}
      <section className="card-surface mt-6 grid gap-6 p-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-base font-bold text-[#25233A]">7. Interview Preparation</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {Object.entries(INTERVIEW_LABELS).map(([key, label]) => (
              <ChecklistItem
                key={key}
                checked={Boolean(profile.interviewPrep?.[key])}
                label={label}
                onToggle={() => toggleNestedFlag('interviewPrep', key)}
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-3.5">
            <div>
              <p className="text-sm font-semibold text-[#25233A]">Mock interviews completed</p>
              <p className="text-xs text-[#77758A]">Target: 3 mock interviews for full points</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  updateProfile((prev) => ({
                    ...prev,
                    interviewPrep: {
                      ...prev.interviewPrep,
                      mockInterviewsCount: Math.max(0, (prev.interviewPrep?.mockInterviewsCount || 0) - 1),
                    },
                  }))
                }
                className="focus-ring h-8 w-8 rounded-lg border border-[#E9E5F2] bg-white font-bold text-[#25233A] hover:bg-[#F4F0FF]"
              >
                -
              </button>
              <span className="tabular-nums w-6 text-center text-sm font-bold text-[#6941C6]">
                {profile.interviewPrep?.mockInterviewsCount || 0}
              </span>
              <button
                type="button"
                onClick={() =>
                  updateProfile((prev) => ({
                    ...prev,
                    interviewPrep: {
                      ...prev.interviewPrep,
                      mockInterviewsCount: (prev.interviewPrep?.mockInterviewsCount || 0) + 1,
                    },
                  }))
                }
                className="focus-ring h-8 w-8 rounded-lg border border-[#E9E5F2] bg-white font-bold text-[#25233A] hover:bg-[#F4F0FF]"
              >
                +
              </button>
            </div>
          </div>

          {/* Role Practice Q&As */}
          <div className="mt-5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#77758A]">
              Quick Practice Q&amp;As ({targetRole.title})
            </p>
            {interviewQuestions.map((q) => {
              const isOpen = openQuestionId === q.id;
              return (
                <div key={q.id} className="rounded-xl border border-[#E9E5F2] bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenQuestionId(isOpen ? null : q.id)}
                    className="focus-ring flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#25233A]"
                  >
                    <span>
                      <span className="mr-2 rounded bg-[#F4F0FF] px-1.5 py-0.5 text-[11px] font-semibold text-[#6941C6]">
                        {q.topic}
                      </span>
                      {q.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#77758A]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#77758A]" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="border-t border-[#E9E5F2] px-4 py-3 text-xs leading-relaxed text-[#77758A]">
                      {q.sampleAnswer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-[#E9E5F2] bg-[#F4F0FF]">
            <img
              src="/src/assets/images/readiness_study_desk_1797606637054.jpg"
              alt="Clean student study desk prepared for technical interviews"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-4">
            <h3 className="text-sm font-bold text-[#25233A]">Strong Resume Bullet Examples</h3>
            <div className="mt-3 space-y-3">
              {RESUME_BULLET_EXAMPLES.map((ex) => (
                <div key={ex.roleLabel} className="text-xs">
                  <p className="font-semibold text-[#6941C6]">{ex.roleLabel}</p>
                  <p className="mt-0.5 text-[#77758A] line-through">{ex.weak}</p>
                  <p className="mt-1 font-medium text-[#25233A]">{ex.strong}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Suggestions */}
      <section className="card-surface mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#25233A]">Recommended Next Actions</h2>
          <Link to="/roadmap" className="text-xs font-semibold text-[#6941C6] hover:underline">
            Explore Learning Roadmap
          </Link>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {readiness.suggestions.map((s) => (
            <Link
              key={s.id}
              to={s.targetPath}
              className="focus-ring rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-4 transition hover:border-[#6941C6]/40"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#6941C6]">{s.category}</span>
                <span className="rounded bg-white px-2 py-0.5 font-medium text-[#77758A]">
                  {s.priority}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#25233A]">{s.action}</p>
            </Link>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}

function ChecklistItem({ checked, label, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`focus-ring flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
        checked
          ? 'border-[#D8CCF7] bg-[#F4F0FF] text-[#25233A]'
          : 'border-[#E9E5F2] bg-white text-[#77758A] hover:bg-[#F9F8FC]'
      }`}
    >
      {checked ? (
        <CheckSquare className="h-4 w-4 shrink-0 text-[#6941C6]" aria-hidden="true" />
      ) : (
        <Square className="h-4 w-4 shrink-0 text-[#77758A]" aria-hidden="true" />
      )}
      <span className={checked ? 'font-medium text-[#25233A]' : ''}>{label}</span>
    </button>
  );
}

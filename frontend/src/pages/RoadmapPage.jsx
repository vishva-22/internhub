import React, { useMemo, useState } from 'react';
import { CheckSquare, Sparkles, Square } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { ROADMAP_CATEGORIES } from '../data/mockData';
import { analyzeRoleSkillGap } from '../utils/matchCalculator';

export default function RoadmapPage() {
  const { profile, targetRole, completedRoadmapIds, toggleRoadmapTopic } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [onlyRecommended, setOnlyRecommended] = useState(false);

  const gap = useMemo(() => analyzeRoleSkillGap(targetRole, profile), [targetRole, profile]);
  const gapSkillSet = useMemo(
    () => new Set([...gap.missingSkills, ...gap.learningSkills]),
    [gap]
  );

  const allTopics = ROADMAP_CATEGORIES.flatMap((cat) => cat.topics);
  const completedCount = allTopics.filter((t) => completedRoadmapIds.includes(t.id)).length;
  const overallPercent = Math.round((completedCount / Math.max(1, allTopics.length)) * 100);

  const visibleCategories = ROADMAP_CATEGORIES.filter(
    (cat) => selectedCategory === 'all' || cat.id === selectedCategory
  )
    .map((cat) => ({
      ...cat,
      topics: cat.topics.filter((t) => !onlyRecommended || gapSkillSet.has(t.skill)),
    }))
    .filter((cat) => cat.topics.length > 0);

  return (
    <DashboardLayout
      title="Personalized Learning Roadmap"
      subtitle="8 structured study categories tailored around your target role and skill gaps"
    >
      {/* Overall Progress */}
      <section className="card-surface p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6941C6]">
              Roadmap Progress
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#25233A]">
              {completedCount} of {allTopics.length} topics completed ({overallPercent}%)
            </h2>
            <p className="mt-1 text-xs text-[#77758A]">
              Highlighted topics address missing or in-progress skills for {targetRole.title}.
            </p>
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E9E5F2] bg-[#F4F0FF] px-3.5 py-2 text-xs font-semibold text-[#6941C6]">
            <input
              type="checkbox"
              checked={onlyRecommended}
              onChange={(e) => setOnlyRecommended(e.target.checked)}
              className="h-4 w-4 accent-[#6941C6]"
            />
            Show only my gap topics
          </label>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#F4F0FF]">
          <div
            className="h-full rounded-full bg-[#6941C6] transition-all duration-300"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </section>

      {/* Category Filter Buttons */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`focus-ring rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
            selectedCategory === 'all'
              ? 'border-[#6941C6] bg-[#6941C6] text-white'
              : 'border-[#E9E5F2] bg-white text-[#77758A] hover:bg-[#F4F0FF] hover:text-[#6941C6]'
          }`}
        >
          All 8 Categories
        </button>
        {ROADMAP_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`focus-ring rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === cat.id
                ? 'border-[#6941C6] bg-[#6941C6] text-white'
                : 'border-[#E9E5F2] bg-white text-[#77758A] hover:bg-[#F4F0FF] hover:text-[#6941C6]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Category Sections */}
      <div className="mt-6 space-y-6">
        {visibleCategories.map((cat) => {
          const catDone = cat.topics.filter((t) => completedRoadmapIds.includes(t.id)).length;
          return (
            <section key={cat.id} className="card-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#25233A]">{cat.title}</h2>
                  <p className="text-xs text-[#77758A]">{cat.description}</p>
                </div>
                <span className="tabular-nums rounded-lg bg-[#F4F0FF] px-2.5 py-1 text-xs font-semibold text-[#6941C6]">
                  {catDone}/{cat.topics.length} done
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {cat.topics.map((topic) => {
                  const isDone = completedRoadmapIds.includes(topic.id);
                  const isRecommended = gapSkillSet.has(topic.skill);

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleRoadmapTopic(topic.id, topic.title)}
                      className={`focus-ring flex h-full flex-col justify-between rounded-xl border p-4 text-left transition ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : isRecommended
                          ? 'border-[#D8CCF7] bg-[#F4F0FF]/55 hover:border-[#6941C6]'
                          : 'border-[#E9E5F2] bg-[#F9F8FC] hover:border-[#6941C6]/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-[#6941C6]">
                            {topic.timeEstimate}
                          </span>
                          {isDone ? (
                            <CheckSquare className="h-4 w-4 shrink-0 text-emerald-700" />
                          ) : (
                            <Square className="h-4 w-4 shrink-0 text-[#77758A]" />
                          )}
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-[#25233A]">{topic.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#77758A]">
                          {topic.description}
                        </p>
                      </div>
                      <div className="mt-3 border-t border-[#E9E5F2] pt-2.5">
                        {isRecommended && !isDone && (
                          <span className="mb-1.5 inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-[#6941C6]">
                            <Sparkles className="h-3 w-3" />
                            Recommended for your gap
                          </span>
                        )}
                        <p className="text-[11px] font-medium text-[#25233A]">
                          Practice: {topic.miniProject}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </DashboardLayout>
  );
}

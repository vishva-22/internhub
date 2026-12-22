import React, { useMemo, useState } from 'react';
import { RefreshCw, RotateCcw, Search } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import OpportunityCard from '../components/OpportunityCard';
import {
  CardSkeletonGrid,
  EmptyState,
  ErrorBanner,
} from '../components/EmptyAndLoadingStates';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import { ALL_TRACKED_SKILLS } from '../data/mockData';

const PAGE_SIZE = 6;

export default function OpportunitiesPage() {
  const { opportunities, jobsLoading, jobsError, reloadOpportunities, applyToOpportunity } =
    useApp();

  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [workModeFilter, setWorkModeFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [feedback, setFeedback] = useState('');

  const debouncedSearch = useDebounce(search, 200);

  const locations = useMemo(
    () => ['All', ...new Set(opportunities.map((o) => o.location))],
    [opportunities]
  );

  const experienceLevels = useMemo(
    () => ['All', ...new Set(opportunities.map((o) => o.experienceLevel))],
    [opportunities]
  );

  const filtered = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    const list = opportunities.filter((opp) => {
      if (query) {
        const hay = [
          opp.title,
          opp.company,
          opp.location,
          ...(opp.requiredSkills || []),
          ...(opp.preferredSkills || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }

      if (locationFilter !== 'All' && opp.location !== locationFilter) return false;
      if (workModeFilter !== 'All' && opp.workMode !== workModeFilter) return false;
      if (typeFilter !== 'All' && opp.employmentType !== typeFilter) return false;
      if (experienceFilter !== 'All' && opp.experienceLevel !== experienceFilter) return false;
      if (skillFilter !== 'All' && !opp.requiredSkills.includes(skillFilter)) return false;

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'latest') {
      sorted.sort((a, b) => (b.postedDate || '').localeCompare(a.postedDate || ''));
    } else if (sortBy === 'match') {
      sorted.sort((a, b) => (b.match?.matchPercent ?? 0) - (a.match?.matchPercent ?? 0));
    } else if (sortBy === 'compensation') {
      sorted.sort((a, b) => (b.compensationSortValue || 0) - (a.compensationSortValue || 0));
    }
    return sorted;
  }, [
    opportunities,
    debouncedSearch,
    locationFilter,
    workModeFilter,
    typeFilter,
    experienceFilter,
    skillFilter,
    sortBy,
  ]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setSearch('');
    setLocationFilter('All');
    setWorkModeFilter('All');
    setTypeFilter('All');
    setExperienceFilter('All');
    setSkillFilter('All');
    setSortBy('latest');
    setVisibleCount(PAGE_SIZE);
  };

  const handleQuickApply = async (opp) => {
    await applyToOpportunity(opp.id);
    setFeedback(`Added "${opp.title}" at ${opp.company} to your Applications tracker.`);
    setTimeout(() => setFeedback(''), 3500);
  };

  return (
    <DashboardLayout
      title="Job & Internship Discovery"
      subtitle={`${filtered.length} matching opportunities available`}
      actions={
        <button
          type="button"
          onClick={reloadOpportunities}
          className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-xs font-semibold text-[#25233A] hover:bg-[#F4F0FF] hover:text-[#6941C6]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh
        </button>
      }
    >
      {jobsError && (
        <div className="mb-4">
          <ErrorBanner message={jobsError} onRetry={reloadOpportunities} />
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800"
        >
          {feedback}
        </div>
      )}

      {/* Search & Filters Card */}
      <section className="card-surface mb-6 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77758A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search title, company, or skill..."
              aria-label="Search opportunities"
              className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#25233A]"
            />
          </div>

          <SelectFilter
            label="Work mode"
            value={workModeFilter}
            onChange={(val) => {
              setWorkModeFilter(val);
              setVisibleCount(PAGE_SIZE);
            }}
            options={['All', 'Remote', 'Hybrid', 'On-site']}
            className="md:col-span-2"
          />

          <SelectFilter
            label="Type"
            value={typeFilter}
            onChange={(val) => {
              setTypeFilter(val);
              setVisibleCount(PAGE_SIZE);
            }}
            options={['All', 'Internship', 'Full-time']}
            className="md:col-span-2"
          />

          <div className="md:col-span-3">
            <label htmlFor="sort-select" className="sr-only">
              Sort opportunities
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2.5 text-sm text-[#25233A]"
            >
              <option value="latest">Sort: Latest posted</option>
              <option value="match">Sort: Highest role match</option>
              <option value="compensation">Sort: Highest compensation</option>
            </select>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          <SelectFilter
            label="Location"
            value={locationFilter}
            onChange={(val) => {
              setLocationFilter(val);
              setVisibleCount(PAGE_SIZE);
            }}
            options={locations}
          />
          <SelectFilter
            label="Experience"
            value={experienceFilter}
            onChange={(val) => {
              setExperienceFilter(val);
              setVisibleCount(PAGE_SIZE);
            }}
            options={experienceLevels}
          />
          <SelectFilter
            label="Skill"
            value={skillFilter}
            onChange={(val) => {
              setSkillFilter(val);
              setVisibleCount(PAGE_SIZE);
            }}
            options={['All', ...ALL_TRACKED_SKILLS]}
          />
          <button
            type="button"
            onClick={resetFilters}
            className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] px-3 py-2.5 text-sm font-medium text-[#25233A] transition hover:bg-[#F4F0FF] hover:text-[#6941C6]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>
      </section>

      {/* Results */}
      {jobsLoading ? (
        <CardSkeletonGrid count={6} />
      ) : displayed.length === 0 ? (
        <EmptyState
          title="No matching opportunities"
          description="Try clearing a filter or searching for a broader skill such as Python, SQL, or React."
          actionLabel="Reset all filters"
          onAction={resetFilters}
        />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {displayed.map((opp) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                onQuickApply={handleQuickApply}
              />
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="focus-ring rounded-xl border border-[#E9E5F2] bg-white px-6 py-2.5 text-sm font-semibold text-[#6941C6] transition hover:bg-[#F4F0FF]"
              >
                Load More ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </DashboardLayout>
  );
}

function SelectFilter({ label, value, onChange, options, className = '' }) {
  return (
    <div className={className}>
      <select
        aria-label={`Filter by ${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2.5 text-sm text-[#25233A]"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt === 'All' ? `All ${label}` : opt}
          </option>
        ))}
      </select>
    </div>
  );
}

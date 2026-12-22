import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Briefcase, Clock, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OpportunityCard({ opportunity, onQuickApply }) {
  const { savedIds, applications, toggleSave } = useApp();
  const isSaved = savedIds.includes(opportunity.id);
  const existingApp = applications.find((app) => app.opportunityId === opportunity.id);

  const matchPercent = opportunity.match?.matchPercent ?? 0;

  return (
    <article className="card-surface flex h-full flex-col justify-between p-5 transition hover:border-[#6941C6]/35">
      <div>
        {/* Top metadata row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#6941C6]">{opportunity.company}</p>
            <h3 className="mt-1 text-base font-bold leading-snug text-[#25233A]">
              <Link
                to={`/opportunities/${opportunity.id}`}
                className="focus-ring rounded hover:text-[#6941C6]"
              >
                {opportunity.title}
              </Link>
            </h3>
          </div>

          <button
            type="button"
            onClick={() => toggleSave(opportunity.id)}
            aria-label={isSaved ? 'Remove from saved opportunities' : 'Save opportunity'}
            className={`focus-ring shrink-0 rounded-lg border p-2 transition ${
              isSaved
                ? 'border-[#6941C6] bg-[#F4F0FF] text-[#6941C6]'
                : 'border-[#E9E5F2] bg-white text-[#77758A] hover:border-[#6941C6]/40 hover:text-[#6941C6]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#6941C6]' : ''}`} />
          </button>
        </div>

        {/* Location / Type / Posted Date */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#77758A]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {opportunity.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            {opportunity.employmentType} · {opportunity.workMode}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {opportunity.postedLabel}
          </span>
        </div>

        {/* Short description */}
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#77758A]">
          {opportunity.description}
        </p>

        {/* Required skills preview */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {opportunity.requiredSkills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-[#E9E5F2] bg-[#F9F8FC] px-2 py-0.5 text-xs font-medium text-[#25233A]"
            >
              {skill}
            </span>
          ))}
          {opportunity.requiredSkills.length > 4 && (
            <span className="rounded-md px-1.5 py-0.5 text-xs text-[#77758A]">
              +{opportunity.requiredSkills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E5F2] pt-4">
        <div>
          <p className="text-sm font-bold text-[#25233A]">{opportunity.compensation}</p>
          <p className="tabular-nums text-xs font-medium text-[#6941C6]">
            {matchPercent}% role match
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/opportunities/${opportunity.id}`}
            className="focus-ring rounded-lg border border-[#E9E5F2] bg-white px-3 py-1.5 text-xs font-semibold text-[#25233A] transition hover:bg-[#F4F0FF] hover:text-[#6941C6]"
          >
            View Details
          </Link>
          {existingApp ? (
            <Link
              to="/applications"
              className="focus-ring rounded-lg bg-[#F4F0FF] px-3 py-1.5 text-xs font-semibold text-[#6941C6]"
            >
              {existingApp.status}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => (onQuickApply ? onQuickApply(opportunity) : null)}
              className="focus-ring rounded-lg bg-[#6941C6] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#5935B0]"
            >
              Apply
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Sparkles } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';

export default function SmartMatchPage() {
  const { opportunities, targetRole, applyToOpportunity, applications } = useApp();
  const [tierFilter, setTierFilter] = useState('All');

  const ranked = [...opportunities]
    .sort((a, b) => b.match.matchPercent - a.match.matchPercent)
    .filter((opp) => tierFilter === 'All' || opp.match.tier === tierFilter);

  return (
    <DashboardLayout
      title="Smart Opportunity Match"
      subtitle={`Ranked for your skills and goal role: ${targetRole.title}`}
    >
      {/* Transparent methodology notice */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#E9E5F2] bg-[#F4F0FF] p-4 text-sm text-[#25233A]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6941C6]" aria-hidden="true" />
        <p className="leading-relaxed">
          Match scores use a <strong>transparent rule-based formula</strong> (75% required skills,
          10% preferred skills, 15% readiness score) so you can see exactly why each role fits and
          what skills to improve next.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mb-5 flex flex-wrap gap-2">
        {['All', 'Strong Match', 'Good Match', 'Growing Fit', 'Stretch Role'].map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => setTierFilter(tier)}
            className={`focus-ring rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
              tierFilter === tier
                ? 'border-[#6941C6] bg-[#6941C6] text-white'
                : 'border-[#E9E5F2] bg-white text-[#77758A] hover:bg-[#F4F0FF] hover:text-[#6941C6]'
            }`}
          >
            {tier}
          </button>
        ))}
      </div>

      {/* Ranked Match List */}
      <div className="space-y-4">
        {ranked.map((opp) => {
          const { match } = opp;
          const alreadyApplied = applications.some((a) => a.opportunityId === opp.id);

          return (
            <article key={opp.id} className="card-surface p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F0FF] px-2.5 py-0.5 text-xs font-semibold text-[#6941C6]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {match.tier}
                    </span>
                    <span className="text-xs text-[#77758A]">
                      {opp.company} · {opp.location} · {opp.employmentType}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold text-[#25233A]">
                    <Link
                      to={`/opportunities/${opp.id}`}
                      className="focus-ring rounded hover:text-[#6941C6]"
                    >
                      {opp.title}
                    </Link>
                  </h2>

                  <ul className="mt-2.5 space-y-1">
                    {match.reasons.map((reason) => (
                      <li key={reason} className="flex items-center gap-2 text-sm text-[#77758A]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#6941C6]" aria-hidden="true" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-[#25233A]">Matching skills</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {match.matchedSkills.length > 0 ? (
                          match.matchedSkills.map((s) => (
                            <span
                              key={s}
                              className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800"
                            >
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-[#77758A]">None marked proficient yet</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#25233A]">Skills to improve</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {match.skillsToImprove.length > 0 ? (
                          match.skillsToImprove.map((s) => (
                            <span
                              key={s}
                              className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800"
                            >
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-emerald-700">Ready to apply!</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Match Percentage & CTAs */}
                <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#E9E5F2] pt-4 lg:w-48 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div className="lg:text-right">
                    <p className="tabular-nums text-3xl font-bold text-[#6941C6]">
                      {match.matchPercent}%
                    </p>
                    <p className="text-xs font-medium text-[#77758A]">{opp.compensation}</p>
                  </div>

                  <div className="flex gap-2 lg:w-full lg:flex-col">
                    <Link
                      to={`/opportunities/${opp.id}`}
                      className="focus-ring inline-flex items-center justify-center gap-1 rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#25233A] hover:bg-[#F4F0FF] hover:text-[#6941C6]"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {!alreadyApplied && (
                      <button
                        type="button"
                        onClick={() => applyToOpportunity(opp.id)}
                        className="focus-ring rounded-xl bg-[#6941C6] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5935B0]"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </DashboardLayout>
  );
}

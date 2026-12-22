import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import StatusBadge from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyAndLoadingStates';
import { useApp } from '../context/AppContext';

export default function OpportunityDetailPage() {
  const { id } = useParams();
  const { opportunities, savedIds, applications, toggleSave, applyToOpportunity } = useApp();
  const [pitchNote, setPitchNote] = useState('');
  const [applySuccess, setApplySuccess] = useState('');

  const opportunity = opportunities.find((item) => item.id === id);

  if (!opportunity) {
    return (
      <DashboardLayout title="Opportunity Details">
        <EmptyState
          title="Opportunity not found"
          description="This listing may have been removed or the link is invalid."
          actionLabel="Back to Opportunities"
          onAction={() => window.history.back()}
        />
      </DashboardLayout>
    );
  }

  const isSaved = savedIds.includes(opportunity.id);
  const existingApp = applications.find((app) => app.opportunityId === opportunity.id);
  const match = opportunity.match;

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    await applyToOpportunity(opportunity.id, pitchNote);
    setApplySuccess('Application saved to your tracker.');
    setPitchNote('');
  };

  return (
    <DashboardLayout
      title={opportunity.title}
      subtitle={`${opportunity.company} · ${opportunity.companySector}`}
      actions={
        <Link
          to="/opportunities"
          className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-xs font-semibold text-[#25233A] hover:bg-[#F4F0FF] hover:text-[#6941C6]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back
        </Link>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Description */}
        <div className="space-y-6 lg:col-span-8">
          <section className="card-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#6941C6]">{opportunity.company}</p>
                <h2 className="mt-1 text-2xl font-bold text-[#25233A]">{opportunity.title}</h2>
              </div>
              <span className="rounded-lg border border-[#D8CCF7] bg-[#F4F0FF] px-3 py-1.5 text-sm font-bold text-[#6941C6]">
                {match.matchPercent}% Match · {match.tier}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#77758A]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {opportunity.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                {opportunity.employmentType} · {opportunity.workMode}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {opportunity.duration} · Posted {opportunity.postedLabel}
              </span>
            </div>

            <div className="mt-6 border-t border-[#E9E5F2] pt-5">
              <h3 className="text-base font-bold text-[#25233A]">About this opportunity</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#77758A]">
                {opportunity.description}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-base font-bold text-[#25233A]">Key responsibilities</h3>
              <ul className="mt-2.5 space-y-2">
                {opportunity.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#77758A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6941C6]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#25233A]">
                <GraduationCap className="h-4 w-4 text-[#6941C6]" aria-hidden="true" />
                Eligibility
              </div>
              <p className="mt-1 text-sm text-[#77758A]">{opportunity.eligibility}</p>
            </div>
          </section>

          {/* Skills Match Breakdown */}
          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">
              Why this role matches your profile
            </h3>
            <p className="mt-1 text-xs text-[#77758A]">
              Calculated deterministically from your current skills and readiness score.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                  Skills you have
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[...match.matchedSkills, ...match.learningSkills].length > 0 ? (
                    [...match.matchedSkills, ...match.learningSkills].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-xs font-medium text-emerald-900"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-800">None marked yet</span>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                  Skills to build
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {match.missingSkills.length > 0 ? (
                    match.missingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-amber-200 bg-white px-2 py-0.5 text-xs font-medium text-amber-900"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-amber-800">All required skills covered!</span>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Side Action Panel */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="card-surface p-6">
            <p className="text-xs font-medium text-[#77758A]">Compensation</p>
            <p className="mt-1 text-2xl font-bold text-[#25233A]">{opportunity.compensation}</p>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => toggleSave(opportunity.id)}
                className={`focus-ring inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  isSaved
                    ? 'border-[#6941C6] bg-[#F4F0FF] text-[#6941C6]'
                    : 'border-[#E9E5F2] bg-white text-[#25233A] hover:bg-[#F4F0FF] hover:text-[#6941C6]'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#6941C6]' : ''}`} />
                {isSaved ? 'Saved' : 'Save Opportunity'}
              </button>

              <a
                href={opportunity.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] px-4 py-2.5 text-sm font-semibold text-[#25233A] transition hover:bg-[#F4F0FF] hover:text-[#6941C6]"
              >
                External Company Portal
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 border-t border-[#E9E5F2] pt-5">
              {existingApp ? (
                <div>
                  <p className="text-xs font-medium text-[#77758A]">Application tracked</p>
                  <div className="mt-2 flex items-center justify-between">
                    <StatusBadge status={existingApp.status} />
                    <span className="text-xs text-[#77758A]">Applied {existingApp.appliedAt}</span>
                  </div>
                  <Link
                    to="/applications"
                    className="focus-ring mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#6941C6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5935B0]"
                  >
                    Manage in Tracker
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-3">
                  <label
                    htmlFor="pitch-note"
                    className="block text-sm font-semibold text-[#25233A]"
                  >
                    Track your application
                  </label>
                  <textarea
                    id="pitch-note"
                    rows={3}
                    value={pitchNote}
                    onChange={(e) => setPitchNote(e.target.value)}
                    placeholder="Add a reminder or cover note (optional)..."
                    className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm text-[#25233A]"
                  />
                  {applySuccess && (
                    <p role="status" className="text-xs text-emerald-700">
                      {applySuccess}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="focus-ring w-full rounded-xl bg-[#6941C6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5935B0]"
                  >
                    Mark as Applied
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </div>
    </DashboardLayout>
  );
}

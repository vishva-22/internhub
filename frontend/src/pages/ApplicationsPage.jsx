import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronDown, ChevronUp, History, Trash2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import StatusBadge from '../components/StatusBadge';
import { EmptyState } from '../components/EmptyAndLoadingStates';
import { useApp } from '../context/AppContext';
import { APPLICATION_STATUSES } from '../data/mockData';

export default function ApplicationsPage() {
  const {
    opportunities,
    savedIds,
    applications,
    toggleSave,
    applyToOpportunity,
    updateApplicationStatus,
    updateApplicationNote,
    deleteApplication,
  } = useApp();

  const [tab, setTab] = useState('applied'); // 'applied' | 'pipeline' | 'saved'
  const [expandedHistoryId, setExpandedHistoryId] = useState(null);

  const oppMap = new Map(opportunities.map((o) => [o.id, o]));
  const savedOpportunities = savedIds.map((id) => oppMap.get(id)).filter(Boolean);

  return (
    <DashboardLayout
      title="Saved & Applied Opportunities"
      subtitle="Manage every application across a clear 6-stage pipeline"
    >
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        <TabButton
          active={tab === 'applied'}
          onClick={() => setTab('applied')}
          label={`Applied (${applications.length})`}
        />
        <TabButton
          active={tab === 'pipeline'}
          onClick={() => setTab('pipeline')}
          label="Pipeline View"
        />
        <TabButton
          active={tab === 'saved'}
          onClick={() => setTab('saved')}
          label={`Saved (${savedOpportunities.length})`}
        />
      </div>

      {/* Applied List View */}
      {tab === 'applied' && (
        <div className="space-y-4">
          {applications.length === 0 ? (
            <EmptyState
              title="No applications tracked yet"
              description="Apply to an internship or entry-level job to track notes, status updates, and interview progress."
            />
          ) : (
            applications.map((app) => {
              const opp = oppMap.get(app.opportunityId);
              if (!opp) return null;
              const historyOpen = expandedHistoryId === app.id;

              return (
                <article key={app.id} className="card-surface p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={app.status} />
                        <span className="text-xs text-[#77758A]">
                          Applied {app.appliedAt} · {opp.location}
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
                      <p className="text-sm font-medium text-[#6941C6]">
                        {opp.company} · {opp.compensation}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label htmlFor={`status-${app.id}`} className="sr-only">
                        Update status for {opp.title}
                      </label>
                      <select
                        id={`status-${app.id}`}
                        value={app.status}
                        onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                        className="focus-ring rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm font-medium text-[#25233A]"
                      >
                        {APPLICATION_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => deleteApplication(app.id)}
                        aria-label={`Remove application for ${opp.title}`}
                        className="focus-ring rounded-xl border border-[#E9E5F2] p-2 text-[#77758A] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="mt-4">
                    <label
                      htmlFor={`note-${app.id}`}
                      className="mb-1 block text-xs font-semibold text-[#77758A]"
                    >
                      Application notes
                    </label>
                    <textarea
                      id={`note-${app.id}`}
                      rows={2}
                      value={app.note || ''}
                      onChange={(e) => updateApplicationNote(app.id, e.target.value)}
                      placeholder="Add interview dates, recruiter names, or prep notes..."
                      className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] px-3 py-2 text-sm text-[#25233A]"
                    />
                  </div>

                  {/* History Toggle */}
                  <div className="mt-3 border-t border-[#E9E5F2] pt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedHistoryId(historyOpen ? null : app.id)}
                      className="focus-ring inline-flex items-center gap-1.5 rounded text-xs font-semibold text-[#6941C6] hover:underline"
                    >
                      <History className="h-3.5 w-3.5" aria-hidden="true" />
                      Application history ({(app.history || []).length})
                      {historyOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {historyOpen && (
                      <ol className="mt-3 space-y-2 border-l-2 border-[#E9E5F2] pl-4">
                        {(app.history || []).map((entry, idx) => (
                          <li key={idx} className="text-xs">
                            <span className="font-semibold text-[#25233A]">{entry.status}</span>
                            <span className="mx-2 text-[#77758A]">{entry.date}</span>
                            <p className="text-[#77758A]">{entry.note}</p>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* 6-Column Pipeline View */}
      {tab === 'pipeline' && (
        <div className="grid gap-4 overflow-x-auto sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {APPLICATION_STATUSES.map((status) => {
            const colApps = applications.filter((a) => a.status === status);
            return (
              <div
                key={status}
                className="flex min-w-[200px] flex-col rounded-2xl border border-[#E9E5F2] bg-[#F9F8FC] p-3"
              >
                <div className="mb-3 flex items-center justify-between">
                  <StatusBadge status={status} />
                  <span className="tabular-nums text-xs font-bold text-[#77758A]">
                    {colApps.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {colApps.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#E9E5F2] bg-white/60 px-3 py-5 text-center text-xs text-[#77758A]">
                      No items
                    </p>
                  ) : (
                    colApps.map((app) => {
                      const opp = oppMap.get(app.opportunityId);
                      if (!opp) return null;
                      return (
                        <div key={app.id} className="rounded-xl border border-[#E9E5F2] bg-white p-3">
                          <Link
                            to={`/opportunities/${opp.id}`}
                            className="block text-xs font-bold leading-snug text-[#25233A] hover:text-[#6941C6]"
                          >
                            {opp.title}
                          </Link>
                          <p className="mt-1 text-[11px] font-medium text-[#6941C6]">
                            {opp.company}
                          </p>
                          <p className="mt-1 text-[11px] text-[#77758A]">{app.appliedAt}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Saved Opportunities */}
      {tab === 'saved' && (
        <div className="grid gap-4 md:grid-cols-2">
          {savedOpportunities.length === 0 ? (
            <div className="md:col-span-2">
              <EmptyState
                icon={Bookmark}
                title="No saved opportunities"
                description="Bookmark internships and jobs from the Discovery page to review them here later."
              />
            </div>
          ) : (
            savedOpportunities.map((opp) => {
              const applied = applications.some((a) => a.opportunityId === opp.id);
              return (
                <article key={opp.id} className="card-surface flex flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold text-[#6941C6]">{opp.company}</p>
                    <h3 className="mt-1 text-base font-bold text-[#25233A]">
                      <Link to={`/opportunities/${opp.id}`} className="hover:text-[#6941C6]">
                        {opp.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-[#77758A]">
                      {opp.location} · {opp.employmentType} · {opp.compensation}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E9E5F2] pt-3">
                    <Link
                      to={`/opportunities/${opp.id}`}
                      className="focus-ring rounded-lg border border-[#E9E5F2] bg-white px-3 py-1.5 text-xs font-semibold text-[#25233A] hover:bg-[#F4F0FF]"
                    >
                      View Details
                    </Link>
                    {!applied && (
                      <button
                        type="button"
                        onClick={() => applyToOpportunity(opp.id)}
                        className="focus-ring rounded-lg bg-[#6941C6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5935B0]"
                      >
                        Mark Applied
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleSave(opp.id)}
                      className="focus-ring ml-auto rounded-lg px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

function TabButton({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring rounded-xl border px-4 py-2 text-sm font-semibold transition ${
        active
          ? 'border-[#6941C6] bg-[#6941C6] text-white'
          : 'border-[#E9E5F2] bg-white text-[#77758A] hover:bg-[#F4F0FF] hover:text-[#6941C6]'
      }`}
    >
      {label}
    </button>
  );
}

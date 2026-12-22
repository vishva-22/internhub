import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  Compass,
  Gauge,
  GitBranch,
  Map,
  Send,
  Sparkles,
  Trophy,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import OpportunityCard from '../components/OpportunityCard';
import { CircularGauge } from '../components/ProgressCharts';
import { useApp } from '../context/AppContext';

export default function DashboardPage() {
  const {
    profile,
    session,
    targetRole,
    readiness,
    opportunities,
    analytics,
    activity,
    applyToOpportunity,
  } = useApp();

  const studentName = session?.displayName || profile.fullName || 'Student';
  const firstName = studentName.split(' ')[0];

  const recommended = [...opportunities]
    .sort((a, b) => (b.match?.matchPercent ?? 0) - (a.match?.matchPercent ?? 0))
    .slice(0, 3);

  const stats = [
    {
      label: 'Total Opportunities',
      value: opportunities.length,
      icon: Compass,
      to: '/opportunities',
    },
    {
      label: 'Saved Opportunities',
      value: analytics.totalSaved,
      icon: Bookmark,
      to: '/applications',
    },
    {
      label: 'Applied Opportunities',
      value: analytics.totalApplied,
      icon: Send,
      to: '/applications',
    },
    {
      label: 'Shortlisted',
      value: analytics.shortlistedCount,
      icon: Trophy,
      to: '/analytics',
    },
  ];

  const quickActions = [
    { to: '/opportunities', label: 'Browse Jobs', desc: 'Search & filter roles', icon: Compass },
    { to: '/smart-match', label: 'Smart Match', desc: 'See best-fit openings', icon: Sparkles },
    { to: '/skill-gap', label: 'Skill Gap', desc: 'Check missing skills', icon: GitBranch },
    { to: '/roadmap', label: 'Roadmap', desc: '8 learning tracks', icon: Map },
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${firstName}`}
      subtitle={`${profile.degree} · ${profile.branch} · Goal: ${targetRole.title}`}
      actions={
        <Link
          to="/opportunities"
          className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-[#6941C6] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#5935B0] sm:px-4 sm:text-sm"
        >
          Find Roles
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      {/* Top Hero Readiness Banner */}
      <section className="card-surface grid gap-6 p-6 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#6941C6]">
            Student Overview
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-[#25233A] sm:text-2xl">
            You are {readiness.totalScore}% ready for {targetRole.title} roles
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#77758A]">
            {readiness.suggestions[0]?.action ||
              'Keep sharpening your projects, DSA practice, and applications to move steadily toward placement readiness.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/readiness"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[#6941C6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#5935B0]"
            >
              <Gauge className="h-4 w-4" aria-hidden="true" />
              Open Readiness Meter
            </Link>
            <Link
              to="/profile"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[#E9E5F2] bg-white px-4 py-2 text-sm font-semibold text-[#25233A] transition hover:bg-[#F4F0FF] hover:text-[#6941C6]"
            >
              Update Student Profile
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:col-span-4 md:justify-end">
          <CircularGauge value={readiness.totalScore} label="Readiness Score" />
        </div>
      </section>

      {/* KPI Cards */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, to }) => (
          <Link
            key={label}
            to={to}
            className="card-surface focus-ring p-5 transition hover:border-[#6941C6]/40"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#6941C6]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <ArrowRight className="h-4 w-4 text-[#77758A]" aria-hidden="true" />
            </div>
            <p className="tabular-nums mt-4 text-2xl font-bold text-[#25233A] sm:text-3xl">
              {value}
            </p>
            <p className="mt-1 text-xs font-medium text-[#77758A] sm:text-sm">{label}</p>
          </Link>
        ))}
      </section>

      {/* Quick Navigation + Recent Activity */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#25233A]">Quick Navigation</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickActions.map(({ to, label, desc, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="card-surface focus-ring flex items-center gap-3.5 p-4 transition hover:border-[#6941C6]/40 hover:bg-[#F4F0FF]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#6941C6]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#25233A]">{label}</p>
                  <p className="text-xs text-[#77758A]">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card-surface p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#25233A]">Recent Activity</h2>
            <Link
              to="/applications"
              className="focus-ring rounded text-xs font-semibold text-[#6941C6] hover:underline"
            >
              View tracker
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {activity.slice(0, 4).map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 border-b border-[#E9E5F2] pb-3 last:border-b-0 last:pb-0"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F4F0FF] text-[#6941C6]">
                  <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#25233A]">{item.title}</p>
                  <p className="truncate text-xs text-[#77758A]">{item.detail}</p>
                </div>
                <span className="shrink-0 text-[11px] text-[#77758A]">{item.timestamp}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recommended Opportunities */}
      <section className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#25233A]">Recommended Opportunities</h2>
            <p className="text-xs text-[#77758A]">
              Top deterministic skill matches for your current profile
            </p>
          </div>
          <Link
            to="/smart-match"
            className="focus-ring rounded text-xs font-semibold text-[#6941C6] hover:underline"
          >
            See all matches
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recommended.map((opp) => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              onQuickApply={(item) => applyToOpportunity(item.id)}
            />
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}

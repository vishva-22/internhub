import React from 'react';
import { Award, Bookmark, CalendarCheck2, Send, Trophy } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { CircularGauge, HorizontalBarList } from '../components/ProgressCharts';
import { useApp } from '../context/AppContext';

const STATUS_BAR_COLORS = {
  Applied: 'bg-[#9E86DB]',
  'Under Review': 'bg-sky-500',
  Shortlisted: 'bg-[#6941C6]',
  Interview: 'bg-amber-500',
  Selected: 'bg-emerald-500',
  Rejected: 'bg-rose-400',
};

export default function AnalyticsPage() {
  const { analytics, readiness, opportunities } = useApp();

  const summaryCards = [
    { label: 'Total Applications', value: analytics.totalApplied, icon: Send },
    { label: 'Saved Opportunities', value: analytics.totalSaved, icon: Bookmark },
    { label: 'Shortlisted', value: analytics.shortlistedCount, icon: Trophy },
    { label: 'Interviews', value: analytics.interviewCount, icon: CalendarCheck2 },
    { label: 'Selected / Offers', value: analytics.selectedCount, icon: Award },
  ];

  const distributionItems = analytics.distribution.map((row) => ({
    label: row.status,
    percent: row.percent,
    valueText: `${row.count} (${row.percent}%)`,
    colorClass: STATUS_BAR_COLORS[row.status] || 'bg-[#6941C6]',
  }));

  const typeCounts = {
    Internship: opportunities.filter((o) => o.employmentType === 'Internship').length,
    'Full-time': opportunities.filter((o) => o.employmentType === 'Full-time').length,
  };

  return (
    <DashboardLayout
      title="Application Analytics"
      subtitle="Clear statistics across your saved opportunities and application pipeline"
    >
      {/* Top KPI Row */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {summaryCards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card-surface p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#6941C6]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="tabular-nums mt-3 text-2xl font-bold text-[#25233A]">{value}</p>
            <p className="mt-1 text-xs font-medium text-[#77758A]">{label}</p>
          </div>
        ))}
      </section>

      {/* Main Charts */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-[#25233A]">
            Application Status Distribution
          </h2>
          <p className="mt-1 text-xs text-[#77758A]">
            Breakdown of all {analytics.totalApplied} tracked applications across 6 statuses
          </p>
          <div className="mt-5">
            <HorizontalBarList items={distributionItems} />
          </div>
        </div>

        <div className="card-surface flex flex-col items-center justify-center p-6 text-center lg:col-span-5">
          <h2 className="text-base font-bold text-[#25233A]">Selection Progression Rate</h2>
          <p className="mt-1 max-w-xs text-xs text-[#77758A]">
            Percentage of applications that moved to Shortlisted, Interview, or Selected
          </p>
          <div className="my-5">
            <CircularGauge value={analytics.progressionRate} label="Progressed" />
          </div>
          <p className="text-sm font-medium text-[#25233A]">
            {analytics.progressedCount} of {analytics.totalApplied} applications progressed
          </p>
        </div>
      </section>

      {/* Readiness Breakdown & Market Snapshot */}
      <section className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-[#25233A]">Readiness Category Breakdown</h2>
          <p className="mt-1 text-xs text-[#77758A]">
            Live snapshot across your 7 career preparation categories
          </p>
          <div className="mt-5">
            <HorizontalBarList
              items={readiness.pillars.map((p) => ({
                label: p.label,
                percent: p.percent,
                valueText: `${p.percent}%`,
              }))}
            />
          </div>
        </div>

        <div className="card-surface p-6 lg:col-span-5">
          <h2 className="text-base font-bold text-[#25233A]">Available Opportunity Mix</h2>
          <p className="mt-1 text-xs text-[#77758A]">
            Current listings loaded in your INTERNHUB discovery feed
          </p>
          <div className="mt-5 space-y-4">
            <HorizontalBarList
              items={[
                {
                  label: 'Internships',
                  percent: Math.round((typeCounts.Internship / Math.max(1, opportunities.length)) * 100),
                  valueText: `${typeCounts.Internship} roles`,
                },
                {
                  label: 'Entry-Level Full-time',
                  percent: Math.round((typeCounts['Full-time'] / Math.max(1, opportunities.length)) * 100),
                  valueText: `${typeCounts['Full-time']} roles`,
                },
              ]}
            />
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

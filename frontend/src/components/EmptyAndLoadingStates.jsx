import React from 'react';
import { AlertCircle, SearchX } from 'lucide-react';

export function CardSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true" aria-label="Loading opportunities">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="card-surface animate-pulse p-5">
          <div className="h-3 w-24 rounded bg-[#F4F0FF]" />
          <div className="mt-2 h-5 w-3/4 rounded bg-[#E9E5F2]" />
          <div className="mt-4 h-3 w-full rounded bg-[#F4F0FF]" />
          <div className="mt-2 h-3 w-2/3 rounded bg-[#F4F0FF]" />
          <div className="mt-5 flex gap-2">
            <div className="h-6 w-16 rounded bg-[#F4F0FF]" />
            <div className="h-6 w-16 rounded bg-[#F4F0FF]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon = SearchX, title, description, actionLabel, onAction }) {
  return (
    <div className="card-surface flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F0FF] text-[#6941C6]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-[#25233A]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#77758A]">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="focus-ring mt-5 rounded-lg bg-[#6941C6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#5935B0]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorBanner({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
    >
      <div className="flex items-center gap-2.5">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="focus-ring rounded-lg border border-rose-300 bg-white px-3 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100"
        >
          Retry
        </button>
      )}
    </div>
  );
}

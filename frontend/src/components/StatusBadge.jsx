import React from 'react';

const STATUS_STYLES = {
  Applied: 'border-[#E9E5F2] bg-[#F9F8FC] text-[#25233A]',
  'Under Review': 'border-sky-200 bg-sky-50 text-sky-800',
  Shortlisted: 'border-[#D8CCF7] bg-[#F4F0FF] text-[#6941C6]',
  Interview: 'border-amber-200 bg-amber-50 text-amber-800',
  Selected: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Rejected: 'border-rose-200 bg-rose-50 text-rose-800',
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Applied;
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${style}`}>
      {status}
    </span>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness } from 'lucide-react';

// Shared header for the public Entry, Login, and Register pages
export default function PublicHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E9E5F2] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="focus-ring flex items-center gap-2.5 rounded-lg text-[#25233A] no-underline"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6941C6] text-white">
            <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight">INTERNHUB</span>
        </Link>

        <nav aria-label="Authentication navigation" className="flex items-center gap-2.5 sm:gap-3">
          <Link
            to="/login"
            className="focus-ring rounded-lg border border-[#E9E5F2] bg-white px-3.5 py-2 text-sm font-medium text-[#25233A] transition hover:border-[#6941C6]/40 hover:bg-[#F4F0FF] hover:text-[#6941C6] sm:px-4"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="focus-ring rounded-lg bg-[#6941C6] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#5935B0] sm:px-4"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PublicHeader from '../components/PublicHeader';

export default function EntryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#25233A]">
      <PublicHeader />

      <main className="flex flex-1 items-center">
        <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <p className="inline-block rounded-md border border-[#E9E5F2] bg-[#F4F0FF] px-3 py-1 text-xs font-semibold text-[#6941C6]">
              Built for college students &amp; freshers
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#25233A] sm:text-5xl">
              Every great career starts with a clear next step.
            </h1>

            <blockquote className="mt-5 border-l-4 border-[#6941C6] pl-4 text-base font-medium italic leading-relaxed text-[#25233A]/90 sm:text-lg">
              &ldquo;Prepare with purpose, track every opportunity, and walk into your first
              internship with confidence.&rdquo;
            </blockquote>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#77758A]">
              INTERNHUB brings internship discovery, skill gap checks, readiness tracking,
              learning roadmaps, and application management together in one calm workspace.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/register"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-[#6941C6] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5935B0]"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/login"
                className="focus-ring inline-flex items-center justify-center rounded-xl border border-[#E9E5F2] bg-white px-6 py-3.5 text-sm font-semibold text-[#25233A] transition hover:border-[#6941C6]/40 hover:bg-[#F4F0FF] hover:text-[#6941C6]"
              >
                Sign in to Workspace
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#77758A]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#6941C6]" aria-hidden="true" />
                Discovery &amp; filters
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#6941C6]" aria-hidden="true" />
                Skill gap insights
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#6941C6]" aria-hidden="true" />
                6-stage application tracker
              </span>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E9E5F2] bg-[#F4F0FF] p-2 shadow-sm sm:p-3">
              <img
                src="/src/assets/images/hero_career_launch_1797606634866.jpg"
                alt="College student preparing for software internships on a laptop"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E9E5F2] bg-[#F9F8FC] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#77758A] sm:flex-row sm:px-6 lg:px-8">
          <p className="font-semibold text-[#25233A]">INTERNHUB</p>
          <p>Student internship discovery &amp; career preparation platform.</p>
        </div>
      </footer>
    </div>
  );
}

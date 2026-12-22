import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookmarkCheck,
  BriefcaseBusiness,
  Compass,
  Gauge,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/opportunities', label: 'Opportunities', icon: Compass },
  { to: '/smart-match', label: 'Smart Match', icon: Sparkles },
  { to: '/readiness', label: 'Readiness Meter', icon: Gauge },
  { to: '/skill-gap', label: 'Skill Gap', icon: GitBranch },
  { to: '/applications', label: 'Applications', icon: BookmarkCheck },
  { to: '/roadmap', label: 'Learning Roadmap', icon: Map },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/profile', label: 'Student Profile', icon: UserCircle2 },
];

// Responsive dashboard shell with purple-and-white sidebar + mobile drawer
export default function DashboardLayout({ title, subtitle, actions, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, session, readiness, isDemoMode, signOut } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const displayName = session?.displayName || profile.fullName || 'Student';

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-[#E9E5F2] px-5 py-4">
        <Link
          to="/dashboard"
          onClick={() => setMobileOpen(false)}
          className="focus-ring flex items-center gap-2.5 rounded-lg text-[#25233A]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6941C6] text-white">
            <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-bold leading-tight tracking-tight">INTERNHUB</p>
            <p className="text-[11px] font-medium text-[#77758A]">Career Tracker</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="focus-ring rounded-lg p-1.5 text-[#77758A] hover:bg-[#F4F0FF] hover:text-[#6941C6] lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive =
            location.pathname === to ||
            (to === '/opportunities' && location.pathname.startsWith('/opportunities/'));

          return (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={`focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-[#F4F0FF] text-[#6941C6]'
                  : 'text-[#77758A] hover:bg-[#F9F8FC] hover:text-[#25233A]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#6941C6]' : 'text-[#77758A]'}`} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Readiness Quick Summary */}
      <div className="mx-3 mb-3 rounded-xl border border-[#E9E5F2] bg-[#F4F0FF]/70 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#25233A]">Career Readiness</span>
          <span className="tabular-nums font-bold text-[#6941C6]">{readiness.totalScore}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-[#6941C6] transition-all duration-300"
            style={{ width: `${readiness.totalScore}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-[#77758A]">{readiness.statusLabel}</p>
      </div>

      {/* User & Logout */}
      <div className="border-t border-[#E9E5F2] p-3">
        <div className="flex items-center gap-2.5 rounded-xl px-2 py-2">
          <img
            src="/src/assets/images/student_profile_avatar_1797606640301.jpg"
            alt={displayName}
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full border border-[#E9E5F2] bg-[#F4F0FF] object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#25233A]">{displayName}</p>
            <p className="truncate text-xs text-[#77758A]">
              {profile.degree} · {profile.graduationYear}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="focus-ring mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#77758A] transition hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F9F8FC] text-[#25233A]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E9E5F2] lg:sticky lg:top-0 lg:block lg:h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#25233A]/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-[#E9E5F2] bg-white shadow-xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-[#E9E5F2] bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="focus-ring rounded-lg border border-[#E9E5F2] p-2 text-[#25233A] hover:bg-[#F4F0FF] hover:text-[#6941C6] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold tracking-tight text-[#25233A] sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="truncate text-xs text-[#77758A] sm:text-sm">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {isDemoMode && (
                <span className="hidden rounded-lg border border-[#E9E5F2] bg-[#F4F0FF] px-2.5 py-1 text-xs font-medium text-[#6941C6] md:inline-flex">
                  Demo Data Mode
                </span>
              )}
              {actions}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

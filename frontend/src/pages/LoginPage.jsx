import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import PublicHeader from '../components/PublicHeader';
import { useApp } from '../context/AppContext';
import { loginStudent, requestPasswordReset } from '../services/authService';
import { validateForgotPassword, validateLoginForm } from '../utils/validators';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Forgot password inline view
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');
  const [resetSubmitting, setResetSubmitting] = useState(false);

  const { signInDemo, isDemoMode } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setFormError('');
    setSuccessMsg('');
    const validation = validateLoginForm({ identifier, password });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const result = await loginStudent({ identifier, password });
      // Do NOT store password or remember credentials locally
      signInDemo(result.user || { displayName: identifier, identifier });
      setSuccessMsg('Signed in successfully. Opening your dashboard...');
      setTimeout(() => navigate('/dashboard'), 300);
    } catch (err) {
      setFormError(err.message || 'Unable to sign in right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    if (resetSubmitting) return;

    setResetSuccess('');
    const error = validateForgotPassword(resetEmail);
    setResetError(error);
    if (error) return;

    setResetSubmitting(true);
    try {
      const res = await requestPasswordReset(resetEmail.trim());
      setResetSuccess(res.message);
    } catch (err) {
      setResetError(err.message || 'Could not process reset request.');
    } finally {
      setResetSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F8FC] text-[#25233A]">
      <PublicHeader />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          {!forgotMode ? (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-[#25233A]">Welcome back</h1>
              <p className="mt-1.5 text-sm text-[#77758A]">
                Sign in to access your INTERNHUB dashboard and saved applications.
              </p>

              {isDemoMode && (
                <div className="mt-4 rounded-xl border border-[#E9E5F2] bg-[#F4F0FF] px-3.5 py-2.5 text-xs leading-relaxed text-[#6941C6]">
                  <strong>Demo frontend mode:</strong> Enter any valid email/username and a
                  6+ character password to explore. Passwords are never saved in your browser.
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="mb-1.5 block text-sm font-medium text-[#25233A]"
                  >
                    Email address or username
                  </label>
                  <input
                    id="login-identifier"
                    type="text"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (errors.identifier) setErrors((prev) => ({ ...prev, identifier: '' }));
                    }}
                    placeholder="you@college.edu or username"
                    className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 text-sm text-[#25233A] placeholder:text-[#77758A]/60"
                  />
                  {errors.identifier && (
                    <p className="mt-1 text-xs text-rose-600">{errors.identifier}</p>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="block text-sm font-medium text-[#25233A]"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setResetEmail(identifier.includes('@') ? identifier : '');
                      }}
                      className="focus-ring rounded text-xs font-semibold text-[#6941C6] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                      }}
                      placeholder="Enter your password"
                      className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 pr-11 text-sm text-[#25233A] placeholder:text-[#77758A]/60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#77758A] hover:text-[#6941C6]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
                  )}
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-[#77758A]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-[#E9E5F2] accent-[#6941C6]"
                  />
                  <span>Remember me on this device (interface preference only)</span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="focus-ring w-full rounded-xl bg-[#6941C6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5935B0] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Signing in...' : 'Login'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-[#77758A]">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="focus-ring rounded font-semibold text-[#6941C6] hover:underline">
                  Create one
                </Link>
              </p>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setForgotMode(false);
                  setResetError('');
                  setResetSuccess('');
                }}
                className="focus-ring mb-4 inline-flex items-center gap-1.5 rounded text-xs font-semibold text-[#6941C6] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Login
              </button>

              <h1 className="text-2xl font-bold tracking-tight text-[#25233A]">Reset password</h1>
              <p className="mt-1.5 text-sm text-[#77758A]">
                Enter your registered email address to request a password reset link.
              </p>

              {resetError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
                >
                  {resetError}
                </div>
              )}

              {resetSuccess && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800"
                >
                  {resetSuccess}
                </div>
              )}

              <form onSubmit={handleResetSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="mb-1.5 block text-sm font-medium text-[#25233A]"
                  >
                    Email address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (resetError) setResetError('');
                    }}
                    placeholder="you@college.edu"
                    className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 text-sm text-[#25233A]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={resetSubmitting}
                  className="focus-ring w-full rounded-xl bg-[#6941C6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5935B0] disabled:opacity-60"
                >
                  {resetSubmitting ? 'Sending...' : 'Request Reset Link'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import PublicHeader from '../components/PublicHeader';
import { useApp } from '../context/AppContext';
import { registerStudent } from '../services/authService';
import { validateRegisterForm } from '../utils/validators';

const INITIAL_VALUES = {
  fullName: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  college: '',
  degree: '',
  branch: '',
  graduationYear: '2026',
};

export default function RegisterPage() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const { registerDemo, isDemoMode } = useApp();
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || submittedOnce) return;

    setFormError('');
    setSuccessMsg('');
    const validation = validateRegisterForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const result = await registerStudent(values);
      setSubmittedOnce(true);
      setSuccessMsg(
        result.message || 'Account created successfully! Redirecting to your dashboard...'
      );
      registerDemo(result.profileSeed);
      // Clear password fields from component state immediately
      setValues((prev) => ({ ...prev, password: '', confirmPassword: '' }));
      setTimeout(() => navigate('/dashboard'), 700);
    } catch (err) {
      setFormError(err.message || 'Registration could not be completed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F8FC] text-[#25233A]">
      <PublicHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-[#25233A]">
            Create your student account
          </h1>
          <p className="mt-1.5 text-sm text-[#77758A]">
            Set up your profile to discover internships, track readiness, and organize applications.
          </p>

          {isDemoMode && (
            <div className="mt-4 rounded-xl border border-[#E9E5F2] bg-[#F4F0FF] px-3.5 py-2.5 text-xs leading-relaxed text-[#6941C6]">
              <strong>Demo frontend mode:</strong> All fields are validated locally. Passwords are
              cleared immediately and never saved in LocalStorage. Real accounts will connect to
              Django REST Framework &amp; PostgreSQL.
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

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldInput
                id="reg-fullName"
                label="Full name"
                value={values.fullName}
                onChange={handleChange('fullName')}
                error={errors.fullName}
                placeholder="e.g. Priya Sharma"
              />
              <FieldInput
                id="reg-username"
                label="Username"
                value={values.username}
                onChange={handleChange('username')}
                error={errors.username}
                placeholder="e.g. priya.sharma"
              />
            </div>

            <FieldInput
              id="reg-email"
              label="Email address"
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              error={errors.email}
              placeholder="you@university.edu"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-password"
                  className="mb-1.5 block text-sm font-medium text-[#25233A]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={values.password}
                    onChange={handleChange('password')}
                    placeholder="At least 8 characters"
                    className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 pr-11 text-sm text-[#25233A]"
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
                {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
              </div>

              <div>
                <label
                  htmlFor="reg-confirmPassword"
                  className="mb-1.5 block text-sm font-medium text-[#25233A]"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="reg-confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={values.confirmPassword}
                    onChange={handleChange('confirmPassword')}
                    placeholder="Re-enter password"
                    className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 pr-11 text-sm text-[#25233A]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#77758A] hover:text-[#6941C6]"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div className="border-t border-[#E9E5F2] pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#77758A]">
                Academic details
              </p>
              <div className="space-y-4">
                <FieldInput
                  id="reg-college"
                  label="College / university name"
                  value={values.college}
                  onChange={handleChange('college')}
                  error={errors.college}
                  placeholder="e.g. National Institute of Technology"
                />

                <div className="grid gap-4 sm:grid-cols-3">
                  <FieldInput
                    id="reg-degree"
                    label="Degree / course"
                    value={values.degree}
                    onChange={handleChange('degree')}
                    error={errors.degree}
                    placeholder="e.g. B.Tech / BCA"
                  />
                  <FieldInput
                    id="reg-branch"
                    label="Branch / specialization"
                    value={values.branch}
                    onChange={handleChange('branch')}
                    error={errors.branch}
                    placeholder="e.g. Computer Science"
                  />
                  <FieldInput
                    id="reg-year"
                    label="Graduation year"
                    type="number"
                    value={values.graduationYear}
                    onChange={handleChange('graduationYear')}
                    error={errors.graduationYear}
                    placeholder="2026"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || submittedOnce}
              className="focus-ring w-full rounded-xl bg-[#6941C6] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#5935B0] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? 'Creating account...'
                : submittedOnce
                ? 'Account Registered'
                : 'Register'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#77758A]">
            Already have an account?{' '}
            <Link to="/login" className="focus-ring rounded font-semibold text-[#6941C6] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

function FieldInput({ id, label, type = 'text', value, onChange, error, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#25233A]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3.5 py-2.5 text-sm text-[#25233A] placeholder:text-[#77758A]/60"
      />
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}

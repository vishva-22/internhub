import React, { useState } from 'react';
import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { ALL_TRACKED_SKILLS } from '../data/mockData';

export default function ProfilePage() {
  const { profile, targetRoles, updateProfile } = useApp();
  const [savedNotice, setSavedNotice] = useState('');

  // Local editable form state for personal/education/resume details
  const [form, setForm] = useState({
    fullName: profile.fullName || '',
    username: profile.username || '',
    email: profile.email || '',
    phone: profile.phone || '',
    location: profile.location || '',
    college: profile.college || '',
    degree: profile.degree || '',
    branch: profile.branch || '',
    graduationYear: profile.graduationYear || '',
    headline: profile.headline || '',
    bio: profile.bio || '',
    githubUrl: profile.githubUrl || '',
    linkedinUrl: profile.linkedinUrl || '',
    portfolioUrl: profile.portfolioUrl || '',
    targetRoleId: profile.targetRoleId || targetRoles[0].id,
    resumeFileName: profile.resume?.fileName || '',
  });

  const [newExpRole, setNewExpRole] = useState('');
  const [newExpOrg, setNewExpOrg] = useState('');
  const [newExpDuration, setNewExpDuration] = useState('');

  const handleField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSaveDetails = async (e) => {
    e.preventDefault();
    await updateProfile((prev) => ({
      ...prev,
      fullName: form.fullName,
      username: form.username,
      email: form.email,
      phone: form.phone,
      location: form.location,
      college: form.college,
      degree: form.degree,
      branch: form.branch,
      graduationYear: form.graduationYear,
      headline: form.headline,
      bio: form.bio,
      githubUrl: form.githubUrl,
      linkedinUrl: form.linkedinUrl,
      portfolioUrl: form.portfolioUrl,
      targetRoleId: form.targetRoleId,
      resume: {
        ...prev.resume,
        fileName: form.resumeFileName,
        lastUpdated: new Date().toISOString().slice(0, 10),
      },
    }));
    setSavedNotice('Profile details saved.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const cycleSkill = (skill) => {
    const current = profile.skills?.[skill] || 'none';
    const next = current === 'none' ? 'learning' : current === 'learning' ? 'proficient' : 'none';
    updateProfile((prev) => ({
      ...prev,
      skills: { ...prev.skills, [skill]: next },
    }));
  };

  const togglePreferredRole = (title) => {
    const current = profile.preferredRoles || [];
    const exists = current.includes(title);
    updateProfile({
      preferredRoles: exists ? current.filter((r) => r !== title) : [...current, title],
    });
  };

  const handleAddExperience = (e) => {
    e.preventDefault();
    if (!newExpRole.trim() || !newExpOrg.trim()) return;
    const item = {
      id: `exp-${Date.now()}`,
      role: newExpRole.trim(),
      organization: newExpOrg.trim(),
      duration: newExpDuration.trim() || '2025',
      summary: '',
    };
    updateProfile((prev) => ({ ...prev, experience: [item, ...(prev.experience || [])] }));
    setNewExpRole('');
    setNewExpOrg('');
    setNewExpDuration('');
  };

  return (
    <DashboardLayout
      title="Student Profile"
      subtitle="Keep your education, skills, projects, experience, and resume details updated"
    >
      {/* Profile Header */}
      <section className="card-surface mb-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
        <img
          src="/src/assets/images/student_profile_avatar_1797606640301.jpg"
          alt={profile.fullName}
          referrerPolicy="no-referrer"
          className="h-20 w-20 rounded-2xl border border-[#E9E5F2] bg-[#F4F0FF] object-cover"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-[#25233A]">{profile.fullName}</h2>
          <p className="text-sm text-[#6941C6]">
            {profile.degree} in {profile.branch} · Class of {profile.graduationYear}
          </p>
          <p className="mt-1 text-xs text-[#77758A]">{profile.college}</p>
        </div>
        {savedNotice && (
          <div
            role="status"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4" />
            {savedNotice}
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Editable Details Form */}
        <form onSubmit={handleSaveDetails} className="space-y-6 lg:col-span-7">
          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">Personal Details</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TextInput label="Full name" value={form.fullName} onChange={handleField('fullName')} />
              <TextInput label="Username" value={form.username} onChange={handleField('username')} />
              <TextInput label="Email" type="email" value={form.email} onChange={handleField('email')} />
              <TextInput label="Phone" value={form.phone} onChange={handleField('phone')} />
              <TextInput label="City / Location" value={form.location} onChange={handleField('location')} />
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#25233A]">
                  Primary Target Role
                </label>
                <select
                  value={form.targetRoleId}
                  onChange={handleField('targetRoleId')}
                  className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm"
                >
                  {targetRoles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              <TextInput label="Profile headline" value={form.headline} onChange={handleField('headline')} />
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#25233A]">Short bio</label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={handleField('bio')}
                  className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          </section>

          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">College &amp; Education</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <TextInput label="College / University" value={form.college} onChange={handleField('college')} />
              </div>
              <TextInput label="Degree / Course" value={form.degree} onChange={handleField('degree')} />
              <TextInput label="Branch / Specialization" value={form.branch} onChange={handleField('branch')} />
              <TextInput label="Graduation year" value={form.graduationYear} onChange={handleField('graduationYear')} />
            </div>
          </section>

          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">Resume &amp; Links</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Resume file label"
                value={form.resumeFileName}
                onChange={handleField('resumeFileName')}
                placeholder="YourName_Resume_2026.pdf"
              />
              <TextInput label="GitHub URL" value={form.githubUrl} onChange={handleField('githubUrl')} />
              <TextInput label="LinkedIn URL" value={form.linkedinUrl} onChange={handleField('linkedinUrl')} />
              <TextInput label="Portfolio URL" value={form.portfolioUrl} onChange={handleField('portfolioUrl')} />
            </div>
            <button
              type="submit"
              className="focus-ring mt-5 rounded-xl bg-[#6941C6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5935B0]"
            >
              Save Profile Changes
            </button>
          </section>
        </form>

        {/* Right Column: Skills, Preferred Roles, Experience, Projects Summary */}
        <div className="space-y-6 lg:col-span-5">
          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">Skills Matrix</h3>
            <p className="mt-1 text-xs text-[#77758A]">
              Click any skill to cycle: None → Learning → Proficient.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ALL_TRACKED_SKILLS.map((skill) => {
                const level = profile.skills?.[skill] || 'none';
                const cls =
                  level === 'proficient'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : level === 'learning'
                    ? 'border-[#D8CCF7] bg-[#F4F0FF] text-[#6941C6]'
                    : 'border-[#E9E5F2] bg-white text-[#77758A]';
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => cycleSkill(skill)}
                    className={`focus-ring rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${cls}`}
                  >
                    {skill} {level !== 'none' ? `· ${level}` : ''}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">Preferred Career Roles</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {targetRoles.map((role) => {
                const selected = (profile.preferredRoles || []).includes(role.title);
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => togglePreferredRole(role.title)}
                    className={`focus-ring rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'border-[#6941C6] bg-[#6941C6] text-white'
                        : 'border-[#E9E5F2] bg-white text-[#77758A] hover:bg-[#F4F0FF]'
                    }`}
                  >
                    {role.title}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card-surface p-6">
            <h3 className="text-base font-bold text-[#25233A]">Experience &amp; Campus Roles</h3>
            <form onSubmit={handleAddExperience} className="mt-3 space-y-2">
              <input
                type="text"
                placeholder="Role title (e.g. Web Intern)"
                value={newExpRole}
                onChange={(e) => setNewExpRole(e.target.value)}
                className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-xs"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Organization / Club"
                  value={newExpOrg}
                  onChange={(e) => setNewExpOrg(e.target.value)}
                  className="focus-ring flex-1 rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Duration"
                  value={newExpDuration}
                  onChange={(e) => setNewExpDuration(e.target.value)}
                  className="focus-ring w-28 rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="focus-ring inline-flex items-center gap-1 rounded-lg bg-[#6941C6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5935B0]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Experience
              </button>
            </form>

            <div className="mt-4 space-y-2.5">
              {(profile.experience || []).map((exp) => (
                <div
                  key={exp.id}
                  className="flex items-start justify-between gap-2 rounded-xl border border-[#E9E5F2] bg-[#F9F8FC] p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#25233A]">{exp.role}</p>
                    <p className="text-xs text-[#6941C6]">{exp.organization}</p>
                    <p className="text-[11px] text-[#77758A]">{exp.duration}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${exp.role}`}
                    onClick={() =>
                      updateProfile((prev) => ({
                        ...prev,
                        experience: prev.experience.filter((item) => item.id !== exp.id),
                      }))
                    }
                    className="focus-ring rounded p-1 text-[#77758A] hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}

function TextInput({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold text-[#25233A]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="focus-ring w-full rounded-xl border border-[#E9E5F2] bg-white px-3 py-2 text-sm text-[#25233A]"
      />
    </div>
  );
}

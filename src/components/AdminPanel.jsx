import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  FileText,
  FolderGit2,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Shield,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import {
  clearCustomResumePdf,
  downloadJsonBackup,
  getDefaultPasswordHint,
  isAdminAuthenticated,
  isUsingDefaultPassword,
  saveCustomResumePdf,
  setAdminAuthenticated,
  updateAdminPassword,
  verifyAdminPassword,
} from '../utils/storage';

const SECTIONS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile & Numbers', icon: User },
  { id: 'resume', label: 'Resume PDF', icon: FileText },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills & Tests', icon: Cpu },
  { id: 'settings', label: 'Future Plan & Auth', icon: Shield },
];

export default function AdminPanel({
  data,
  resumeAsset,
  onSaveData,
  onResetData,
  onRefreshResume,
  onBackToSite,
}) {
  const [authed, setAuthed] = useState(isAdminAuthenticated());
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [section, setSection] = useState('dashboard');
  const [draft, setDraft] = useState(() => structuredClone(data));
  const [toast, setToast] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [usingDefault, setUsingDefault] = useState(isUsingDefaultPassword());

  useEffect(() => {
    setDraft(structuredClone(data));
  }, [data]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const ok = await verifyAdminPassword(passwordInput);
    if (ok) {
      setAdminAuthenticated(true);
      setAuthed(true);
      setLoginError('');
      setPasswordInput('');
    } else {
      setLoginError('Invalid password. Please try again.');
    }
  };

  const handleLogout = () => {
    setAdminAuthenticated(false);
    setAuthed(false);
  };

  const handleSaveAll = () => {
    onSaveData(draft);
    showToast('Saved changes to portfolio!');
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Please select a valid .pdf file.');
      return;
    }
    await saveCustomResumePdf(file);
    await onRefreshResume();
    showToast(`Uploaded ${file.name}`);
  };

  const handleResumeReset = async () => {
    await clearCustomResumePdf();
    await onRefreshResume();
    showToast('Reverted to default bundled PDF');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setDraft(parsed);
        onSaveData(parsed);
        showToast('Imported JSON backup successfully!');
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Passwords do not match.');
      return;
    }
    await updateAdminPassword(newPassword);
    setUsingDefault(false);
    setNewPassword('');
    setConfirmPassword('');
    showToast('Admin password updated (SHA-256 hash saved).');
  };

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#06080d] px-4 text-slate-100">
        <div className="grid-overlay pointer-events-none fixed inset-0" />
        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0d1420] shadow-2xl">
          {/* Django-inspired top bar */}
          <div className="bg-[#0c4b33] px-6 py-4">
            <div className="flex items-center gap-2.5 text-emerald-100">
              <Lock className="h-5 w-5" />
              <span className="font-semibold tracking-wide">Portfolio Administration</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-emerald-200/80">
              /admin · Django-style CMS Gate
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-6">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Admin Password
              </label>
              <input
                type="password"
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>

            {loginError && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {loginError}
              </p>
            )}

            {usingDefault && (
              <div className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
                Default demo password:{' '}
                <code className="font-mono font-semibold text-white">{getDefaultPasswordHint()}</code>
                <span className="mt-0.5 block text-[11px] text-amber-200/80">
                  Change it anytime inside Future Plan &amp; Auth.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0c4b33] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#116344]"
            >
              <KeyRound className="h-4 w-4" />
              Log in to Admin
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="flex w-full items-center justify-center gap-1.5 text-xs text-slate-400 transition hover:text-cyan-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Live Portfolio
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100">
      {/* Top Django-style Admin Header */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-900/60 bg-[#0c4b33] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Database className="h-5 w-5 text-emerald-200" />
          <div>
            <h1 className="text-sm font-semibold tracking-wide text-white sm:text-base">
              Karthik Portfolio Administration
            </h1>
            <p className="font-mono text-[10px] text-emerald-200/80">
              /admin · Browser CMS (LocalStorage + IndexedDB)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-300 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-200"
          >
            <Save className="h-3.5 w-3.5" />
            Save All
          </button>
          <button
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 rounded-lg bg-black/25 px-3 py-1.5 text-xs text-emerald-100 transition hover:bg-black/40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View Site
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg bg-black/25 px-3 py-1.5 text-xs text-emerald-100 transition hover:bg-red-900/60"
          >
            <LogOut className="h-3.5 w-3.5" />
            Log out
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-[#0b2a1e] px-4 py-2.5 text-xs font-medium text-emerald-200 shadow-2xl">
          <CheckCircle2 className="h-4 w-4" />
          {toast}
        </div>
      )}

      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 p-4 md:flex-row md:p-6">
        {/* Sidebar Navigation */}
        <aside className="w-full shrink-0 md:w-56">
          <nav className="flex flex-row gap-1 overflow-x-auto rounded-xl border border-slate-800 bg-[#0c111b] p-2 md:flex-col">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition md:w-full ${
                    section === s.id
                      ? 'bg-[#0c4b33] text-white'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Editor Area */}
        <section className="min-w-0 flex-1 space-y-5">
          {section === 'dashboard' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-800 bg-[#0c111b] p-5">
                <h2 className="text-lg font-semibold text-white">Site Administration Overview</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Edit your portfolio numbers, projects, resume PDF, experience, and skills. Click{' '}
                  <strong className="text-emerald-300">Save All</strong> to apply changes live.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <StatBox label="Projects" value={draft.projects?.length || 0} />
                  <StatBox label="Experience" value={draft.experience?.length || 0} />
                  <StatBox label="Skill Groups" value={draft.skills?.length || 0} />
                  <StatBox label="Resume" value={resumeAsset ? 'Custom PDF' : 'Default PDF'} />
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0c111b] p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  Backup & Data Actions
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    onClick={() => downloadJsonBackup(draft)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-slate-200 hover:border-cyan-400/50"
                  >
                    <Download className="h-4 w-4 text-cyan-400" />
                    Export JSON Backup
                  </button>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-slate-200 hover:border-emerald-400/50">
                    <Upload className="h-4 w-4 text-emerald-400" />
                    Import JSON Backup
                    <input type="file" accept=".json,application/json" onChange={handleImportJson} className="hidden" />
                  </label>
                  <button
                    onClick={() => {
                      if (window.confirm('Reset all portfolio data back to default seed values?')) {
                        onResetData();
                        showToast('Reset to default data.');
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-200 hover:bg-red-500/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset Defaults
                  </button>
                </div>
              </div>
            </div>
          )}

          {section === 'profile' && (
            <div className="space-y-4">
              <Card title="Profile & Contact Details">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label="Full Name" value={draft.profile.name} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, name: v } })} />
                  <Field label="Role Title" value={draft.profile.roleTitle} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, roleTitle: v } })} />
                  <Field label="Location" value={draft.profile.location} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, location: v } })} />
                  <Field label="Availability Badge" value={draft.meta.availabilityBadge} onChange={(v) => setDraft({ ...draft, meta: { ...draft.meta, availabilityBadge: v } })} />
                  <Field label="Phone Number" value={draft.profile.phone} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, phone: v } })} />
                  <Field label="Email Address" value={draft.profile.email} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, email: v } })} />
                  <Field label="GitHub URL" value={draft.profile.githubUrl} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, githubUrl: v } })} />
                  <Field label="LinkedIn URL" value={draft.profile.linkedinUrl} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, linkedinUrl: v } })} />
                </div>
                <div className="mt-3">
                  <TextArea label="Profile Summary" value={draft.profile.summary} onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, summary: v } })} rows={3} />
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field
                    label="Target Roles (comma-separated)"
                    value={(draft.profile.targetRoles || []).join(', ')}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          targetRoles: v.split(',').map((s) => s.trim()).filter(Boolean),
                        },
                      })
                    }
                  />
                  <Field
                    label="Learning Focus (comma-separated)"
                    value={(draft.profile.learningFocus || []).join(', ')}
                    onChange={(v) =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          learningFocus: v.split(',').map((s) => s.trim()).filter(Boolean),
                        },
                      })
                    }
                  />
                </div>
              </Card>

              <Card title="Website Numbers / Impact Stats">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(draft.stats || []).map((st, idx) => (
                    <div key={st.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-2">
                      <Field
                        label={`Stat #${idx + 1} Label`}
                        value={st.label}
                        onChange={(v) => {
                          const next = [...draft.stats];
                          next[idx] = { ...next[idx], label: v };
                          setDraft({ ...draft, stats: next });
                        }}
                      />
                      <Field
                        label="Value (Big Number)"
                        value={st.value}
                        onChange={(v) => {
                          const next = [...draft.stats];
                          next[idx] = { ...next[idx], value: v };
                          setDraft({ ...draft, stats: next });
                        }}
                      />
                      <Field
                        label="Short Subtitle"
                        value={st.detail}
                        onChange={(v) => {
                          const next = [...draft.stats];
                          next[idx] = { ...next[idx], detail: v };
                          setDraft({ ...draft, stats: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {section === 'resume' && (
            <Card title="Resume PDF Manager (Stored in IndexedDB)">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/70 p-4">
                <div>
                  <p className="text-sm font-medium text-white">
                    Current Active Resume:{' '}
                    <span className="text-cyan-300">
                      {resumeAsset?.name || draft.profile.defaultResumeName}
                    </span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                    {resumeAsset
                      ? `Custom upload · ${(resumeAsset.size / 1024).toFixed(1)} KB`
                      : 'Using bundled default PDF from /public/karthik_software_engineer.pdf'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-300">
                    <Upload className="h-4 w-4" />
                    Upload New PDF
                    <input type="file" accept="application/pdf,.pdf" onChange={handleResumeUpload} className="hidden" />
                  </label>
                  {resumeAsset && (
                    <button
                      onClick={handleResumeReset}
                      className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-amber-400/50 hover:text-amber-200"
                    >
                      Revert to Default
                    </button>
                  )}
                </div>
              </div>
              <div className="mt-4 h-[52vh] overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                <iframe
                  src={resumeAsset?.url || draft.profile.defaultResumePath}
                  title="Resume Preview"
                  className="h-full w-full"
                />
              </div>
            </Card>
          )}

          {section === 'projects' && (
            <Card
              title="Projects CRUD"
              action={
                <button
                  onClick={() =>
                    setDraft({
                      ...draft,
                      projects: [
                        {
                          id: `proj-${Date.now()}`,
                          title: 'New Project',
                          subtitle: 'Short subtitle',
                          category: 'Robotics / Embedded',
                          featured: false,
                          active: true,
                          status: 'Open Source',
                          githubUrl: '',
                          liveUrl: '',
                          summary: 'Describe what this system does and why it matters.',
                          highlights: ['Key achievement or metric'],
                          metrics: ['Metric 1'],
                          tech: ['Python'],
                        },
                        ...(draft.projects || []),
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
              }
            >
              <div className="space-y-4">
                {(draft.projects || []).map((proj, idx) => (
                  <div key={proj.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-cyan-300">
                        #{idx + 1} · {proj.title}
                      </span>
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <label className="flex items-center gap-1.5 text-slate-300">
                          <input
                            type="checkbox"
                            checked={Boolean(proj.featured)}
                            onChange={(e) => updateProject(draft, setDraft, idx, { featured: e.target.checked })}
                          />
                          Featured
                        </label>
                        <label className="flex items-center gap-1.5 text-slate-300">
                          <input
                            type="checkbox"
                            checked={proj.active !== false}
                            onChange={(e) => updateProject(draft, setDraft, idx, { active: e.target.checked })}
                          />
                          Active
                        </label>
                        <button
                          onClick={() =>
                            setDraft({ ...draft, projects: draft.projects.filter((_, i) => i !== idx) })
                          }
                          className="inline-flex items-center gap-1 text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      <Field label="Title" value={proj.title} onChange={(v) => updateProject(draft, setDraft, idx, { title: v })} />
                      <Field label="Subtitle" value={proj.subtitle} onChange={(v) => updateProject(draft, setDraft, idx, { subtitle: v })} />
                      <Field label="Category" value={proj.category} onChange={(v) => updateProject(draft, setDraft, idx, { category: v })} />
                      <Field label="Status Badge" value={proj.status} onChange={(v) => updateProject(draft, setDraft, idx, { status: v })} />
                      <Field label="GitHub URL" value={proj.githubUrl || ''} onChange={(v) => updateProject(draft, setDraft, idx, { githubUrl: v })} />
                      <Field label="Live Demo URL" value={proj.liveUrl || ''} onChange={(v) => updateProject(draft, setDraft, idx, { liveUrl: v })} />
                    </div>
                    <TextArea label="Summary" value={proj.summary} onChange={(v) => updateProject(draft, setDraft, idx, { summary: v })} rows={2} />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <Field
                        label="Tech Stack (comma-separated)"
                        value={(proj.tech || []).join(', ')}
                        onChange={(v) =>
                          updateProject(draft, setDraft, idx, {
                            tech: v.split(',').map((s) => s.trim()).filter(Boolean),
                          })
                        }
                      />
                      <Field
                        label="Metrics Badges (comma-separated)"
                        value={(proj.metrics || []).join(', ')}
                        onChange={(v) =>
                          updateProject(draft, setDraft, idx, {
                            metrics: v.split(',').map((s) => s.trim()).filter(Boolean),
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {section === 'experience' && (
            <Card
              title="Work Experience"
              action={
                <button
                  onClick={() =>
                    setDraft({
                      ...draft,
                      experience: [
                        ...(draft.experience || []),
                        {
                          id: `exp-${Date.now()}`,
                          company: 'New Company',
                          role: 'Engineer Role',
                          period: '2026 – Present',
                          location: 'Bengaluru, India',
                          highlight: 'Key impact summary',
                          groups: [{ title: 'Responsibilities', bullets: ['Describe achievement'] }],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Role
                </button>
              }
            >
              <div className="space-y-4">
                {(draft.experience || []).map((exp, idx) => (
                  <div key={exp.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="font-mono text-xs text-amber-300">{exp.company}</span>
                      <button
                        onClick={() => setDraft({ ...draft, experience: draft.experience.filter((_, i) => i !== idx) })}
                        className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <Field label="Company" value={exp.company} onChange={(v) => updateArrayItem(draft, setDraft, 'experience', idx, { company: v })} />
                      <Field label="Role" value={exp.role} onChange={(v) => updateArrayItem(draft, setDraft, 'experience', idx, { role: v })} />
                      <Field label="Period" value={exp.period} onChange={(v) => updateArrayItem(draft, setDraft, 'experience', idx, { period: v })} />
                      <Field label="Location" value={exp.location || ''} onChange={(v) => updateArrayItem(draft, setDraft, 'experience', idx, { location: v })} />
                    </div>
                    <Field label="One-line Highlight" value={exp.highlight || ''} onChange={(v) => updateArrayItem(draft, setDraft, 'experience', idx, { highlight: v })} />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {section === 'skills' && (
            <div className="space-y-4">
              <Card title="Skills Categories">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(draft.skills || []).map((sk, idx) => (
                    <div key={sk.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-2">
                      <Field label="Category" value={sk.category} onChange={(v) => updateArrayItem(draft, setDraft, 'skills', idx, { category: v })} />
                      <TextArea
                        label="Skills (comma-separated)"
                        value={(sk.items || []).join(', ')}
                        onChange={(v) =>
                          updateArrayItem(draft, setDraft, 'skills', idx, {
                            items: v.split(',').map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        rows={2}
                      />
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Testing Matrix Domains">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(draft.testingMatrix || []).map((tm, idx) => (
                    <div key={tm.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-2">
                      <Field label="Domain" value={tm.domain} onChange={(v) => updateArrayItem(draft, setDraft, 'testingMatrix', idx, { domain: v })} />
                      <TextArea
                        label="Tests (one per line)"
                        value={(tm.items || []).join('\n')}
                        onChange={(v) =>
                          updateArrayItem(draft, setDraft, 'testingMatrix', idx, {
                            items: v.split('\n').map((s) => s.trim()).filter(Boolean),
                          })
                        }
                        rows={3}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {section === 'settings' && (
            <div className="space-y-4">
              <Card title="Change Admin Password">
                <form onSubmit={handlePasswordChange} className="grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field type="password" label="New Password" value={newPassword} onChange={setNewPassword} />
                  <Field type="password" label="Confirm Password" value={confirmPassword} onChange={setConfirmPassword} />
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0c4b33] px-4 py-2 text-xs font-semibold text-white hover:bg-[#116344]"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      Update Password Hash
                    </button>
                  </div>
                </form>
              </Card>

              <Card title="Future Upgrade Architecture Plan">
                <TextArea
                  label="Roadmap Notes"
                  value={draft.futurePlan?.roadmapNotes || ''}
                  onChange={(v) =>
                    setDraft({ ...draft, futurePlan: { ...draft.futurePlan, roadmapNotes: v } })
                  }
                  rows={3}
                />
                <div className="mt-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3 text-xs leading-relaxed text-slate-300">
                  <p className="font-semibold text-cyan-200">Production Persistence Note:</p>
                  <p className="mt-1">
                    Currently, all <code className="text-amber-300">/admin</code> edits &amp; uploaded PDFs are stored locally in your browser (<code className="text-slate-200">localStorage</code> + <code className="text-slate-200">IndexedDB</code>) — ideal for previewing, updating, and exporting JSON backups. When you are ready for multi-device public publishing, swap <code className="text-slate-200">src/utils/storage.js</code> to a FastAPI + PostgreSQL/SQLite or Supabase API endpoint.
                  </p>
                </div>
              </Card>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function updateProject(draft, setDraft, idx, patch) {
  const next = [...(draft.projects || [])];
  next[idx] = { ...next[idx], ...patch };
  setDraft({ ...draft, projects: next });
}

function updateArrayItem(draft, setDraft, key, idx, patch) {
  const next = [...(draft[key] || [])];
  next[idx] = { ...next[idx], ...patch };
  setDraft({ ...draft, [key]: next });
}

function Card({ title, action, children }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0c111b] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <span className="mt-1 block text-xl font-bold text-emerald-300">{value}</span>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-700/80 bg-slate-950 px-3 py-2 text-xs text-white outline-none transition focus:border-emerald-400"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 3 }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-700/80 bg-slate-950 px-3 py-2 text-xs leading-relaxed text-white outline-none transition focus:border-emerald-400"
      />
    </label>
  );
}

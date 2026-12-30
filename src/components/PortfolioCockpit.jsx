import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Home,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import HardwareSoftwareBridge from './HardwareSoftwareBridge';

/**
 * Rose -> Red -> Warm Yellow Gradient Portfolio
 * - Responsive across mobile, tablet, laptop & desktop
 * - Home page: generous full-presence card with tagline, summary, resume actions & direct contact info
 * - Merged streamlined right-side animated menu:
 *     Home | Experience & Projects | What I Can Do | Education & Certs | Resume PDF | Admin Panel
 */
export default function PortfolioCockpit({ data, resumeAsset, onNavigateAdmin }) {
  const [activePage, setActivePage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLegacy, setShowLegacy] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [copiedField, setCopiedField] = useState(null);

  const resumeUrl = resumeAsset?.url || data.profile.defaultResumePath;
  const resumeName = resumeAsset?.name || data.profile.defaultResumeName;

  const activeProjects = useMemo(
    () => (data.projects || []).filter((p) => p.active !== false),
    [data.projects]
  );
  const legacyProjects = useMemo(
    () => (data.projects || []).filter((p) => p.active === false),
    [data.projects]
  );
  const categories = useMemo(() => {
    const set = new Set(activeProjects.map((p) => p.category));
    return ['All', ...Array.from(set)];
  }, [activeProjects]);

  const visibleProjects = useMemo(() => {
    const list = showLegacy ? [...activeProjects, ...legacyProjects] : activeProjects;
    if (projectFilter === 'All') return list;
    return list.filter((p) => p.category === projectFilter);
  }, [activeProjects, legacyProjects, projectFilter, showLegacy]);

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const selectPage = (id) => {
    setMenuOpen(false);
    if (id === 'admin') {
      onNavigateAdmin();
      return;
    }
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Streamlined merged menu (Contact moved onto Home page)
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'work', label: 'Experience & Projects', icon: Briefcase },
    { id: 'capabilities', label: 'What I Can Do', icon: Wrench },
    { id: 'education', label: 'Education & Certs', icon: GraduationCap },
    { id: 'resume', label: 'Resume PDF', icon: FileText },
    { id: 'admin', label: 'Admin Panel', icon: Lock },
  ];

  const cleanSummary = (data.profile.summary || '')
    .replace(/\s*across\s+10\+\s+live\s+customer\s+deployments\.?/i, '.')
    .replace(/\s*10\+\s+live\s+customer\s+deployments\.?/i, '');

  return (
    <div className="relative min-h-[100dvh] text-stone-900">
      {/* 3-Color Solid Gradient Background: Rose -> Red -> Warm Yellow */}
      <div
        aria-hidden="true"
        className="gradient-tri-bg pointer-events-none fixed inset-0 z-0"
      />

      {/* Minimal Top Bar — Logo left, Animated Menu Icon RIGHT */}
      <header className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between px-4 py-3.5 sm:px-8">
        <button
          onClick={() => selectPage('home')}
          className="flex items-center gap-2.5 rounded-full border border-white/85 bg-white/85 px-3 py-1.5 shadow-sm backdrop-blur-md transition hover:bg-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 via-red-600 to-amber-500 font-mono text-[11px] font-bold text-white">
            KB
          </span>
          <span className="font-sans text-xs font-bold tracking-wider text-stone-900 sm:text-sm">
            {data.profile.name}
          </span>
        </button>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/92 px-4 py-2 text-xs font-bold uppercase tracking-wider text-rose-900 shadow-md backdrop-blur-md transition hover:bg-white"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          {menuOpen ? <X className="h-4 w-4 text-rose-700" /> : <Menu className="h-4 w-4 text-rose-700" />}
        </button>
      </header>

      {/* Right-Side Animated Staggered Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-stone-950/35 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        >
          <nav
            aria-label="Site navigation"
            className="flex h-full w-full max-w-sm flex-col justify-between border-l border-rose-200/80 bg-gradient-to-b from-white via-[#fff5f5] to-[#fef9c3]/95 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-rose-200/70 pb-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-rose-700">
                    Navigation
                  </span>
                  <h2 className="text-lg font-bold text-stone-950">Explore Pages</h2>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-800 transition hover:bg-rose-50"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col gap-2.5">
                {menuItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => selectPage(item.id)}
                      style={{ animationDelay: `${idx * 55}ms` }}
                      className={`menu-item-stagger flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                        isActive
                          ? 'bg-gradient-to-r from-rose-600 via-red-600 to-amber-500 text-white shadow-md'
                          : 'border border-rose-200/60 bg-white/88 text-stone-800 hover:border-rose-400 hover:bg-white hover:text-rose-800'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-rose-600'}`} />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className={`h-4 w-4 ${isActive ? 'text-white/90' : 'text-stone-400'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-rose-200/70 pt-4 text-center text-xs text-stone-600">
              {data.profile.location} · {data.profile.email}
            </div>
          </nav>
        </div>
      )}

      {/* MAIN PAGE SWITCHER */}
      <main className="relative z-10 min-h-[100dvh]">
        {/* 1. HOME PAGE — Generous responsive card (works across mobile, tablet, laptop & desktop) */}
        {activePage === 'home' && (
          <section className="page-fade-in flex min-h-[100dvh] w-full items-center justify-center px-4 pb-8 pt-20 sm:px-6 lg:px-10">
            <div className="w-full max-w-5xl rounded-[2rem] border border-white/90 bg-white/90 p-6 text-center shadow-[0_32px_90px_-28px_rgba(136,19,55,0.34)] backdrop-blur-lg sm:p-10 lg:px-16 lg:py-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900 sm:text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                {data.meta.availabilityBadge}
              </div>

              <p className="mt-5 font-sans text-xs font-bold uppercase tracking-[0.26em] text-rose-700 sm:mt-6 sm:text-sm lg:text-base">
                Bridging the Gap
              </p>
              <h1 className="mt-2 bg-gradient-to-r from-rose-900 via-red-700 to-amber-600 bg-clip-text font-sans text-4xl font-bold tracking-[0.12em] text-transparent sm:text-6xl lg:text-7xl xl:text-8xl">
                {data.profile.name}
              </h1>
              <p className="mt-2.5 text-lg font-semibold text-stone-800 sm:text-2xl lg:text-[26px]">
                Bringing Hardware and Software to life
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-stone-700 sm:mt-5 sm:text-base lg:text-[17px]">
                {cleanSummary}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-stone-700 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-stone-900">
                  <MapPin className="h-4 w-4 text-rose-600" />
                  {data.profile.location}
                </span>
                <span className="text-rose-300">·</span>
                <span className="font-medium">{data.profile.roleTitle}</span>
              </div>

              {/* Primary CTA Row */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3">
                <a
                  href={resumeUrl}
                  download={resumeName}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 sm:w-auto sm:text-base"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <button
                  onClick={() => selectPage('resume')}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-300 bg-white px-5 py-3 text-sm font-semibold text-rose-900 transition hover:bg-rose-50 sm:flex-none sm:text-base"
                >
                  <Eye className="h-4 w-4" />
                  Preview PDF
                </button>
                <button
                  onClick={() => setMenuOpen(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-100 sm:flex-none sm:text-base"
                >
                  <Menu className="h-4 w-4" />
                  Explore Menu
                </button>
              </div>

              {/* Direct Contact Strip right on the First Page */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-rose-100 pt-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
                <HomeContactChip
                  icon={Mail}
                  label="Email"
                  value={data.profile.email}
                  href={`mailto:${data.profile.email}`}
                  onCopy={() => handleCopy('email', data.profile.email)}
                  copied={copiedField === 'email'}
                />
                <HomeContactChip
                  icon={Phone}
                  label="Phone"
                  value={data.profile.phone}
                  href={`tel:${data.profile.phone.replace(/\s+/g, '')}`}
                  onCopy={() => handleCopy('phone', data.profile.phone)}
                  copied={copiedField === 'phone'}
                />
                <HomeContactChip
                  icon={Github}
                  label="GitHub"
                  value="github.com/karthik0497"
                  href={data.profile.githubUrl}
                />
                <HomeContactChip
                  icon={Linkedin}
                  label="LinkedIn"
                  value="linkedin.com/in/karthik04"
                  href={data.profile.linkedinUrl}
                />
              </div>
            </div>
          </section>
        )}

        {/* 2. DEDICATED SUB-PAGES */}
        {activePage !== 'home' && (
          <div className="page-fade-in mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
            <button
              onClick={() => selectPage('home')}
              className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-rose-900 shadow-sm transition hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>

            {/* MERGED PAGE 1: Experience & Projects */}
            {activePage === 'work' && (
              <div className="space-y-12">
                {/* Experience Section */}
                <div>
                  <SectionHeading
                    eyebrow="Career & Builds"
                    title="Work Experience"
                    subtitle="Robotics software development, embedded hardware testing, and system integration."
                  />
                  <div className="space-y-5">
                    {(data.experience || []).map((exp) => (
                      <article
                        key={exp.id}
                        className="rounded-3xl border border-white/90 bg-white/90 p-5 shadow-sm backdrop-blur-md sm:p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rose-100 pb-4">
                          <div>
                            <h3 className="flex items-center gap-2 text-lg font-bold text-stone-950 sm:text-xl">
                              <Briefcase className="h-5 w-5 text-rose-600" />
                              {exp.company}
                            </h3>
                            <p className="mt-0.5 text-sm font-semibold text-rose-700">{exp.role}</p>
                          </div>
                          <span className="rounded-full bg-amber-50 px-3 py-1 font-mono text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
                            {exp.period}
                          </span>
                        </div>
                        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                          {(exp.groups || []).map((grp) => (
                            <div
                              key={grp.title}
                              className="rounded-2xl border border-rose-100 bg-[#fffaf5] p-4"
                            >
                              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-stone-900">
                                {grp.title}
                              </h4>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-stone-700 sm:text-sm">
                                {(grp.bullets || []).map((b, i) => (
                                  <li key={i} className="flex gap-2.5">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Projects Section */}
                <div>
                  <SectionHeading
                    eyebrow="Portfolio Builds"
                    title="Projects & Case Studies"
                    subtitle="Embedded ESP32 tools, offline-first AI apps, autonomous cloud systems, vision, and networking."
                  />
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setProjectFilter(cat)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                            projectFilter === cat
                              ? 'bg-gradient-to-r from-rose-600 to-amber-500 text-white'
                              : 'border border-white/90 bg-white/88 text-stone-700 hover:border-rose-400'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    {legacyProjects.length > 0 && (
                      <button
                        onClick={() => setShowLegacy((v) => !v)}
                        className="rounded-full bg-white/85 px-3 py-1 font-mono text-xs font-semibold text-rose-800 hover:bg-white"
                      >
                        {showLegacy ? 'Hide' : 'Show'} Earlier Work ({legacyProjects.length})
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {visibleProjects.map((proj) => (
                      <article
                        key={proj.id}
                        className="flex flex-col justify-between rounded-3xl border border-white/90 bg-white/90 p-5 shadow-sm backdrop-blur-md sm:p-6"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                              {proj.category}
                            </span>
                            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900 ring-1 ring-amber-200">
                              {proj.status}
                            </span>
                          </div>
                          <h3 className="mt-2.5 flex items-center gap-2 text-lg font-bold text-stone-950 sm:text-xl">
                            <FolderGit2 className="h-5 w-5 text-rose-600" />
                            {proj.title}
                          </h3>
                          <p className="text-sm font-medium text-rose-700">{proj.subtitle}</p>
                          <p className="mt-3 text-sm leading-relaxed text-stone-700">{proj.summary}</p>
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {(proj.metrics || []).map((m) => (
                              <span
                                key={m}
                                className="rounded-lg bg-rose-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-rose-800"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {(proj.tech || []).map((t) => (
                              <span
                                key={t}
                                className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] text-stone-700"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        {(proj.liveUrl || proj.githubUrl) && (
                          <div className="mt-5 flex flex-wrap gap-2 border-t border-rose-100 pt-4">
                            {proj.liveUrl && (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 px-4 py-2 text-xs font-semibold text-white"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Live Demo
                              </a>
                            )}
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:border-rose-400"
                              >
                                <Github className="h-3.5 w-3.5" />
                                GitHub
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MERGED PAGE 2: What I Can Do (Hardware + Linux + Testing + Skills) */}
            {activePage === 'capabilities' && (
              <div className="space-y-10">
                {/* Clear Confidence Statement Banner */}
                <div className="rounded-3xl border border-white/90 bg-white/92 p-6 shadow-md backdrop-blur-md sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-rose-700 ring-1 ring-rose-200">
                    <Cpu className="h-3.5 w-3.5" />
                    What I Can Do
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-stone-950 sm:text-3xl">
                    End-to-End Robotics, Hardware &amp; Software Engineering
                  </h2>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-stone-700 sm:text-base">
                    I can take on <strong className="text-stone-950">end-to-end work connecting robots, controllers, and software</strong> — including ESP32/PLC firmware &amp; serial/Modbus RS485 communication, motor stress &amp; sensor validation, Python/FastAPI backends, Linux PCs with Docker &amp; VPNs, and complete operational applications. I am also <strong className="text-rose-800">actively learning hands-on hardware wiring and direct circuit connections</strong>.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(data.profile.targetRoles || []).map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-900"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hardware -> Wires -> PLC -> Linux -> Software Schematic */}
                <HardwareSoftwareBridge />

                {/* Testing Matrix */}
                <div>
                  <SectionHeading
                    eyebrow="Validation & Reliability"
                    title="Testing Matrix"
                    subtitle="Hardware, motor, embedded controller, robotics system, and production checks."
                  />
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {(data.testingMatrix || []).map((grp) => (
                      <div
                        key={grp.id}
                        className="rounded-3xl border border-white/90 bg-white/90 p-5 shadow-sm backdrop-blur-md sm:p-6"
                      >
                        <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-700">
                          <ShieldCheck className="h-4 w-4" />
                          {grp.domain}
                        </h3>
                        <ul className="mt-3.5 space-y-2 text-sm text-stone-700">
                          {(grp.items || []).map((item, i) => (
                            <li key={i} className="flex gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Inventory */}
                <div>
                  <SectionHeading
                    eyebrow="Technical Stack"
                    title="Skills & Technologies"
                  />
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {(data.skills || []).map((cat) => (
                      <div
                        key={cat.id}
                        className="rounded-3xl border border-white/90 bg-white/90 p-5 shadow-sm backdrop-blur-md"
                      >
                        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-rose-800">
                          {cat.category}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {(cat.items || []).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-rose-200/80 bg-[#fffaf5] px-2.5 py-1 text-xs font-medium text-stone-800"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Education & Certs */}
            {activePage === 'education' && (
              <div>
                <SectionHeading eyebrow="Credentials" title="Education, Certifications & Languages" />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-3xl border border-white/90 bg-white/90 p-6 shadow-sm backdrop-blur-md">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-700">
                      <GraduationCap className="h-4 w-4" />
                      Education
                    </div>
                    {(data.education || []).map((edu) => (
                      <div key={edu.id} className="mt-3">
                        <p className="text-base font-bold text-stone-950">{edu.degree}</p>
                        <p className="mt-1 text-sm text-stone-700">{edu.institution}</p>
                        <p className="mt-1.5 font-mono text-xs text-stone-500">
                          {edu.period} · {edu.score}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-3xl border border-white/90 bg-white/90 p-6 shadow-sm backdrop-blur-md">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-700">
                      <Award className="h-4 w-4" />
                      Certifications
                    </div>
                    <div className="mt-3 space-y-3">
                      {(data.certifications || []).map((cert) => (
                        <div key={cert.id} className="border-b border-rose-100 pb-2.5 last:border-0 last:pb-0">
                          <p className="text-sm font-bold text-stone-950">{cert.title}</p>
                          <p className="text-xs font-semibold text-rose-700">{cert.issuer}</p>
                          <p className="mt-0.5 text-xs text-stone-600">{cert.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/90 bg-white/90 p-6 shadow-sm backdrop-blur-md">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-700">
                      <Globe className="h-4 w-4" />
                      Languages &amp; Learning
                    </div>
                    <div className="mt-3 space-y-2 text-sm">
                      {(data.languages || []).map((lang) => (
                        <div key={lang.name} className="flex justify-between text-stone-800">
                          <span className="font-medium">{lang.name}</span>
                          <span className="font-mono text-xs text-stone-500">{lang.level}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 border-t border-rose-100 pt-3">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500">
                        Learning Focus
                      </p>
                      <p className="mt-1 text-xs font-semibold text-rose-800">
                        {(data.profile.learningFocus || []).join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Resume PDF */}
            {activePage === 'resume' && (
              <div className="rounded-3xl border border-white/90 bg-white/92 p-5 shadow-md backdrop-blur-md sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-rose-700">
                      {resumeAsset ? 'Custom Uploaded PDF' : 'Resume PDF'}
                    </span>
                    <h2 className="text-xl font-bold text-stone-950">{resumeName}</h2>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:border-rose-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Tab
                    </a>
                    <a
                      href={resumeUrl}
                      download={resumeName}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </a>
                  </div>
                </div>
                <div className="h-[72vh] overflow-hidden rounded-2xl border border-rose-200 bg-stone-100">
                  <iframe src={resumeUrl} title="Karthik B Resume PDF" className="h-full w-full" />
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-6 inline-block rounded-2xl border border-white/90 bg-white/90 px-5 py-3.5 shadow-sm backdrop-blur-md">
      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-rose-700">
        {eyebrow}
      </span>
      <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-1.5 max-w-2xl text-sm font-medium text-stone-700">{subtitle}</p>}
    </div>
  );
}

function HomeContactChip({ icon: Icon, label, value, href, onCopy, copied }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl border border-rose-200/80 bg-[#fffaf5] px-3 py-2.5 text-left transition hover:border-rose-400">
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="flex min-w-0 items-center gap-2.5"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[9px] font-semibold uppercase tracking-wider text-stone-500">
            {label}
          </span>
          <span className="block truncate text-xs font-semibold text-stone-900">
            {value}
          </span>
        </span>
      </a>
      {onCopy && (
        <button
          onClick={onCopy}
          className="shrink-0 rounded-lg border border-rose-200 bg-white p-1.5 text-stone-500 transition hover:border-rose-400 hover:text-rose-700"
          title={`Copy ${label}`}
        >
          {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
        </button>
      )}
    </div>
  );
}

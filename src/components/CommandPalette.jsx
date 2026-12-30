import { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Cpu,
  FileText,
  FolderGit2,
  Lock,
  Mail,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';

export default function CommandPalette({ open, onClose, data, onOpenPanel, onNavigateAdmin }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const actions = useMemo(() => {
    const base = [
      { id: 'experience', label: 'Experience — Leapmile Robotics & Career', group: 'Sections', icon: Briefcase, run: () => onOpenPanel('experience') },
      { id: 'projects', label: 'Projects — All Active & Archived Builds', group: 'Sections', icon: FolderGit2, run: () => onOpenPanel('projects') },
      { id: 'testing', label: 'Testing & Validation Matrix', group: 'Sections', icon: ShieldCheck, run: () => onOpenPanel('testing') },
      { id: 'skills', label: 'Skills, Education & Certifications', group: 'Sections', icon: Cpu, run: () => onOpenPanel('skills') },
      { id: 'resume', label: 'Preview / Download Resume PDF', group: 'Quick Actions', icon: FileText, run: () => onOpenPanel('resume') },
      { id: 'contact', label: 'Contact & Social Links', group: 'Quick Actions', icon: Mail, run: () => onOpenPanel('contact') },
      { id: 'admin', label: 'Open /admin CMS Panel', group: 'System', icon: Lock, run: onNavigateAdmin },
    ];

    const projectItems = (data.projects || []).map((proj) => ({
      id: `proj-${proj.id}`,
      label: `${proj.title} — ${proj.subtitle}`,
      group: 'Projects',
      icon: FolderGit2,
      run: () => onOpenPanel('project-detail', proj.id),
    }));

    return [...base, ...projectItems];
  }, [data.projects, onOpenPanel, onNavigateAdmin]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="hud-panel animate-modal-in w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800/80 px-4 py-3">
          <Search className="h-4 w-4 text-cyan-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to experience, ESP32 Console, resume, skills, /admin..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-slate-500">No matching commands found.</p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-cyan-500/10 hover:text-cyan-200"
                >
                  <span className="flex items-center gap-3 truncate">
                    <Icon className="h-4 w-4 shrink-0 text-cyan-400/80" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="ml-3 shrink-0 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
        <div className="flex items-center justify-between border-t border-slate-800/80 bg-black/30 px-4 py-2 font-mono text-[10px] text-slate-500">
          <span>Click any item to inspect immediately</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}

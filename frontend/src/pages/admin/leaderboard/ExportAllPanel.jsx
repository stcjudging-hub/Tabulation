import { useEffect, useRef, useState } from 'react';
import { DownloadIcon } from './index';

const TABLES = [
  { key: 'standings', label: 'Final Standings' },
  { key: 'summary',   label: 'Judge Summary' },
  { key: 'judges',    label: 'Judge Breakdowns' },
];
const FORMATS = [
  { val: 'csv',  label: 'CSV spreadsheet' },
  { val: 'xlsx', label: 'Excel workbook' },
  { val: 'png',  label: 'Image (PNG)' },
];

// "Export Data" button that opens a compact panel. Table/format selection and
// the onExportAll(selected, format) contract are unchanged.
export default function ExportAllPanel({ onExportAll }) {
  const [selected, setSelected] = useState({ standings: true, summary: true, judges: true });
  const [format,   setFormat]   = useState('csv');
  const [open,     setOpen]     = useState(false);
  const rootRef = useRef(null);

  const toggle      = (key) => setSelected((s) => ({ ...s, [key]: !s[key] }));
  const countSel    = Object.values(selected).filter(Boolean).length;
  const anySelected = countSel > 0;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey  = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-lt)] transition-colors"
      >
        <DownloadIcon size={14} />
        Export Data
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Export data"
          className="absolute left-0 z-30 mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)] lg:left-auto lg:right-0"
        >
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-[var(--text2)]">Tables</legend>
            <div className="space-y-1.5">
              {TABLES.map(({ key, label }) => (
                <label key={key} className="flex min-h-[32px] cursor-pointer items-center gap-2 text-sm text-[var(--text1)]">
                  <input type="checkbox" checked={selected[key]} onChange={() => toggle(key)} className="h-4 w-4 accent-[var(--accent)]" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-medium text-[var(--text2)]">Format</legend>
            <div className="space-y-1.5">
              {FORMATS.map(({ val, label }) => (
                <label key={val} className="flex min-h-[32px] cursor-pointer items-center gap-2 text-sm text-[var(--text1)]">
                  <input type="radio" name="export-format" checked={format === val} onChange={() => setFormat(val)} className="h-4 w-4 accent-[var(--accent)]" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <span className="text-xs text-[var(--text3)]">{countSel} selected · {format.toUpperCase()}</span>
            <button
              type="button"
              disabled={!anySelected}
              onClick={() => { onExportAll(selected, format); setOpen(false); }}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-4 rounded-[var(--radius)] bg-[var(--accent)] text-sm font-medium text-white hover:bg-[var(--accent-mid)] transition-colors disabled:cursor-not-allowed disabled:bg-[var(--border)] disabled:text-[var(--text3)]"
            >
              <DownloadIcon size={14} />
              Export
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useId, useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react';

// Compact, read-only reference table of the configured criteria.
// Everything is rendered from the `criteria` prop — nothing is hardcoded.
// In this system a criterion's configured value (`percentage`) is both its
// maximum points and its weight, so the two columns read from the same field;
// the totals are computed, never assumed to be 100.
const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

const TH = {
  padding: '8px 10px',
  fontSize: 12,
  fontWeight: 600,
  color: '#4B5A4D',
  background: '#FBFCF9',
  borderBottom: '1px solid #E1E8DE',
  whiteSpace: 'nowrap',
};
const TD = {
  padding: '0 10px',
  height: 38,
  fontSize: 14,
  color: '#14201A',
  borderBottom: '1px solid #EEF2EE',
  fontVariantNumeric: 'tabular-nums',
};

export default function CriteriaHeader({ criteria, primary, secondary }) {
  const [open, setOpen] = useState(true);
  const panelId = useId();
  if (!criteria?.length) return null;

  const weights = criteria.map((c) => Math.max(0, Number(c.percentage ?? 0)));
  const total = weights.reduce((a, b) => a + b, 0);
  const rounded = Math.round(total);
  const ready = rounded === 100;
  const count = criteria.length;
  const countLabel = `${count} ${count === 1 ? 'criterion' : 'criteria'}`;

  return (
    <section
      aria-labelledby={`${panelId}-title`}
      className="w-full mb-4 sm:mb-5 overflow-hidden"
      style={{ background: '#fff', border: `1px solid ${primary}25`, borderRadius: 6 }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-3 text-left"
        style={{ display: 'flex', alignItems: 'center', width: '100%', padding: '12px 16px', margin: 0, border: 0, background: 'transparent', cursor: 'pointer', font: 'inherit' }}
      >
        <h2
          id={`${panelId}-title`}
          style={{ margin: 0, fontSize: 17, fontWeight: 600, color: '#14201A', flex: '0 0 auto', lineHeight: 1.3, marginRight: 12 }}
        >
          Judging Criteria
        </h2>
        <span style={{ fontSize: 13, color: '#6C7A71' }}>
          {countLabel}
          {!open && ` · Total weight ${fmt(total)}%`}
        </span>
        <span style={{ flex: 1 }} />
        <ChevronDown
          size={18}
          aria-hidden="true"
          style={{
            color: '#6C7A71',
            transition: 'transform 150ms ease',
            transform: open ? 'rotate(0deg)' : 'rotate(-90deg)',
          }}
        />
        <span className="sr-only">{open ? 'Collapse' : 'Expand'} criteria</span>
      </button>

      {open && (
        <div id={panelId} style={{ overflowX: 'auto', borderTop: `1px solid ${primary}14` }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 300 }}>
            <caption className="sr-only">Judging criteria with maximum points and weight</caption>
            <thead>
              <tr>
                <th scope="col" style={{ ...TH, textAlign: 'left', width: 44 }}>No.</th>
                <th scope="col" style={{ ...TH, textAlign: 'left', minWidth: 110 }}>Criterion</th>
                <th scope="col" style={{ ...TH, textAlign: 'right', width: '1%' }}>Max Points</th>
                <th scope="col" style={{ ...TH, textAlign: 'right', width: '1%' }}>Weight</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((c, i) => (
                <tr key={c.id ?? i}>
                  <td style={{ ...TD, color: '#6C7A71' }}>{String(i + 1).padStart(2, '0')}</td>
                  <td style={{ ...TD, fontWeight: 500, overflowWrap: 'break-word', minWidth: 110, lineHeight: 1.3, padding: '6px 10px' }}>{c.name}</td>
                  <td style={{ ...TD, textAlign: 'right' }}>{fmt(weights[i])}</td>
                  <td style={{ ...TD, textAlign: 'right' }}>{fmt(weights[i])}%</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: `${primary}08` }}>
                <td style={{ ...TD, borderBottom: 'none' }} />
                <th
                  scope="row"
                  style={{ ...TD, borderBottom: 'none', textAlign: 'left', fontWeight: 600 }}
                >
                  Total
                </th>
                <td style={{ ...TD, borderBottom: 'none', textAlign: 'right', fontWeight: 600 }}>{fmt(total)}</td>
                <td style={{ ...TD, borderBottom: 'none', textAlign: 'right', fontWeight: 600 }}>{fmt(total)}%</td>
              </tr>
            </tfoot>
          </table>

          <div
            role="status"
            className="flex items-center gap-2"
            style={{
              padding: '8px 16px',
              fontSize: 13,
              fontWeight: 500,
              color: ready ? secondary : '#B45309',
              borderTop: `1px solid ${primary}14`,
            }}
          >
            {ready ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertCircle size={15} aria-hidden="true" />}
            {ready ? 'Ready for judging' : `Total weight is ${fmt(total)}% — ${rounded < 100 ? `${fmt(100 - total)}% short of` : `${fmt(total - 100)}% over`} 100%`}
          </div>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';

const DEMO_CREDENTIALS = [
  { label: 'Email', value: 'ravi.menon@sunrise.demo' },
  { label: 'Password', value: 'Demo@12345' },
];

/**
 * Displays ClinicOS demo credentials with one-click copy buttons for recruiters.
 */
function ClinicOSDemoCredentials() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (label, value) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 1800);
    }
  };

  return (
    <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="text-xs md:text-sm font-manrope font-bold text-portfolio-highlighter">
          Demo Access — Clinic Owner
        </span>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#f1f1fa] text-portfolio-highlighter">
          No registration required
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {DEMO_CREDENTIALS.map(({ label, value }) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 rounded-lg bg-[#f8f9fc] px-3 py-1.5 text-xs md:text-sm"
          >
            <div className="truncate">
              <span className="font-semibold text-portfolio-text-dark mr-2">{label}:</span>
              <code className="text-portfolio-highlighter select-all">{value}</code>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(label, value)}
              className="shrink-0 rounded-md border border-portfolio-highlighter px-2.5 py-1 text-xs font-semibold text-portfolio-highlighter hover:bg-[#f1f1fa] transition"
            >
              {copiedField === label ? 'Copied!' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClinicOSDemoCredentials;

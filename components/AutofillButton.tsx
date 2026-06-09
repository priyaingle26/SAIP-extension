import React from 'react';

interface Props {
  onAutofill: () => void;
  status: string;
}

// ─── SVG Icons ──────────────────────────────────────────────────────────────
const BoltIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" />
  </svg>
);

const CheckCircleIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const AlertTriangleIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" x2="12" y1="9" y2="13" />
    <line x1="12" x2="12.01" y1="17" y2="17" />
  </svg>
);

export default function AutofillButton({ onAutofill, status }: Props) {
  const isSuccess = status.toLowerCase().includes('success');
  const isError = status.toLowerCase().includes('error') || status.toLowerCase().includes('missing');

  return (
    <div style={styles.wrap}>
      <button id="saip-autofill-btn" style={styles.btn} onClick={onAutofill}>
        <BoltIcon size={16} />
        Autofill EHR Fields
      </button>
      {status && (
        <div
          style={{
            ...styles.status,
            color: isSuccess ? '#68d391' : isError ? '#fc8181' : '#90cdf4',
            borderColor: isSuccess
              ? 'rgba(104,211,145,0.3)'
              : isError
              ? 'rgba(252,129,129,0.3)'
              : 'rgba(144,205,244,0.3)',
            background: isSuccess
              ? 'rgba(104,211,145,0.08)'
              : isError
              ? 'rgba(252,129,129,0.08)'
              : 'rgba(144,205,244,0.08)',
          }}
        >
          {isSuccess && <CheckCircleIcon size={14} color="#68d391" />}
          {isError && <AlertTriangleIcon size={14} color="#fc8181" />}
          <span>{status}</span>
        </div>
      )}
      <p style={styles.disclaimer}>
        Fields will be filled but <strong>not submitted</strong>. Clinician review required.
      </p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 },
  btn: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    padding: '13px', borderRadius: 12, border: 'none', cursor: 'pointer',
    background: 'linear-gradient(135deg, #48bb78, #38a169)',
    color: '#fff', fontSize: 14, fontWeight: 700, letterSpacing: 0.3,
    boxShadow: '0 4px 20px rgba(72,187,120,0.35)', transition: 'transform 0.15s, box-shadow 0.15s',
    width: '100%',
  },
  icon: { fontSize: 16 },
  status: {
    padding: '9px 14px', borderRadius: 8, fontSize: 13,
    border: '1px solid', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 8,
  },
  disclaimer: {
    fontSize: 11, color: '#4a5568', textAlign: 'center', lineHeight: 1.5,
  },
};

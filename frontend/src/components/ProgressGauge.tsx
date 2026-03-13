import React from 'react';

const ProgressGauge: React.FC = () => {
  return (
    <div className="card" style={{ animationDelay: '0.35s' }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '15px', fontWeight: 700 }}>Progress Arsip Bulan Ini</div>
        <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>Target penyelesaian 250 dokumen</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '8px 0' }}>
        <svg style={{ width: '180px', height: '110px' }} viewBox="0 0 180 110">
          <defs>
            <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#22a05a' }} />
              <stop offset="100%" style={{ stopColor: '#6dd89a' }} />
            </linearGradient>
          </defs>
          <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#edf3f1" strokeWidth="16" strokeLinecap="round" />
          <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="url(#gaugeGrad)" strokeWidth="16" strokeLinecap="round"
            strokeDasharray="220" strokeDashoffset="130" style={{ transition: 'stroke-dashoffset 1s ease' }} />
          <circle cx="101" cy="34" r="5" fill="#22a05a" />
        </svg>
        <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--gray-900)', letterSpacing: '-1px', marginTop: '-10px' }}>41%</div>
        <div style={{ fontSize: '12px', color: 'var(--gray-400)' }}>Arsip Terselesaikan</div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--gray-500)' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green-500)' }}></div>Selesai</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--gray-500)' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green-300)' }}></div>Berjalan</div>
        </div>
      </div>
    </div>
  );
};

export default ProgressGauge;

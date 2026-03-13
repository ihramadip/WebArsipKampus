import React from 'react';

const Reminder: React.FC = () => {
  return (
    <div className="card" style={{ animationDelay: '0.3s' }}>
      <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px' }}>🔔 Pengingat</div>
      <div style={{ background: 'var(--green-50)', borderRadius: '12px', padding: '14px' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--green-600)', marginBottom: '6px' }}>HARI INI</div>
        <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.3 }}>Rapat Koordinasi Akademik</div>
        <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '5px', fontFamily: '"DM Mono", monospace' }}>📅 Rabu, 11 Mar 2026<br/>⏰ 09.00 – 11.00 WIB</div>
        <button className="btn-primary" style={{ width: '100%', marginTop: '14px', justifyContent: 'center' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '8px' }}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
          Bergabung Rapat
        </button>
      </div>
      <div style={{ marginTop: '12px', padding: '10px', border: '1.5px solid var(--gray-100)', borderRadius: '10px' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--gray-400)', marginBottom: '3px' }}>BESOK</div>
        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gray-800)' }}>Deadline Laporan Bulanan</div>
        <div style={{ fontSize: '11px', color: 'var(--gray-400)', fontFamily: '"DM Mono", monospace' }}>⏰ 12 Mar 2026, 15.00 WIB</div>
      </div>
    </div>
  );
};

export default Reminder;

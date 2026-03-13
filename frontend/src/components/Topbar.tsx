import React from 'react';

const Topbar: React.FC = () => {
  return (
    <header className="topbar">
      <div className="search-box" style={{ flex: 1, maxWidth: '360px', display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: '10px', padding: '0 14px', height: '38px' }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" placeholder="Cari arsip, surat, mahasiswa..." style={{ border: 'none', background: 'none', outline: 'none', fontSize: '13.5px', color: 'var(--gray-900)', width: '100%', fontFamily: 'inherit' }} />
        <span className="search-kbd" style={{ marginLeft: 'auto', background: 'var(--gray-200)', borderRadius: '5px', padding: '2px 6px', fontSize: '10px', fontWeight: 600, color: 'var(--gray-400)', fontFamily: '"DM Mono", monospace' }}>⌘F</span>
      </div>
      <div className="topbar-actions" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div className="icon-btn" style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'var(--gray-50)', border: '1px solid var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </div>
        <div className="icon-btn" style={{ width: '36px', height: '36px', borderRadius: '9px', background: 'var(--gray-50)', border: '1px solid var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <div style={{ position: 'absolute', top: '7px', right: '7px', width: '7px', height: '7px', background: 'var(--green-500)', borderRadius: '50%', border: '1.5px solid white' }}></div>
        </div>
        <div className="user-chip" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '5px 10px 5px 5px', background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: '100px', cursor: 'pointer', marginLeft: '4px' }}>
          <div className="avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--green-500), var(--green-700))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: 'white' }}>RD</div>
          <div className="user-info">
            <div className="name" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gray-900)' }}>Rudi Administrasi</div>
            <div className="role" style={{ fontSize: '11px', color: 'var(--gray-400)', marginTop: '1px' }}>Staff Admin • Bagian Umum</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;

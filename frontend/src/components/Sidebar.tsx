import React, { useState } from 'react';

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const navItems = [
    { name: 'Dashboard', icon: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></> },
    { name: 'Surat', icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></>, badge: 12 },
    { name: 'Mahasiswa', icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></> },
    { name: 'Kepegawaian', icon: <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></> },
    { name: 'Inventaris', icon: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></> },
    { name: 'Laporan', icon: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></> }
  ];

  const commonItems = [
    { name: 'Pengaturan', icon: <><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93A10 10 0 0 0 12 2a10 10 0 0 0-7.07 2.93"/><path d="M4.93 19.07A10 10 0 0 0 12 22a10 10 0 0 0 7.07-2.93"/></> },
    { name: 'Bantuan', icon: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></> },
    { name: 'Keluar', icon: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></> }
  ];

  return (
    <aside className="sidebar">
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 20px 24px', borderBottom: '1px solid var(--gray-100)', marginBottom: '20px' }}>
        <div className="logo-icon" style={{ width: '38px', height: '38px', background: 'var(--green-600)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>🏛</div>
        <div>
          <div className="logo-text" style={{ fontSize: '16px', fontWeight: 800, color: 'var(--gray-900)', letterSpacing: '-.3px' }}>ArsiKampus</div>
          <div className="logo-sub" style={{ fontSize: '10px', fontWeight: 500, color: 'var(--gray-400)', marginTop: '1px' }}>Sistem Administrasi</div>
        </div>
      </div>

      <div className="nav-section" style={{ padding: '0 12px', marginBottom: '16px' }}>
        <div className="nav-label" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--gray-300)', padding: '0 8px', marginBottom: '6px' }}>Menu</div>
        {navItems.map(item => (
          <div 
            key={item.name} 
            className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
            onClick={() => setActiveTab(item.name)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', borderRadius: 'var(--radius-md)', 
              fontSize: '13.5px', fontWeight: activeTab === item.name ? 600 : 500, 
              color: activeTab === item.name ? 'var(--green-600)' : 'var(--gray-600)',
              background: activeTab === item.name ? 'var(--green-50)' : 'transparent',
              cursor: 'pointer', marginBottom: '2px', position: 'relative'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: activeTab === item.name ? 1 : 0.75 }}>
              {item.icon}
            </svg>
            {item.name}
            {item.badge && <span className="nav-badge" style={{ marginLeft: 'auto', background: 'var(--green-500)', color: 'white', fontSize: '10px', fontWeight: 700, padding: '1px 6px', borderRadius: '20px' }}>{item.badge}</span>}
            {activeTab === item.name && <div style={{ position: 'absolute', left: '-12px', top: '50%', transform: 'translateY(-50%)', width: '3px', height: '20px', background: 'var(--green-500)', borderRadius: '0 3px 3px 0' }} />}
          </div>
        ))}
      </div>

      <div className="nav-section" style={{ padding: '0 12px' }}>
        <div className="nav-label" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--gray-300)', padding: '0 8px', marginBottom: '6px' }}>Umum</div>
        {commonItems.map(item => (
          <div key={item.name} className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', borderRadius: 'var(--radius-md)', fontSize: '13.5px', fontWeight: 500, color: 'var(--gray-600)', cursor: 'pointer' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.75 }}>{item.icon}</svg>
            {item.name}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom" style={{ marginTop: 'auto', padding: '16px 12px 0', borderTop: '1px solid var(--gray-100)' }}>
        <div className="promo-card" style={{ background: 'linear-gradient(135deg, var(--green-800), var(--green-600))', borderRadius: 'var(--radius-lg)', padding: '16px', color: 'white' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '4px' }}>📱 Unduh Aplikasi</div>
          <div style={{ fontSize: '11px', opacity: 0.75, marginBottom: '12px', lineHeight: 1.4 }}>Akses arsip kapanpun dari smartphone Anda</div>
          <button style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '8px', padding: '6px 14px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Unduh Sekarang</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

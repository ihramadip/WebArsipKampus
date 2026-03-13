import React, { useState } from 'react';

const WeeklyChart: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Minggu Ini');
  const days = [
    { label: 'Sen', val: 55, light: 40 },
    { label: 'Sel', val: 75, light: 60, peak: '76%' },
    { label: 'Rab', val: 90, light: 70 },
    { label: 'Kam', val: 45, light: 35 },
    { label: 'Jum', val: 60, light: 50 },
    { label: 'Sab', val: 30, light: 20 },
    { label: 'Min', val: 15, light: 10 }
  ];

  return (
    <div className="card" style={{ animationDelay: '0.25s' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700 }}>Analitik Arsip Mingguan</div>
          <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>Distribusi surat masuk & keluar per hari</div>
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          {['Minggu Ini', 'Bulan Ini', 'Tahun Ini'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ 
                padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600, border: 'none', cursor: 'pointer',
                background: activeTab === tab ? 'var(--green-50)' : 'none',
                color: activeTab === tab ? 'var(--green-600)' : 'var(--gray-400)',
                transition: 'all 0.15s'
              }}
            >{tab}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', height: '130px', padding: '0 4px' }}>
        {days.map(day => (
          <div key={day.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '110px', gap: '4px' }}>
              <div style={{ width: '22px', height: `${day.val}%`, background: 'var(--green-600)', borderRadius: '6px 6px 0 0', position: 'relative' }}>
                {day.peak && <span style={{ position: 'absolute', top: '-24px', left: '50%', transform: 'translateX(-50%)', background: 'var(--gray-900)', color: 'white', fontSize: '10px', fontWeight: 600, padding: '2px 6px', borderRadius: '5px', whiteSpace: 'nowrap' }}>{day.peak}</span>}
              </div>
              <div style={{ 
                width: '22px', height: `${day.light}%`, borderRadius: '6px 6px 0 0',
                background: 'repeating-linear-gradient(45deg, var(--gray-200) 0px, var(--gray-200) 2px, transparent 2px, transparent 6px)',
                border: '1.5px solid var(--gray-200)'
              }}></div>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--gray-400)', fontWeight: 500 }}>{day.label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '16px', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--gray-100)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--gray-500)' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green-600)' }}></div> Surat Masuk</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--gray-500)' }}><div style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--gray-300)' }}></div> Surat Keluar</div>
      </div>
    </div>
  );
};

export default WeeklyChart;

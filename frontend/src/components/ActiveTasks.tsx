import React from 'react';
import type { ActiveTask } from '../types';

const ActiveTasks: React.FC = () => {
  const tasks: ActiveTask[] = [
    { icon: '📄', name: 'Input Surat DIKTI', date: 'Jatuh tempo: 12 Mar 2026', bgColor: '#e8f5e9' },
    { icon: '📋', name: 'Rekap Data Mahasiswa', date: 'Jatuh tempo: 15 Mar 2026', bgColor: '#e3f2fd' },
    { icon: '🏢', name: 'Audit Inventaris Q1', date: 'Jatuh tempo: 20 Mar 2026', bgColor: '#f3e5f5' },
    { icon: '📊', name: 'Laporan Kepegawaian', date: 'Jatuh tempo: 25 Mar 2026', bgColor: '#fff8e1' },
  ];

  return (
    <div className="card" style={{ animationDelay: '0.4s' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ fontSize: '15px', fontWeight: 700 }}>Tugas Aktif</div>
        <button style={{ background: 'none', border: '1.5px solid var(--gray-200)', borderRadius: '8px', padding: '4px 10px', fontSize: '12px', fontWeight: 600, color: 'var(--gray-500)', cursor: 'pointer' }}>+ Baru</button>
      </div>
      {tasks.map((task, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: i === tasks.length - 1 ? 'none' : '1px solid var(--gray-100)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: task.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 }}>{task.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--gray-900)' }}>{task.name}</div>
            <div style={{ fontSize: '11px', color: 'var(--gray-400)', marginTop: '1px' }}>{task.date}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActiveTasks;

import React from 'react';
import type { TeamMember } from '../types';

const TeamActivity: React.FC = () => {
  const team: TeamMember[] = [
    { name: 'Ayu Dewi', task: 'Input Surat Masuk — DIKTI', status: 'Selesai', avatar: 'AD', color: 'linear-gradient(135deg,#667eea,#764ba2)' },
    { name: 'Budi Hartono', task: 'Update Data Kepegawaian', status: 'Proses', avatar: 'BH', color: 'linear-gradient(135deg,#f093fb,#f5576c)' },
    { name: 'Citra Wulandari', task: 'Rekap Inventaris Aset Lab', status: 'Pending', avatar: 'CW', color: 'linear-gradient(135deg,#4facfe,#00f2fe)' },
    { name: 'Dodi Santoso', task: 'Disposisi Surat Penting', status: 'Proses', avatar: 'DS', color: 'linear-gradient(135deg,#43e97b,#38f9d7)' },
  ];

  const getStatusClass = (status: string) => {
    if (status === 'Selesai') return 'status-done';
    if (status === 'Proses') return 'status-prog';
    return 'status-pending';
  };

  return (
    <div className="card" style={{ animationDelay: '0.3s' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700 }}>Aktivitas Tim</div>
          <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '2px' }}>Status pekerjaan staf</div>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '6px', border: '1.5px dashed var(--gray-200)', borderRadius: '8px', padding: '6px 12px', fontSize: '12px', fontWeight: 600, color: 'var(--gray-400)', cursor: 'pointer', background: 'none' }}>+ Tambah Staf</button>
      </div>
      {team.map((member, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: i === team.length - 1 ? 'none' : '1px solid var(--gray-100)' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: member.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 700, color: 'white', flexShrink: 0 }}>{member.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gray-900)' }}>{member.name}</div>
            <div style={{ fontSize: '11.5px', color: 'var(--gray-400)', marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{member.task}</div>
          </div>
          <span className={`status-pill ${getStatusClass(member.status)}`}>{member.status}</span>
        </div>
      ))}
    </div>
  );
};

export default TeamActivity;

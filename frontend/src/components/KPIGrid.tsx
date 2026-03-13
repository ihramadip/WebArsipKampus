import React from 'react';
import type { KPI } from '../types';

const KPIGrid: React.FC = () => {
  const kpis: KPI[] = [
    { label: 'Total Arsip Surat', value: 248, trend: '↑ 14%', isPrimary: true },
    { label: 'Surat Masuk', value: 142, trend: '↑ 8%' },
    { label: 'Surat Keluar', value: 106, trend: '↑ 21%' },
    { label: 'Surat Pending', value: 7, trend: 'Perlu Tindak Lanjut', trendType: 'neg' },
  ];

  return (
    <div className="kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
      {kpis.map((kpi, i) => (
        <div 
          key={i} 
          className="kpi-card" 
          style={{ 
            background: kpi.isPrimary ? 'linear-gradient(135deg, var(--green-700), var(--green-500))' : 'white',
            color: kpi.isPrimary ? 'white' : 'var(--gray-900)',
            border: kpi.isPrimary ? 'none' : '1px solid var(--gray-100)',
            borderRadius: 'var(--radius-xl)', padding: '22px', boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '13px', fontWeight: 600 }}>
            <span style={{ color: kpi.isPrimary ? 'rgba(255,255,255,0.75)' : 'var(--gray-500)' }}>{kpi.label}</span>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1.5px solid var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>↗</div>
          </div>
          <div style={{ fontSize: '38px', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '12px' }}>{kpi.value}</div>
          <div style={{ fontSize: '12px', color: kpi.isPrimary ? 'rgba(255,255,255,0.75)' : 'var(--gray-400)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ 
              background: kpi.trendType === 'neg' ? 'rgba(220,53,69,0.1)' : 'rgba(34,160,90,0.12)', 
              color: kpi.trendType === 'neg' ? '#dc3545' : 'var(--green-600)',
              padding: '2px 8px', borderRadius: '20px', fontWeight: 600
            }}>{kpi.trend}</span>
            {kpi.trendType !== 'neg' && "Meningkat dari bulan lalu"}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPIGrid;

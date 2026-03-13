import React from 'react';
import { useTimer } from '../hooks/useTimer';

const TimeTracker: React.FC = () => {
  const { time, isRunning, toggleTimer, stopTimer } = useTimer();

  return (
    <div className="time-tracker" style={{ 
      background: 'linear-gradient(135deg, var(--green-900), #0a2016)',
      borderRadius: 'var(--radius-xl)', padding: '22px', color: 'white', position: 'relative', overflow: 'hidden'
    }}>
      <div style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: '12px' }}>⏱ Pencatat Waktu Kerja</div>
      <div style={{ fontFamily: '"DM Mono", monospace', fontSize: '36px', fontWeight: 500, letterSpacing: '2px', marginBottom: '16px' }}>{time}</div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button 
          onClick={toggleTimer}
          style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {isRunning ? '⏸' : '▶'}
        </button>
        <button 
          onClick={stopTimer}
          style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(220,53,69,0.25)', color: '#ff6b6b', border: 'none', cursor: 'pointer' }}
        >
          ⏹
        </button>
      </div>
    </div>
  );
};

export default TimeTracker;

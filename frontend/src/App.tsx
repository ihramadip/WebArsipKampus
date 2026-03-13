import React from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import KPIGrid from './components/KPIGrid';
import WeeklyChart from './components/WeeklyChart';
import Reminder from './components/Reminder';
import TeamActivity from './components/TeamActivity';
import ProgressGauge from './components/ProgressGauge';
import ActiveTasks from './components/ActiveTasks';
import TimeTracker from './components/TimeTracker';
import './index.css';

const App: React.FC = () => {
  return (
    <>
      <Sidebar />
      <main className="main">
        <Topbar />
        <div className="content">
          <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--gray-900)', letterSpacing: '-.5px' }}>Dashboard</div>
              <div style={{ fontSize: '13.5px', color: 'var(--gray-400)', marginTop: '4px' }}>Kelola, pantau, dan arsipkan administrasi kampus dengan mudah.</div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-outline">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '7px' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Export Data
              </button>
              <button className="btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '7px' }}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Input Arsip Baru
              </button>
            </div>
          </div>

          <KPIGrid />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '16px', marginBottom: '24px' }}>
            <WeeklyChart />
            <Reminder />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 280px', gap: '16px' }}>
            <TeamActivity />
            <ProgressGauge />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <ActiveTasks />
              <TimeTracker />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default App;

import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('Overview');

  const tasks = [
    { id: "TX-90", title: "API Integration", priority: "High", status: "In Progress" },
    { id: "TX-91", title: "UI Refinement", priority: "Medium", status: "Pending" },
    { id: "TX-92", title: "Security Audit", priority: "Urgent", status: "Completed" },
    { id: "TX-93", title: "Database Sync", priority: "Low", status: "In Progress" }
  ];

  return (
    <div className="nexus-app">
      {/* Sidebar - الشريط الجانبي بخيارات كثيرة */}
      <aside className="nexus-sidebar">
        <div className="nexus-logo">NEXUS v5</div>
        <nav>
          <ul>
            <li className={activeTab === 'Overview' ? 'active' : ''} onClick={() => setActiveTab('Overview')}>Dashboard</li>
            <li onClick={() => setActiveTab('Projects')}>Projects</li>
            <li onClick={() => setActiveTab('Team')}>Team Members</li>
            <li onClick={() => setActiveTab('Analytics')}>Analytics</li>
            <li onClick={() => setActiveTab('Settings')}>System Settings</li>
          </ul>
        </nav>
        <div className="user-card-bottom">
          <div className="avatar">S</div>
          <span>Saleh Al-Qahtani</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="nexus-content">
        <header className="content-header">
          <h2>{activeTab}</h2>
          <div className="header-actions">
            <button className="btn-notify">🔔 <span>3</span></button>
            <button className="btn-primary">+ Create New Task</button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="nexus-stats">
          <div className="stat-item"><h4>Total Tasks</h4><p>128</p></div>
          <div className="stat-item"><h4>Productivity</h4><p>94%</p></div>
          <div className="stat-item"><h4>Deadlines</h4><p>3 Today</p></div>
          <div className="stat-item"><h4>Budget</h4><p>$12.5k</p></div>
        </div>

        {/* Tasks Table */}
        <div className="nexus-table-container">
          <h3>Recent Project Tasks</h3>
          <table className="nexus-table">
            <thead>
              <tr><th>Task ID</th><th>Description</th><th>Priority</th><th>Status</th></tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td><strong>{task.id}</strong></td>
                  <td>{task.title}</td>
                  <td><span className={`tag ${task.priority.toLowerCase()}`}>{task.priority}</span></td>
                  <td><span className="status-label">{task.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
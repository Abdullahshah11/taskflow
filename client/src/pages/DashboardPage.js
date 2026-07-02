import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { taskService } from '../services/taskService';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';

const STATUS_COLORS = { Pending: '#c2780c', 'In Progress': '#2563eb', Completed: '#0c8c5e' };
const PRIORITY_COLORS = { Low: '#6b6878', Medium: '#c2780c', High: '#dc2626' };

function StatCard({ label, value, sub, color }) {
  return (
    <div className="card stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color }}>{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
      <div className="stat-accent" style={{ background: color }} />
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService.getStats()
      .then(res => setStats(res.data))
      .catch(() => toast.error('Failed to load dashboard stats'))
      .finally(() => setLoading(false));
  }, []);

  const by = stats?.byStatus || {};
  const bp = stats?.byPriority || {};

  const statusData = Object.entries(by).map(([k, v]) => ({ name: k, value: v }));
  const priorityData = Object.entries(bp).map(([k, v]) => ({ name: k, value: v }));

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <h1>Good day, {user?.name?.split(' ')[0]} 👋</h1>
        <p>Here's what's happening with your tasks today.</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Total Tasks" value={stats?.total ?? 0} color="var(--indigo)" sub="All time" />
        <StatCard label="Pending" value={by['Pending'] ?? 0} color="var(--amber)" sub="Awaiting action" />
        <StatCard label="In Progress" value={by['In Progress'] ?? 0} color="var(--sky)" sub="Currently active" />
        <StatCard label="Completed" value={by['Completed'] ?? 0} color="var(--emerald)" sub="Done" />
        <StatCard label="Overdue" value={stats?.overdue ?? 0} color="var(--coral)" sub="Past due date" />
      </div>

      <div className="charts-grid">
        <div className="card chart-card">
          <h3>Tasks by Status</h3>
          {statusData.length ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {statusData.map(({ name }) => <Cell key={name} fill={STATUS_COLORS[name] || '#999'} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="empty-state"><p>No task data yet.</p></div>}
        </div>

        <div className="card chart-card">
          <h3>Tasks by Priority</h3>
          {priorityData.length ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" name="Tasks" radius={[4,4,0,0]}>
                  {priorityData.map(({ name }) => <Cell key={name} fill={PRIORITY_COLORS[name] || '#999'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="empty-state"><p>No task data yet.</p></div>}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: 24, padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ fontSize: '0.95rem' }}>Recent Activity</h3>
          <Link to="/tasks" className="btn btn-secondary btn-sm">View all</Link>
        </div>
        {stats?.recentActivity?.length ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {stats.recentActivity.map(t => (
              <div key={t._id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 3 }}>
                    Due {new Date(t.dueDate).toLocaleDateString()}
                  </div>
                </div>
                <StatusBadge status={t.status} />
                <PriorityBadge priority={t.priority} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>No tasks yet. <Link to="/tasks/new">Create your first task</Link></p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = { 'Pending': 'badge-pending', 'In Progress': 'badge-progress', 'Completed': 'badge-completed' };
  return <span className={`badge ${map[status] || ''}`}>{status}</span>;
}
function PriorityBadge({ priority }) {
  const map = { Low: 'badge-low', Medium: 'badge-medium', High: 'badge-high' };
  return <span className={`badge ${map[priority] || ''}`}>{priority}</span>;
}

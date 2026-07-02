import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { taskService } from '../services/taskService';
import { toast } from 'react-toastify';

const STATUS_MAP = { 'Pending': 'badge-pending', 'In Progress': 'badge-progress', 'Completed': 'badge-completed' };
const PRIORITY_MAP = { Low: 'badge-low', Medium: 'badge-medium', High: 'badge-high' };

export default function TasksPage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchTasks = useCallback(() => {
    setLoading(true);
    const params = { page, limit: 8, ...Object.fromEntries(Object.entries(filters).filter(([, v]) => v)) };
    taskService.getTasks(params)
      .then(res => { setTasks(res.data); setPagination(res.pagination); })
      .catch(() => toast.error('Failed to load tasks'))
      .finally(() => setLoading(false));
  }, [page, filters]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    setDeletingId(id);
    try {
      await taskService.deleteTask(id);
      toast.success('Task deleted');
      fetchTasks();
    } catch { toast.error('Failed to delete task'); }
    finally { setDeletingId(null); }
  };

  const setFilter = (k) => (e) => { setFilters(f => ({ ...f, [k]: e.target.value })); setPage(1); };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div><h1>My Tasks</h1><p>{pagination.total} task{pagination.total !== 1 ? 's' : ''} total</p></div>
        <Link to="/tasks/new" className="btn btn-primary">+ New Task</Link>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-input-wrap">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search tasks…" value={filters.search} onChange={setFilter('search')} style={{ width: '100%', padding: '10px 13px 10px 34px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--surface)', color: 'var(--text)' }} />
        </div>
        <div className="field" style={{ margin: 0 }}>
          <select value={filters.status} onChange={setFilter('status')} style={{ padding: '10px 13px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--surface)', color: 'var(--text)' }}>
            <option value="">All Statuses</option>
            <option>Pending</option><option>In Progress</option><option>Completed</option>
          </select>
        </div>
        <div className="field" style={{ margin: 0 }}>
          <select value={filters.priority} onChange={setFilter('priority')} style={{ padding: '10px 13px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--surface)', color: 'var(--text)' }}>
            <option value="">All Priorities</option>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </div>
        {(filters.search || filters.status || filters.priority) && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setFilters({ search: '', status: '', priority: '' }); setPage(1); }}>Clear</button>
        )}
      </div>

      {loading ? (
        <div className="page-loader"><div className="spinner" /></div>
      ) : tasks.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No tasks found</h3>
            <p>{filters.search || filters.status || filters.priority ? 'Try adjusting your filters.' : 'Create your first task to get started.'}</p>
            <Link to="/tasks/new" className="btn btn-primary">Create Task</Link>
          </div>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task._id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{task.title}</div>
                    {task.description && <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2, maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.description}</div>}
                  </td>
                  <td><span className={`badge ${STATUS_MAP[task.status]}`}>{task.status}</span></td>
                  <td><span className={`badge ${PRIORITY_MAP[task.priority]}`}>{task.priority}</span></td>
                  <td style={{ fontSize: '0.85rem', color: new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? 'var(--coral)' : 'var(--text-muted)' }}>
                    {new Date(task.dueDate).toLocaleDateString()}
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(task.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/tasks/${task._id}/edit`)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task._id)} disabled={deletingId === task._id}>
                        {deletingId === task._id ? <div className="spinner" style={{width:12,height:12,borderWidth:2}} /> : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
            <button key={p} className={page === p ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button onClick={() => setPage(p => p + 1)} disabled={page === pagination.pages}>›</button>
        </div>
      )}
    </div>
  );
}

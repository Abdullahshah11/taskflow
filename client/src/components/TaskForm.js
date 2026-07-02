import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { taskService } from '../services/taskService';

const today = () => new Date().toISOString().split('T')[0];

export default function TaskForm({ initial, taskId }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    priority: initial?.priority || 'Medium',
    status: initial?.status || 'Pending',
    dueDate: initial?.dueDate ? initial.dueDate.split('T')[0] : '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.dueDate) e.dueDate = 'Due date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      if (taskId) {
        await taskService.updateTask(taskId, form);
        toast.success('Task updated');
      } else {
        await taskService.createTask(form);
        toast.success('Task created');
      }
      navigate('/tasks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <form onSubmit={handleSubmit} className="task-form" noValidate>
      <div className="field">
        <label htmlFor="title">Title *</label>
        <input id="title" type="text" placeholder="e.g. Design landing page" value={form.title} onChange={set('title')} className={errors.title ? 'invalid' : ''} />
        {errors.title && <div className="field-error">{errors.title}</div>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" placeholder="Describe the task…" value={form.description} onChange={set('description')} />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" value={form.priority} onChange={set('priority')}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" value={form.status} onChange={set('status')}>
            <option>Pending</option><option>In Progress</option><option>Completed</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="dueDate">Due Date *</label>
        <input id="dueDate" type="date" value={form.dueDate} min={today()} onChange={set('dueDate')} className={errors.dueDate ? 'invalid' : ''} />
        {errors.dueDate && <div className="field-error">{errors.dueDate}</div>}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? <><div className="spinner" style={{width:16,height:16,borderWidth:2}} /> Saving…</> : taskId ? 'Save changes' : 'Create task'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}

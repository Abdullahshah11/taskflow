import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { taskService } from '../services/taskService';
import { toast } from 'react-toastify';
import TaskForm from '../components/TaskForm';

export default function EditTaskPage() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService.getTask(id)
      .then(res => setTask(res.data))
      .catch(() => toast.error('Task not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!task) return <div className="page-header"><h1>Task not found</h1></div>;

  return (
    <div>
      <div className="page-header">
        <h1>Edit Task</h1>
        <p>Update the task details below.</p>
      </div>
      <div className="card" style={{ padding: 28 }}>
        <TaskForm initial={task} taskId={id} />
      </div>
    </div>
  );
}

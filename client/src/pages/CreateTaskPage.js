import React from 'react';
import TaskForm from '../components/TaskForm';

export default function CreateTaskPage() {
  return (
    <div>
      <div className="page-header">
        <h1>New Task</h1>
        <p>Fill in the details below to create a new task.</p>
      </div>
      <div className="card" style={{ padding: 28 }}>
        <TaskForm />
      </div>
    </div>
  );
}

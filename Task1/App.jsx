import React, { useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Create a lightweight task manager', completed: false },
  { id: 2, title: 'Toggle, edit, and delete tasks', completed: true },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');

  const addTask = () => {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: trimmed,
        completed: false,
      },
    ]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setDraftTitle(task.title);
  };

  const saveEdit = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    setTasks((current) =>
      current.map((task) =>
        task.id === editingTask.id ? { ...task, title: trimmed } : task
      )
    );
    closeModal();
  };

  const closeModal = () => {
    setEditingTask(null);
    setDraftTitle('');
  };

  return (
    <div className="min-h-screen p-6 bg-slate-100">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-xl shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Task Manager</h1>
        <p className="mt-2 text-slate-600">Add, edit, complete, and remove tasks with a lightweight React UI.</p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-400 focus:outline-none"
            placeholder="Type a new task and press Enter"
          />
          <button
            onClick={addTask}
            className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Add Task
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {tasks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
              No tasks yet. Add one to get started.
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id)}
                      className="h-5 w-5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    <span className={`text-lg ${task.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                      {task.title}
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap gap-3 text-sm">
                  <button
                    onClick={() => openEditModal(task)}
                    className="rounded-2xl border border-slate-300 px-4 py-2 text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="rounded-2xl bg-slate-100 px-4 py-2 text-slate-700 transition hover:bg-rose-50 hover:text-rose-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {editingTask && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-2xl font-semibold text-slate-900">Edit Task</h2>
            <p className="mt-2 text-slate-600">Update the task title and save your changes.</p>

            <div className="mt-5">
              <input
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={closeModal}
                className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

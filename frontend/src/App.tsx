import { useEffect, useState } from "react";
import "./App.css";
import type { Task } from "./types/task";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api/tasks";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err: any) {
      setError(err.message ?? "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (payload: {
    title: string;
    description?: string;
    status?: any;
  }) => {
    const newTask = await createTask(payload);
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleUpdate = async (payload: {
    title: string;
    description?: string;
    status?: any;
  }) => {
    if (!selectedTask) return;
    const updated = await updateTask(selectedTask.id, payload);
    setTasks((prev) =>
      prev.map((t) => (t.id === selectedTask.id ? updated : t))
    );
    setSelectedTask(null);
  };

  const handleDelete = async (task: Task) => {
    await deleteTask(task.id);
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
    if (selectedTask?.id === task.id) {
      setSelectedTask(null);
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <h1>Vibecheck Tasks</h1>
          <p>Capture and track your tasks with a clean, focused UI.</p>
        </div>
      </header>
      <main className="app-main">
        <section className="layout-grid">
          <div className="layout-column">
            <TaskForm
              initialTask={selectedTask}
              onSubmit={selectedTask ? handleUpdate : handleCreate}
              onCancelEdit={() => setSelectedTask(null)}
            />
          </div>
          <div className="layout-column">
            {loading && <p className="info">Loading tasks...</p>}
            {error && <p className="error">{error}</p>}
            {!loading && !error && (
              <TaskList
                tasks={tasks}
                onEdit={(task) => setSelectedTask(task)}
                onDelete={handleDelete}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

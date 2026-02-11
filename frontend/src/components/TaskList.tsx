import type { Task } from "../types/task";

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => Promise<void> | void;
}

export function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  if (!tasks.length) {
    return <p className="empty">No tasks yet. Add your first one above.</p>;
  }

  const handleDelete = async (task: Task) => {
    if (!confirm(`Delete task "${task.title}"?`)) return;
    await onDelete(task);
  };

  return (
    <div className="task-list card">
      <h2>Your tasks</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={`task task-${task.status}`}>
            <div className="task-main">
              <div className="task-title-row">
                <span className="task-title">{task.title}</span>
                <span className={`status-pill status-${task.status}`}>
                  {task.status === "in_progress"
                    ? "In progress"
                    : task.status === "done"
                    ? "Done"
                    : "To do"}
                </span>
              </div>
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
            </div>
            <div className="task-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button
                type="button"
                className="danger"
                onClick={() => handleDelete(task)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


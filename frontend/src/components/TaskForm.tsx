import type { FormEvent } from "react";
import { useState } from "react";
import type { Task, TaskStatus } from "../types/task";

interface TaskFormProps {
  initialTask?: Task | null;
  onSubmit: (data: { title: string; description?: string; status?: TaskStatus }) => Promise<void> | void;
  onCancelEdit?: () => void;
}

export function TaskForm({ initialTask, onSubmit, onCancelEdit }: TaskFormProps) {
  const [title, setTitle] = useState(initialTask?.title ?? "");
  const [description, setDescription] = useState(initialTask?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(
    (initialTask?.status as TaskStatus) ?? "todo"
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        status,
      });
      if (!initialTask) {
        setTitle("");
        setDescription("");
        setStatus("todo");
      }
    } catch (err: any) {
      setError(err.message ?? "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const isEditing = Boolean(initialTask);

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit task" : "Create a new task"}</h2>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your task a clear title"
        />
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details, links, notes..."
          rows={3}
        />
      </div>
      <div className="field">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
        >
          <option value="todo">To do</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : isEditing ? "Save changes" : "Add task"}
        </button>
        {isEditing && onCancelEdit && (
          <button
            type="button"
            className="secondary"
            onClick={onCancelEdit}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}


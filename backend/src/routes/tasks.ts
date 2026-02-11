import { Router } from "express";
import {
  createTask,
  deleteTask,
  getAllTasks,
  updateTask,
} from "../repositories/taskRepository";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const tasks = await getAllTasks();
    res.json(tasks);
  } catch (err: any) {
    console.error("GET /api/tasks error:", err);
    const message = process.env.NODE_ENV !== "production" && err?.message
      ? err.message
      : "Failed to fetch tasks";
    res.status(500).json({ error: message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description, status } = req.body;
    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "Title is required" });
    }
    const task = await createTask({ title, description, status });
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid task id" });
    }
    const { title, description, status } = req.body;
    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "Title is required" });
    }
    const task = await updateTask(id, { title, description, status });
    res.json(task);
  } catch (err: any) {
    console.error(err);
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(500).json({ error: "Failed to update task" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid task id" });
    }
    await deleteTask(id);
    res.status(204).send();
  } catch (err: any) {
    console.error(err);
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;


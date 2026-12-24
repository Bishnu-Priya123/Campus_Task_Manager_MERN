import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = Router();

function validId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET /api/tasks?status=all|pending|completed
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status === "pending") filter.completed = false;
    if (req.query.status === "completed") filter.completed = true;
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
});

// POST /api/tasks
router.post("/", async (req, res, next) => {
  try {
    const { title, subject, dueDate, priority } = req.body;
    if (!title || typeof title !== "string" || title.trim().length < 2) {
      return res.status(400).json({ message: "Please enter a task title with at least 2 characters." });
    }
    const task = await Task.create({ title, subject, dueDate: dueDate || null, priority });
    res.status(201).json(task);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

// PATCH /api/tasks/:id
router.patch("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const allowed = ["title", "subject", "dueDate", "priority", "completed"];
    const updates = {};
    for (const key of allowed) {
      if (Object.hasOwn(req.body, key)) updates[key] = req.body[key];
    }
    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true
    });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json(task);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
});

export default router;

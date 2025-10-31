// src/routes/tasks.router.js
const express = require("express");
const router = express.Router();
const { getDB } = require("../db/database");

// ✅ Get all tasks
router.get("/", (req, res) => {
  const db = getDB();
  const tasks = db.prepare("SELECT * FROM tasks ORDER BY id DESC").all();
  res.json(tasks);
});

// ✅ Add a new task
router.post("/", (req, res) => {
  const { title, description, status } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const db = getDB();
  const stmt = db.prepare(
    "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)"
  );
  const info = stmt.run(title, description || "", status || "pending");
  res.status(201).json({ id: info.lastInsertRowid, title, description, status });
});

// ✅ Update a task (status or title/description)
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;
  const db = getDB();

  const existing = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Task not found" });
  }

  const updatedTitle = title || existing.title;
  const updatedDesc = description || existing.description;
  const updatedStatus = status || existing.status;

  db.prepare(
    "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?"
  ).run(updatedTitle, updatedDesc, updatedStatus, id);

  res.json({ id, title: updatedTitle, description: updatedDesc, status: updatedStatus });
});

module.exports = router;

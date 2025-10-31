import { initDB } from "../db/database.js";

export const taskService = {
  async getAllTasks() {
    const db = await initDB();
    return db.all("SELECT * FROM tasks ORDER BY createdAt DESC");
  },

  async createTask(data) {
    const db = await initDB();
    const { vehicleId, taskType, status } = data;
    const result = await db.run(
      "INSERT INTO tasks (vehicleId, taskType, status) VALUES (?, ?, ?)",
      [vehicleId, taskType, status]
    );
    return { id: result.lastID, ...data };
  },

  async updateTask(id, data) {
    const db = await initDB();
    const { vehicleId, taskType, status } = data;
    await db.run(
      "UPDATE tasks SET vehicleId = ?, taskType = ?, status = ? WHERE id = ?",
      [vehicleId, taskType, status, id]
    );
    return { id, ...data };
  },

  async deleteTask(id) {
    const db = await initDB();
    await db.run("DELETE FROM tasks WHERE id = ?", [id]);
    return { message: "Task deleted successfully" };
  },
};

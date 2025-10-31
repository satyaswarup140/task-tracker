import { initDB } from "../db/database.js";

export const insightService = {
  async getStats() {
    const db = await initDB();
    const total = await db.get("SELECT COUNT(*) as total FROM tasks");
    const completed = await db.get(
      "SELECT COUNT(*) as total FROM tasks WHERE status = 'Completed'"
    );
    const pending = await db.get(
      "SELECT COUNT(*) as total FROM tasks WHERE status = 'Pending'"
    );
    const inProgress = await db.get(
      "SELECT COUNT(*) as total FROM tasks WHERE status = 'In Progress'"
    );

    const totalTasks = total.total;
    const completionRate =
      totalTasks > 0
        ? ((completed.total / totalTasks) * 100).toFixed(2) + "%"
        : "0%";

    return {
      totalTasks,
      completed: completed.total,
      pending: pending.total,
      inProgress: inProgress.total,
      completionRate,
    };
  },
};

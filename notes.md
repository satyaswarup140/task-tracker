# Notes and Design Decisions

## 1. Database Choice
I selected **SQLite (Better-SQLite3)** because:
- It’s lightweight and file-based.
- Easy to set up without server dependencies.
- Suitable for a 24-hour test project.

## 2. Schema Design
The `tasks` table includes:
- `id` (INTEGER, Primary Key, Auto Increment)
- `title`, `description`
- `priority` (`Low`, `Medium`, `High`)
- `due_date` (ISO date string)
- `status` (`Open`, `In Progress`, `Done`)
- `created_at` (timestamp)

This structure supports filtering and sorting with minimal overhead.

## 3. Backend Logic
The backend is built with **Express.js** and **Better-SQLite3**:
- `/tasks` handles CRUD operations.
- `/insights` performs data aggregation and generates a natural-language summary.

### Rule-based Insight Example:
If 70% of tasks are high priority and 3 are due in 3 days,  
→ Output: *"You have 10 open tasks. 3 are due soon. Most are High priority."*

## 4. Frontend Design
Developed using **React (Vite)**:
- Components:
  - `TaskForm` → For creating tasks
  - `TaskList` → Displays all tasks
  - `InsightsPanel` → Shows rule-based workload summary
- **Axios** is used for API communication.
- Basic CSS styling for layout and readability.

## 5. Challenges and Solutions
- **CORS errors** resolved using the `cors` middleware.
- **Date handling** simplified by storing due dates as ISO strings.

## 6. Future Enhancements
- Add task deletion (`DELETE /tasks/:id`).
- Add filtering by due date range.
- Add charts for visual insights using Recharts.

---

✅ **Conclusion:**  
The project demonstrates my understanding of full-stack JavaScript — REST APIs, database operations, frontend integration, and a small analytics feature.

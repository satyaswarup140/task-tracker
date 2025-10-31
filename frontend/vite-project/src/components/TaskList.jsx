export default function TaskList({ tasks }) {
  if (!tasks || tasks.length === 0)
    return <p className="text-gray-500 italic">No tasks found.</p>;

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="p-4 bg-gray-50 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
        >
          <h3 className="font-semibold text-lg text-gray-800">{task.title}</h3>
          <p className="text-gray-600">{task.description}</p>
          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
              task.status === "completed"
                ? "bg-green-100 text-green-700"
                : task.status === "in-progress"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {task.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function InsightCard({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-blue-100 p-4 rounded-xl shadow-sm">
        <p className="text-sm text-gray-600">Total Tasks</p>
        <p className="text-2xl font-bold text-blue-700">{data.total || 0}</p>
      </div>
      <div className="bg-green-100 p-4 rounded-xl shadow-sm">
        <p className="text-sm text-gray-600">Completed</p>
        <p className="text-2xl font-bold text-green-700">{data.completed || 0}</p>
      </div>
      <div className="bg-yellow-100 p-4 rounded-xl shadow-sm">
        <p className="text-sm text-gray-600">In Progress</p>
        <p className="text-2xl font-bold text-yellow-700">{data.inProgress || 0}</p>
      </div>
      <div className="bg-red-100 p-4 rounded-xl shadow-sm">
        <p className="text-sm text-gray-600">Pending</p>
        <p className="text-2xl font-bold text-red-700">{data.pending || 0}</p>
      </div>
    </div>
  );
}

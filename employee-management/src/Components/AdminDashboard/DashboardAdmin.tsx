
import { useDashboardStats } from '../../hooks/useDashboardstatus';

export default function DashboardAdmin() {
  const { data, isLoading, error } = useDashboardStats();

  if (isLoading)
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading dashboard...
      </div>
    );

  if (error)
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        Something went wrong
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Admin Dashboard
      </h1>

      {/* Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Employees */}
        <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-2xl font-bold text-blue-600">
            {data.totalEmployees}
          </h2>
        </div>

        {/* Attendance */}
        <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
          <p className="text-gray-500">Total Attendance</p>
          <h2 className="text-2xl font-bold text-green-600">
            {data.totalAttendance}
          </h2>
        </div>

        {/* Pending Leaves */}
        <div className="bg-white rounded-xl shadow p-5 border-l-4 border-yellow-500">
          <p className="text-gray-500">Pending Leaves</p>
          <h2 className="text-2xl font-bold text-yellow-600">
            {data.pendingLeaves}
          </h2>
        </div>

        {/* Departments */}
        <div className="bg-white rounded-xl shadow p-5 border-l-4 border-purple-500">
          <p className="text-gray-500">Departments</p>
          <h2 className="text-2xl font-bold text-purple-600">
            {data.totalDepartments}
          </h2>
        </div>
      </div>
    </div>
  );
}

import { useDashboardStats } from "../../hooks/useDashboardstatus";

export default function DashboardEmployee() {
  const { data, isLoading, error } = useDashboardStats();

  if (isLoading)
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading your dashboard...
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
        Employee Dashboard
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

        {/* My Attendance */}
        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500 hover:shadow-md transition">
          <p className="text-gray-500">My Attendance</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {data.myAttendance}
          </h2>
        </div>

        {/* My Pending Leaves */}
        <div className="bg-white rounded-xl shadow p-6 border-l-4 border-yellow-500 hover:shadow-md transition">
          <p className="text-gray-500">Pending Leaves</p>
          <h2 className="text-3xl font-bold text-yellow-600 mt-2">
            {data.myPendingLeaves}
          </h2>
        </div>

      </div>

      {/* Optional Section */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          Overview
        </h3>
        <p className="text-gray-500">
          Here you can track your attendance and leave requests status.
        </p>
      </div>
    </div>
  );
}
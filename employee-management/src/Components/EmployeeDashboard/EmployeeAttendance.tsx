import { CalendarDays, Clock, LogIn, LogOut } from "lucide-react";
import {
  getDayTypeDisplay,
  getWorkingHoursDisplay,
} from "../../assets/assets.jsx";
import useCheckIn from "../../hooks/useCheckIn.js";
import useGetAllAttendance from "../../hooks/useGetAllAttendance";
import useCheckout from "../../hooks/useCheckout.js";


function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(iso?: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusBadgeClass(status: string) {
  switch (status.toUpperCase()) {
    case "PRESENT":
      return "bg-green-100 text-green-700";
    case "ABSENT":
      return "bg-red-100 text-red-700";
    case "LATE":
      return "bg-amber-100 text-amber-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function isSameCalendarDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function EmployeeAttendance() {
  const { data: records = [], isLoading, isError } = useGetAllAttendance();
  const mutation = useCheckIn();
  const checkoutFunction = useCheckout();

  const now = new Date();
  const todayRecord = records.find((r) =>
    isSameCalendarDay(new Date(r.date), now)
  );
  const isCheckedIn = Boolean(todayRecord?.checkIn && !todayRecord?.checkOut);
 
  const todayLabel = now.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const currentMonthAttendance = records.filter((r) => {
    const d = new Date(r.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const presentThisMonth = records.filter(
    (r) =>
      r.status.toUpperCase() === "PRESENT" &&
      new Date(r.date).getMonth() === now.getMonth() &&
      new Date(r.date).getFullYear() === now.getFullYear()
  ).length;

  function CheckIn() {
    mutation.mutate();
  }
  function Checkout(){
    checkoutFunction.mutate()
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 w-full p-5">
        <p className="text-gray-500 text-sm">Loading attendance...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-6 w-full p-5">
        <p className="text-red-600 text-sm">Failed to load attendance. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full p-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-bold text-xl">Attendance</h2>
          <p className="text-gray-500 text-sm">
            Mark your daily check-in and review your attendance history
          </p>
        </div>
      </div>

      {/* Today + actions */}
      <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
        <article className="border border-gray-200 rounded-xl bg-white shadow-sm p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Today
              </p>
              <p className="font-semibold text-gray-900 mt-1">{todayLabel}</p>
            </div>
            <div className="shrink-0 rounded-lg bg-violet-50 text-violet-700 ring-1 ring-violet-100 p-2.5">
              <CalendarDays className="w-5 h-5" aria-hidden />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-medium ${
                isCheckedIn
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isCheckedIn ? "bg-emerald-500" : "bg-slate-400"
                }`}
              />
              {isCheckedIn ? "Checked in" : "Not checked in"}
            </span>
            {isCheckedIn && (
              <span className="text-gray-600 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gray-400" />
                Check-in at {formatTime(todayRecord?.checkIn ?? undefined)}
              </span>
            )}
          </div>
        </article>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
          <button
            type="button"
            className="flex items-center justify-center gap-2 min-w-[160px] h-12 px-5 rounded-xl bg-emerald-600 text-white font-semibold shadow-sm hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed"
            disabled={isCheckedIn || Boolean(todayRecord?.checkOut)}
            onClick={CheckIn}
          >
            <LogIn className="w-5 h-5 shrink-0" />
            Check In
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 min-w-[160px] h-12 px-5 rounded-xl bg-orange-600 text-white font-semibold shadow-sm hover:bg-orange-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed"
            disabled={!isCheckedIn}
            onClick={Checkout}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            Check Out
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <article className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
          <p className="text-sm text-gray-600">This month</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {currentMonthAttendance}
          </p>
          <p className="text-xs text-gray-500 mt-1">Working days recorded</p>
        </article>
        <article className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
          <p className="text-sm text-gray-600">Present this month</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{presentThisMonth}</p>
          <p className="text-xs text-gray-500 mt-1">From history below</p>
        </article>
        <article className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
          <p className="text-sm text-gray-600">Today&apos;s hours</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {todayRecord ? getWorkingHoursDisplay(todayRecord) : "—"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {todayRecord?.checkOut ? "Final for today" : "Complete check-out to see total"}
          </p>
        </article>
      </div>

      {/* History table */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Attendance history</h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-left">
                  <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Check In</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Check Out</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">
                    Working hours
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Day type</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {records.length ? (
                  records.map((record) => {
                    const dayType = getDayTypeDisplay(record);
                    return (
                      <tr
                        key={record._id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="px-4 py-3 text-gray-700 font-medium">
                          {formatDate(record.date)}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {formatTime(record.checkIn)}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {formatTime(record.checkOut)}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {getWorkingHoursDisplay(record)}
                        </td>
                        <td className="px-4 py-3">
                          {dayType.label !== "—" ? (
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                dayType.className || "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {dayType.label}
                            </span>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusBadgeClass(record.status)}`}
                          >
                            {record.status.toLowerCase()}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      No attendance records yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

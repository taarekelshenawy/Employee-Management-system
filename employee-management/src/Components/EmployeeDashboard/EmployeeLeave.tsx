import { useState } from "react";
import useGetLeaves from "../../hooks/useGetLeaves";
import useCreateLeave from "../../hooks/useCreateLeave";
import { toast } from "react-toastify";

const LEAVE_TYPES = [
  "Sick Leave",
  "Annual Leave",
  "Casual Leave",
  "Unpaid Leave",
] as const;

type LeaveItem = {
    _id: string;
    fromDate: string;
    toDate: string;
    reason?: string;
    status?: "Pending" | "Approved" | "Rejected";
    leaveType: string;
  };
const initialFormData = {
  leaveType: "",
  reason: "",
  fromDate: "",
  toDate: "",
};

export default function EmployeeLeave() {
  const { data } = useGetLeaves();
  const mutation = useCreateLeave();
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  function applyLeave() {
    mutation.mutate(
      {
        leaveType: formData.leaveType,
        fromDate: formData.fromDate,
        toDate: formData.toDate,
        reason: formData.reason,
      },
      {
        onSuccess: () => {
          setOpenModal(false);
          setFormData(initialFormData);
          toast.success("Leave request submitted successfully", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
          });
        },
      }
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="font-bold text-xl">Leave Management</h2>
          <p className="text-gray-500 text-sm">
            Track and manage employee leave requests
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setOpenModal(true)}
            className="w-36 bg-blue-600 h-12 text-white
                 cursor-pointer rounded-xl hover:scale-105
                  duration-300"
          >
            Apply For Leave
          </button>
        </div>
      </div>

      <table className="w-full text-center border-separate border-spacing-y-3 ">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-left">
            <th className="px-4 py-3 font-semibold text-gray-700">Dates</th>
            <th className="px-4 py-3 font-semibold text-gray-700">
              leaveType
            </th>
            <th className="px-4 py-3 font-semibold text-gray-700">Reason</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.length ? (
            data.map((leave: LeaveItem) => (
              <tr
                key={leave._id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="px-4 py-3 text-gray-700">
                  <div className="flex flex-col">
                    <span>
                      {new Date(leave.fromDate).toLocaleDateString()}
                    </span>
                    <span className="text-gray-400 text-xs">
                      to {new Date(leave.toDate).toLocaleDateString()}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  {leave.leaveType ?? "-"}
                </td>
                <td className="px-4 py-3 text-gray-700">
                  {leave.reason ?? "-"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      leave.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : leave.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {leave.status ?? "Pending"}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  <button
                    type="button"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className="px-4 py-10 text-center text-gray-500"
              >
                No leave requests yet
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {openModal && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyLeave();
          }}
          className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5 overflow-y-auto"
          onClick={() => setOpenModal(false)}
        >
          <div
            className="bg-white md:max-w-[40%] sm:max-w-[80%] p-5 rounded w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className="font-bold text-xl mb-4">Apply For Leave</h1>

            <div className="flex flex-col gap-4 border p-2 border-gray-200">
              <p className="font-bold">Leave details</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* <input
                  name="employee"
                  value={formData.employee}
                  onChange={handleChange}
                  placeholder="Employee (auto-assigned from your account)"
                  className="h-10 px-3 border rounded sm:col-span-2 bg-gray-50"
                  readOnly
                /> */}

                <select
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleChange}
                  className="h-10 px-3 border rounded sm:col-span-2"
                  required
                >
                  <option value="">Select leave type</option>
                  {LEAVE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <input
                  type="date"
                  name="fromDate"
                  value={formData.fromDate}
                  onChange={handleChange}
                  className="h-10 px-3 border rounded"
                  required
                />

                <input
                  type="date"
                  name="toDate"
                  value={formData.toDate}
                  min={formData.fromDate || undefined}
                  onChange={handleChange}
                  className="h-10 px-3 border rounded"
                  required
                />

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Reason for leave"
                  className="sm:col-span-2 border p-2 rounded min-h-[100px]"
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  className="px-5 py-2 rounded border border-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-700 text-white px-5 py-2 rounded"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

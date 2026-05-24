import useGetLeaves from "../../hooks/useGetLeaves";
import useUpdatedLeaveStatus from "../../hooks/useUpdatedLeaveStatus";

type LeaveItem = {
  _id: string;
  fromDate: string;
  toDate: string;
  reason?: string;
  status?: "Pending" | "Approved" | "Rejected";
  leaveType:string,
  employee:{
    firstName:string,
  }
};


export const AdminLeave = () => {
  const { data } = useGetLeaves();
  const mutation = useUpdatedLeaveStatus()

  function updateStatus(id:string,value:string){
    mutation.mutate({id,value})

  }

  return (
    <>
      <div>
        <h2 className="font-bold text-xl">Leave Management</h2>
        <p className="text-gray-500 text-sm">
          Track and manage employee leave requests
        </p>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-lg">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-left">
               <th className="px-4 py-3 font-semibold text-gray-700">
                  Employee
                </th>
               
                <th className="px-4 py-3 font-semibold text-gray-700">
                  Dates
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  leaveType
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  Reason
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  Status
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  Actions
                </th>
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
                      {leave.employee.firstName ?? "-"}
                    </td>
                    {/* Dates */}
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
                    {/* leave type */}
                    <td className="px-4 py-3 text-gray-700">
                      {leave.leaveType ?? "-"}
                    </td>

                    {/* Reason */}
                    <td className="px-4 py-3 text-gray-700">
                      {leave.reason ?? "-"}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                   
                      <select id="status" name="status" className="border p-1"  value={leave.status}  onChange={(e)=>updateStatus(leave._id,e.target.value)}>
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
              
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 text-gray-700">
                      <button className="text-blue-600 hover:underline text-sm">
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No leave requests yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

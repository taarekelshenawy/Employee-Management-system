// import useGetLeaves from "../hooks/useGetLeaves";

// type LeaveItem = {
//   _id: string;
//   fromDate: string;
//   toDate: string;
//   reason?: string;
//   status?: "Pending" | "Approved" | "Rejected";
//   leaveType:string,
// };
import { useContext } from "react";
import { AdminLeave } from "../Components/AdminDashboard/AdminLeave";
import { AuthContext } from "../Context/AuthContext";
import EmployeeLeave from "../Components/EmployeeDashboard/EmployeeLeave";

export default function Leave() {
  // const { data } = useGetLeaves();
  const {role}=useContext(AuthContext);
  console.log(role)

  return (
    <div className="p-4 flex flex-col gap-6 w-full">
     {role === 'admin' ? <AdminLeave/> : <EmployeeLeave/>} 
    </div>
  );
}


// import useGetLeaves from "../hooks/useGetLeaves";

// type LeaveItem = {
//   id: string | number;
//   from: string;
//   reason?: string;
//   status?: string;
// };

// export default function Leave() {
//   const { data } = useGetLeaves();
 
//   return (
//     <div className="p-4 flex flex-col gap-6 w-full">
//       <div>
//         <h2 className="font-bold text-lg">Leave Management</h2>
//         <p className="text-gray-500 text-sm">Track and manage employee leave requests</p>
//       </div>

//       <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm">
//             <thead>
//               <tr className="bg-gray-50 border-b border-gray-200 text-left">
//                 <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
//                   Dates
//                 </th>
//                 <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
//                   Reason
//                 </th>
//                 <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
//                   Status
//                 </th>
//                 <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {data?.length ? (
//                 data.map((leave: LeaveItem) => (
//                   <tr key={leave.id} className="border-b border-gray-100">
//                     <td className="px-4 py-3 text-gray-700">{leave.from}</td>
//                     <td className="px-4 py-3 text-gray-700">{leave.reason ?? "-"}</td>
//                     <td className="px-4 py-3 text-gray-700">{leave.status ?? "-"}</td>
//                     <td className="px-4 py-3 text-gray-700">-</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="px-4 py-10 text-center text-gray-500"
//                   >
//                     No leave requests yet
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

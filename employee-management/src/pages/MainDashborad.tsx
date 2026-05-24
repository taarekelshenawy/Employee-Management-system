// import { Building2, CalendarCheck2, ClipboardSignature, Users } from "lucide-react";

import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import DashboardAdmin from "../Components/AdminDashboard/DashboardAdmin";
import DashboardEmployee from "../Components/EmployeeDashboard/DashboardEmployee";

// function getPortalRole(): "admin" | "employee" {
//   if (
//     typeof window !== "undefined" &&
//     sessionStorage.getItem("ems_portal") === "employee"
//   ) {
//     return "employee";
//   }
//   return "admin";
// }

// const statCards = [
//   {
//     label: "Total employees",
//     value: "142",
//     sub: "Across all departments",
//     icon: Users,
//     accent: "bg-blue-50 text-blue-700 ring-blue-100",
//   },
//   {
//     label: "Departments",
//     value: "8",
//     sub: "Active units",
//     icon: Building2,
//     accent: "bg-emerald-50 text-emerald-700 ring-emerald-100",
//   },
//   {
//     label: "Today's attendance",
//     value: "128",
//     sub: "Present today",
//     icon: CalendarCheck2,
//     accent: "bg-violet-50 text-violet-700 ring-violet-100",
//   },
//   {
//     label: "Pending leaves",
//     value: "12",
//     sub: "Awaiting approval",
//     icon: ClipboardSignature,
//     accent: "bg-amber-50 text-amber-700 ring-amber-100",
//   },
// ] as const;

export default function MainDashborad() {
  const {role}=useContext(AuthContext)
  // const role = getPortalRole();
  // const welcomeLine =
  //   role === "employee" ? "Employee Dashboard" : "Welcome, Admin";

  return (
    // <div className="p-4 flex flex-col gap-6 w-full">
    //   {/* <div>
    //     <h2 className="font-bold text-lg sm:text-xl">Dashboard</h2>
    //     <p className="text-gray-500 text-sm mt-1">{welcomeLine}</p>
    //   </div>

    //   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    //     {statCards.map(({ label, value, sub, icon: Icon, accent }) => (
    //       <article
    //         key={label}
    //         className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white flex flex-col gap-3 min-h-[124px]"
    //       >
    //         <div className="flex items-start justify-between gap-3">
    //           <div>
    //             <p className="text-sm font-medium text-gray-600">{label}</p>
    //             <p className="text-2xl font-bold tracking-tight text-gray-900 mt-1">
    //               {value}
    //             </p>
    //           </div>
    //           <div
    //             className={`shrink-0 rounded-lg p-2.5 ring-1 ${accent}`}
    //             aria-hidden
    //           >
    //             <Icon className="w-5 h-5" />
    //           </div>
    //         </div>
    //         <p className="text-xs text-gray-500 mt-auto">{sub}</p>
    //       </article>
    //     ))}
    //   </div> */}
    // </div>
    <>
    {role==='admin'? <DashboardAdmin/>:<DashboardEmployee/>}
    </>
  );
}

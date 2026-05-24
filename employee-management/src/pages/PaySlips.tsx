import { useContext } from "react";
import PayslipsAdmin from "../Components/AdminDashboard/PayslipsAdmin";
import EmployeePayslips from "../Components/EmployeeDashboard/EmployeePayslips";

import { AuthContext } from "../Context/AuthContext";
// function formatEmployeeName(paySlip: PaySlipItem) {
//   if (paySlip.employeeName) return paySlip.employeeName;
//   if (paySlip.employee?.fullName) return paySlip.employee.fullName;
//   if (paySlip.employee?.firstName && paySlip.employee?.lastName) {
//     return `${paySlip.employee.firstName} ${paySlip.employee.lastName}`;
//   }
//   return paySlip.employee?.name ?? "-";
// }

// function formatPeriod(paySlip: PaySlipItem) {
//   if (paySlip.period) return paySlip.period;
//   if (paySlip.month && paySlip.year) return `${paySlip.month} ${paySlip.year}`;
//   if (paySlip.month) return paySlip.month;
//   if (paySlip.year) return paySlip.year;
//   if (paySlip.startDate && paySlip.endDate) {
//     return `${new Date(paySlip.startDate).toLocaleDateString()} - ${new Date(
//       paySlip.endDate
//     ).toLocaleDateString()}`;
//   }
//   return "-";
// }

// function formatMoney(value: number | string | undefined) {
//   if (value === undefined || value === null || value === "") return "-";
//   if (typeof value === "number") return value.toLocaleString();
//   return value;
// }

export default function PaySlips() {
  const {role}=useContext(AuthContext);


  return (
    <div className="p-4 flex flex-col gap-6 w-full">
      {role === 'admin' ?   <PayslipsAdmin/> : <EmployeePayslips/>}

    </div>
  );
}

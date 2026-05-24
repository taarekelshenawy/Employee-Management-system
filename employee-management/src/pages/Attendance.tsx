import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext";
import EmployeeAttendance from "../Components/EmployeeDashboard/EmployeeAttendance";


export const Attendance = () => {
    const {role}=useContext(AuthContext);
  return (
    <div>
        {role==='employee' && <EmployeeAttendance/>}
    </div>
  )
}

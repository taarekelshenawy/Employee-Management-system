
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import {
  LayoutDashboard,
  Users,
  CalendarOff,
  FileText,
  Settings,
  Building2,
  ChevronRight,
  LogOut,
} from "lucide-react"
import { useContext } from "react";

const navItemsAdmin = [
  { to: "maindashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "employees", label: "Employees", icon: Users },
  { to: "leave", label: "Leave", icon: CalendarOff },
  { to: "payslips", label: "Payslips", icon: FileText },
  { to: "settings", label: "Settings", icon: Settings },
]
const navItemsEmployee = [
  { to: "maindashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "attendance", label: "Attendance", icon: Users },
  { to: "leave", label: "Leave", icon: CalendarOff },
  { to: "payslips", label: "Payslips", icon: FileText },
  { to: "settings", label: "Settings", icon: Settings },
]

export default function DashboardLeftSidebar() {
  const { role, setToken, setRole } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken("");
    setRole("");
    navigate("/login");
  };

  
  return (
    <div className="flex flex-col gap-6 bg-blue-900 min-w-[300px] p-6 text-white font-bold text-md h-full">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Building2 className="w-6 h-6 text-blue-300 shrink-0" />
        <h1 className="leading-tight font-extrabold tracking-wide text-lg">
          Employee<br />Management System
        </h1>
      </div>

      {/* User */}
      <div className="flex items-center gap-3 bg-blue-800 rounded-lg px-3 py-2">
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
          A
        </div>
        <div>
          <p className="text-sm font-bold leading-none">{role==="admin" ? "Admin" :"Employee"}</p>
          <p className="text-xs font-normal text-blue-300 mt-0.5">
            {role === "admin"
              ? "System Administrator"
              : "Staff Member"}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2 px-2">
          Navigation
        </p>
        {role=== 'admin' ? 
        <>
          {navItemsAdmin.map(({ to, label, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className="
              flex items-center gap-3 px-3 py-2.5 rounded-lg
              text-blue-100 font-medium text-sm
              transition-all duration-200
              hover:bg-blue-700 hover:text-white hover:translate-x-1
              group
            "
          >
            <Icon className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors duration-200 shrink-0" />
            <span className="flex-1">{label}</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-blue-300" />
          </Link>
        ))}
        </>
        :
        <>
           {navItemsEmployee.map(({ to, label, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className="
              flex items-center gap-3 px-3 py-2.5 rounded-lg
              text-blue-100 font-medium text-sm
              transition-all duration-200
              hover:bg-blue-700 hover:text-white hover:translate-x-1
              group
            "
          >
            <Icon className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors duration-200 shrink-0" />
            <span className="flex-1">{label}</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-blue-300" />
          </Link>
        ))}
        </>
     
}
      
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-lg bg-blue-800 text-blue-100 font-medium text-sm transition-all duration-200 hover:bg-red-600 hover:text-white"
      >
        <LogOut className="w-4 h-4 shrink-0" />
        <span>Logout</span>
      </button>
    </div>
  )
}









import { Link } from "react-router-dom"
import {
  LayoutDashboard,
  Users,
  CalendarOff,
  FileText,
  Settings,
  Building2,
  ChevronRight,
} from "lucide-react"

const navItems = [
  { to: "maindashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "employees", label: "Employees", icon: Users },
  { to: "leave", label: "Leave", icon: CalendarOff },
  { to: "payslips", label: "Payslips", icon: FileText },
  { to: "settings", label: "Settings", icon: Settings },
]

export default function DashboardLeftSidebar() {
  return (
    <div className="flex flex-col gap-6 bg-blue-900 min-w-[300px] p-6 text-white font-bold text-md h-full">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Building2 className="w-6 h-6 text-blue-300 shrink-0" />
        <h1 className="leading-tight text-sm font-extrabold tracking-wide">
          Employee<br />Management System
        </h1>
      </div>

      {/* User */}
      <div className="flex items-center gap-3 bg-blue-800 rounded-lg px-3 py-2">
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
          A
        </div>
        <div>
          <p className="text-sm font-bold leading-none">Admin</p>
          <p className="text-xs font-normal text-blue-300 mt-0.5">Administrator</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-widest text-blue-400 font-semibold mb-2 px-2">
          Navigation
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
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
      </div>
    </div>
  )
}















// import { Link } from "react-router-dom"

// export default function DasboardleftSidebar() {
//   return (
//     <div className="flex flex-col gap-6 bg-blue-900 p-6 text-white font-bold text-md h-full">
//         <div>
//             <h1>
//                 Employee
//                 <br></br>
//                 Management System
//             </h1>
//         </div>
//         <div>
//             <p>Admin</p>
//             <p>Admistrator</p>
//         </div>
//         <div className="flex flex-col gap-5">
            
//             <h2>navigation</h2>
//             <Link to=''>Dashborad</Link>
//             <Link to=''>Employees</Link>
//             <Link to=''>Leave</Link>
//             <Link to=''>Payslips</Link>
//             <Link to=''>Settings</Link>

//         </div>
//     </div>
//   )
// }

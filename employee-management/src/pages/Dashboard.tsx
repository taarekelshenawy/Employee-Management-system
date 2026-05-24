import { Outlet } from "react-router-dom"
import DasboardleftSidebar from "../Components/Sidebar/DasboardleftSidebar"

export default function Dashboard() {
  return (
    <div className="flex h-screen w-full min-h-0 overflow-hidden">
        <DasboardleftSidebar/>
        <div className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden">
          <Outlet/>
        </div>
    </div>
  )
}

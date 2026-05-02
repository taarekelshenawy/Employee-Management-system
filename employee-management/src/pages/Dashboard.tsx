import { Outlet } from "react-router-dom"
import DasboardleftSidebar from "../Components/Sidebar/DasboardleftSidebar"

export default function Dashboard() {
  return (
    <div className="flex  h-screen w-full">
        <DasboardleftSidebar/>
        <Outlet/>

    </div>
  )
}

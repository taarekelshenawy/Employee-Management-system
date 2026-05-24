import { RouterProvider } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout";
import Login from "../pages/Login";
import LoginForms from "../Components/forms/LoginForms";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Leave from "../pages/Leave";
import PaySlips from "../pages/PaySlips";
import Settings from "../pages/Settings";
import MainDashborad from "../pages/MainDashborad";
import Guard from "../Guard/Guard";
import { Attendance } from "../pages/Attendance";


export default function Approutes() {
    const router =createBrowserRouter([
        {
        path:'/',
        element:<MainLayout/>,
        children:[
            {index:true,element:<Login/>},
            {path:'login',
                element:<Login/>,
                children:[
                    {path:':portal', element:<LoginForms/>}
                ]
            },
            {
              path:'Dashboard',
              element:
              <Guard>
                <Dashboard/>
              </Guard>
              ,
                children:[
                  {index:true, element:<MainDashborad/>},
                  {path:'maindashboard', element:<MainDashborad/>},
                  {path:'employees', element:<Employees/>},
                  {path:'leave', element:<Leave/>},
                  {path:'attendance', element:<Attendance/>},
                  {path:'settings', element:<Settings/>},
                  {path:'payslips', element:<PaySlips/>}
                ]

            }
        ]
    },
       
      ])
  return (
    
    <RouterProvider router={router}></RouterProvider>
  )
}

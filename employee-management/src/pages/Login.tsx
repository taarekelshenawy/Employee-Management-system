import { Link, Outlet, useParams } from "react-router-dom"
import LoginleftSide from "../Components/forms/LoginleftSide";

export default function Login() {
  const { portal } = useParams();

  

  return (
    <div className="h-screen flex  w-full">
       <LoginleftSide/>
        <div className="h-full flex flex-col justify-center flex-1">
            <div className=" w-[70%] mx-auto flex flex-col  ">
                {portal ? (
                  <Outlet />
                ) : (
                  <div className="flex flex-col gap-4">
                    <h2 className="text-3xl font-bold">Welcome Back</h2>
                    <p className="font-bold text-gray-500">Select your portal to securley access the system</p>
                      <Link to="/login/admin">
                      <button className=" border-0 w-full h-16 text-xl font-bold bg-gray-100
                       text-gray-600 cursor-pointer hover:scale-105
                        hover:duration-75" >Admin Portal</button>
                      </Link>
                      
                      <Link to="/login/employee">
                      <button className=" bg-gray-100 w-full h-16 
                      text-xl font-bold text-gray-600 cursor-pointer 
                       hover:scale-105 hover:duration-75">Employee Portal</button>
                      </Link>
                  </div>
                )}
            </div>

        </div>

    </div>
  )
}


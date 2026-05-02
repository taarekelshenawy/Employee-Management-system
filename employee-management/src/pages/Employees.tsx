import { useState } from "react";

export default function Employees() {
    const [createModel,setCreateModel] =useState(false);
  const employees = [
    { id: 1, name: "Ahmed Hassan", department: "Engineering" },
    { id: 2, name: "Sara Ali", department: "Human Resources" },
    { id: 3, name: "Mohamed Khaled", department: "Finance" },
  ];

  const getInitials = (name: string) => {
    const parts = name.trim().split(" ").filter(Boolean);
    if (parts.length === 0) return "";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <div className="p-4 flex flex-col gap-6 w-full">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="font-bold">Employee</h2>
                <p className="text-gray-500 text-sm">Manage your team member</p>
            </div>
            <div>
                <button className="bg-blue-700 h-10 w-32  text-sm font-bold text-white
                cursor-pointer rounded
                " onClick={()=>setCreateModel(true)}> + Add Employee</button>
            </div>

        </div>
        <div className="flex justify-between items-center">
            <div className="border w-full p-1">
                <input type="text" placeholder="search employee..." className="border-none outline-none"></input>
            </div>
            <select name="All Department" >
                <option >All Department</option>
                <option value="saab">Saab</option>
                <option value="mercedes">Mercedes</option>
                <option value="audi">Audi</option>
            </select>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-3">
          {employees.map((employee) => (
            <div
              key={employee.id}
              className="border rounded-lg p-4 shadow-sm bg-white flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
                  {getInitials(employee.name)}
                </div>
                <div>
                  <h3 className="font-semibold">{employee.name}</h3>
                  <p className="text-sm text-gray-500">{employee.department}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded border text-sm cursor-pointer">
                  Edit
                </button>
                <button className="px-3 py-1 rounded bg-red-600 text-white text-sm cursor-pointer">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* employee model */}
        {createModel && (

            <div className="absolute inset-0 bg-black/15 flex justify-center items-center w-full " onClick={()=>setCreateModel(false)}>
                <div className="bg-white md:max-w-[90%] sm:max-w-[80%] p-5 rounded" onClick={(e)=>e.stopPropagation()}>
                     <h1 className="font-bold text-xl mb-4">Add new Empoyee</h1>
                     <div className="flex flex-col gap-4 border p-2 border-gray-200">
                        <p className="font-bold">Personal information</p>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="First Name.." className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
                            <input type="text" placeholder="Last Name.." className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
                            <input type="number" placeholder="Phone number.." className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
                            <input type="date" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
                            <div className="col-span-2 flex flex-col gap-2">
                                <label htmlFor="bio" className="text-sm font-medium text-gray-700">Bio (optional)</label>
                                <textarea id="bio" className="w-full min-h-24 px-3 py-2 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></textarea>
                            </div>
                        </div>
                     </div>
               

               </div>
            </div>


)}

    </div>
  )
}

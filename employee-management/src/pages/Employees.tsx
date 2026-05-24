// import { useState } from "react";
// import useGetEmployees from "../hooks/useGetEmployees";
// import useCreateEmployee from "../hooks/useCreateEmployee";
// import useDeleteEmployee from "../hooks/useDeleteEmployee";
// import { RotatingLines } from "react-loader-spinner";


import { EmployeesDashboard } from "../Components/AdminDashboard/EmployeesDashboard";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export default function Employees() {
  const {role}=useContext(AuthContext);
  // const [search, setSearch] = useState("");
  // const [department, setDepartment] = useState("");
  // const [employeeId,setEmployeeId]=useState('');
  // const { data } = useGetEmployees({ search, department });
  // const mutation = useCreateEmployee();
  // const deleteEmployee = useDeleteEmployee();

  // const [createModel, setCreateModel] = useState(false);
  // const [deleteModal, setDeleteModal] = useState(false);
  // const [selectedEmployeeName, setSelectedEmployeeName] = useState("");
  // const loading = !data;

  // const [formData, setFormData] = useState({
  //   firstName: "",
  //   lastName: "",
  //   phone: "",
  //   bio: "",
  //   department: "",
  //   dateOfJoining: "",
  //   position: "",
  //   salary: 0,
  //   allowances: "",
  //   deductions: "",
  //   email: "",
  //   password: "",
  // });

  // const handleChange = (e) => {
  //   setFormData({
  //     ...formData,
  //     [e.target.name]: e.target.value,
  //   });
  // };

  // function createEmpoyee() {
  //   mutation.mutate(formData);
  //   setCreateModel(false);
  // }

  // const getInitials = (name) => {
  //   const parts = name.trim().split(" ").filter(Boolean);
  //   if (parts.length === 0) return "";
  //   if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  //   return (parts[0][0] + parts[1][0]).toUpperCase();
  // };

  return (
    <div >

      {/* HEADER */}
    

      {role==='admin' && <EmployeesDashboard/>}

      {/* SEARCH */}
      {/* <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <input
          type="search"
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search employee..."
          className="flex-1 h-10 px-3 border border-gray-300 rounded-md bg-gray-50 text-sm"
        />

        <select
          onChange={(e) => setDepartment(e.target.value)}
          className="h-10 w-full sm:w-48 px-3 border border-gray-300 rounded-md bg-gray-50 text-sm"
        >
          <option value="">All departments</option>
          <option value="Finance">Finance</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Operations">Operations</option>
        </select>
      </div> */}

      {/* EMPLOYEES */}
      {/* {loading ? (
        <div className="flex flex-col justify-center h-80 items-center w-full gap-4">
          <RotatingLines
            visible={true}
            width="65"
            strokeWidth="4"
            strokeColor="#1d4ed8"
            animationDuration="0.75"
            ariaLabel="rotating-lines-loading"
          />
          
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2">
          {data.length===0 ?  (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <h2 className="text-2xl font-semibold text-gray-700">
                No employees found
              </h2>
              <p className="text-gray-500 mt-2">
                Try adjusting your search or filters.
              </p>
            </div>
          ) :
          <>
           {  
          data?.map((employee) => (
            <div
              key={employee._id}
              className=" max-w-[300px] border rounded-lg p-2 shadow-sm bg-white flex flex-col items-center gap-3"
            >
              <div className="w-full flex flex-col items-center gap-2">
                <div className="h-40 w-40 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
                  {getInitials(`${employee.firstName} ${employee.lastName}`)}
                </div>

                <div className="flex flex-col items-center">
                  <h3 className="font-semibold text-2xl">
                    {employee.firstName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {employee.department}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded border text-sm cursor-pointer">
                  Edit
                </button>
                <button
                  className="px-3 py-1 rounded bg-red-600 text-white text-sm cursor-pointer"
                  onClick={() => {
                    setSelectedEmployeeName(
                      `${employee.firstName} ${employee.lastName}`
                    );
                    setEmployeeId(employee._id)
                    setDeleteModal(true);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          </>
          }
         
        </div>
      )} */}

      {/* MODAL */}
      {/* {createModel && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createEmpoyee();
          }}
          className="fixed inset-0 bg-black/40 flex justify-center items-start z-50 p-5 overflow-y-auto"
          onClick={() => setCreateModel(false)}
        >
          <div
            className="bg-white md:max-w-[90%] sm:max-w-[80%] p-5 rounded"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className="font-bold text-xl mb-4">Add new Employee</h1>

            <div className="flex flex-col gap-4 border p-2 border-gray-200">

              <p className="font-bold">Personal information</p>

              <div className="grid grid-cols-2 gap-4">
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="h-10 px-3 border rounded"
                  required
                />

                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="h-10 px-3 border rounded"
                  required
                />

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="h-10 px-3 border rounded"
                />

                <input
                  type="date"
                  name="dateOfJoining"
                  value={formData.dateOfJoining}
                  onChange={handleChange}
                  className="h-10 px-3 border rounded"
                />

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="col-span-2 border p-2 rounded"
                  placeholder="Bio"
                />
              </div>

              <p className="font-bold">Department</p>

              <div className="grid grid-cols-2 gap-4">
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Department</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Human Resources">Human Resources</option>
                </select>

                <input
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="Position"
                  className="h-10 px-3 border rounded"
                />
              </div>

              <p className="font-bold">Account setup</p>

              <div className="grid grid-cols-2 gap-4">
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="h-10 px-3 border rounded"
                />

                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="h-10 px-3 border rounded"
                />
              </div>

              <div className="flex justify-end">
                <button className="bg-blue-700 text-white px-5 py-2 rounded" type="submit">
                  Add Employee
                </button>
              </div>

            </div>
          </div>
        </form>
      )} */}

      {/* DELETE MODAL (design only) */}
      {/* {deleteModal && (
        <div
          className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5"
          onClick={() => setDeleteModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-xl shadow-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-gray-900">
                Delete Employee
              </h2>
              <p className="text-sm text-gray-600">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-900">
                  {selectedEmployeeName || "this employee"}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-2 rounded border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                onClick={() => setDeleteModal(false)}
              >
                Cancel
              </button>
              <button
              onClick={()=>deleteEmployee.mutate(employeeId)}
                type="button"
                className="px-4 py-2 rounded bg-red-600 text-white text-sm font-medium cursor-pointer hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
}








// import {  useState } from "react";
// import useGetEmployees from "../hooks/useGetEmployees";

// export default function Employees() {
//   const {data}=useGetEmployees();
//   const [createModel,setCreateModel] =useState(false);
//   const [firstName,setFirstName]=useState('')


 

//   const getInitials = (name: string) => {
//     const parts = name.trim().split(" ").filter(Boolean);
//     if (parts.length === 0) return "";
//     if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
//     return (parts[0][0] + parts[1][0]).toUpperCase();
//   };

//   return (
//     <div className="p-4 flex flex-col gap-6 w-full">
//         <div className="flex justify-between items-center">
//             <div>
//                 <h2 className="font-bold">Employee</h2>
//                 <p className="text-gray-500 text-sm">Manage your team member</p>
//             </div>
//             <div>
//                 <button className="bg-blue-700 h-10 w-32  text-sm font-bold text-white
//                 cursor-pointer rounded
//                 " onClick={()=>setCreateModel(true)}> + Add Employee</button>
//             </div>

//         </div>
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
//             <input
//               type="search"
//               placeholder="Search employee..."
//               aria-label="Search employees"
//               className="flex-1 min-w-0 h-10 px-3 border border-gray-300 rounded-md bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300"
//             />
//             <select
//               name="department"
//               aria-label="Filter by department"
//               className="h-10 shrink-0 w-full sm:w-48 px-3 border border-gray-300 rounded-md bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300"
//             >
//                 <option value="">All departments</option>
//                 <option value="saab">Saab</option>
//                 <option value="mercedes">Mercedes</option>
//                 <option value="audi">Audi</option>
//             </select>
//         </div>
//         <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-3">
//           {data?.map((employee) => (
//             <div
//               key={employee.id}
//               className="border rounded-lg p-4 shadow-sm bg-white flex flex-col gap-3"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
//                   {getInitials(`${employee.firstName} ${employee.lastName} `)}
//                 </div>
//                 <div>
//                   <h3 className="font-semibold">{employee.firstName}</h3>
//                   <p className="text-sm text-gray-500">{employee.department}</p>
//                 </div>
//               </div>
//               <div className="flex gap-2">
//                 <button className="px-3 py-1 rounded border text-sm cursor-pointer">
//                   Edit
//                 </button>
//                 <button className="px-3 py-1 rounded bg-red-600 text-white text-sm cursor-pointer">
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//         {/* employee model */}
//         {createModel && (

//             <div className="fixed inset-0 bg-black/40 flex justify-center items-start z-50  p-5 overflow-y-auto " onClick={()=>setCreateModel(false)}>
//                 <div className="bg-white md:max-w-[90%] sm:max-w-[80%] p-5 rounded" onClick={(e)=>e.stopPropagation()}>
//                      <h1 className="font-bold text-xl mb-4">Add new Empoyee</h1>
//                      <div className="flex flex-col gap-4 border p-2 border-gray-200">
//                         <p className="font-bold">Personal information</p>
//                         <div className="grid grid-cols-2 gap-4">
//                             <input type="text" placeholder="First Name.." className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="text" placeholder="Last Name.." className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="number" placeholder="Phone number.." className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="date" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <div className="col-span-2 flex flex-col gap-2">
//                                 <label htmlFor="bio" className="text-sm font-medium text-gray-700">Bio (optional)</label>
//                                 <textarea id="bio" className="w-full min-h-24 px-3 py-2 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></textarea>
//                             </div>
//                         </div>

//                         {/* Department */}

//                         <p className="font-bold">Department</p>
//                         <div className="grid grid-cols-2 gap-4">
//                             <select name="Department" id="Department" className="font-bold">
//                               <option value="Department">Department</option>
//                               <option value="saab">Saab</option>
//                               <option value="mercedes">Mercedes</option>
//                               <option value="audi">Audi</option>
//                             </select>
        
//                             <input type="text" placeholder="position" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="number" placeholder="Salary" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="number" placeholder="Allowances" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="number" placeholder="deductions" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                         </div>
//                         {/* Account setup */}

                        
//                         <p className="font-bold">Account setup</p>
//                         <div className="grid grid-cols-2 gap-4">
//                             <input type="text" placeholder="Email" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <input type="text" placeholder="Temporary password" className="w-full h-10 px-3 border border-gray-300 rounded-md bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"></input>
//                             <select name="system Role"  className="font-bold">
//                               <option value="Department">system Role</option>
//                               <option value="saab">Saab</option>
//                               <option value="mercedes">Mercedes</option>
//                               <option value="audi">Audi</option>
//                             </select>

//                         </div>
//                      </div>
               

//                </div>
//             </div>


// )}

//     </div>
//   )
// }

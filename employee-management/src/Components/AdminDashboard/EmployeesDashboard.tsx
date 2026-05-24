import { useState } from "react";
import useGetEmployees from "../../hooks/useGetEmployees";
import useCreateEmployee from "../../hooks/useCreateEmployee";
import useDeleteEmployee from "../../hooks/useDeleteEmployee";
import { RotatingLines } from "react-loader-spinner";


  

export const EmployeesDashboard = () => {

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [employeeId,setEmployeeId]=useState('');
  const { data } = useGetEmployees({ search, department });
  const mutation = useCreateEmployee();
  const deleteEmployee = useDeleteEmployee();
  const [createModel, setCreateModel] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedEmployeeName, setSelectedEmployeeName] = useState("");
  const loading = !data;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    bio: "",
    department: "",
    dateOfJoining: "",
    position: "",
    salary: 0,
    allowances: "",
    deductions: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  function createEmpoyee() {
    mutation.mutate(formData);
    setCreateModel(false);
  }

  const getInitials = (name) => {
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

        <button
          className="bg-blue-700 h-10 w-32 text-sm font-bold text-white cursor-pointer rounded"
          onClick={() => setCreateModel(true)}
        >
          + Add Employee
        </button>
      </div>

        {/* SEARCH */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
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
      </div>

      {/* EMPLOYEES */}
      {loading ? (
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
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-7">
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
                className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-5 flex flex-col items-center gap-5"
              >
                {/* Top Gradient */}
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500"></div>

                {/* Avatar */}
                <div className="relative mt-10">
                  <div className="h-32 w-32 rounded-full bg-white shadow-xl border-4 border-white flex items-center justify-center text-4xl font-bold text-blue-700 group-hover:scale-105 transition-transform duration-300">
                    {getInitials(`${employee.firstName} ${employee.lastName}`)}
                  </div>

                  {/* Online Dot */}
                  <span className="absolute bottom-2 right-2 h-5 w-5 rounded-full bg-green-500 border-2 border-white"></span>
                </div>

                {/* Employee Info */}
                <div className="flex flex-col items-center text-center z-10">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {employee.firstName} {employee.lastName}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {employee.department}
                  </p>

                  <div className="mt-3 px-4 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                    Employee
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 w-full mt-2">
                  <button className="flex-1 py-2 rounded-xl border border-gray-300 bg-gray-50 hover:bg-gray-100 text-sm font-medium transition cursor-pointer">
                    Edit
                  </button>

                  <button
                    className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition cursor-pointer shadow-md"
                    onClick={() => {
                      setSelectedEmployeeName(
                        `${employee.firstName} ${employee.lastName}`
                      );
                      setEmployeeId(employee._id);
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
      )}

      {/* MODAL */}
      {createModel && (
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
                  required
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
      )}

      {/* DELETE MODAL (design only) */}
      {deleteModal && (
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
                    onClick={() =>
                      deleteEmployee.mutate(employeeId, {
                        onSuccess: () => {
                          setDeleteModal(false);
                        },
                      })
                    }
                type="button"
                className="px-4 py-2 rounded bg-red-600 text-white text-sm font-medium cursor-pointer hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

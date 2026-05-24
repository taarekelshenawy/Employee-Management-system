
import { useState } from "react";
import useGetPaylsips from "../../hooks/useGetPaylsips";
import useGetEmployees from "../../hooks/useGetEmployees";
import useCreatePayslip from "../../hooks/useCreatePayslip";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];


export default function PayslipsAdmin() {
  const { data, isLoading, error } = useGetPaylsips();
  const { data: employees } = useGetEmployees({ search: "", department: "" });
  const mutation = useCreatePayslip();
  const [openModal, setOpenModal] = useState(false);
  console.log(data)

  const [formData, setFormData] = useState({
    employee: "",
    month: "",
    year: String(new Date().getFullYear()),
    basicSalary: "",
    allowances: "0",
    deductions: "0",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  function createPayslip() {
    const basicSalary = Number(formData.basicSalary);
    const allowances = Number(formData.allowances) || 0;
    const deductions = Number(formData.deductions) || 0;

    mutation.mutate({
      employee: formData.employee,
      month: Number(formData.month),
      year: Number(formData.year),
      basicSalary,
      allowances,
      deductions,
      netSalary: basicSalary + allowances - deductions,
    });

    setOpenModal(false);
    setFormData({
      employee: "",
      month: "",
      year: String(new Date().getFullYear()),
      basicSalary: "",
      allowances: "0",
      deductions: "0",
    });
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-bold text-lg">Pay Slips</h2>
          <p className="text-gray-500 text-sm">View employee pay slips by period</p>
        </div>
        <div>
          <button
            onClick={() => setOpenModal(true)}
            className="bg-blue-800 w-40 h-9 text-white font-bold cursor-pointer hover:scale-105 duration-300 rounded-2xl"
          >
            Add Payslips
          </button>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-lg">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-left">
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Employee
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Period
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Basic Salary
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Net Salary
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    Loading pay slips...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-red-600"
                  >
                    Failed to load pay slips
                  </td>
                </tr>
              ) : data?.length ? (
                data.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-gray-700">
                  {item.employee?.firstName ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {`${months[item.month - 1]} ${item.year}`}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {item.basicSalary}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {item.netSalary}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-700">
                      <button className="text-blue-600 hover:underline text-sm">
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No pay slips yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {openModal && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createPayslip();
          }}
          className="fixed inset-0 bg-black/40 flex justify-center items-start z-50 p-5 overflow-y-auto"
          onClick={() => setOpenModal(false)}
        >
          <div
            className="bg-white md:max-w-[90%] sm:max-w-[80%] p-5 rounded"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className="font-bold text-xl mb-4">Add Payslip</h1>

            <div className="flex flex-col gap-4 border p-2 border-gray-200">
              <p className="font-bold">Employee & period</p>

              <div className="grid grid-cols-2 gap-4">
                <select
                  name="employee"
                  value={formData.employee}
                  onChange={handleChange}
                  className="h-10 px-3 border rounded col-span-2"
                  required
                >
                  <option value="">Select employee</option>
                  {employees?.map((emp) => (
                    <option key={emp?._id} value={emp?._id}>
                      {emp?.firstName} {emp?.lastName}
                    </option>
                  ))}
                </select>

                <select
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  className="h-10 px-3 border rounded"
                  required
                >
                  <option value="">Month</option>
                  {months.map((name, index) => (
                    <option key={name} value={index + 1}>
                      {name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="Year"
                  min={1900}
                  className="h-10 px-3 border rounded"
                  required
                />
              </div>

              <p className="font-bold">Salary details</p>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  name="basicSalary"
                  value={formData.basicSalary}
                  onChange={handleChange}
                  placeholder="Basic salary"
                  min={0}
                  className="h-10 px-3 border rounded"
                  required
                />

                <input
                  type="number"
                  name="allowances"
                  value={formData.allowances}
                  onChange={handleChange}
                  placeholder="Allowances"
                  min={0}
                  className="h-10 px-3 border rounded"
                />

                <input
                  type="number"
                  name="deductions"
                  value={formData.deductions}
                  onChange={handleChange}
                  placeholder="Deductions"
                  min={0}
                  className="h-10 px-3 border rounded"
                />

                <input
                  type="number"
                  readOnly
                  value={
                    Number(formData.basicSalary || 0) +
                    Number(formData.allowances || 0) -
                    Number(formData.deductions || 0)
                  }
                  placeholder="Net salary (calculated)"
                  className="h-10 px-3 border rounded bg-gray-50"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-700 text-white px-5 py-2 rounded"
                >
                  Add Payslip
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </>
  );
}

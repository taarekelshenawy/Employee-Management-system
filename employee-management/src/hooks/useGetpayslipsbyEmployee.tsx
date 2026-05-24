import api from "../api/axios-global";
import { useQuery } from "@tanstack/react-query";

export type PayslipEmployee = {
  _id: string;
  firstName: string;
  lastName: string;
  email?: string;
};

export type Payslip = {
  _id: string;
  employee: PayslipEmployee | string;
  basicSalary: number;
  month: number;
  netSalary: number;
  year: number;
  deductions: number;
  allowances: number;
};

const getEmployeeId = (employee: Payslip["employee"]) =>
  typeof employee === "string" ? employee : employee._id;

const getPayslipsByEmployee = async (
  employeeId?: string
): Promise<Payslip[]> => {
  const response = await api.get<{ data: Payslip[] }>("/payslips");
  const payslips = response.data.data ?? [];

  if (!employeeId) return payslips;

  return payslips.filter(
    (payslip) => getEmployeeId(payslip.employee) === employeeId
  );
};

export default function useGetpayslipsbyEmployee(employeeId?: string) {
  return useQuery({
    queryKey: ["payslips", "employee", employeeId ?? "self"],
    queryFn: () => getPayslipsByEmployee(employeeId),
  });
}

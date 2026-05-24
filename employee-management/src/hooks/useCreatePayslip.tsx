import api from "../api/axios-global";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type PayslipProps = {
  employee: string;
  month: number;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
};

const createPayslip = async (data: PayslipProps) => {
  const response = await api.post("/payslips", data);
  return response.data;
};

export default function useCreatePayslip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPayslip,
    onSuccess: () => {
      alert("Payslip created successfully");
      queryClient.invalidateQueries({ queryKey: ["payslips"] });
    },
    onError: (error) => {
      console.error("error:", error);
    },
  });
}

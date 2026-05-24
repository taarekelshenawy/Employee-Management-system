import api from "../api/axios-global";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";

type employeeProps = {
  firstName: string;
  lastName: string;
  phone: string;
  dateOfJoining: string;
  bio: string;
  department: string;
  position: string;
  salary: number;
  allowances: string;
  deductions: string;
  email: string;
  password: string;
};

const createEmployee = async (data: employeeProps) => {
    console.log(data)
  const response = await api.post("/employees",data);
  return response.data;
};

export default function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEmployee,

    onSuccess: () => {
      toast.success("Employee added successfully", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });

      // ✅ أهم سطر هنا
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },

    onError: (error) => {
      if(isAxiosError(error)){
        toast.error(error.response.data.message || error.message, {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "colored",
        });
      }
     
      console.error("error:", error);
    },
  });
}

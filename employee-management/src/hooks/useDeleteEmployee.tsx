import { useQueryClient, useMutation } from "@tanstack/react-query";
import api from "../api/axios-global";
import { toast } from "react-toastify";

const deleteEmployee = async (id: number | string) => {
  const response = await api.delete(`/employees/${id}`);
  return response.data;
};

export default function useDeleteEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number | string) => deleteEmployee(id),

    onSuccess: () => {
      toast.success("Employee deleted successfully", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });

      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },

    onError: (error) => {
            console.error("error:", error);
          },
  });
}



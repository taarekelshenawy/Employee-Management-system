import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios-global";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

const checkIn = async () => {
  const response = await api.post("/attendance/check-in");
  return response.data;
};

export default function useCheckIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkIn,

    onSuccess: () => {
      toast.success("Checked in successfully", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored",
      });

      queryClient.invalidateQueries({ queryKey: ["attendance"] });
    },

    onError: (error: AxiosError<any>) => {
      toast.error(
        error.response?.data?.message || "Something went wrong",
        {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        }
      );

      console.error(error);
    },
  });
}




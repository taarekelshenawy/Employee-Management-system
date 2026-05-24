import api from "../api/axios-global";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type CreateLeaveProps = {
  leaveType: string;
  fromDate: string;
  toDate: string;
  reason: string;
};

const createLeave = async (data: CreateLeaveProps) => {
  
  const response = await api.post("/leaves", data);
  return response.data;
};

export default function useCreateLeave() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLeave,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leaves"] });
    },
    onError: (error: unknown) => {
      const message =
        (error as { response?: { data?: { err?: { message?: string } } } })
          ?.response?.data?.err?.message ?? "Failed to submit leave request";
      alert(message);
      console.error("error:", error);
    },
  });
}

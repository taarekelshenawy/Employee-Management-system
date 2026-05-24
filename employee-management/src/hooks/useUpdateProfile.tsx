import api from "../api/axios-global";
import { useMutation } from "@tanstack/react-query";


const updateProfile = async (data) => {
  const response = await api.put("/profile",data);
  return response.data;
};

export default function useUpdateProfile() {
//   const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      alert("success");

      // ✅ أهم سطر هنا
    //   queryClient.invalidateQueries({
    //     queryKey: ["employees"],
    //   });
    },

    onError: (error) => {
      console.error("error:", error);
    },
  });
}



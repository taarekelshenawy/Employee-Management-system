

import { useQuery } from "@tanstack/react-query";
import api from "../api/axios-global";

const getPaylsips = async () => {
  const response = await api.get("/payslips");
  return response.data.data;
};

export default function useGetPaylsips() {
  return useQuery({
    queryKey: ["payslips"],
    queryFn: getPaylsips,
  });
}

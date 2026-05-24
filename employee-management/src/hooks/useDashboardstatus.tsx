// hooks/useDashboardStats.js
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios-global";



 const getDashboardStats = async () => {
    const { data } = await api.get("/dashboard");
    return data.data;
  };

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
    staleTime: 1000 * 60 * 5, // 5 minutes (مهم جداً للأداء)
    retry: 1,
  });
};
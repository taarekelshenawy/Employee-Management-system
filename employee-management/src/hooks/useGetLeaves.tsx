import api from "../api/axios-global";
import { useQuery } from "@tanstack/react-query";

const getLeaves =async()=>{
    const response = await api.get("/leaves");
    return response.data.data;
}

export default function useGetLeaves() {
    return useQuery({
        queryKey: ["leaves"],
        queryFn: getLeaves,
        retry: false,
      });
}

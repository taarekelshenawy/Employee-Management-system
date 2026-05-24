import api from "../api/axios-global";
import { useQueryClient } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";

const updatedStatus =async({id,value}:{id:string,value:string})=>{
    console.log(id,value)
    const response =await api.patch(`/leaves/${id}`,{status:value});
    return response.data;

}



export default function useUpdatedLeaveStatus() {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn:updatedStatus,
      onSuccess: () => {
        alert("Leave Status created successfully");
        queryClient.invalidateQueries({ queryKey: ["leaves"] });
      },
      onError: (error) => {
        console.error("error:", error);
      },
    });
}

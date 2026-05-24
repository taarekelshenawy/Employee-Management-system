import { useQuery } from "@tanstack/react-query";
import api from "../api/axios-global";


const getEmployees = async (filters:{search:string,department:string}) => {
  const {search,department}=filters;
  if(search){
    const response = await api.get(`/employees?search=${search}`);
    return response.data.data;
  }else if(department){
    const response = await api.get(`/employees?department=${department}`);
    return response.data.data;

  }else{
    const response = await api.get(`/employees`);
    return response.data.data;

  }

};

export default function useGetEmployees(filters:{search:string,department:string}) {
 
  return useQuery({
    queryKey: ["employees",filters],
    queryFn: ()=>getEmployees(filters),
  });
}
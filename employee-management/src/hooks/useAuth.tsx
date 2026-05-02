import axios from "axios";
import { useMutation } from "@tanstack/react-query";

type LoginData = {
  email: string;
  password: string;
};

const login = async (data: LoginData) => {
    console.log(data)
  const result = await axios.post(
    "http://localhost:3000/api/auth/login",
    data
  );
  console.log(result.data.token)
  
  return result.data.token;
};

export default function useAuth() {
  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {
        alert('success')
      console.log("Login success:", data);
    },

    onError: (error) => {
      console.error("Login error:", error);
    },
  });
}
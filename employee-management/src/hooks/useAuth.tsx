import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";
import  { AuthContext } from "../Context/AuthContext";



type LoginData = {
  email: string;
  password: string;
};

const login = async (data: LoginData) => {
  const result = await axios.post(
    "http://localhost:3000/api/auth/login",
    data
  );
  localStorage.setItem('token',result.data.token);
  return result.data.token;
};

export default function useAuth() {

  const {setToken}=useContext(AuthContext);

  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {
        alert('success')
        setToken(data)
    },

    onError: (error) => {
      console.error("Login error:", error);
    },
  });
}
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";
import  { AuthContext } from "../Context/AuthContext";
import { useParams } from "react-router-dom";
import {  toast } from 'react-toastify';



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
  localStorage.setItem('role',result.data.user.role);
  return result.data;
};

export default function useAuth() {

  const {setToken,setRole}=useContext(AuthContext);

  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {
     
      setToken(data.token)
      setRole(data.user.role)
       
    },

    onError: (error) => {
      console.error("Login error:", error);
    },
  });
}
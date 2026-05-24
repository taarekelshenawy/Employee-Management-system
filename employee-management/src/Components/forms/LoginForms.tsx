import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import {  toast } from 'react-toastify';
import { TailSpin } from "react-loader-spinner";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import UserSchema from "../../utils/FormValidation";



type Inputs = {
  email: string
  password: string
}



export default function LoginForms() {
  const { portal } = useParams();
  const navigate =useNavigate()
  const mutation=useAuth();
  const [loading,setLoading]=useState(false);



  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>( {resolver: zodResolver(UserSchema)})
  const onSubmit: SubmitHandler<Inputs> = (data) =>{

    setLoading(true);
    mutation.mutate(data, {
      onSuccess: (result) => {
        const role = result.user.role;
        if (portal === "admin" && role !== "admin") {
          toast.error("You are not authorized to access admin portal");
          return;
        }
        if (portal === "employee" && role !== "employee") {
          toast.error("You are not authorized to access employee portal");
          setLoading(false)
          return;
        }
    
        // نجاح
        toast.success("Login successful");
    
        if (role === "admin") {
          navigate("/Dashboard");
        } else {
          navigate("/Dashboard");
        }
        setLoading(false)
      },
    
      onError: (error) => {
        toast.error("Invalid email or password");
        console.log(error);
        setLoading(false)
      }
    });

  }

  return (
    <div className="rounded-lg  bg-white p-4 shadow-sm">
        <Link
          to="/login"
          className="mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 hover:text-blue-700"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Portal</span>
        </Link>
        {
            portal === 'employee' ? 
            // employee portal
            <>
                <h1 className="text-2xl font-semibold  capitalize">
                Employee Portal
                </h1>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 mt-10 ">
                {/* register your input into the hook by invoking the "register" function */}
                <label htmlFor="email" className="font-bold">Email address</label>
                <input id="email"  {...register("email")} className="border h-10 p-2" />
                {errors.email && <span className="text-red-600">{errors.email.message}</span>}

                {/* include validation with required or other standard HTML validation rules */}
                <label htmlFor="password" className="font-bold">Password</label>
                <input id="password" type="password" {...register("password", { required: true })}  className="border h-10 p-2"  />
                {/* errors will return when field validation fails  */}
                {errors.password && <span className="text-red-600">{errors.password.message}</span>}

                <button type="submit"   className="bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center">
                  {loading ?     <TailSpin
                  height="20"
                  width="20"
                  color="#fff"
                  ariaLabel="loading"
                /> : 'submit'} 
                </button>
                </form>
            </>
            :
            // admin portal
            <>
               <h1 className="text-2xl font-semibold capitalize">
               Admin Portal
                </h1>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 mt-10">
                {/* register your input into the hook by invoking the "register" function */}
                <label htmlFor="email" className="font-bold">Email address</label>
                <input id="email"  {...register("email")} className="border h-10 p-2" />
                {errors.email && <span className="text-red-600">{errors.email.message}</span>}

                {/* include validation with required or other standard HTML validation rules */}
                <label htmlFor="password" className="font-bold">Password</label>
                <input id="password" type="password" {...register("password", { required: true })}  className="border h-10 p-2"  />
                {/* errors will return when field validation fails  */}
                {errors.password && <span className="text-red-600">{errors.password.message}</span>}

                <input type="submit" className="border bg-blue-700 text-white h-10
                font-bold rounded-3xl cursor-pointer"/>
                </form>
            </>

        
        }
       
    </div>
  )
}

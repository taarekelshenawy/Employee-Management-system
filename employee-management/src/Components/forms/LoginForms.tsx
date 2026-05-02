import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

type Inputs = {
  email: string
  password: string
}

export default function LoginForms() {
  const { portal } = useParams();
  const navigate =useNavigate()
  const mutation=useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()
  const onSubmit: SubmitHandler<Inputs> = (data) =>{
    mutation.mutate(data, {
      onSuccess: () => {
        navigate('/Dashboard');
      },
      onError: (error) => {
        console.log(error);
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
                <input id="email" defaultValue="test" {...register("email")} className="border h-10 p-2" />

                {/* include validation with required or other standard HTML validation rules */}
                <label htmlFor="password" className="font-bold">Password</label>
                <input id="password" {...register("password", { required: true })}  className="border h-10 p-2"  />
                {/* errors will return when field validation fails  */}
                {errors.password && <span>This field is required</span>}

                <input type="submit" className="border bg-blue-700 text-white h-10
                font-bold rounded-3xl cursor-pointer"/>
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
                <input id="email" defaultValue="test" {...register("email")} className="border h-10 p-2" />

                {/* include validation with required or other standard HTML validation rules */}
                <label htmlFor="password" className="font-bold">Password</label>
                <input id="password" {...register("password", { required: true })}  className="border h-10 p-2"  />
                {/* errors will return when field validation fails  */}
                {errors.password && <span>This field is required</span>}

                <input type="submit" className="border bg-blue-700 text-white h-10
                font-bold rounded-3xl cursor-pointer"/>
                </form>
            </>

        
        }
       
    </div>
  )
}

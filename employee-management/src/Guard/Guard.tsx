import { useContext, useEffect } from "react"
import { AuthContext } from "../Context/AuthContext"
import { useNavigate } from "react-router-dom";


export default function Guard({children}) {
    const {token}=useContext(AuthContext);
    const navigate =useNavigate();
    useEffect(()=>{
        if(!token){
            navigate("/login")
           }
    })
 
    if(!token) return;

  return (
    <div>{children}</div>
  )
}

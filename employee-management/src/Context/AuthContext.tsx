import { createContext, useState } from 'react';


type authProps={
    token:string,
    setToken:(token:string)=>void,
    role:string,
    setRole:(role:string)=>void
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext =createContext<authProps>({token:'',setToken:()=>{},role:'',setRole:()=>{}});

function AuthProvider({children}) {
    const [token,setToken]=useState(localStorage.getItem('token')||'');
    const [role,setRole]=useState(localStorage.getItem('role')||'');



const contextValue ={token,setToken,setRole,role}
  return (
    // Step 2: Wrap components with the Provider
    <AuthContext.Provider value={contextValue}>
     {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
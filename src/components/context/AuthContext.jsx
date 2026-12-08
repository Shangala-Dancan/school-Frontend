import { jwtDecode } from "jwt-decode";
import { createContext, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export const AuthContext =createContext();

export const AuthProvider=({children})=>{
    const navigate=useNavigate();

    const [token,setToken]=useState(
        ()=>localStorage.getItem("access_token")||""
    );

    const [user,setUser]=useState(()=>{
        try {
            const stored=localStorage.getItem("user");
            return stored? JSON.parse(stored):null;
            
        } catch (error) {
            return null;
        }
    });

    // logout

    const Logout=useCallback(()=>{
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");

        setToken("")
        setUser(null)

        navigate("/login")

    },[navigate]);

    // token expiry

    useEffect(()=>{
        if(!token) return;

        try {
            const decoded=jwtDecode(token);

            const isExpired=decoded.exp * 1000<Date.now();

            if(isExpired){
                Logout();
            }
            
        } catch (error) {
            Logout();
        }
    },[token,Logout])

    return (
        <AuthContext.Provider
        value={{
            token,
            setToken,
            user,
            setUser,
            Logout,
        }}>
            {children}
        </AuthContext.Provider>
    )
}
import { createContext } from "react";
import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();
const AppContextProvider=(props)=>{
     const [user,setUser]=useState(null)
     const [showLogin,setShowLogin]=useState(false)
     const [token,setToken]=useState(localStorage.getItem('token'))
     const [credit,setCredit]=useState(false)
     const navigate=useNavigate()

     const backendurl = import.meta.env.VITE_BACKEND_URL;
     const loadCreditsData=async()=>{
      try {
         const {data}=await axios.get(`${backendurl}/api/user/credits`,{headers:{token}})
         if(data.success){
            setCredit(data.credits)
            setUser(data.user)
         }
         
      } catch (error) {
         const message = error?.response?.data?.message ?? error?.message ?? 'Something went wrong';
  alert(message);
         
      }
     }
    const generateImage = async (prompt) => {
  try {
    const { data } = await axios.post(
      `${backendurl}/api/image/generate-image`,
      { prompt },
      { headers: { token } }
    );

    if (data.success) {
      loadCreditsData();
      return data.resultImage;
    } else {
      // handle known error from server
      if (data.creditBalance === 0 || data.message?.toLowerCase()?.includes("credit")) {
        alert('No credit balance');
        navigate('/buy');
      } else {
        alert(data.message || 'Image generation failed');
      }
      return null;
    }

  } catch (error) {
    // handle network or unexpected errors
    const message = error?.response?.data?.message ?? error?.message ?? 'Something went wrong';
    alert(message);

    // also redirect if server explicitly returns 0 credit in error
    if (error?.response?.data?.creditBalance === 0) {
      alert('No credit balance');
      navigate('/buy');
    }
    return null;
  }
};

     const logout=()=>{
      localStorage.removeItem('token')
      setToken(null)
      setUser(null)
      setShowLogin(true)
     }
     useEffect(()=>{
      if(token){
         loadCreditsData()
      }
     },[token])

     const value={
        user,setUser,showLogin,setShowLogin,backendurl,token,setToken,credit,setCredit,loadCreditsData,logout,generateImage
     }
     return (
        <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
     )

}
export default AppContextProvider
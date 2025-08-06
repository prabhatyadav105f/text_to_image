import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BuyCredit = () => {
    const {user,backendurl,loadCreditsData,token,setShowLogin}=useContext(AppContext)
    const navigate=useNavigate()

    const initPay=async(order)=>{
        

    }
    const payment=async(planId)=>{
        try {
            if(!user){
                setShowLogin(true)
                
            }
            const {data}=await axios.post(`${backendurl}/api/user/pay`,{planId},{headers:{token}})
            if(data.success){
                initPay(data.order)
              
            }

            
        } catch (error) {
            const message = error?.response?.data?.message ?? error?.message ?? 'Something went wrong';
            alert(message);
            
        }
        
    }

  return (
    <div className='min-h-[80vh] text-center pt-14 mb-10' >
        <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
        <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10'>Chosse the plan</h1>
        <div className='flex flex-wrap items-center justify-center gap-6 text-left'>
            {plans.map((item,index)=>(
                <div  className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500' key={index}>
                    <img  width={50} src={assets.logo_icon}/>
                    <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
                    <p className='text-sm'>
                        {item.desc}
                    </p>
                    <p className='mt-6'>
                        <span className='text-3xl font-medium'>  ${item.price} </span>
                        
                       / {item.credits} credits</p>
                    <button onClick={()=>payment(item.id)} className='border border-gray-400 px-10 py-2 rounded-full mt-6 bg-black text-white'>{user?'purchase':'Get Started'}</button>

                </div>
            ))}
        </div>


    </div>
  )
}

export default BuyCredit
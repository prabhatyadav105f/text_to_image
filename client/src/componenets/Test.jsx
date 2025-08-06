import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

const Test = () => {
  return (
    <div className='flex flex-col items-center justify-center my-20 py-12'>
        <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>customr Testimonials</h1>
        <p className='text-gray-500 mb-12'>What Our Users Are Saying</p>
        <div className='flex flex-wra[ gap-6 '>
         {testimonialsData.map((testinomial,index)=>(

            <div key={index}> 
            <div>
                <img src={testinomial.image} alt="" className='w-14  rounded-full' />
                <h2>{testinomial.name}</h2>
                <p>{testinomial.role}</p>
                <div className='flex mb-4'>
                    {Array(testinomial.stars).fill().map((item,index)=>(
                        <img  key={index} src={assets.rating_star} alt="" className='' />
                    ))}

                    </div>
                    <p>{testinomial.text}</p>
                 </div>

            </div>
         ))}
        </div>



    </div>
  )
}

export default Test
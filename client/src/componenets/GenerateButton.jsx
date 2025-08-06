import React from 'react';
import {assets} from '../assets/assets.js'; // ✅ Import your assets
import { useNavigate } from 'react-router-dom';


const GenerateButton = () => {
  const navigate=useNavigate()
  return (
    <div className='p-16 text-center'>
      <h1 className='text-2xl md:text-3xl lg:text-4xl font-semibold mt-4 text-neutral-800 py-6'>
        See the Magic. Try Now
      </h1>
      <button onClick={()=>{
        navigate('/result')
      }} className='inline-flex items-center gap-2 px-12 py-3 rounded-full bg-black text-white m-auto hover:scale-105 transition-all duration-500'>
        Generate Images
        <img src={assets.star_group} className='h-6' alt="Stars" />
      </button>
    </div>
  );
};

export default GenerateButton;

import React from 'react';
import { assets } from '../assets/assets.js';
import {motion} from 'framer-motion'

const Header = () => {
  return (
    <motion.div className="flex flex-col justify-center items-center py-8" initial={{opacity:0,y:100}} transition={{duration:1}} whileInView={{opacity:1,y:0}} viewport={{once:true}}> 
      <motion.div className="flex items-center gap-2 text-stone-500 inline-flex text-center px-6 py-1 rounded-full border border-neutral-500 "  initial={{opacity:0,y:-20}}  animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.2}}>
        <p className="text-lg font-semibold text-gray-800">
          Best text to image generator
        </p>
        <img
          src={assets.star_icon}
          alt="Star Icon"
          className="w-6 h-6"
        />
      </motion.div>
      <motion.h1 className='text-4xl max-w-[450px] sm:text-7xl sm:max:w[590px] mx-auto mt-10 text-center'>Turn text to <span className='text-green-600' initial={{opacity:0}}  animate={{opacity:1,y:0}} transition={{duration:2,delay:0.4}}>image</span>, in seconds.</motion.h1>
      <p className='text-center max-w-xl m-auto mt-5'>Unleash your creativity with AI.Turn your imagination into visual art in seconds - just type,and watch the magic happen</p>
      <button className='sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center justify-center gap-2 rounded-full'>Generate Image
        <img src={assets.star_group} className='h-6' alt="" />
      </button>

      <div className='flex flex-wrap items-center justify-center gap-3 mt-10'>
        {Array(6).fill("").map((item,index)=>(
            <img  className="rounded hover:scale-105 transistion-all duration-300 cursor-pointer max-sm:w-10"  
              src={index%2===0?assets.sample_img_1:assets.sample_img_2} 
              alt="" key={index} width={70} />
        ))}
      </div>
      <p className='mt-2 text-neutral-20'>Generated images from imagify</p>
    </motion.div>
  );
};

export default Header;

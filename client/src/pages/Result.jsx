import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';
const Result = () => {
  const [image, setImage] = useState(assets.sample_img_1);
  const [isImageLoaded, setIsImageLoaded] = useState(true);
  const [loadingImage, setLoadingImage] = useState(false);
const [input,setInput]=useState('')
const {generateImage}=useContext(AppContext)
const onSubmitHANDLER=async(e)=>{
  e.preventDefault()
  setLoadingImage(true)
  if(input){
    const img=await generateImage(input)
   if(img){
    setIsImageLoaded(true)
    setImage(img)
   }
  }
  setLoadingImage(false)



}
  return (
    <form  onSubmit={onSubmitHANDLER} className='flex flex-col min-h-[90vh] justify-center items-center'>
      <div>
        <div className='relative'>
          <img className='max-w-sm rounded' src={image} alt="Generated Image" />
          <span
            className={`absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-[10s] ${
              loadingImage ? 'w-full' : 'w-0'
            }`}
          ></span>
        </div>
        <p className={loadingImage ? '' : 'hidden'}>Loading.....</p>
      </div>

      {!isImageLoaded && (
        <div className='flex w-full max-w-xl bg-neutral-500 text-white rounded-full mt-10 text-sm p-0.5'>
          <input
          onChange={(e)=>setInput(e.target.value)}
          value={input}
            type='text'
            placeholder='Enter prompt'
            className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder:text-white'
          />
          <button
            type='submit'
            className='bg-black text-white px-4 py-2 rounded-full'
          >
            Generate
          </button>
        </div>
      )}

      {isImageLoaded && (
        <div className='flex flex-wrap gap-2 justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
          <p
            onClick={() => setIsImageLoaded(false)}
            className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer'
          >
            Generate another
          </p>
          <a
            href={image}
            download={true}
            className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer text-white'
          >
            Download
          </a>
        </div>
      )}
    </form>
  );
};

export default Result;

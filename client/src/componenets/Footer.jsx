import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20 px-4 flex-wrap'>
      <img src={assets.logo} alt="App Logo" width={150} />

      <p className='flex-1 border border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>
        © 2025 All rights reserved
      </p>

      <div className='flex gap-2.5'>
        <img src={assets.facebook_icon} alt="Facebook" width={35} />
        <img src={assets.twitter_icon} alt="Twitter" width={35} />
        <img src={assets.instagram_icon} alt="Instagram" width={35} />
      </div>
    </div>
  );
};

export default Footer;

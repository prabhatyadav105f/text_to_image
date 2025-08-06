import React from 'react';

import Home from './pages/Home';
import Result from './pages/Result';
import BuyCredit from './pages/BuyCredit';
import { Routes, Route } from 'react-router-dom';
import Navbar from './componenets/Navbar';
import Footer from './componenets/Footer';
import Login from './componenets/login';
import { useContext } from 'react';
import { AppContext } from './context/AppContext';

const App = () => {
  const { showLogin } = useContext(AppContext); // ✅ Corrected here

  return (
    <div className='px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen bg-gradient-to-b from-teal-50 to-orange-50'>
      <Navbar />
      {showLogin && <Login />} {/* ✅ also use self-closing tag if there's no content */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/result' element={<Result />} />
        <Route path='/buy' element={<BuyCredit />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;

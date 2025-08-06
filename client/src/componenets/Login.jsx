import React, { useEffect, useState, useContext } from 'react';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';
import axios from 'axios';

const Login = () => {
  const { setShowLogin, backendurl, setToken, setUser } = useContext(AppContext);

  const [state, setState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      if (state === 'Login') {
        const { data } = await axios.post(`${backendurl}/api/user/login`, { email, password });
        if (data.success) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem('token', data.token);
          setShowLogin(false);
        } else {
          alert(data.message || 'Invalid credentials');
        }
      } else {
        const { data } = await axios.post(`${backendurl}/api/user/register`, { name, email, password });
        if (data.success) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem('token', data.token);
          setShowLogin(false);
        } else {
          alert(data.message || 'Registration failed');
        }
      }
    } catch (error) {
      const message = error?.response?.data?.message ?? error?.message ?? 'Something went wrong';
  alert(message);
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="absolute top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <form
        onSubmit={onSubmitHandler}
        className="relative bg-white p-10 rounded-xl text-slate-500 w-full max-w-sm shadow-lg"
      >
        <h1 className="text-3xl font-semibold text-neutral-700 mb-2">{state}</h1>
        <p className="text-sm mb-5">Welcome back! Please sign in to continue.</p>

        {state !== 'Login' && (
          <div className="border px-6 py-2 flex items-center rounded-full mb-4">
            <img src={assets.user_icon} alt="User Icon" className="w-5 h-5 mr-2" />
            <input
              onChange={(e) => setName(e.target.value)}
              className="outline-none text-sm flex-1 bg-transparent"
              type="text"
              placeholder="Full Name"
              required
            />
          </div>
        )}

        <div className="border px-6 py-2 flex items-center rounded-full mb-4">
          <img src={assets.email_icon} alt="Email Icon" className="w-5 h-5 mr-2" />
          <input
            onChange={(e) => setEmail(e.target.value)}
            className="outline-none text-sm flex-1 bg-transparent"
            type="email"
            placeholder="Email"
            required
          />
        </div>

        <div className="border px-6 py-2 flex items-center rounded-full mb-4">
          <img src={assets.lock_icon} alt="Lock Icon" className="w-5 h-5 mr-2" />
          <input
            onChange={(e) => setPassword(e.target.value)}
            className="outline-none text-sm flex-1 bg-transparent"
            type="password"
            placeholder="Password"
            required
          />
        </div>

        <p className="text-sm text-blue-600 cursor-pointer my-4">Forgot password?</p>

        <button className="bg-blue-600 w-full text-white py-2 rounded-full">
          {state === 'Login' ? 'Login' : 'Create account'}
        </button>

        {state === 'Login' ? (
          <p className="mt-4 text-sm">
            Don't have an account?{' '}
            <span onClick={() => setState('Signup')} className="text-blue-600 cursor-pointer">
              Sign up
            </span>
          </p>
        ) : (
          <p className="mt-4 text-sm">
            Already have an account?{' '}
            <span onClick={() => setState('Login')} className="text-blue-600 cursor-pointer">
              Login
            </span>
          </p>
        )}

        <img
          onClick={() => setShowLogin(false)}
          src={assets.cross_icon}
          className="absolute top-5 right-5 cursor-pointer"
          alt="Close"
        />
      </form>
    </div>
  );
};

export default Login;

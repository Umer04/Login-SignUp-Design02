import React from 'react';
import { useNavigate } from 'react-router-dom'
import { FaGoogle, FaFacebook, FaLinkedin } from 'react-icons/fa';

const Register = () => {
      const navigate = useNavigate()

  return (
    <div className='flex items-center justify-center min-h-screen bg-gradient-to-t from-gray-400 to-gray-100 '>
      <div className='md:flex w-11/12 md:w-2/3 max-w-4xl rounded-2xl overflow-hidden shadow-lg'>
        {/* Left Side */}
        <div className='md:w-1/2 bg-white p-12 flex flex-col items-center justify-center'>
          <h1 className='text-2xl font-bold'>Sign Up</h1>
  <div className="flex space-x-4 my-4">
      <button className="text-red-500 hover:text-red-700 text-2xl">
        <FaGoogle />
      </button>
      <button className="text-blue-600 hover:text-blue-800 text-2xl">
        <FaFacebook />
      </button>
      <button className="text-blue-500 hover:text-blue-700 text-2xl">
        <FaLinkedin />
      </button>
    </div>
    <form>
       <div className="mb-4">
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Sign In
          </button>
        </form>
        </div>

        {/* Right Side */}
        <div className='md:w-1/2 bg-gradient-to-t from-blue-700 to-blue-300 p-4 md:p-12 text-white flex flex-col items-center justify-center'>
          <h2 className='md:text-4xl font-semibold mb-4 text-center'>Already Registered!</h2>
          <p className=' hidden md:block  mb-6 text md:text-sm text-center'>If you are already registered, click below!</p>
          <button   onClick={() => navigate('/')} className='bg-white text-blue-700 px-4 py-1 md:py-2 rounded hover:bg-blue-100'>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;

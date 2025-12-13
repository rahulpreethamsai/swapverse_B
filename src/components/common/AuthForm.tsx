import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import API from '../../services/api';
import { AxiosError } from 'axios';

const getErrorMessage = (err: AxiosError | any): string => {
    const responseData = err.response?.data;

    if (!responseData) {
        return 'Network Error: Could not reach the server.';
    }

    if (typeof responseData === 'string') {
        return responseData;
    } 
    
    if (responseData.message && typeof responseData.message === 'string') {
        return responseData.message;
    } 
    
    if (typeof responseData === 'object' && responseData !== null) {
       
        const errorDetails = Object.keys(responseData)
            .map(key => `${key}: ${responseData[key]}`)
            .join(' | ');
        
        return errorDetails || 'An unexpected validation error occurred.';
    }

    return 'An unknown error occurred.';
};

const AuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    passwordHash: '' 
  });

  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const endpoint = isSignUp ? '/auth/register' : '/auth/login';

    try {
      const dataToSend = isSignUp 
        ? formData 
        : { email: formData.email, passwordHash: formData.passwordHash }; 
        
      const { data } = await API.post(endpoint, dataToSend);
     
      if (data && data.token) {
       
        login(data); 
        navigate('/');
      } else {
       
        alert('Registration successful! Please log in.');
        setIsSignUp(false);
      }
    } catch (err) {
      
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center">
      <div className="relative z-10 w-full max-w-md p-8 space-y-6 bg-black/50 backdrop-blur-md border border-white/30 rounded-xl">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold">Welcome</h2>
          <p className="text-gray-400">{isSignUp ? 'Create an account' : 'Sign in'}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 bg-black/20 p-1 rounded-lg">
          <button onClick={() => setIsSignUp(false)} className={`py-2 rounded-md ${!isSignUp ? 'bg-white text-black' : 'bg-transparent text-white'}`}>Sign In</button>
          <button onClick={() => setIsSignUp(true)} className={`py-2 rounded-md ${isSignUp ? 'bg-white text-black' : 'bg-transparent text-white'}`}>Sign Up</button>
        </div>
        
        
        {error && <p className="text-red-500 text-center">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {isSignUp && (
            <>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
                <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/5 border border-gray-600 rounded-md text-white" />
              </div>
              
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Phone</label>
                <input id="phone" name="phone" type="text" required value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/5 border border-gray-600 rounded-md text-white" />
              </div>
            </>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
            <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/5 border border-gray-600 rounded-md text-white" />
          </div>
          <div>
            <label htmlFor="passwordHash" className="block text-sm font-medium text-gray-300">Password</label>
            
            <input id="passwordHash" name="passwordHash" type="password" required value={formData.passwordHash} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/5 border border-gray-600 rounded-md text-white" />
          </div>
          <button type="submit" className="w-full py-3 px-4 rounded-md font-bold text-black bg-white hover:bg-gray-200">
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;
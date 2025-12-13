import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios"; 

interface UserData {
  _id: string;
  name: string;
  email: string;
  token: string;
  role: "admin" | "user";
  kycStatus: "pending" | "verified" | "rejected";
  trust: { score: number; totalRaters: number; incidents: number };
  badges: string[];
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  location: string;
}

interface LoginData {
  email: string;
  passwordHash: string;
}

const getErrorMessage = (err: AxiosError | any): string => {
    const responseData = err.response?.data;
    let errorMessage = 'Failed to connect to the server or an unknown error occurred.';

    if (!responseData) {
        return 'Network Error: Could not reach the server.';
    }

    if (typeof responseData === 'string') {
        errorMessage = responseData;
    } else if (responseData && typeof responseData === 'object' && responseData.message) {
        errorMessage = responseData.message;
    } else if (typeof responseData === 'object' && responseData !== null) {
        const errorDetails = Object.values(responseData)
            .filter(value => typeof value === 'string' && value.length > 0)
            .join(', ');
        errorMessage = errorDetails || 'An unexpected validation error occurred.';
    }
    return errorMessage;
};


function AuthForm() {
  const [isUser, setIsUser] = useState(false);
  

  const [registerData, setRegisterData] = useState<RegisterData>({
    name: '', email: '', phone: '', passwordHash: '', location: ''
  });

  const [loginData, setLoginData] = useState<LoginData>({
    email: '', passwordHash: ''
  });
  
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegisterInput = (e: ChangeEvent<HTMLInputElement>) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLoginInput = (e: ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    try {
      await API.post('/auth/register', registerData);
      alert('Success! Please log in.');
      setRegisterData({ name: '', email: '', phone: '', passwordHash: '', location: '' });
      setIsUser(false); 
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleLoginSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await API.post<UserData>('/auth/login', loginData);
      login(data);
      navigate('/');

    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleSubmit = isUser ? handleRegisterSubmit : handleLoginSubmit;

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#2a2a2a] to-[#1c1c1c] to-black">
      <form
        className="flex flex-col md:flex-row justify-center items-center gap-12 p-10"
        onSubmit={handleSubmit}
      >
        <div className="w-80 h-80 md:w-96 md:h-96 bg-[#1F1F1F] rounded-full flex flex-col justify-center items-center text-center shadow-2xl p-6 hover:scale-105 transition-all duration-300">
          <div className="flex flex-col items-center gap-4">
            <img
              src="https://www.shutterstock.com/shutterstock/videos/1078496810/thumb/1.jpg?ip=x480"
              alt="logo"
              className="rounded-full w-20 h-20 border-4 border-white"
            />
            <p className="font-extrabold text-white text-3xl tracking-wide">SwapVerse</p>
          </div>
          <p className="text-white text-sm mt-6 leading-relaxed font-mono">
            Swap It - Use It - Maintain It - Return It
            <br />
            <span className="font-bold text-2xl text-black">&</span>
            <br />
            Build Trust - Gain Score - Raise Dispute
          </p>
        </div>

        <div className="w-80 h-80 md:w-96 md:h-96 bg-[#1F1F1F] rounded-full flex flex-col justify-center items-center shadow-2xl p-6 hover:scale-105 transition-all duration-300">
          <p className="text-white font-bold text-lg mb-4">
            {isUser ? "SIGN UP" : "SIGN IN"}
          </p>

          {isUser ? (
            <div className="flex flex-col justify-evenly items-center w-60 gap-2">
              <input name="name" value={registerData.name} onChange={handleRegisterInput} placeholder="Name" required className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60"/>
              <input name="email" type="email" value={registerData.email} onChange={handleRegisterInput} placeholder="Email" required className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
              <input name="phone" value={registerData.phone} onChange={handleRegisterInput} placeholder="Phone" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
              <input name="passwordHash" type="password" value={registerData.passwordHash} onChange={handleRegisterInput} placeholder="Password" required className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
              <input name="location" value={registerData.location} onChange={handleRegisterInput} placeholder="Location" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
              <button type="submit" className="bg-black text-white font-bold px-4 py-2 rounded-md mt-2 hover:bg-white hover:text-black transition-all duration-200 cursor-pointer">
                Register
              </button>
              <p onClick={() => setIsUser(false)} className="text-sm text-white mt-2 cursor-pointer hover:underline">
                Already have an account? Sign In
              </p>
            </div>
          ) : (
            <div className="flex flex-col justify-evenly items-center w-60 gap-2">
              <input name="email" type="email" value={loginData.email} onChange={handleLoginInput} placeholder="Email" required className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
              <input name="passwordHash" type="password" value={loginData.passwordHash} onChange={handleLoginInput} placeholder="Password" required className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
              <button type="submit" className="bg-black text-white font-bold px-4 py-2 rounded-md mt-2 hover:bg-white hover:text-black transition-all duration-200 cursor-pointer">
                Login
              </button>
              <p onClick={() => setIsUser(true)} className="text-sm text-white mt-2 cursor-pointer hover:underline">
                Don’t have an account? Sign Up
              </p>
            </div>
          )}
          {error && <p className="text-red-500 mt-2 text-sm max-w-xs text-center">{error}</p>}
        </div>
      </form>
    </div>
  );
}

export default AuthForm;
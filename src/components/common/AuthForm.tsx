import type { FormEvent } from "react";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from 'formik';
import type { FormikHelpers } from 'formik';
import * as Yup from 'yup';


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

const SignUpSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name is too short!')
    .max(50, 'Name is too long!')
    .matches(/^[A-Za-z]+$/, 'Name can only contain letters (A-Z, a-z)')
    .required('Name is required'),
    
  email: Yup.string().email('Invalid email address').required('Email is required'),
  
  phone: Yup.string()
    .matches(/^\d{10}$/, 'Phone number must be exactly 10 digits')
    .required('Phone number is required'),
    
  passwordHash: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
    
  location: Yup.string().optional(),
});

const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email address').required('Email is required'),
    passwordHash: Yup.string().required('Password is required'),
});

function AuthForm() {
  const [isUser, setIsUser] = useState(false); 
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegisterSubmit = async (
    values: RegisterData,
    { setSubmitting }: FormikHelpers<RegisterData>
  ) => {
    setError('');
    try {
      
      await API.post('/auth/register', values);
      alert('Registration successful! Please log in now.');
      setIsUser(false); 
    } catch (err: any) {
      const message = err.response?.data?.message || 'Registration failed.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  
  const [loginData, setLoginData] = useState<LoginData>({
    email: '', passwordHash: ''
  });

  const handleLoginInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };
  
  const handleLoginSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
  
    try {
        await LoginSchema.validate(loginData, { abortEarly: false });
        
        const { data } = await API.post('/auth/login', loginData);
        
        localStorage.setItem('token', data.token);
        API.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        
        const { data: meData } = await API.get('/auth/me');
        
        login(meData.user);
        navigate('/');

    } catch (err: any) {
      
        if (err.name === 'ValidationError') {
            setError('Please enter a valid email and password.');
            return;
        }

        const message = err.response?.data?.message || 'Login failed.';
        setError(message);
    }
  };

 
  const initialRegisterValues: RegisterData = {
    name: '', email: '', phone: '', passwordHash: '', location: ''
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#2a2a2a] to-[#1c1c1c] to-black">
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 p-10">
        
      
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
            Swap It – Use It – Maintain It – Return It
            <br />
            <span className="font-bold text-2xl text-black">&</span>
            <br />
            Build Trust – Gain Score – Raise Dispute
          </p>
        </div>

        <div className="w-80 h-80 md:w-96 md:h-96 bg-[#1F1F1F] rounded-full flex flex-col justify-center items-center shadow-2xl p-6 hover:scale-105 transition-all duration-300">
          <p className="text-white font-bold text-lg mb-4">
            {isUser ? "SIGN UP" : "SIGN IN"}
          </p>

          {isUser ? (
            
            <Formik<RegisterData>
              initialValues={initialRegisterValues}
              validationSchema={SignUpSchema}
              onSubmit={handleRegisterSubmit}
            >
              {({ errors, touched, isSubmitting }) => (
                <Form className="flex flex-col justify-evenly items-center w-60 gap-2">
                  
               
                  <Field name="name" placeholder="Name" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60"/>
                  {errors.name && touched.name ? (<div className="text-red-400 text-xs self-start -mt-1">{errors.name}</div>) : null}

                  <Field name="email" type="email" placeholder="Email" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
                  {errors.email && touched.email ? (<div className="text-red-400 text-xs self-start -mt-1">{errors.email}</div>) : null}

                  <Field name="phone" type="tel" placeholder="Phone" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
                  {errors.phone && touched.phone ? (<div className="text-red-400 text-xs self-start -mt-1">{errors.phone}</div>) : null}

                  <Field name="passwordHash" type="password" placeholder="Password" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
                  {errors.passwordHash && touched.passwordHash ? (<div className="text-red-400 text-xs self-start -mt-1">{errors.passwordHash}</div>) : null}

                  <Field name="location" placeholder="Location (Optional)" className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" />
                  {errors.location && touched.location ? (<div className="text-red-400 text-xs self-start -mt-1">{errors.location}</div>) : null}

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-black text-white font-bold px-4 py-2 rounded-md mt-2 hover:bg-white hover:text-black transition-all duration-200 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'Registering...' : 'Register'}
                  </button>
                  <p onClick={() => setIsUser(false)} className="text-sm text-white mt-2 cursor-pointer hover:underline">
                    Already have an account? Sign In
                  </p>
                </Form>
              )}
            </Formik>
          ) : (
            
            <form onSubmit={handleLoginSubmit} className="flex flex-col justify-evenly items-center w-60 gap-2">
              <input 
                name="email" 
                type="email" 
                value={loginData.email} 
                onChange={handleLoginInput} 
                placeholder="Email" 
                required 
                className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" 
              />
              <input 
                name="passwordHash" 
                type="password" 
                value={loginData.passwordHash} 
                onChange={handleLoginInput} 
                placeholder="Password" 
                required 
                className="w-full px-3 py-1 rounded-md text-white shadow-2xl outline-none bg-black/60" 
              />
              <button 
                type="submit" 
                className="bg-black text-white font-bold px-4 py-2 rounded-md mt-2 hover:bg-white hover:text-black transition-all duration-200 cursor-pointer"
              >
                Login
              </button>
              <p onClick={() => setIsUser(true)} className="text-sm text-white mt-2 cursor-pointer hover:underline">
                Don’t have an account? Sign Up
              </p>
            </form>
          )}
          
          {error && <p className="text-red-500 mt-2 text-sm max-w-xs text-center">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
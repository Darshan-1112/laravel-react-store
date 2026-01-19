import { useState } from 'react';
import axios from '@/bootstrap';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Link } from 'react-router-dom';

// ✅ STEP 1: Import the logo correctly from your assets folder
// Based on your folder structure: src/Pages/Auth/Login.jsx -> src/assets/logo.png
import logo from '../../assets/logo.png'; 

export default function Login({ status, canResetPassword }) {
    const [data, setData] = useState({
        email: '',
        password: '',
        remember: false,
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const submit = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        axios.post('/login', {
            email: data.email,
            password: data.password,
        })
        .then(res => {
            const user = res.data.user;
            const token = res.data.token;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            if (user.role === 'admin') {
                window.location.href = '/admin/dashboard';
            } else {
                window.location.href = '/';
            }
        })
        .catch(error => {
            setErrors({
                email: error.response?.data?.message ?? 'Authentication failed',
            });
        })
        .finally(() => {
            setProcessing(false);
        });
    };

    return (
        <GuestLayout>
            <div className="bg-white border-[3px] border-slate-900 p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,0.1)]">
                
                {/* ✅ HEADER SECTION */}
                <div className="mb-8 text-center">
                    
                    {/* ✅ LOGO SECTION - Fixed implementation */}
                    <div className="flex justify-center mb-6">
                        <Link to="/" className="inline-block transition-transform hover:-rotate-3">
                            <div className="bg-blue-600 p-3 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                                <img 
                                    src={logo} // ✅ STEP 2: Use the imported variable name here
                                    alt="LaraReact Store" 
                                    className="h-12 w-auto object-contain brightness-0 invert" 
                                />
                            </div>
                        </Link>
                    </div>

                    <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                        Identity Verification
                    </span>
                    <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                        Login <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Access</span>
                    </h1>
                    <div className="h-1 w-12 bg-slate-900 mx-auto mt-4"></div>
                </div>

                {status && (
                    <div className="mb-6 p-3 border-l-4 border-l-green-500 bg-green-50 text-xs font-black uppercase tracking-widest text-green-700 animate-fade-in">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-6">
                    {/* Email Input */}
                    <div>
                        <InputLabel htmlFor="email" value="Access ID (Email)" className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1" />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase placeholder:text-slate-300 text-sm transition-all"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                        />
                        <InputError message={errors.email} className="mt-2 text-[10px] font-black uppercase tracking-tighter text-rose-600" />
                    </div>

                    {/* Password Input */}
                    <div>
                        <InputLabel htmlFor="password" value="Security Key" className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1" />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold text-sm transition-all"
                            autoComplete="current-password"
                            onChange={(e) => setData({ ...data, password: e.target.value })}
                        />
                        <InputError message={errors.password} className="mt-2 text-[10px] font-black uppercase tracking-tighter text-rose-600" />
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center group cursor-pointer">
                            <Checkbox
                                name="remember"
                                checked={data.remember}
                                className="rounded-none border-2 border-slate-900 text-blue-600 focus:ring-0 w-4 h-4"
                                onChange={(e) =>
                                    setData({
                                        ...data,
                                        remember: e.target.checked,
                                    })
                                }
                            />
                            <span className="ms-2 text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-900 transition-colors">
                                Keep Session
                            </span>
                        </label>

                        {canResetPassword && (
                            <Link
                                to="/forgot-password"
                                className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors underline decoration-2"
                            >
                                Lost Key?
                            </Link>
                        )}
                    </div>

                    {/* Login Button */}
                    <div className="pt-4">
                        <button 
                            disabled={processing}
                            className={`w-full py-4 rounded-none font-black uppercase tracking-[0.2em] text-sm transition-all 
                                ${processing 
                                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-200' 
                                    : 'bg-slate-900 text-white hover:bg-blue-600 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] active:shadow-none active:translate-y-1'
                                }`}
                        >
                            {processing ? 'Authorizing...' : 'Initialize Session'}
                        </button>
                    </div>
                </form>

                {/* Footer link to Register */}
                <div className="mt-8 text-center pt-6 border-t border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        New Personnel? <Link to="/register" className="text-blue-600 hover:underline">Register Identity</Link>
                    </p>
                </div>
            </div>
        </GuestLayout>
    );
}
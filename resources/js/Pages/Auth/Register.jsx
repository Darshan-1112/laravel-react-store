import { useState } from 'react';
import axios from '@/bootstrap';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Link } from 'react-router-dom';

// ✅ IMPORT the logo from your assets folder
import logo from '../../assets/logo.png'; 

export default function Register() {
    const [data, setData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const submit = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        axios
            .post('/register', data)
            .then(res => {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));

                axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;

                // Redirect logic remains unchanged
                window.location.href = '/dashboard';
            })
            .catch(error => {
                if (error.response?.data?.errors) {
                    setErrors(error.response.data.errors);
                }
            })
            .finally(() => {
                setProcessing(false);
            });
    };

    return (
        <GuestLayout>
            <div className="bg-white border-[3px] border-slate-900 p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,0.1)]">
                
                {/* ✅ LOGO SECTION - Fixed implementation */}
                <div className="flex justify-center mb-6">
                    <Link to="/" className="inline-block transition-transform hover:-rotate-3">
                        <div className="bg-blue-600 p-3 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
                            <img 
                                src={logo} 
                                alt="LaraReact Store" 
                                className="h-12 w-auto object-contain brightness-0 invert" 
                            />
                        </div>
                    </Link>
                </div>

                {/* ✅ HEADER SECTION */}
                <div className="mb-8 text-center">
                    <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-2 block">
                        Personnel Onboarding
                    </span>
                    <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                        Register <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Identity</span>
                    </h1>
                    <div className="h-1 w-12 bg-slate-900 mx-auto mt-4"></div>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    {/* Name Input */}
                    <div>
                        <InputLabel htmlFor="name" value="Full Legal Name" className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1" />
                        <TextInput
                            id="name"
                            name="name"
                            value={data.name}
                            className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase text-sm transition-all"
                            autoComplete="name"
                            isFocused={true}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            required
                        />
                        <InputError message={errors.name} className="mt-2 text-[10px] font-black uppercase tracking-tighter text-rose-600" />
                    </div>

                    {/* Email Input */}
                    <div>
                        <InputLabel htmlFor="email" value="Communication Link (Email)" className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1" />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold uppercase text-sm transition-all"
                            autoComplete="username"
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            required
                        />
                        <InputError message={errors.email} className="mt-2 text-[10px] font-black uppercase tracking-tighter text-rose-600" />
                    </div>

                    {/* Password Input Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <InputLabel htmlFor="password" value="Master Key" className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold text-sm transition-all"
                                autoComplete="new-password"
                                onChange={(e) => setData({ ...data, password: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <InputLabel htmlFor="password_confirmation" value="Verify Key" className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1" />
                            <TextInput
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                className="w-full bg-slate-50 border-2 border-slate-900 p-3 rounded-none focus:outline-none focus:border-blue-600 font-bold text-sm transition-all"
                                autoComplete="new-password"
                                onChange={(e) => setData({ ...data, password_confirmation: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <InputError message={errors.password} className="text-[10px] font-black uppercase tracking-tighter text-rose-600" />
                        <InputError message={errors.password_confirmation} className="text-[10px] font-black uppercase tracking-tighter text-rose-600" />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button 
                            type="submit"
                            disabled={processing}
                            className={`w-full py-4 rounded-none font-black uppercase tracking-[0.2em] text-sm transition-all 
                                ${processing 
                                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed border-2 border-slate-200' 
                                    : 'bg-slate-900 text-white hover:bg-blue-600 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] active:shadow-none active:translate-y-1'
                                }`}
                        >
                            {processing ? 'Encrypting Profile...' : 'Finalize Registration'}
                        </button>
                    </div>
                </form>

                {/* Footer links */}
                <div className="mt-8 text-center pt-6 border-t border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        Already have access? <Link to="/login" className="text-blue-600 hover:underline">Return to Login</Link>
                    </p>
                </div>
            </div>
        </GuestLayout>
    );
}
import { Link } from 'react-router-dom';
// ✅ IMPORT the logo from your assets folder
import logo from '../assets/logo.png'; 

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-slate-100 pt-6 sm:justify-center sm:pt-0">
            {/* ✅ TOP BAR LOGO SECTION
            <div className="mb-4">
                <Link to="/" className="group flex flex-col items-center gap-2">
                    <div className="bg-blue-600 p-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transition-transform group-hover:-rotate-3">
                        <img 
                            src={logo} // ✅ Use the imported variable here
                            alt="LaraReact Logo" 
                            className="h-16 w-16 object-contain brightness-0 invert" 
                        />
                    </div>
                    <span className="text-sm font-black uppercase tracking-[0.3em] text-slate-900 mt-2">
                        System <span className="text-blue-600">Access</span>
                    </span>
                </Link>
            </div> */}

            {/* ✅ MAIN CONTENT CONTAINER */}
            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-[10px_10px_0px_0px_rgba(15,23,42,0.05)] border-2 border-slate-200 sm:max-w-md sm:rounded-none">
                {children}
            </div>

            {/* ✅ FOOTER CAPTION */}
            <div className="mt-8">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Secure Encryption Enabled • Port 443
                </p>
            </div>
        </div>
    );
}
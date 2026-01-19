import Navbar from '@/Components/Navbar';
import { Link } from 'react-router-dom';

export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Header / Navbar */}
            <Navbar />

            {/* Page Content */}
            <main className="flex-1 w-full mx-auto">
                {children}
            </main>

            {/* ✅ NEW DESIGNED FOOTER (As per image) */}
            <footer className="bg-blue-600 text-white font-sans">
                <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-black uppercase tracking-tighter border-b-2 border-white/20 pb-2 inline-block">
                            LaraReact <span className="text-slate-900">Store</span>
                        </h3>
                        <p className="text-blue-100 text-sm leading-relaxed font-medium">
                            Providing high-performance electronics, modern fashion, and premium accessories since 2022. Experience the future of shopping.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-black uppercase tracking-widest border-b-2 border-white/20 pb-2">Quick Links</h4>
                        <ul className="space-y-2 text-sm font-bold text-blue-50">
                            <li><Link to="/" className="hover:translate-x-1 transition-transform inline-block">Home</Link></li>
                            <li><Link to="/about" className="hover:translate-x-1 transition-transform inline-block">About Us</Link></li>
                            <li><Link to="/contact" className="hover:translate-x-1 transition-transform inline-block">Contact Us</Link></li>
                            <li><Link to="/blogs" className="hover:translate-x-1 transition-transform inline-block">System Blogs</Link></li>
                        </ul>
                    </div>

                    {/* Shop Now Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-black uppercase tracking-widest border-b-2 border-white/20 pb-2">Collections</h4>
                        <ul className="space-y-2 text-sm font-bold text-blue-50">
                            <li><Link to="/" className="hover:translate-x-1 transition-transform inline-block">Trending Assets</Link></li>
                            <li><Link to="/" className="hover:translate-x-1 transition-transform inline-block">New Arrivals</Link></li>
                            <li><Link to="/" className="hover:translate-x-1 transition-transform inline-block">Featured Products</Link></li>
                            <li><Link to="/" className="hover:translate-x-1 transition-transform inline-block">System Sitemaps</Link></li>
                        </ul>
                    </div>

                    {/* Reach Us */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-black uppercase tracking-widest border-b-2 border-white/20 pb-2">Reach Us</h4>
                        <ul className="space-y-4 text-sm font-bold text-blue-50">
                            <li className="flex items-start gap-3">
                                <span className="mt-1">📍</span>
                                <span>#444, industrial zone, main road, <br/>Bangalore, India - 560077</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span>📞</span>
                                <span>+91 888-XXX-XXXX</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span>✉️</span>
                                <span className="lowercase">support@larareact.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="bg-slate-950 py-6">
                    <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center md:text-left">
                            © {new Date().getFullYear()} LaraReact Store. All Rights Reserved. Designed for performance.
                        </p>
                        
                        {/* Social Icons Placeholder */}
                        <div className="flex gap-6 text-slate-400 text-lg">
                            <a href="#" className="hover:text-blue-500 transition-colors">f</a>
                            <a href="#" className="hover:text-blue-400 transition-colors">t</a>
                            <a href="#" className="hover:text-rose-500 transition-colors">ig</a>
                            <a href="#" className="hover:text-red-600 transition-colors">yt</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
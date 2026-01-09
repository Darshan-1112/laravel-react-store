import Navbar from '@/Components/Navbar';

export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Header / Navbar */}
            <Navbar />

            {/* Page Content */}
            <main className="flex-1 container mx-auto px-4 py-6">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-black text-white text-center py-4">
                © {new Date().getFullYear()} LaraReact Store. All rights reserved.
            </footer>
        </div>
    );
}

// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import axios from '@/bootstrap';
// import AppLayout from '@/Layouts/AppLayout';
// import Carousel from '@/Components/Carousel';
// import ProductCard from '@/Components/ProductCard';
// import { useCart } from '@/Context/CartContext';

// export default function Index() {
//     const { cart } = useCart();

//     const [products, setProducts] = useState([]);
//     const [flash, setFlash] = useState(null);

//     const totalItems = cart.reduce(
//         (sum, item) => sum + item.qty,
//         0
//     );

//     useEffect(() => {
//         axios.get('/store')
//             .then(res => {
//                 const items = res.data?.data?.products;
//                 setProducts(Array.isArray(items) ? items : []);
//             })
//             .catch(() => {
//                 setProducts([]);
//             });
//     }, []);

//     return (
//         <AppLayout>
//             {flash?.success && (
//                 <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
//                     {flash.success}
//                 </div>
//             )}

//             <Carousel />

//             <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-2xl font-bold">Products</h2>

//                 <Link
//                     to="/cart"
//                     className="bg-blue text-white px-4 py-2 rounded"
//                 >
//                     Cart ({totalItems})
//                 </Link>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {products.length === 0 && (
//                     <p>No products found.</p>
//                 )}

//                 {products.map(product => (
//                     <ProductCard
//                         key={product.id}
//                         product={product}
//                     />
//                 ))}
//             </div>
//         </AppLayout>
//     );
// }
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '@/bootstrap';
import AppLayout from '@/Layouts/AppLayout';
import Carousel from '@/Components/Carousel';
import ProductCard from '@/Components/ProductCard';
import { useCart } from '@/Context/CartContext';

export default function Index() {
    const { cart } = useCart();
    const [products, setProducts] = useState([]);
    const [flash, setFlash] = useState(null);

    const totalItems = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    useEffect(() => {
        axios.get('/store')
            .then(res => {
                const items = res.data?.data?.products;
                setProducts(Array.isArray(items) ? items : []);
            })
            .catch(() => {
                setProducts([]);
            });
    }, []);

    return (
        <AppLayout>
            <div className="min-h-screen bg-white">
                
                {/* FLASH MESSAGE */}
                {flash?.success && (
                    <div className="fixed top-20 right-5 z-[100] p-4 bg-green-600 text-white font-bold shadow-2xl">
                        {flash.success}
                    </div>
                )}

                {/* ✅ CAROUSEL WITH DECREASED HEIGHT (Properly Deserved) */}
                <div className="w-full h-[400px] overflow-hidden">
                    <Carousel />
                </div>

                <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
                    
                    {/* ✅ HEADER & CART BUTTON ON THE SAME LINE */}
                    <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-5">
                        <div className="flex flex-col justify-center">
                            <h2 className="text-4xl font-black uppercase tracking-tighter text-gray-900 leading-none">
                                Featured <span className="text-blue-600">Products</span>
                            </h2>
                            <p className="text-gray-500 text-sm mt-1 font-medium italic">
                                Explore the latest arrivals in our store
                            </p>
                        </div>

                        {/* ✅ PROPERLY ALIGNED VIEW CART BUTTON */}
                        <Link
                            to="/cart"
                            className="flex items-center gap-3 bg-black text-white px-5 py-2.5 font-black uppercase text-xs tracking-widest hover:bg-blue-600 transition-all duration-300 border border-black"
                        >
                            <span>View Cart</span>
                            <span className="bg-white text-black px-2 py-0.5 text-[10px] font-bold">
                                {totalItems}
                            </span>
                        </Link>
                    </div>

                    {/* ✅ 4-COLUMN GRID LAYOUT (Effective Card Design) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.length === 0 ? (
                            <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200">
                                <p className="text-xl text-gray-400 font-bold uppercase tracking-widest">
                                    No products found in the warehouse.
                                </p>
                            </div>
                        ) : (
                            products.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* FLOATING MOBILE CART BUTTON */}
            <Link 
                to="/cart" 
                className="lg:hidden fixed bottom-6 right-6 z-50 bg-blue-600 text-white w-14 h-14 flex items-center justify-center rounded-none shadow-2xl"
            >
                <div className="relative">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold px-1.5 py-0.5">
                        {totalItems}
                    </span>
                </div>
            </Link>
        </AppLayout>
    );
}
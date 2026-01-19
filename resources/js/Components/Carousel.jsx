import { useEffect, useState } from "react";

// ✅ IMAGE IMPORTS
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const images = [banner1, banner2, banner3];

const staticContent = {
    tag: "Larareact-Store with Confidence",
    title: "Deals You’ll Love",
    subtitle: "Handpicked Products for Everyday Needs",
    description: "One store. Endless possibilities."
};

export default function Carousel() {
    const [current, setCurrent] = useState(0);

    // 🔁 Image changes every 4 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[450px] md:h-[550px] overflow-hidden bg-gray-900">
            {/* 🖼️ IMAGE LAYER (Only this changes) */}
            {images.map((img, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        index === current ? "opacity-100" : "opacity-0"
                    }`}
                >
                    <img
                        src={img}
                        alt={`Store Banner ${index + 1}`}
                        className="w-full h-full object-cover"
                    />
                    {/* Dark overlay to make text pop */}
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>
            ))}

            {/* ✍️ STATIC CONTENT LAYER (This stays the same) */}
            <div className="absolute inset-0 z-10 flex items-center">
                <div className="max-w-3xl px-12 md:px-20 text-white">
                    {/* Red Tag */}
                    <span className="inline-block border border-white/40 px-5 py-1 text-xs font-bold uppercase tracking-[0.2em] mb-6 shadow-lg backdrop-blur-sm">
                        {staticContent.tag}
                    </span>

                    {/* Main Title */}
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-md">
                        {staticContent.title}
                    </h1>

                    {/* Subtitle */}
                    <h2 className="text-2xl md:text-3xl font-medium text-gray-200 mb-4">
                        {staticContent.subtitle}
                    </h2>

                    {/* Description */}
                    <p className="text-lg md:text-xl opacity-90 mb-8 max-w-lg leading-relaxed">
                        {staticContent.description}
                    </p>

                    
                </div>
            </div>

            {/* ⚪ NAVIGATION DOTS */}
            <div className="absolute bottom-8 right-12 z-20 flex gap-2">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`h-2 transition-all duration-300 ${
                            i === current ? "w-10 bg-red-600" : "w-2 bg-white/50"
                        } rounded-full`}
                    />
                ))}
            </div>
        </div>
    );
}
export default function Card({ children }) {
    return (
        <div className="
            relative
            bg-gradient-to-br from-white to-gray-50
            border border-gray-200
            rounded-2xl
            p-6
            shadow-sm
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
        ">
            {/* Accent strip */}
            <div className="
                absolute top-0 left-0 w-full h-1
                rounded-t-2xl
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
            " />

            {children}
        </div>
    );
}

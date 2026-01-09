export default function Card({ children }) {
    return (
        <div className="border rounded shadow-sm p-4 bg-white">
            {children}
        </div>
    );
}

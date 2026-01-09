export default function Button({ children, type = 'button', disabled, onClick }) {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`px-4 py-2 rounded text-white ${
                disabled ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
            }`}
        >
            {children}
        </button>
    );
}

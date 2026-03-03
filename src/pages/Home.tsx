import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-500 via-yellow-400 to-blue-500 text-white">
            <h1 className="text-3xl md:text-6xl font-bold mb-8 animate-bounce text-center whitespace-nowrap">
                🌈 Happy Holi 2026 🌈
            </h1>

            <button
                onClick={() => navigate("/celebrate")}
                className="px-8 py-4 bg-white text-pink-600 font-bold text-xl rounded-full shadow-lg hover:scale-110 transition-transform duration-300 animate-pulse"
            >
                Click For Surprise 🎁
            </button>
        </div>
    );
}
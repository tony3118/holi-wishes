import { useEffect, useRef } from "react";

export default function Celebrate() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => { });
        }
    }, []);

    const colors = [
        "bg-pink-500",
        "bg-yellow-400",
        "bg-blue-500",
        "bg-green-400",
        "bg-purple-500",
    ];

    const gulalCircles = Array.from({ length: 25 });

    return (
        <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-pink-500 via-yellow-400 to-blue-600 flex items-center justify-center">

            {/* Gulal Background */}
            <div className="absolute inset-0">
                {gulalCircles.map((_, i) => {
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    const size = Math.random() * 60 + 20;

                    return (
                        <div
                            key={i}
                            className={`absolute ${randomColor} opacity-60 rounded-full animate-float`}
                            style={{
                                width: size,
                                height: size,
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                        />
                    );
                })}
            </div>

            <div className="absolute inset-0 bg-black/40"></div>

            {/* Card */}
            <div className="relative z-10 bg-white/20 backdrop-blur-lg p-8 rounded-3xl shadow-2xl text-center max-w-md w-full">

                <video
                    ref={videoRef}
                    loop
                    className="rounded-2xl w-full mb-6 shadow-lg"
                >
                    <source src="/holi-video.mp4" type="video/mp4" />
                </video>

                <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-4">
                    🌈 Happy Holi 🌈
                </h1>

                <p className="text-white text-lg leading-relaxed">
                    May this Holi fill your life with vibrant colors of
                    happiness, love, success and positivity.
                    Let’s celebrate this beautiful festival with joy and laughter! 🎉✨
                </p>

            </div>
        </div>
    );
}
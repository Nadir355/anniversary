"use client";

import { useEffect, useState } from "react";

export default function AnniversaryCountdown() {
    const anniversaryDate = new Date("2025-12-18T00:00:00"); // 18 December

    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const [celebrate, setCelebrate] = useState(false);

    useEffect(() => {
        const updateCountdown = () => {
            const now = new Date();
            const diff = anniversaryDate - now;

            if (diff <= 0) {
                setTimeLeft({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                });
                setCelebrate(true);
                return;
            }

            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((diff / (1000 * 60)) % 60),
                seconds: Math.floor((diff / 1000) % 60)
            });
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative mt-12 flex justify-center items-center">
            {/* Countdown Card */}
            <div className="relative w-80 h-auto rounded-2xl shadow-xl overflow-hidden">
                {/* Waiting GIF inside the card */}


                <div className="relative z-10 bg-white/70 backdrop-blur-lg  flex flex-col items-center rounded-2xl">
                    {!celebrate && (
                        <img
                            src="/wait.gif"
                            alt="Waiting Mascot"
                            className=" h-40 w-40 mb-2"
                        />
                    )}
                    {celebrate && (
                        <div className="text-7xl animate-pulse text-center mb-2">🎉❤️💌</div>
                    )}

                    <h2 className="text-2xl font-extrabold text-pink-600 text-center">
                        Countdown to Our Anniversary
                    </h2>

                    <div className="flex justify-center gap-3 w-full">
                        <div className="flex-1 px-3 py-2 bg-pink-100/80 rounded-lg text-center shadow-sm">
                            <span className="text-2xl font-bold">{timeLeft.days}</span>
                            <div className="text-sm font-semibold">Days</div>
                        </div>
                        <div className="flex-1 px-3 py-2 bg-pink-100/80 rounded-lg text-center shadow-sm">
                            <span className="text-2xl font-bold">{timeLeft.hours}</span>
                            <div className="text-sm font-semibold">Hrs</div>
                        </div>
                        <div className="flex-1 px-3 py-2 bg-pink-100/80 rounded-lg text-center shadow-sm">
                            <span className="text-2xl font-bold">{timeLeft.minutes}</span>
                            <div className="text-sm font-semibold">Min</div>
                        </div>
                        <div className="flex-1 px-3 py-2 bg-pink-100/80 rounded-lg text-center shadow-sm">
                            <span className="text-2xl font-bold">{timeLeft.seconds}</span>
                            <div className="text-sm font-semibold">Sec</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    PiggyBank, Play, Gamepad2, Gift, Camera,
    MapPin, Rocket, Backpack, Banknote, ShieldCheck, Trophy, Target, HandCoins
} from "lucide-react";

export default function SiswaDashboard() {
    const [speedometerWidth, setSpeedometerWidth] = useState(0);
    const [animatedAmount, setAnimatedAmount] = useState(0);

    // Gamified balance targets
    const finalValue = 1250000;
    const targetValue = 1500000;
    const progressRatio = Math.min((finalValue / targetValue) * 100, 100);

    useEffect(() => {
        // Dynamic load bar
        const timer = setTimeout(() => {
            setSpeedometerWidth(progressRatio);
        }, 300);

        const duration = 1500;
        let startTimestamp: number | null = null;

        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4);
            setAnimatedAmount(Math.floor(ease * finalValue));
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);

        return () => clearTimeout(timer);
    }, [finalValue, progressRatio]);

    return (
        <div className="flex min-h-screen text-slate-800 bg-[#E0E7FF] font-inter">
            {/* Sidebar for Siswa */}
            <aside className="hidden md:flex flex-col w-[260px] bg-white border-r-4 border-slate-200 p-6 fixed h-screen z-10 rounded-r-3xl">
                <div className="flex items-center gap-3 mb-10 mx-auto group">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg group-hover:animate-bounce">
                        <Rocket size={28} />
                    </div>
                </div>

                <nav className="flex flex-col gap-3 flex-grow">
                    <a href="#" className="flex flex-col items-center justify-center p-4 rounded-3xl bg-blue-100 border-b-4 border-blue-200 text-blue-600 font-bold transition-transform active:scale-95 active:border-b-0 hover:-translate-y-1">
                        <Gamepad2 size={32} className="mb-2" />
                        Arena Utama
                    </a>
                    <a href="#" className="flex flex-col items-center justify-center p-4 rounded-3xl bg-slate-100 border-b-4 border-slate-200 text-slate-600 font-bold transition-transform active:scale-95 active:border-b-0 hover:-translate-y-1 hover:bg-slate-200">
                        <Trophy size={32} className="mb-2 text-amber-500" />
                        Misi Point
                    </a>
                    <a href="#" className="flex flex-col items-center justify-center p-4 rounded-3xl bg-slate-100 border-b-4 border-slate-200 text-slate-600 font-bold transition-transform active:scale-95 active:border-b-0 hover:-translate-y-1 hover:bg-slate-200">
                        <Banknote size={32} className="mb-2 text-emerald-500" />
                        Tarik Tunai
                    </a>
                </nav>

                <div className="mt-auto bg-slate-50 p-4 rounded-3xl border-2 border-slate-100 flex flex-col items-center gap-3 text-center">
                    <Image src="https://i.pravatar.cc/150?img=11" alt="Dika" width={64} height={64} className="rounded-full border-4 border-white shadow-sm" />
                    <div>
                        <p className="font-bold text-lg text-slate-800 font-outfit">Hi, Dika! 🙋‍♂️</p>
                        <p className="text-xs font-bold text-amber-500 uppercase tracking-widest bg-amber-100 px-2 py-1 rounded-full inline-block mt-1">Level 4: Penjelajah</p>
                    </div>
                </div>
            </aside>

            <main className="flex-1 md:ml-[260px] p-4 md:p-8 overflow-x-hidden w-full">
                {/* Playful Header */}
                <header className="mb-8 flex justify-between items-center bg-white p-5 rounded-[2rem] shadow-sm border-b-4 border-slate-200">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-black text-[#4F46E5] font-outfit uppercase tracking-wide">Celengan <span className="text-slate-800">Petualang!</span></h1>
                    </div>
                    <div className="bg-amber-100 px-4 py-2 font-black text-amber-600 rounded-full flex gap-2 items-center text-lg border-b-4 border-amber-200">
                        <span className="hidden sm:inline">Poin:</span> 450 <span className="text-2xl leading-none">⭐</span>
                    </div>
                </header>

                {/* Dashboard Grid Siswa */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Gamified Main Balance Container */}
                    <section className="bg-gradient-to-b from-[#4F46E5] to-indigo-700 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden lg:col-span-2">
                        {/* Decors */}
                        <div className="absolute top-4 right-8 text-6xl opacity-20 rotate-12">💰</div>
                        <div className="absolute bottom-4 left-8 text-6xl opacity-20 -rotate-12">🚀</div>

                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
                            <div className="flex-1 text-center lg:text-left">
                                <p className="text-indigo-200 font-bold uppercase tracking-widest mb-2 text-sm">Harta Karun Terkumpul</p>
                                <div className="flex items-baseline gap-2 justify-center lg:justify-start mb-6">
                                    <span className="text-3xl font-bold text-indigo-300 font-outfit">Rp</span>
                                    <span className="text-6xl sm:text-[5rem] font-black tracking-tighter text-yellow-400 drop-shadow-md font-outfit">
                                        {animatedAmount.toLocaleString("id-ID")}
                                    </span>
                                </div>

                                {/* Target progress Bar */}
                                <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md">
                                    <div className="flex justify-between mb-3 font-bold text-sm">
                                        <span>Misi: 🚴‍♂️ Sepeda BMX!</span>
                                        <span>Rp 1.500.000</span>
                                    </div>
                                    <div className="h-4 bg-black/20 rounded-full overflow-hidden mb-3 p-0.5 relative">
                                        <div
                                            className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full relative transition-all duration-1000 ease-out flex items-center justify-end pr-1"
                                            style={{ width: `${speedometerWidth}%` }}
                                        >
                                            <div className="w-2 h-2 bg-white rounded-full animate-pulse blur-[1px]"></div>
                                        </div>
                                    </div>
                                    <p className="text-xs font-semibold text-center text-indigo-100">Dikit lagi kebeli! Semangat menabung Dika! ✨</p>
                                </div>
                            </div>

                            {/* Action Buttons CTAs */}
                            <div className="flex flex-col gap-4 w-full lg:w-48 shrink-0">
                                <button className="bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black p-4 rounded-2xl w-full flex items-center justify-center gap-2 border-b-4 border-emerald-600 active:border-b-0 active:translate-y-1 transition-all shadow-lg">
                                    <PiggyBank size={24} /> Tabung Uang
                                </button>
                                <button className="bg-rose-400 hover:bg-rose-300 text-rose-950 font-black p-4 rounded-2xl w-full flex items-center justify-center gap-2 border-b-4 border-rose-600 active:border-b-0 active:translate-y-1 transition-all shadow-lg">
                                    <HandCoins size={24} /> Minta Uang
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Misi yang Tersedia (Available Quests) */}
                    <section className="bg-white rounded-[2rem] p-6 shadow-sm border-b-4 border-slate-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-purple-100 text-purple-500 rounded-2xl flex items-center justify-center">
                                <Target size={24} />
                            </div>
                            <h3 className="text-xl font-bold font-outfit text-slate-800">Misi dari Bunda</h3>
                        </div>

                        <div className="flex flex-col gap-4">
                            {[
                                { title: "Beresin mainan di kamar", point: "+30", icon: <Gamepad2 size={20} />, bg: "bg-blue-50", tx: "text-blue-500" },
                                { title: "Gak main gadget pas makan", point: "+50", icon: <ShieldCheck size={20} />, bg: "bg-orange-50", tx: "text-orange-500" }
                            ].map((misi, i) => (
                                <div key={i} className="flex items-center gap-4 bg-slate-50 border-2 border-slate-100 p-4 rounded-3xl hover:border-slate-300 transition-colors">
                                    <div className={`w-12 h-12 rounded-[1rem] ${misi.bg} ${misi.tx} flex items-center justify-center shrink-0`}>
                                        {misi.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-sm text-slate-700">{misi.title}</h4>
                                    </div>
                                    <div className="bg-amber-100 text-amber-600 font-black px-3 py-1.5 rounded-xl shrink-0">
                                        {misi.point} ⭐
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-4 py-3 bg-purple-50 text-purple-600 font-bold rounded-2xl border-2 border-purple-100 hover:bg-purple-100 transition-colors">Lihat Semua Misi</button>
                    </section>

                    {/* Reward Catalog */}
                    <section className="bg-white rounded-[2rem] p-6 shadow-sm border-b-4 border-slate-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-rose-100 text-rose-500 rounded-2xl flex items-center justify-center">
                                <Gift size={24} />
                            </div>
                            <h3 className="text-xl font-bold font-outfit text-slate-800">Toko Hadiah</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-amber-50 rounded-3xl p-4 text-center border-2 border-amber-100 hover:scale-105 transition-transform cursor-pointer">
                                <div className="text-4xl mb-2">🍦</div>
                                <h4 className="font-bold text-slate-700 text-sm mb-1">Eskrim Cone</h4>
                                <p className="text-amber-600 font-bold text-sm bg-amber-100 rounded-lg inline-block px-2">100 ⭐</p>
                            </div>
                            <div className="bg-blue-50 rounded-3xl p-4 text-center border-2 border-blue-100 hover:scale-105 transition-transform cursor-pointer">
                                <div className="text-4xl mb-2">🎮</div>
                                <h4 className="font-bold text-slate-700 text-sm mb-1">Main PS Sejam</h4>
                                <p className="text-amber-600 font-bold text-sm bg-amber-100 rounded-lg inline-block px-2">250 ⭐</p>
                            </div>
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
}

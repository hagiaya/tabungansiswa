"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    PiggyBank, PieChart, Bell, Target, Award,
    FileText, Plus, MoreHorizontal, Medal,
    CheckCircle2, ListChecks, HandCoins, Check,
    X, MessageSquare, ArrowDown, ArrowUp, Bike, Loader2
} from "lucide-react";

export default function OrangTuaDashboard() {
    const [speedometerWidth, setSpeedometerWidth] = useState(0);
    const [animatedAmount, setAnimatedAmount] = useState(0);
    const [isApproving, setIsApproving] = useState(false);
    const [isApproved, setIsApproved] = useState(false);
    const [activeChild, setActiveChild] = useState(0);

    // Target amount and current amount
    const finalValue = 1250000;
    const targetValue = 1500000;
    const progressRatio = Math.min((finalValue / targetValue) * 100, 100);

    useEffect(() => {
        // Animate speedometer width
        const timer = setTimeout(() => {
            setSpeedometerWidth(progressRatio);
        }, 100);

        // Animate amount counter
        const duration = 1500;
        let startTimestamp: number | null = null;

        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4);
            setAnimatedAmount(Math.floor(ease * finalValue));

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);

        return () => clearTimeout(timer);
    }, [finalValue, progressRatio]);

    const handleApprove = () => {
        setIsApproving(true);
        setTimeout(() => {
            setIsApproved(true);
            setIsApproving(false);
        }, 1000);
    };

    return (
        <div className="flex min-h-screen text-slate-800">
            {/* Sidebar - hidden on mobile for MVP, would normally have a drawer */}
            <aside className="hidden md:flex flex-col w-[280px] bg-white border-r border-[#E2E8F0] p-6 pb-8 fixed h-screen z-10">
                <div className="flex items-center gap-3 mb-10">
                    <div className="bg-gradient-to-br from-[#4F46E5] to-[#8B5CF6] text-white w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-md">
                        <PiggyBank size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-[#4F46E5] tracking-tight">CelenganKita</h2>
                </div>

                <nav className="flex flex-col gap-2 flex-grow">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#EEF2FF] text-[#4F46E5] font-semibold transition-colors">
                        <PieChart size={20} /> Dashboard
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-[#EEF2FF] hover:text-[#4F46E5] font-medium transition-colors">
                        <Bell size={20} /> Persetujuan
                        {!isApproved && <span className="ml-auto inline-flex items-center justify-center px-2 py-1 text-xs font-bold rounded-full bg-red-500 text-white animate-pulse-custom">1</span>}
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-[#EEF2FF] hover:text-[#4F46E5] font-medium transition-colors">
                        <Target size={20} /> Target & Misi
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-[#EEF2FF] hover:text-[#4F46E5] font-medium transition-colors">
                        <Award size={20} /> Reward Point
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-[#EEF2FF] hover:text-[#4F46E5] font-medium transition-colors">
                        <FileText size={20} /> Laporan
                    </a>
                </nav>

                <div className="flex items-center gap-3 pt-6 border-t border-[#E2E8F0] mt-auto">
                    <Image src="https://i.pravatar.cc/150?img=47" alt="Profile" width={48} height={48} className="rounded-full object-cover" />
                    <div>
                        <p className="font-semibold text-sm">Bunda Sarah</p>
                        <p className="text-xs text-slate-500">Orang Tua</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-[280px] p-6 md:p-10 w-full overflow-x-hidden">
                <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-1">Halo, Bunda Sarah! 👋</h1>
                        <p className="text-slate-500">Berikut adalah progress petualangan tabungan anakmu hari ini.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setActiveChild(0)}
                            className={`relative rounded-full hover:-translate-y-1 transition-transform p-[2px] ${activeChild === 0 ? 'bg-[#EEF2FF] border-2 border-[#4F46E5]' : 'border-2 border-transparent'}`}
                        >
                            <Image src="https://i.pravatar.cc/150?img=11" alt="Dika" width={42} height={42} className="rounded-full object-cover" />
                        </button>
                        <button className="w-[46px] h-[46px] rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
                            <Plus size={20} />
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Balance & Speedometer */}
                    <section className="bg-white rounded-3xl p-7 flex flex-col justify-between shadow-sm border border-black/5 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-slate-800">Saldo Saat Ini</h3>
                            <button className="text-slate-400 hover:text-slate-800 transition-colors"><MoreHorizontal /></button>
                        </div>

                        <div className="flex items-baseline gap-2 mb-8">
                            <span className="text-2xl font-semibold text-slate-500 font-outfit">Rp</span>
                            <span className="text-5xl font-extrabold text-slate-900 tracking-tight font-outfit">
                                {animatedAmount.toLocaleString("id-ID")}
                            </span>
                        </div>

                        <div className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200">
                            <div className="h-3 bg-slate-200 rounded-full overflow-hidden mb-4 relative">
                                <div
                                    className="h-full bg-gradient-to-r from-blue-500 via-[#4F46E5] to-purple-500 rounded-full speedometer-fill"
                                    style={{ width: `${speedometerWidth}%` }}
                                ></div>
                            </div>
                            <div className="flex justify-between text-sm font-medium text-slate-500">
                                <span>Mulai</span>
                                <span className="text-[#4F46E5] font-semibold flex items-center gap-1">
                                    <Bike size={14} /> Sepeda BMX (Rp 1.5Jt)
                                </span>
                            </div>
                        </div>

                        <p className="mt-4 text-sm text-slate-500 text-center font-medium">Wow! Dika hampir mencapai target Sepeda impiannya! 🚀</p>
                    </section>

                    {/* Points & Rewards */}
                    <section className="bg-white rounded-3xl p-7 shadow-sm border border-black/5 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-slate-800">Poin Disiplin Dika</h3>
                            <button className="px-4 py-2 text-sm font-semibold rounded-xl border border-[#4F46E5] text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white transition-colors">
                                Tukar Poin
                            </button>
                        </div>

                        <div className="flex items-center gap-5 mb-6">
                            <div className="w-[68px] h-[68px] shrink-0 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
                                <Medal size={32} />
                            </div>
                            <div>
                                <h2 className="text-4xl font-bold text-amber-500 mb-1">
                                    450 <span className="text-base font-medium text-slate-500">Poin</span>
                                </h2>
                                <p className="text-sm">Level: <strong className="text-slate-800">Penabung Cerdas 🌟</strong></p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-sm font-medium">
                                <CheckCircle2 className="text-emerald-500" size={18} />
                                <span>Rutin menabung 7 hari</span>
                                <span className="ml-auto bg-emerald-100 text-emerald-600 px-2 py-1 rounded-md font-bold text-xs">+50</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-sm font-medium">
                                <ListChecks className="text-purple-500" size={18} />
                                <span>Misi bantu cuci piring</span>
                                <span className="ml-auto bg-emerald-100 text-emerald-600 px-2 py-1 rounded-md font-bold text-xs">+30</span>
                            </div>
                        </div>
                    </section>

                    {/* Action Required / Withdrawals */}
                    <section className="bg-white rounded-3xl p-7 shadow-sm border border-black/5 hover:shadow-md transition-shadow lg:col-span-2">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                                Menunggu Persetujuan
                                {!isApproved && <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold rounded-full bg-red-500 text-white animate-pulse-custom">1</span>}
                            </h3>
                        </div>

                        <div className="flex flex-col gap-4">
                            {isApproved ? (
                                <div className="flex flex-col items-center justify-center py-6 animate-in fade-in zoom-in duration-300">
                                    <CheckCircle2 size={48} className="text-emerald-500 mb-3" />
                                    <p className="text-slate-700 font-medium text-lg">Penarikan Disetujui!</p>
                                    <p className="text-slate-500 text-sm">Saldo telah di-update otomatis.</p>
                                </div>
                            ) : (
                                <div className="flex flex-col sm:flex-row gap-5 p-5 border border-slate-200 rounded-2xl bg-[#FAFAF9] items-start sm:items-center">
                                    <div className="w-12 h-12 rounded-xl bg-orange-100 text-amber-500 flex items-center justify-center shrink-0">
                                        <HandCoins size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-slate-800 mb-1">Permintaan Penarikan</h4>
                                        <p className="text-sm text-slate-500">
                                            <strong>Dika</strong> ingin menarik <strong className="text-amber-500">Rp 50.000</strong> untuk membeli "Buku Komik Sains".
                                        </p>
                                        <span className="block mt-2 text-xs text-slate-400">Hari ini, 14:30</span>
                                    </div>
                                    <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full sm:w-auto">
                                        <button
                                            onClick={handleApprove}
                                            disabled={isApproving}
                                            className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isApproving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                                            {isApproving ? 'Proses...' : 'Setujui'}
                                        </button>
                                        <button className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white text-sm font-semibold rounded-xl transition-colors">
                                            <X size={16} /> Tolak
                                        </button>
                                        <button className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 text-sm font-semibold rounded-xl transition-colors">
                                            <MessageSquare size={16} /> Tanya
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Recent Transactions */}
                    <section className="bg-white rounded-3xl p-7 shadow-sm border border-black/5 hover:shadow-md transition-shadow lg:col-span-2">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-slate-800">Riwayat Terakhir</h3>
                            <button className="text-sm font-semibold text-[#4F46E5] hover:underline">Lihat Semua</button>
                        </div>

                        <div className="flex flex-col">
                            {[
                                { type: "in", title: "Setoran Uang Saku", date: "10 Okt 2023", amount: "+ Rp 20.000", colorClass: "text-emerald-500 bg-emerald-100", amountClass: "text-emerald-500" },
                                { type: "out", title: "Beli Eskrim (Disetujui)", date: "08 Okt 2023", amount: "- Rp 15.000", colorClass: "text-rose-500 bg-rose-100", amountClass: "text-rose-500" },
                                { type: "in", title: "Bonus Misi Rapikan Kamar", date: "07 Okt 2023", amount: "+ Rp 10.000", colorClass: "text-emerald-500 bg-emerald-100", amountClass: "text-emerald-500" }
                            ].map((tx, idx) => (
                                <div key={idx} className={`flex items-center py-4 ${idx !== 2 ? 'border-b border-slate-100' : ''}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 shrink-0 ${tx.colorClass}`}>
                                        {tx.type === 'in' ? <ArrowDown size={18} /> : <ArrowUp size={18} />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-slate-800 text-sm">{tx.title}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">{tx.date}</p>
                                    </div>
                                    <div className={`font-bold font-outfit text-lg ${tx.amountClass}`}>
                                        {tx.amount}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}

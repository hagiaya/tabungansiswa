"use client";

import {
    Building2, Users, HandCoins, ArrowUpRight, ArrowDownRight,
    Search, Settings, Filter, DownloadCloud, AlertTriangle
} from "lucide-react";

export default function AdminDashboard() {
    return (
        <div className="flex min-h-screen bg-slate-50 text-slate-800 font-inter">
            {/* Sidebar Admin */}
            <aside className="w-[260px] bg-slate-900 text-white flex-col hidden lg:flex fixed h-screen z-10">
                <div className="p-6 pb-2 border-b border-white/10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-emerald-500 p-2 rounded-lg">
                            <Building2 size={24} className="text-white" />
                        </div>
                        <h2 className="text-xl font-bold font-outfit tracking-wider">Admin<span className="text-emerald-400">Panel</span></h2>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-1">
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3 mt-4 ml-2">Manajemen</div>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-emerald-500/20 text-emerald-400 font-medium">
                        <Building2 size={18} /> Ringkasan
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white font-medium transition-colors">
                        <Users size={18} /> Data Siswa
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white font-medium transition-colors">
                        <HandCoins size={18} /> Transaksi
                    </a>
                    <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white font-medium transition-colors">
                        <div className="flex items-center gap-3"><AlertTriangle size={18} /> Permintaan</div>
                        <span className="bg-rose-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-md">12</span>
                    </a>

                    <div className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3 mt-8 ml-2">Sistem</div>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white font-medium transition-colors">
                        <DownloadCloud size={18} /> Export Data
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white font-medium transition-colors">
                        <Settings size={18} /> Pengaturan
                    </a>
                </div>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center uppercase font-bold text-sm">
                            AD
                        </div>
                        <div>
                            <p className="font-semibold text-sm">SDN 01 Percontohan</p>
                            <p className="text-xs text-slate-400">Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Admin Content */}
            <main className="flex-1 lg:ml-[260px] p-6 w-full">
                {/* Topbar */}
                <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 font-outfit">Dashboard Sekolah</h1>
                        <p className="text-slate-500 text-sm">Overview tabungan siswa periode Oktober 2026</p>
                    </div>
                    <div className="flex gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input type="text" placeholder="Cari siswa/transaksi..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64" />
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[
                        { tag: "Total Dana Dikelola", val: "Rp 128.5M", sub: "+2.4% dari bulan lalu", icon: <Building2 />, color: "text-blue-600 bg-blue-100" },
                        { tag: "Siswa Aktif Menabung", val: "842", sub: "94% dari total siswa", icon: <Users />, color: "text-emerald-600 bg-emerald-100" },
                        { tag: "Setoran Hari Ini", val: "Rp 4.2Jt", sub: "124 Transaksi", icon: <ArrowUpRight />, color: "text-indigo-600 bg-indigo-100" },
                        { tag: "Penarikan Disetujui", val: "Rp 1.1Jt", sub: "8 Transaksi", icon: <ArrowDownRight />, color: "text-rose-600 bg-rose-100" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${stat.color} shrink-0`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm font-medium mb-1">{stat.tag}</p>
                                <h3 className="text-2xl font-bold text-slate-800 font-outfit mb-1">{stat.val}</h3>
                                <p className="text-xs text-slate-400">{stat.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Data Tables */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
                        <h3 className="font-bold text-lg text-slate-800 font-outfit">Transaksi Terbaru</h3>
                        <button className="flex items-center gap-2 text-sm font-medium text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50">
                            <Filter size={16} /> Filter
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-medium">ID Transaksi</th>
                                    <th className="px-6 py-4 font-medium">Nama Siswa</th>
                                    <th className="px-6 py-4 font-medium">Tipe</th>
                                    <th className="px-6 py-4 font-medium">Nominal</th>
                                    <th className="px-6 py-4 font-medium">Status / Verifikasi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-800">
                                {[
                                    { id: "TRX-1029", name: "Dika (Kelas 4A)", type: "Setoran", amount: "+ Rp 50.000", status: "Berhasil", parent: "-" },
                                    { id: "TRX-1030", name: "Anisa (Kelas 5B)", type: "Penarikan", amount: "- Rp 150.000", status: "Orang Tua ✅", parent: "Menunggu Pencairan" },
                                    { id: "TRX-1031", name: "Budi (Kelas 3C)", type: "Setoran", amount: "+ Rp 20.000", status: "Berhasil", parent: "-" },
                                    { id: "TRX-1032", name: "Fajar (Kelas 6A)", type: "Penarikan", amount: "- Rp 35.000", status: "Orang Tua ❌", parent: "Ditolak" }
                                ].map((row, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-500">{row.id}</td>
                                        <td className="px-6 py-4 font-semibold">{row.name}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${row.type === 'Setoran' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                                {row.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-bold font-outfit">{row.amount}</td>
                                        <td className="px-6 py-4">
                                            <div>
                                                {row.status}
                                                {row.parent !== "-" && <p className="text-xs text-slate-400 mt-1">{row.parent}</p>}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="p-4 border-t border-slate-100 text-center">
                        <button className="text-emerald-600 text-sm font-semibold hover:underline">Lihat Semua Data Transaksi</button>
                    </div>
                </div>

            </main>
        </div>
    );
}

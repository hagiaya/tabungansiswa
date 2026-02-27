import Link from "next/link";
import { PiggyBank, ShieldCheck, UserCheck, GraduationCap, ArrowRight } from "lucide-react";

export default function RoleSelection() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFC] to-[#EEF2FF] flex flex-col items-center justify-center p-6 text-slate-800 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

      <div className="mb-12 text-center flex flex-col items-center relative z-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
        <div className="w-20 h-20 bg-gradient-to-br from-[#4F46E5] to-[#8B5CF6] text-white rounded-[24px] flex items-center justify-center shadow-xl shadow-indigo-500/20 mb-6 group hover:scale-105 transition-transform duration-300">
          <PiggyBank size={40} className="group-hover:animate-bounce" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] to-[#8B5CF6] mb-3 font-outfit tracking-tight">CelenganKita</h1>
        <p className="text-slate-500 font-medium max-w-sm text-lg">Pilih peran masuk Anda untuk memulai petualangan finansial hari ini!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl relative z-10">
        {/* Siswa Card */}
        <Link href="/siswa" className="group bg-white p-8 rounded-3xl shadow-sm border-2 border-transparent hover:border-blue-400 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-10 duration-700 delay-100">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
            <GraduationCap size={48} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2 font-outfit">Siswa</h2>
          <p className="text-slate-500 text-sm mb-6 flex-grow">Ayo menabung, kumpulkan poin misi, dan raih target impianmu! 🚀</p>
          <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
            Masuk <ArrowRight size={18} />
          </div>
        </Link>

        {/* Orang Tua Card */}
        <Link href="/orangtua" className="group bg-white p-8 rounded-3xl shadow-sm border-2 border-transparent hover:border-purple-400 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-10 duration-700 delay-200">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-fuchsia-100 text-purple-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
            <UserCheck size={48} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2 font-outfit">Orang Tua</h2>
          <p className="text-slate-500 text-sm mb-6 flex-grow">Pantau tabungan anak, berikan misi tugas, dan setujui penarikan. 👨‍👩‍👧‍👦</p>
          <div className="flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-3 transition-all">
            Masuk <ArrowRight size={18} />
          </div>
        </Link>

        {/* Admin Card */}
        <Link href="/admin" className="group bg-white p-8 rounded-3xl shadow-sm border-2 border-transparent hover:border-emerald-400 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
            <ShieldCheck size={48} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2 font-outfit">Sekolah / Admin</h2>
          <p className="text-slate-500 text-sm mb-6 flex-grow">Kelola data seluruh tabungan siswa, guru, dan cetak laporan sekolah. 🏫</p>
          <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-3 transition-all">
            Masuk <ArrowRight size={18} />
          </div>
        </Link>
      </div>

      <p className="mt-16 text-slate-400 text-sm font-medium relative z-10">© 2026 CelenganKita. Demo App.</p>
    </div>
  );
}

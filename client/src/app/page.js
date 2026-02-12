"use client";
import { useState } from "react";
import { ArrowRight, LayoutDashboard, Lock, ListChecks, X } from "lucide-react";
import Login from "./login/page"; 
import Signup from "./signup/page";

export default function LandingPage() {
  const [showModal, setShowModal] = useState(null);
  const closeModal = () => setShowModal(null);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 overflow-x-hidden font-sans">
      <nav className="flex items-center justify-between px-4 md:px-10 py-6 border-b border-white/10 bg-slate-900/20 backdrop-blur-md relative z-10 gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-sm md:text-base">P</div>
          <span className="text-lg md:text-xl font-semibold tracking-tight text-white">PrimeTrade.ai</span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <button onClick={() => setShowModal('login')} className="px-3 md:px-5 py-2 text-[10px] md:text-sm font-medium border border-white/10 rounded-lg hover:bg-white/5 transition cursor-pointer whitespace-nowrap">
            Login
          </button>
          <button onClick={() => setShowModal('signup')} className="px-3 md:px-5 py-2 text-[10px] md:text-sm font-medium bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-lg shadow-blue-600/20 cursor-pointer whitespace-nowrap">
            Sign Up
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24 text-center relative z-10">
        <h1 className="text-3xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
          Intelligent <span className="text-blue-500">Task Workspace</span> <br /> 
          for Traders & Developers.
        </h1>
        <p className="text-slate-400 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          A specialized task management system built to organize trading journals and daily operations in one secure place.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button onClick={() => setShowModal('signup')} className="w-full sm:w-auto px-10 py-4 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition flex items-center justify-center gap-2 cursor-pointer">
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-6 text-left border-t border-white/5 pt-16">
          <FeatureCard icon={<ListChecks className="text-blue-500" />} title="Task Management" desc="Efficiently create, update, and organize your daily professional tasks." />
          <FeatureCard icon={<Lock className="text-emerald-500" />} title="Secure Auth" desc="JWT-based protected routes ensuring user data privacy and security." />
          <FeatureCard icon={<LayoutDashboard className="text-purple-500" />} title="Clean UI/UX" desc="Minimalist dashboard design for high productivity and focus." />
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <button onClick={closeModal} className="absolute top-4 right-4 text-slate-400 hover:text-white z-50 cursor-pointer">
              <X className="w-6 h-6" />
            </button>
            <div className="p-6 overflow-y-auto max-h-[90vh]">
              {showModal === 'login' ? <Login switchToSignup={() => setShowModal('signup')} /> : <Signup switchToLogin={() => setShowModal('login')} />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 rounded-3xl border border-white/5 bg-white/5 hover:bg-white/10 transition group">
      <div className="w-12 h-12 mb-6 flex items-center justify-center bg-slate-800 rounded-xl group-hover:scale-110 transition">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}
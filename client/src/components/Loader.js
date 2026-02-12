"use client";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white" style={{ zIndex: 9999 }}>
      <div className="flex flex-col items-center">
        <div className="relative mb-6">
          <div 
            className="w-20 h-20 bg-blue-600 flex items-center justify-center text-white font-bold text-3xl shadow-2xl animate-bounce"
            style={{ borderRadius: '2rem', boxShadow: '0 25px 50px -12px rgba(37, 99, 235, 0.25)' }}
          >
            P
          </div>
          <div 
            className="absolute -inset-2 border-4 border-blue-100 animate-ping opacity-20"
            style={{ borderRadius: '2.2rem' }}
          ></div>
        </div>

        <h1 className="text-3xl font-black tracking-tight text-slate-900">
          PrimeTrade<span className="text-blue-600">.ai</span>
        </h1>
        
        <div className="w-48 h-1.5 bg-slate-100 rounded-full mt-4 overflow-hidden">
          <div className="h-full bg-blue-600 animate-pulse origin-left"></div>
        </div>
        
        <p className="text-slate-400 text-[10px] font-bold mt-4 uppercase tracking-widest">
          Processing Intelligence
        </p>
      </div>
    </div>
  );
}
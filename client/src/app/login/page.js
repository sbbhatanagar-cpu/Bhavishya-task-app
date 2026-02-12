"use client";
import { useState } from "react";
import { useAuth } from "../../AuthContext";
import { toast } from "react-hot-toast";

export default function Login({ switchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await login(email, password);
    if (result.success) {
      toast.success("Welcome Back!");
      window.location.href = "/dashboard"; 
    } else {
      setIsSubmitting(false);
      toast.error(result.error);
    }
  };

  return (
    <div className="w-full px-2">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl shadow-blue-500/30 mx-auto mb-4 border border-blue-400/20 font-sans">P</div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">PrimeTrade.ai</h1>
        <p className="text-slate-400 font-medium mt-2">Sign in to your workspace</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1 text-left">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block ml-1">Email Address</label>
          <input className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 outline-none focus:ring-2 focus:ring-blue-500 text-white" type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block ml-1">Password</label>
          <input className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 outline-none focus:ring-2 focus:ring-blue-500 text-white" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button disabled={isSubmitting} type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 cursor-pointer mt-2 active:scale-95">
          {isSubmitting ? "Processing..." : "Sign In to Terminal"}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-white/5 pt-6">
        <p className="text-slate-400 text-sm">
          Don t have an account? 
          <button onClick={switchToSignup} className="text-blue-500 font-bold hover:text-blue-400 ml-2 transition cursor-pointer">Create Account</button>
        </p>
      </div>
    </div>
  );
}
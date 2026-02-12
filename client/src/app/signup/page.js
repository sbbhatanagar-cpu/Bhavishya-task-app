"use client";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function SignupPage({ switchToLogin }) {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setIsSubmitting(true);
    try {
      await axios.post("http://localhost:5000/api/auth/signup", formData);
      toast.success("Account created! Please login.");
      switchToLogin();
    } catch (err) {
      setIsSubmitting(false);
      toast.error(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="w-full px-2">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl shadow-blue-500/30 mx-auto mb-4 border border-blue-400/20 font-sans">P</div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Join PrimeTrade</h1>
        <p className="text-slate-400 font-medium mt-2">Start your professional trial</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1 text-left">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block ml-1">Full Name</label>
          <input className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 outline-none focus:ring-2 focus:ring-blue-500 text-white" type="text" placeholder="John Doe" onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block ml-1">Email Address</label>
          <input className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 outline-none focus:ring-2 focus:ring-blue-500 text-white" type="email" placeholder="john@example.com" onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block ml-1">Password</label>
          <input className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 outline-none focus:ring-2 focus:ring-blue-500 text-white" type="password" placeholder="Min. 6 characters" onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
        </div>
        <button disabled={isSubmitting} type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 cursor-pointer mt-4 active:scale-95">
          {isSubmitting ? "Creating Account..." : "Create Free Account"}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-white/5 pt-6">
        <p className="text-slate-400 text-sm">
          Already a member? 
          <button onClick={switchToLogin} className="text-blue-500 font-bold hover:text-blue-400 ml-2 transition cursor-pointer">Sign In</button>
        </p>
      </div>
    </div>
  );
}
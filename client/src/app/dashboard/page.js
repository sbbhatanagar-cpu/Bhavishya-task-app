"use client";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "../../AuthContext"; 
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";
import Image from "next/image";
import { LogOut, Search, CheckCircle, RefreshCw, Camera, Plus, Trash2 } from "lucide-react";

export default function Dashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [uploading, setUploading] = useState(false);

  const fetchTasks = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/");
      } else {
        setNewName(user.name || "");
        setAvatar(user.avatar || "");
        fetchTasks();
      }
    }
  }, [user, loading, router, fetchTasks]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    setAvatar(localUrl);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "my_app_preset"); 

    try {
      setUploading(true);
      const res = await fetch("https://api.cloudinary.com/v1_1/dhslllauh/image/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setAvatar(data.secure_url);
        toast.success("Image uploaded!");
      }
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put("http://localhost:5000/api/auth/profile", 
        { 
          name: newName, 
          avatar: avatar, 
          email: user?.email 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (res.data) {
        toast.success("Profile Updated!");
        setIsEditing(false);
        setTimeout(() => {
          window.location.reload(); 
        }, 500);
      }
    } catch (err) {
      toast.error("Save failed");
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:5000/api/tasks", { title: newTask }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks([res.data, ...tasks]);
      setNewTask("");
    } catch (err) { toast.error("Task failed"); }
  };

  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) { toast.error("Delete failed"); }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-slate-950">
      <RefreshCw className="animate-spin text-blue-500" size={40} />
    </div>
  );

  const displayImage = avatar || user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'default'}`;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-slate-900 border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
            {isEditing ? (
              <div className="space-y-6 text-center">
                <div className="relative w-32 h-32 mx-auto">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-blue-500 relative bg-slate-800">
                    <Image src={displayImage} alt="Preview" fill className="object-cover" unoptimized priority />
                  </div>
                  <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700 shadow-lg">
                    <Camera size={18} />
                    <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                  </label>
                </div>
                {uploading && <p className="text-blue-400 text-xs animate-pulse font-medium">Uploading...</p>}
                <input 
                  className="w-full bg-slate-800 p-4 rounded-2xl border border-white/10 text-white outline-none focus:border-blue-500 transition-all" 
                  value={newName} 
                  onChange={(e) => setNewName(e.target.value)} 
                />
                <button onClick={saveProfile} disabled={uploading} className="w-full bg-blue-600 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all">Save Changes</button>
                <button onClick={() => setIsEditing(false)} className="text-slate-500 text-sm hover:text-white transition">Cancel</button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-6">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white/5 shadow-xl bg-slate-800">
                  <Image src={displayImage} alt="User" fill className="object-cover" unoptimized priority />
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-black truncate w-48">{user?.name}</h2>
                  <p className="text-slate-500 text-sm font-medium">{user?.email}</p>
                </div>
                <div className="w-full space-y-3">
                    <button onClick={() => setIsEditing(true)} className="w-full bg-white/5 py-3 rounded-xl border border-white/10 hover:bg-white/10 transition font-bold">Edit Profile</button>
                    <button onClick={() => { logout(); router.push("/"); }} className="w-full flex items-center justify-center gap-2 text-red-500 font-bold py-3 hover:bg-red-500/10 rounded-xl transition">
                        <LogOut size={16} /> Sign Out
                    </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-3xl font-black italic">MY <span className="text-blue-500 underline underline-offset-8">TASKS</span></h1>
          
          <form onSubmit={addTask} className="flex gap-2 p-2 bg-slate-900 border border-white/5 rounded-2xl shadow-xl">
            <input 
              className="flex-1 bg-transparent p-3 outline-none text-white text-sm" 
              placeholder="What's your plan?" 
              value={newTask} 
              onChange={(e) => setNewTask(e.target.value)} 
            />
            <button type="submit" className="bg-blue-600 p-3 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all active:scale-95"><Plus size={20} /></button>
          </form>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              className="w-full bg-slate-900/50 p-4 pl-12 rounded-2xl border border-white/5 outline-none focus:border-blue-500 text-sm" 
              placeholder="Search tasks..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>

          <div className="space-y-3">
            {tasks.filter(t => t.title.toLowerCase().includes(searchTerm.toLowerCase())).map((task) => (
              <div key={task._id} className="group flex items-center justify-between p-5 bg-slate-900/40 border border-white/5 rounded-2xl hover:border-blue-500/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full border-2 border-blue-500/30 flex items-center justify-center group-hover:border-blue-500 transition-colors">
                    <CheckCircle size={14} className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="font-medium text-slate-200">{task.title}</span>
                </div>
                <button onClick={() => deleteTask(task._id)} className="p-2 text-slate-500 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
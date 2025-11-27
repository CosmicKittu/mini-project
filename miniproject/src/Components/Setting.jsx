import { useState, useEffect } from "react";
import { useLoginContext } from "../context/LoginContext";
import { User, DollarSign, Briefcase, Heart, TrendingUp, Moon, Sun, Trash2, Save, LogOut } from 'lucide-react';

const Setting = () => {
  const { userData, setUserData, logout } = useLoginContext();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  const [formData, setFormData] = useState({
    name: "",
    salary: "",
    incomeSource: "",
    interests: "",
    investmentTypes: "",
  });

  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        salary: userData.salary || "",
        incomeSource: userData.incomeSource || "",
        interests: userData.interests || "",
        investmentTypes: userData.investmentTypes || "",
      });
    }
  }, [userData]);

  // Theme Toggle Logic
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setUserData({ ...userData, ...formData });
    alert("Profile updated successfully!");
  };

  const handleClearData = async () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      try {
        const token = localStorage.getItem("jwt");
        const res = await fetch("http://localhost:5000/api/users/profile", {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          localStorage.clear();
          window.location.reload();
        } else {
          alert("Failed to delete account");
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("Error deleting account");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 space-y-8">
      <header>
        <h2 className="text-4xl font-extrabold text-gradient">
          Settings
        </h2>
        <p className="text-slate-400 mt-2">Manage your profile and application preferences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <section className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-400" /> Profile Details
          </h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Full Name</label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <input type="text" name="name" value={formData.name} onChange={handleChange}
                  className="w-full pl-10 p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Monthly Salary ($)</label>
              <div className="relative mt-1">
                <DollarSign className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <input type="number" name="salary" value={formData.salary} onChange={handleChange}
                  className="w-full pl-10 p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Income Source</label>
              <div className="relative mt-1">
                <Briefcase className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <select name="incomeSource" value={formData.incomeSource} onChange={handleChange}
                  className="w-full pl-10 p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition text-slate-300">
                  <option value="">Select Source</option>
                  <option value="Job">Job</option>
                  <option value="Business">Business</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Investments">Investments</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Financial Interests</label>
              <div className="relative mt-1">
                <Heart className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <input type="text" name="interests" value={formData.interests} onChange={handleChange} placeholder="e.g. Crypto, Real Estate"
                  className="w-full pl-10 p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Investment Types</label>
              <div className="relative mt-1">
                <TrendingUp className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <select name="investmentTypes" value={formData.investmentTypes} onChange={handleChange}
                  className="w-full pl-10 p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition text-slate-300">
                  <option value="">Select Type</option>
                  <option value="Long Term">Long Term</option>
                  <option value="Short Term">Short Term</option>
                  <option value="Day Trading">Day Trading</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
            </div>
            <button type="submit"
              className="w-full p-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg transition mt-4 flex justify-center items-center gap-2">
              <Save className="w-5 h-5" /> Save Changes
            </button>
          </form>
        </section>

        {/* App Settings */}
        <div className="space-y-8">
          <section className="glass-card p-6">
            <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center gap-2">
              <Moon className="w-5 h-5 text-purple-400" /> Appearance
            </h3>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700">
              <div>
                <p className="font-bold text-white">Dark Mode</p>
                <p className="text-sm text-slate-400">Toggle application theme</p>
              </div>
              <button onClick={toggleTheme}
                className={`p-3 rounded-full transition ${theme === 'dark' ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-400'}`}>
                {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
            </div>
          </section>

          <section className="glass-card p-6 border-rose-500/30">
            <h3 className="text-xl font-bold mb-6 text-rose-400 flex items-center gap-2">
              <Trash2 className="w-5 h-5" /> Danger Zone
            </h3>
            <div className="space-y-4">
              <button onClick={logout}
                className="w-full p-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition flex justify-center items-center gap-2">
                <LogOut className="w-5 h-5" /> Logout
              </button>
              <button onClick={handleClearData}
                className="w-full p-3 bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-600/50 font-bold rounded-xl transition flex justify-center items-center gap-2">
                <Trash2 className="w-5 h-5" /> Delete All Data
              </button>
              <p className="text-xs text-center text-rose-500/70">
                Warning: This will permanently delete your account and all local data.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Setting;
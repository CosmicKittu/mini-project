import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLoginContext } from '../context/LoginContext';
import { User, Mail, Lock, DollarSign, Briefcase, TrendingUp, Heart } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        salary: "",
        incomeSource: "",
        interests: "",
        investmentTypes: []
    });

    const navigate = useNavigate();
    const { setIsLogged, setJwt, setUserData } = useLoginContext();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (type) => {
        setFormData(prev => {
            const types = prev.investmentTypes.includes(type)
                ? prev.investmentTypes.filter(t => t !== type)
                : [...prev.investmentTypes, type];
            return { ...prev, investmentTypes: types };
        });
    };

    async function registerUser() {
        // Simulating API call for now since backend might not support new fields yet
        // In a real app, you'd send all formData to the backend
        try {
            const res = await fetch("http://localhost:5000/api/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    salary: formData.salary,
                    incomeSource: formData.incomeSource,
                    interests: formData.interests,
                    investmentTypes: formData.investmentTypes.join(", ")
                })
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message || "Registration failed");
            }

            const data = await res.json();

            if (!data.token) {
                throw new Error("No token received");
            }

            setJwt(data.token);
            setIsLogged(true);
            localStorage.setItem("jwt", data.token);

            // Save extended profile to Context/Local Storage
            setUserData({
                name: formData.name,
                email: formData.email,
                salary: formData.salary,
                incomeSource: formData.incomeSource,
                interests: formData.interests,
                investmentTypes: formData.investmentTypes
            });

            navigate("/dash");

        } catch (err) {
            console.error("Registration error:", err.message);
            alert(err.message);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password || !formData.name) {
            alert("Please fill in all required fields");
            return;
        }
        registerUser();
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-4 py-12">
            <div className="w-full max-w-2xl glass-card p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

                <h2 className="text-3xl font-bold mb-2 text-center text-gradient">Create Your Financial Profile</h2>
                <p className="text-slate-400 text-center mb-8">Start your journey to financial freedom</p>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>

                    {/* Personal Info */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-indigo-400 border-b border-white/10 pb-2">Personal Info</h3>

                        <div className="relative">
                            <User className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange}
                                className="w-full bg-slate-900/50 pl-10 p-3 rounded-lg border border-slate-700 focus:border-indigo-500 outline-none transition-all" required />
                        </div>

                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                            <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange}
                                className="w-full bg-slate-900/50 pl-10 p-3 rounded-lg border border-slate-700 focus:border-indigo-500 outline-none transition-all" required />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                            <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange}
                                className="w-full bg-slate-900/50 pl-10 p-3 rounded-lg border border-slate-700 focus:border-indigo-500 outline-none transition-all" required />
                        </div>
                    </div>

                    {/* Financial Profile */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-purple-400 border-b border-white/10 pb-2">Financial Profile</h3>

                        <div className="relative">
                            <DollarSign className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                            <input type="number" name="salary" placeholder="Annual Salary (USD)" value={formData.salary} onChange={handleChange}
                                className="w-full bg-slate-900/50 pl-10 p-3 rounded-lg border border-slate-700 focus:border-purple-500 outline-none transition-all" />
                        </div>

                        <div className="relative">
                            <Briefcase className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                            <select name="incomeSource" value={formData.incomeSource} onChange={handleChange}
                                className="w-full bg-slate-900/50 pl-10 p-3 rounded-lg border border-slate-700 focus:border-purple-500 outline-none transition-all text-slate-300">
                                <option value="">Select Income Source</option>
                                <option value="Salary">Salary</option>
                                <option value="Business">Business</option>
                                <option value="Freelance">Freelance</option>
                                <option value="Investments">Investments</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="relative">
                            <Heart className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
                            <input type="text" name="interests" placeholder="Interests (e.g. Tech, Real Estate)" value={formData.interests} onChange={handleChange}
                                className="w-full bg-slate-900/50 pl-10 p-3 rounded-lg border border-slate-700 focus:border-purple-500 outline-none transition-all" />
                        </div>
                    </div>

                    {/* Investment Preferences */}
                    <div className="md:col-span-2 space-y-4">
                        <h3 className="text-lg font-semibold text-pink-400 border-b border-white/10 pb-2">Investment Preferences</h3>
                        <div className="flex flex-wrap gap-3">
                            {['Stocks', 'Crypto', 'Mutual Funds', 'Real Estate', 'Bonds', 'ETFs'].map((type) => (
                                <button key={type} type="button"
                                    onClick={() => handleCheckboxChange(type)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${formData.investmentTypes.includes(type)
                                        ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-lg'
                                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-2 mt-6">
                        <button type="submit"
                            className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-indigo-500/25 transition-all transform hover:-translate-y-1">
                            Complete Registration
                        </button>
                    </div>
                </form>

                <p className="text-slate-400 mt-6 text-center text-sm">
                    Already have an account? {" "}
                    <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium hover:underline">Login here</Link>
                </p>
            </div>
        </div>
    );
}
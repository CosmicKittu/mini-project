import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity, Plus, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { generateFinancialAdvice } from "../services/GeminiService";

const Financial = () => {
    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        date: "",
        category: "",
        type: "Expense", // Income or Expense
        paymentMethod: "Cash",
    });

    const [aiAdvice, setAiAdvice] = useState("");
    const [isAdviceLoading, setIsAdviceLoading] = useState(false);

    const queryClient = useQueryClient();

    // Fetch Financial Records
    const fetchRecords = async () => {
        const token = localStorage.getItem("jwt");
        // Mocking data if fetch fails or for demo purposes if backend isn't ready for 'type'
        try {
            const res = await fetch("http://localhost:5000/api/financial", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error("Failed to fetch records");
            return res.json();
        } catch (error) {
            console.warn("Using mock data as backend might be unreachable", error);
            return [];
        }
    };

    const { data: records = [], isLoading, isError } = useQuery({
        queryKey: ["financialRecords"],
        queryFn: fetchRecords,
    });

    // Fetch Market Data (CoinGecko)
    const fetchMarketData = async () => {
        const res = await fetch(
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false"
        );
        if (!res.ok) throw new Error("Failed to fetch market data");
        return res.json();
    };

    const { data: marketData, isLoading: isMarketLoading } = useQuery({
        queryKey: ["marketData"],
        queryFn: fetchMarketData,
        staleTime: 60000,
    });

    // Add Record Mutation
    const addRecordMutation = useMutation({
        mutationFn: async (newRecord) => {
            const token = localStorage.getItem("jwt");
            const res = await fetch("http://localhost:5000/api/financial", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(newRecord),
            });
            if (!res.ok) throw new Error("Failed to add record");
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["financialRecords"]);
            setFormData({
                description: "",
                amount: "",
                date: "",
                category: "",
                type: "Expense",
                paymentMethod: "Cash",
            });
        },
    });

    // Delete Record Mutation
    const deleteRecordMutation = useMutation({
        mutationFn: async (id) => {
            const token = localStorage.getItem("jwt");
            const res = await fetch(`http://localhost:5000/api/financial/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error("Failed to delete record");
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["financialRecords"]);
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addRecordMutation.mutate(formData);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenerateAdvice = async () => {
        if (records.length === 0) return;
        setIsAdviceLoading(true);
        const advice = await generateFinancialAdvice(records);
        setAiAdvice(advice);
        setIsAdviceLoading(false);
    };

    // Derived Statistics
    const stats = useMemo(() => {
        let totalIncome = 0;
        let totalExpense = 0;
        const categoryData = {};

        records.forEach(record => {
            const amount = parseFloat(record.amount);
            // Assuming backend supports 'type', otherwise defaulting to Expense behavior or checking category
            // For now, let's assume we can add 'type' to the record or infer it. 
            // Since existing records might not have 'type', we'll default to Expense unless specified.
            const type = record.type || "Expense";

            if (type === "Income") {
                totalIncome += amount;
            } else {
                totalExpense += amount;
                categoryData[record.category] = (categoryData[record.category] || 0) + amount;
            }
        });

        const pieData = Object.keys(categoryData).map(key => ({ name: key, value: categoryData[key] }));

        return { totalIncome, totalExpense, pieData };
    }, [records]);

    const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#10b981', '#3b82f6'];

    if (isLoading) return <div className="flex justify-center items-center h-screen text-cyan-400 animate-pulse">Loading Financial Data...</div>;

    return (
        <div className="min-h-screen bg-slate-950 text-white p-6 space-y-8">

            {/* Header */}
            <header className="flex justify-between items-center">
                <div>
                    <h2 className="text-4xl font-extrabold text-gradient">
                        Financial Hub
                    </h2>
                    <p className="text-slate-400 mt-2">Manage your wealth with AI-powered insights.</p>
                </div>
                <div className="flex gap-4">
                    <div className="glass-card p-4 px-6 text-center">
                        <p className="text-sm text-slate-400">Total Income</p>
                        <p className="text-2xl font-bold text-emerald-400">+${stats.totalIncome.toLocaleString()}</p>
                    </div>
                    <div className="glass-card p-4 px-6 text-center">
                        <p className="text-sm text-slate-400">Total Expenses</p>
                        <p className="text-2xl font-bold text-rose-400">-${stats.totalExpense.toLocaleString()}</p>
                    </div>
                </div>
            </header>

            {/* AI Advice Section */}
            <section className="glass-card p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500"></div>
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-cyan-400" /> AI Financial Advisor
                    </h3>
                    <button
                        onClick={handleGenerateAdvice}
                        disabled={isAdviceLoading || records.length === 0}
                        className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg text-sm font-bold shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isAdviceLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        {aiAdvice ? "Regenerate Advice" : "Get AI Advice"}
                    </button>
                </div>
                {aiAdvice ? (
                    <div className="prose prose-invert max-w-none text-slate-300">
                        <p className="whitespace-pre-line">{aiAdvice}</p>
                    </div>
                ) : (
                    <p className="text-slate-500 italic">
                        {records.length > 0 ? "Click the button to get personalized financial advice based on your transactions." : "Add some transactions to get AI advice."}
                    </p>
                )}
            </section>

            {/* Charts Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Expense Breakdown */}
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-purple-400" /> Expense Breakdown
                    </h3>
                    <div className="h-64 w-full">
                        {stats.pieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={stats.pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {stats.pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-slate-500">No expense data yet</div>
                        )}
                    </div>
                </div>

                {/* Market Overview */}
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-cyan-400" /> Market Movers (Crypto)
                    </h3>
                    {isMarketLoading ? (
                        <div className="text-slate-500">Loading market data...</div>
                    ) : (
                        <div className="space-y-4">
                            {marketData?.map((coin) => (
                                <div key={coin.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition">
                                    <div className="flex items-center gap-3">
                                        <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                                        <div>
                                            <p className="font-bold">{coin.name}</p>
                                            <p className="text-xs text-slate-400">{coin.symbol.toUpperCase()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold">${coin.current_price.toLocaleString()}</p>
                                        <p className={`text-sm ${coin.price_change_percentage_24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                            {coin.price_change_percentage_24h > 0 ? '+' : ''}{coin.price_change_percentage_24h.toFixed(2)}%
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Add Record Form */}
            <section className="glass-card p-6">
                <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-indigo-400" /> Add New Transaction
                </h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                    <div className="lg:col-span-2">
                        <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange}
                            className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition" required />
                    </div>
                    <div>
                        <input type="number" name="amount" placeholder="Amount" value={formData.amount} onChange={handleChange}
                            className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition" required />
                    </div>
                    <div>
                        <select name="type" value={formData.type} onChange={handleChange}
                            className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition text-slate-300">
                            <option value="Expense">Expense</option>
                            <option value="Income">Income</option>
                        </select>
                    </div>
                    <div>
                        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange}
                            className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none transition" required />
                    </div>
                    <div>
                        <button type="submit" disabled={addRecordMutation.isPending}
                            className="w-full h-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg transition">
                            {addRecordMutation.isPending ? "Adding..." : "Add"}
                        </button>
                    </div>
                </form>
            </section>

            {/* Records Table */}
            <section className="glass-card overflow-hidden">
                <div className="p-6 border-b border-slate-700/50">
                    <h3 className="text-xl font-bold text-slate-200">Transaction History</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 text-slate-400 uppercase text-xs tracking-wider">
                            <tr>
                                <th className="p-4 font-semibold">Date</th>
                                <th className="p-4 font-semibold">Description</th>
                                <th className="p-4 font-semibold">Type</th>
                                <th className="p-4 font-semibold">Category</th>
                                <th className="p-4 font-semibold">Amount</th>
                                <th className="p-4 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {records.map((record) => (
                                <tr key={record._id} className="hover:bg-white/5 transition">
                                    <td className="p-4 text-slate-300">{new Date(record.date || Date.now()).toLocaleDateString()}</td>
                                    <td className="p-4 font-medium text-white">{record.description}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${record.type === 'Income' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                            {record.type || 'Expense'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-slate-400">{record.category}</td>
                                    <td className={`p-4 font-bold ${record.type === 'Income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        ${record.amount}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => deleteRecordMutation.mutate(record._id)}
                                            className="text-slate-400 hover:text-rose-400 transition p-2 hover:bg-rose-500/10 rounded-lg">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {records.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-slate-500">
                                        No transactions found. Start by adding one above.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default Financial;

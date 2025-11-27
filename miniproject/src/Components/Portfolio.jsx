
import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Plus, Trash2, RefreshCw, Sparkles, Loader2 } from 'lucide-react';
import { generatePortfolioAnalysis } from "../services/GeminiService";
import { useLoginContext } from "../context/LoginContext";

const Portfolio = () => {
  const { jwt } = useLoginContext();
  const queryClient = useQueryClient();
  const API_URL = "http://localhost:5000/api/assets";

  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    type: "Crypto",
    quantity: "",
    buyPrice: "",
  });

  const [aiAnalysis, setAiAnalysis] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  // Fetch Crypto Prices from Binance
  const fetchCryptoPrices = async () => {
    const res = await fetch("https://api.binance.com/api/v3/ticker/price");
    if (!res.ok) throw new Error("Failed to fetch prices");
    const data = await res.json();
    return data.reduce((acc, item) => {
      acc[item.symbol] = parseFloat(item.price);
      return acc;
    }, {});
  };

  const { data: prices, isLoading: isPricesLoading, refetch } = useQuery({
    queryKey: ["cryptoPrices"],
    queryFn: fetchCryptoPrices,
    refetchInterval: 10000,
  });

  // Fetch Assets from Backend
  const { data: assets = [], isLoading: isAssetsLoading, isError } = useQuery({
    queryKey: ["portfolioAssets"],
    queryFn: async () => {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      if (!res.ok) throw new Error("Failed to fetch assets");
      return res.json();
    },
    enabled: !!jwt,
  });

  // Add Asset Mutation
  const addAssetMutation = useMutation({
    mutationFn: async (newAsset) => {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify(newAsset),
      });
      if (!res.ok) throw new Error("Failed to add asset");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["portfolioAssets"]);
      setFormData({ name: "", symbol: "", type: "Crypto", quantity: "", buyPrice: "" });
    },
  });

  // Delete Asset Mutation
  const deleteAssetMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${jwt}` },
      });
      if (!res.ok) throw new Error("Failed to delete asset");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["portfolioAssets"]);
    },
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addAssetMutation.mutate({
      ...formData,
      quantity: parseFloat(formData.quantity),
      buyPrice: parseFloat(formData.buyPrice),
      symbol: formData.symbol.toUpperCase(),
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this asset?")) {
      deleteAssetMutation.mutate(id);
    }
  };

  const handleAnalyzePortfolio = async () => {
    if (assets.length === 0) return;
    setIsAnalyzing(true);
    const analysis = await generatePortfolioAnalysis(assets);
    setAiAnalysis(analysis);
    setIsAnalyzing(false);
  };

  // Calculate Portfolio Stats
  const portfolioStats = useMemo(() => {
    let totalValue = 0;
    let totalCost = 0;
    const assetPerformance = assets.map(asset => {
      let currentPrice = asset.buyPrice; // Default to buy price if no live data

      if (asset.type === "Crypto" && prices) {
        // Try to find price with USDT pair if not specified
        const symbol = asset.symbol.endsWith("USDT") ? asset.symbol : `${asset.symbol} USDT`;
        if (prices[symbol]) {
          currentPrice = prices[symbol];
        }
      }

      const currentValue = currentPrice * asset.quantity;
      const costBasis = asset.buyPrice * asset.quantity;

      totalValue += currentValue;
      totalCost += costBasis;

      return {
        ...asset,
        currentPrice,
        currentValue,
        pnl: currentValue - costBasis,
        pnlPercent: ((currentValue - costBasis) / costBasis) * 100
      };
    });

    return {
      totalValue,
      totalCost,
      totalPnl: totalValue - totalCost,
      totalPnlPercent: totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0,
      assets: assetPerformance
    };
  }, [assets, prices]);

  const pieData = portfolioStats.assets.map(a => ({ name: a.name, value: a.currentValue }));
  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#10b981', '#3b82f6'];

  if (!jwt) return <div className="p-10 text-center text-slate-400">Please log in to view your portfolio.</div>;
  if (isAssetsLoading) return <div className="flex justify-center items-center h-screen"><Loader2 className="w-10 h-10 text-indigo-500 animate-spin" /></div>;
  if (isError) return <div className="p-10 text-center text-rose-400">Error loading assets. Please check backend connection.</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-extrabold text-gradient">
            My Portfolio
          </h2>
          <p className="text-slate-400 mt-2">Track your wealth across different asset classes.</p>
        </div>
        <button onClick={() => refetch()} className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition" title="Refresh Prices">
          <RefreshCw className={`w - 5 h - 5 text - cyan - 400 ${isPricesLoading ? 'animate-spin' : ''} `} />
        </button>
      </header>

      {/* Portfolio Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
          <p className="text-slate-400 mb-2">Total Value</p>
          <div className="text-4xl font-bold text-white">${portfolioStats.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        </div>
        <div className="glass-card p-6 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
          <p className="text-slate-400 mb-2">Total Profit/Loss</p>
          <div className={`text - 4xl font - bold ${portfolioStats.totalPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'} `}>
            {portfolioStats.totalPnl >= 0 ? '+' : ''}${portfolioStats.totalPnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="glass-card p-6 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-rose-500"></div>
          <p className="text-slate-400 mb-2">Return</p>
          <div className={`text - 4xl font - bold ${portfolioStats.totalPnlPercent >= 0 ? 'text-emerald-400' : 'text-rose-400'} `}>
            {portfolioStats.totalPnlPercent >= 0 ? '+' : ''}{portfolioStats.totalPnlPercent.toFixed(2)}%
          </div>
        </div>
      </section>

      {/* AI Analysis Section */}
      <section className="glass-card p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" /> AI Portfolio Analyst
          </h3>
          <button
            onClick={handleAnalyzePortfolio}
            disabled={isAnalyzing || assets.length === 0}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg text-sm font-bold shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {aiAnalysis ? "Re-Analyze" : "Analyze Portfolio"}
          </button>
        </div>
        {aiAnalysis ? (
          <div className="prose prose-invert max-w-none text-slate-300">
            <p className="whitespace-pre-line">{aiAnalysis}</p>
          </div>
        ) : (
          <p className="text-slate-500 italic">
            {assets.length > 0 ? "Click the button to get an AI assessment of your portfolio's risk and diversification." : "Add assets to get AI analysis."}
          </p>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Asset Form */}
        <section className="glass-card p-6 h-fit">
          <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center gap-2">
            <Plus className="w-5 h-5 text-indigo-400" /> Add New Asset
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Asset Name</label>
              <input type="text" name="name" placeholder="e.g. Bitcoin" value={formData.name} onChange={handleChange}
                className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none mt-1 transition" required />
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Symbol (for Live Price)</label>
              <input type="text" name="symbol" placeholder="e.g. BTC" value={formData.symbol} onChange={handleChange}
                className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none mt-1 transition" />
              <p className="text-xs text-slate-500 mt-1">Use ticker symbol (e.g. BTC, ETH, SOL) for live updates.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold">Type</label>
                <select name="type" value={formData.type} onChange={handleChange}
                  className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none mt-1 transition text-slate-300">
                  <option value="Crypto">Crypto</option>
                  <option value="Stock">Stock</option>
                  <option value="Mutual Fund">Mutual Fund</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase font-bold">Quantity</label>
                <input type="number" name="quantity" placeholder="0.00" value={formData.quantity} onChange={handleChange}
                  className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none mt-1 transition" required />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-bold">Buy Price ($)</label>
              <input type="number" name="buyPrice" placeholder="0.00" value={formData.buyPrice} onChange={handleChange}
                className="w-full p-3 bg-slate-900/50 rounded-xl border border-slate-700 focus:border-indigo-500 outline-none mt-1 transition" required />
            </div>
            <button type="submit"
              className="w-full p-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg transition mt-4">
              Add to Portfolio
            </button>
          </form>
        </section>

        {/* Assets List & Chart */}
        <section className="lg:col-span-2 space-y-6">
          {/* Allocation Chart */}
          {assets.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-4 text-slate-200">Asset Allocation</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell - ${index} `} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* List */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4 text-slate-200">Your Holdings</h3>
            <div className="space-y-3">
              {portfolioStats.assets.length === 0 ? (
                <p className="text-slate-500 text-center py-10">No assets added yet.</p>
              ) : (
                portfolioStats.assets.map((asset) => (
                  <div key={asset.id} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700/50 hover:border-indigo-500/50 transition group">
                    <div className="flex items-center gap-4">
                      <div className={`w - 10 h - 10 rounded - full flex items - center justify - center text - lg font - bold ${asset.pnl >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'} `}>
                        {asset.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{asset.name} <span className="text-xs text-slate-500 font-normal">{asset.symbol}</span></h4>
                        <p className="text-sm text-slate-400">{asset.quantity} Units @ ${asset.buyPrice}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white text-lg">${asset.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                      <div className={`text - sm font - medium flex items - center justify - end gap - 1 ${asset.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'} `}>
                        {asset.pnl >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {asset.pnl >= 0 ? '+' : ''}{asset.pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({asset.pnlPercent.toFixed(2)}%)
                      </div>
                    </div>
                    <button onClick={() => handleDelete(asset.id)}
                      className="ml-4 p-2 text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;
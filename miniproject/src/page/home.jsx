import { Link } from "react-router-dom";
import { TrendingUp, Shield, Zap, ArrowRight, BarChart3, PieChart } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <header className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">FinDash<span className="text-indigo-400">AI</span></h1>
        </div>
        <nav className="hidden md:flex gap-8 text-slate-300 font-medium">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/login" className="hover:text-white transition">Login</Link>
        </nav>
        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2 text-slate-300 hover:text-white font-medium transition">Login</Link>
          <Link to="/register" className="px-5 py-2 bg-white text-slate-900 hover:bg-slate-200 font-bold rounded-full transition shadow-lg shadow-indigo-500/20">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-6 py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-md mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-sm text-slate-300 font-medium">AI-Powered Financial Intelligence</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight max-w-4xl">
          Master Your Wealth with <br />
          <span className="text-gradient bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Intelligent Analytics</span>
        </h2>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Track your portfolio, analyze market trends, and get personalized investment advice powered by Gemini AI. All in one premium dashboard.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-xl shadow-indigo-500/25 transition flex items-center justify-center gap-2 group">
            Start for Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/about" className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white border border-slate-700 hover:border-slate-600 font-bold rounded-xl backdrop-blur-md transition flex items-center justify-center">
            View Demo
          </Link>
        </div>

        {/* Dashboard Preview (Mockup) */}
        <div className="mt-20 w-full max-w-5xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
              </div>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50 group-hover:opacity-100 transition duration-700">
              <div className="h-32 bg-slate-800/50 rounded-xl animate-pulse"></div>
              <div className="h-32 bg-slate-800/50 rounded-xl animate-pulse delay-75"></div>
              <div className="h-32 bg-slate-800/50 rounded-xl animate-pulse delay-150"></div>
              <div className="col-span-1 md:col-span-2 h-64 bg-slate-800/50 rounded-xl animate-pulse delay-200"></div>
              <div className="h-64 bg-slate-800/50 rounded-xl animate-pulse delay-300"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-slate-500 font-medium tracking-widest uppercase">Interactive Dashboard Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Why Choose FinDash AI?</h3>
            <p className="text-slate-400 max-w-2xl mx-auto">Experience the future of personal finance management with our cutting-edge features.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 hover:-translate-y-2 transition duration-300">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">AI-Powered Insights</h3>
              <p className="text-slate-400 leading-relaxed">
                Get real-time analysis of your spending habits and investment portfolio using advanced Gemini AI models.
              </p>
            </div>

            <div className="glass-card p-8 hover:-translate-y-2 transition duration-300">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <PieChart className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Smart Portfolio</h3>
              <p className="text-slate-400 leading-relaxed">
                Track crypto, stocks, and mutual funds in one place with live price updates and P&L calculation.
              </p>
            </div>

            <div className="glass-card p-8 hover:-translate-y-2 transition duration-300">
              <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Bank-Grade Security</h3>
              <p className="text-slate-400 leading-relaxed">
                Your financial data is encrypted and secure. We prioritize your privacy and data protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800/50 relative z-10 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} FinDash AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home;
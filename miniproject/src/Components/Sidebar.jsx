import { NavLink } from "react-router-dom";
import { LayoutDashboard, PieChart, Settings, Newspaper, DollarSign, TrendingUp } from 'lucide-react';

export default function Sidebar() {
  const menu = [
    { label: "Dashboard", path: "/dash", icon: LayoutDashboard, end: true },
    { label: "Portfolio", path: "/dash/portfolio", icon: PieChart },
    { label: "Financial Data", path: "/dash/financial", icon: DollarSign },
    { label: "Market News", path: "/dash/news", icon: Newspaper },
    { label: "Settings", path: "/dash/setting", icon: Settings },
  ];

  return (
    <div className="h-full w-64 bg-slate-950 border-r border-slate-800 text-white p-4 flex flex-col">
      <div className="flex items-center gap-2 px-2 mb-8 mt-2">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">FinDash<span className="text-indigo-400">AI</span></h2>
      </div>

      <nav className="flex-1 space-y-1">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 font-medium"
                : "text-slate-400 hover:bg-slate-900 hover:text-white"
              }`
            }
          >
            <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110`} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-slate-900/50 rounded-xl border border-slate-800">
        <p className="text-xs text-slate-500 mb-2">Logged in as User</p>
        <div className="text-xs font-mono text-slate-600 truncate">session_active</div>
      </div>
    </div>
  );
}

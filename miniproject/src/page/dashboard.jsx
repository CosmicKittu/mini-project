import Sidebar from "../Components/Sidebar";
import { Outlet } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 bg-[#0F1624] text-white p-6 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}

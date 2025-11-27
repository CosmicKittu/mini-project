import { NavLink, useNavigate } from "react-router-dom";
import { useLoginContext } from "../context/LoginContext";

export default function Header() {
  const { isLogged, logout } = useLoginContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = "hover:text-cyan-400 transition";

  return (
    <nav className="flex items-center justify-between bg-gray-900 text-white px-6 py-4 shadow-md">

      <div className="flex items-center gap-3">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-8 h-8 rounded-full border border-gray-600"
        />
        <span className="font-semibold text-lg">FinDash AI</span>
      </div>

      <ul className="flex gap-6 font-medium items-center">
        <li><NavLink to="/" className={linkClass}>Home</NavLink></li>

        {!isLogged && (
          <li><NavLink to="/login" className={linkClass}>Login</NavLink></li>
        )}

        {isLogged && (
          <>
            <li><NavLink to="/dash" className={linkClass}>Dashboard</NavLink></li>
            <li><NavLink to="/dash/financial" className={linkClass}>Financial Data</NavLink></li>
          </>
        )}

        <li><NavLink to="/about" className={linkClass}>About</NavLink></li>

        {isLogged && (
          <li>
            <button onClick={handleLogout} className="hover:text-red-400 transition">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

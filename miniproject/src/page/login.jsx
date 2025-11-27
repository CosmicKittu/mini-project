import { Link, useNavigate } from "react-router-dom";
import {useLoginContext} from '../context/LoginContext';
import { useState, useEffect } from "react";

const Login = () => {
    const { isLogged, setIsLogged, logout, jwt, setJwt } = useLoginContext();
    const [Email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const navigate = useNavigate();

    async function fetchUser() {
        try {
            const res = await fetch("http://localhost:5000/api/users/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: Email, password: pass })
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message || "Login failed");
            }

            const data = await res.json();

            if (!data.token) {
                throw new Error("No token received");
            }

            setJwt(data.token);
            setIsLogged(true);
            localStorage.setItem("jwt", data.token);
            console.log(data.token);

        } catch (err) {
            console.error("Login error:", err.message);
            alert(err.message);
            setIsLogged(false);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!Email || !pass) {
            alert("Enter email and password");
            return;
        }

        fetchUser();
        // if(isLogged){
        // }
        navigate("/dash");

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0A0F1F] text-white px-4">
            <div className="w-full max-w-md bg-[#101827] p-8 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>


                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-[#0A0F1F] p-3 rounded-lg border border-gray-700 focus:border-cyan-400 outline-none"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        className="bg-[#0A0F1F] p-3 rounded-lg border border-gray-700 focus:border-cyan-400 outline-none"
                    />


                    <button
                        type="submit"
                        className="w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-lg font-semibold transition"
                    >
                        Login
                    </button>
                </form>


                <p className="text-gray-400 mt-4 text-center text-sm">
                    Don't have an account? {" "}
                    <Link to="/register" className="text-cyan-400 hover:underline">Register</Link>
                </p>
            </div>
        </div>
    )
}

export default Login;
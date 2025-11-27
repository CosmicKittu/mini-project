import { createContext, useEffect } from "react";
import { useContext, useState } from "react";


export const LoginContext = createContext();

export function LoginProvider({ children }) {
    const [isLogged, setIsLogged] = useState(false);
    const [jwt, setJwt] = useState("")

    useEffect(() => {
        const token = localStorage.getItem('jwt')
        if (token == null) {
            setIsLogged(false);
        } else { setJwt(token) }
    }, [])

    const logout = () => {
        localStorage.removeItem('jwt')
        setJwt(null);
        setIsLogged(false)
    }
    const [userData, setUserData] = useState(() => {
        const saved = localStorage.getItem('userData');
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (userData) {
            localStorage.setItem('userData', JSON.stringify(userData));
        } else {
            localStorage.removeItem('userData');
        }
    }, [userData]);

    return (
        <LoginContext.Provider value={{ isLogged, setIsLogged, logout, jwt, setJwt, userData, setUserData }}>
            {children}
        </LoginContext.Provider>
    );
}

export function useLoginContext() {
    return useContext(LoginContext);
}
import {createContext, useContext, useEffect, useState, type ReactNode} from "react";

const TOKEN_KEY = "token";
const USUARIO_KEY = "usuario";

export interface UsuarioSesion {
    id: string;
    nombre: string;
    email: string;
    rol: string;
}

interface AuthContextValue {
    token: string | null;
    usuario: UsuarioSesion | null;
    isAuthenticated: boolean;
    isChecking: boolean;
    login: (token: string, usuario?: UsuarioSesion) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({children}: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem(TOKEN_KEY)
    );
    const [usuario, setUsuario] = useState<UsuarioSesion | null>(() => {
        const datos = localStorage.getItem(USUARIO_KEY);
        return datos ? (JSON.parse(datos) as UsuarioSesion) : null;
    });
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        setIsChecking(false);
    }, []);

    function login(nuevoToken: string, nuevoUsuario?: UsuarioSesion) {
        localStorage.setItem(TOKEN_KEY, nuevoToken);
        setToken(nuevoToken);
        if (nuevoUsuario) {
            localStorage.setItem(USUARIO_KEY, JSON.stringify(nuevoUsuario));
            setUsuario(nuevoUsuario);
        }
    }

    function logout() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USUARIO_KEY);
        setToken(null);
        setUsuario(null);
    }

    return (
        <AuthContext.Provider
            value={{token, usuario, isAuthenticated: !!token, isChecking, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    return ctx;
}
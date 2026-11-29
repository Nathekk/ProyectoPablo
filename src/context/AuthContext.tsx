import {createContext, useContext, useState, type ReactNode} from "react";

//esto es para que los datos peudan mantenerse aunque se recarge la pagina
const TOKEN_KEY = "token"; //almacena token auth
const USUARIO_KEY = "usuario"; //info del usuario


export interface UsuarioSesion {
    id: string;
    nombre: string;
    email: string;
    rol: string;
}

//Que info y funciones estaran disponibles para el contexto de autenticacion
interface AuthContextValue {
    token: string | null;
    usuario: UsuarioSesion | null;
    isAuthenticated: boolean;
    login: (token: string, usuario?: UsuarioSesion) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

//Auth provider proporciona la info de autenticacion as us componentes hijos
export function AuthProvider({children}: { children: ReactNode }) {
    //creamos un estado llamado token, que contiene el valor actual y setToken que permite modificarlo, el localstorage en este caso es por si existe token se recupera, sino sera null
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem(TOKEN_KEY)
    );
    //Estado del usuario, algo parecido a lo de arriba
    const [usuario, setUsuario] = useState<UsuarioSesion | null>(() => {
        const datos = localStorage.getItem(USUARIO_KEY);
        return datos ? (JSON.parse(datos) as UsuarioSesion) : null;
    });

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
            value={{token, usuario, isAuthenticated: !!token, login, logout,}}>
            {children}
        </AuthContext.Provider>
    );
}

// Hook para permite utilizar el contexto desde cualquier componente
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    return ctx;
}
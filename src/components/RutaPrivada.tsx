import {Navigate} from "react-router";
import type {ReactNode} from "react";
import {useAuth} from "../context/AuthContext.tsx";

interface Props {
    children: ReactNode;
    soloAdmin?: boolean;
}

function RutaPrivada({children, soloAdmin = true}: Props) {
    const {isAuthenticated, usuario} = useAuth();

    if (!isAuthenticated) return <Navigate to="/login" replace/>;

    if (soloAdmin && usuario?.rol !== "admin") return <Navigate to="/login" replace/>;

    return <>{children}</>;
}

export default RutaPrivada;
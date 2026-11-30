import {Navigate} from "react-router";
import type {ReactNode} from "react";
import {useAuth} from "../context/AuthContext.tsx";
import Cargando from "./layout/Cargando.tsx";

interface Props {
    children: ReactNode;
    soloAdmin?: boolean;
}

function RutaPrivada({children, soloAdmin = false}: Props) {
    const {isAuthenticated, isChecking, usuario} = useAuth();

    if (isChecking) return <Cargando/>;

    if (!isAuthenticated) return <Navigate to="/login" replace/>;
    if (soloAdmin && usuario?.rol !== "admin") return <Navigate to="/login" replace/>;

    return <>{children}</>;
}

export default RutaPrivada;
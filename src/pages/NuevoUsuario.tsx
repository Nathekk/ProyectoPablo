import {usePost} from "../hooks/usePost";
import {useNavigate} from "react-router";
import type {CrearUsuario, Usuario} from "../Typescript/Usuario.ts";
import FormularioUsuario from "../components/FormularioUsuario.tsx";
import {API_URL} from "../utils/api.ts";

function NuevoUsuario() {
    const navigate = useNavigate();
    const {isLoading, error, post} =
        usePost<Usuario, CrearUsuario>(API_URL + "/usuarios/");

    async function Guardar(datos: CrearUsuario) {
        const creado = await post(datos);
        if (creado) navigate("/usuarios");
    }

    return (
        <FormularioUsuario
            onGuardar={Guardar}
            isLoading={isLoading}
            error={error}
        />
    );
}

export default NuevoUsuario;
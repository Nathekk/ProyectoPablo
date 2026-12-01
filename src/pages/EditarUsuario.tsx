import {useGet} from "../hooks/useGet";
import {usePut} from "../hooks/usePut";
import {useParams, useNavigate} from "react-router";
import Cargando from "../components/layout/Cargando.tsx";
import type {CrearUsuario, Usuario} from "../Typescript/Usuario.ts";
import FormularioUsuario from "../components/FormularioUsuario.tsx";
import {API_URL} from "../utils/api.ts";

function EditarUsuario() {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();

    const {data: usuario, isLoading: loadingGet, error: errorGet} =
        useGet<Usuario>( API_URL +`/usuarios/${id}/`);

    const {isLoading, error, actualizar} =
        usePut<Usuario, CrearUsuario>( API_URL +`/usuarios/${id}/`);

    async function Guardar(datos: CrearUsuario) {
        const actualizado = await actualizar(datos);
        if (actualizado) navigate("/usuarios");
    }

    if (loadingGet) return <Cargando />;
    if (errorGet) return <p>Error: {errorGet}</p>;
    if (!usuario) return null;

    return (
        <FormularioUsuario key={usuario.id} usuarioObtenido={usuario} onGuardar={Guardar} isLoading={isLoading}
                           error={error}/>
    );
}

export default EditarUsuario;
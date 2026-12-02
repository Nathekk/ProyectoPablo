import {BotonRojo} from "./ui/Boton.tsx";
import ModalConfirmacion from "./ui/Modal.tsx";
import {useDelete} from "../hooks/useDelete.ts";
import {useState} from "react";
import {API_URL} from "../utils/api.ts";

interface Props {
    idUsuario: string;
    onEliminado: () => void;
}

function EliminarUsuario({idUsuario, onEliminado}: Props) {
    const {isLoading, error, remove} = useDelete(API_URL + `/usuarios/${idUsuario}/`);
    const [abierto, setAbierto] = useState(false);

    async function handleEliminar() {
        const ok = await remove();
        if (ok) {
            setAbierto(false);
            onEliminado();
        }
    }

    return (
        <>
            <BotonRojo type="button" onClick={() => setAbierto(true)} disabled={isLoading}>
                {isLoading ? "Eliminando..." : "Eliminar"}
            </BotonRojo>
            {abierto && (
                <ModalConfirmacion titulo="Eliminar usuario"
                                   mensaje="¿Segurooo que quieres eliminar este usuario?"
                                   onConfirmar={handleEliminar} onCancelar={() => setAbierto(false)}
                                   isLoading={isLoading} error={error}
                />
            )}
        </>
    );
}

export default EliminarUsuario;
import {useState} from "react";
import {useDelete} from "../hooks/useDelete.ts";
import {BotonRojo} from "./ui/Boton.tsx";
import ModalConfirmacion from "./ui/Modal.tsx";
import {API_URL} from "../utils/api.ts";

interface Props {
    idJuego: string;
    onEliminado: () => void;
}

function EliminarJuego({idJuego, onEliminado}: Props) {
    const {isLoading, error, remove} = useDelete(API_URL + `/juegos/${idJuego}/`);
    const [abierto, setAbierto] = useState(false);

    async function handleConfirmar() {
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
                <ModalConfirmacion titulo="Eliminar videojuego"
                                   mensaje="¿Segurooo que quieres eliminar este videojuego?"
                                   onConfirmar={handleConfirmar} onCancelar={() => setAbierto(false)}
                                   isLoading={isLoading} error={error}
                />
            )}
        </>
    );
}

export default EliminarJuego;
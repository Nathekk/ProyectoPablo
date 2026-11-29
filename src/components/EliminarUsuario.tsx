import {useDelete} from "../hooks/useDelete.ts";
import {BotonRojo} from "./ui/Boton.tsx";

interface Props {
    idUsuario: string;
    onEliminado: () => void;
}

function EliminarUsuario({idUsuario, onEliminado}: Props) {
    const {isLoading, error, remove} = useDelete(`http://localhost:3000/usuarios/${idUsuario}`);

    async function handleEliminar() {
        //MEJORAR, quiero hacerlo un modal
        if (!window.confirm("vas a eliminar este usuario, uuu sure?")) return;

        const ok = await remove();
        if (ok) onEliminado();
    }

    return (
        <>
            <BotonRojo type="button" onClick={handleEliminar} disabled={isLoading}>
                {isLoading ? "Eliminando..." : "Eliminar"}
            </BotonRojo>
            {error && <>Error: {error}</>}
        </>
    );
}

export default EliminarUsuario;
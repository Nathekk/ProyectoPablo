import styled from "@emotion/styled";
import {type ReactNode} from "react";
import {BotonBlanco, BotonRojo} from "./Boton.tsx";
import {Titulo, MensajeError, Enunciado} from "./Texto.tsx";

const Fondo = styled.div`
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.45);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
    padding: ${({theme}) => theme.espaciado.xl};
`;

const Caja = styled.div`
    background-color: ${({theme}) => theme.color.blanco};
    border-radius: ${({theme}) => theme.radius.lg};
    box-shadow: ${({theme}) => theme.sombras.card};
    padding: ${({theme}) => theme.espaciado.xxl};
    display: flex;
    flex-direction: column;
    gap: ${({theme}) => theme.espaciado.lg};
`;

const Botones = styled.div`
    display: flex;
    gap: ${({theme}) => theme.espaciado.sm};
    margin-top: ${({theme}) => theme.espaciado.sm};

    button {
        flex: 1;
    }
`;

interface Props {
    titulo: string;
    mensaje: ReactNode;
    textoConfirmar?: string;
    textoCancelar?: string;
    onConfirmar: () => void;
    onCancelar: () => void;
    isLoading?: boolean;
    error?: string | null;
}

function ModalConfirmacion({
                               titulo,
                               mensaje,
                               textoConfirmar = "Eliminar",
                               textoCancelar = "Cancelar",
                               onConfirmar,
                               onCancelar,
                               isLoading = false,
                               error = null,
                           }: Props) {
    function handleFondoClick(e: React.MouseEvent<HTMLDivElement>) {
        if (e.target === e.currentTarget && !isLoading) onCancelar();
    }

    return (
        <Fondo onClick={handleFondoClick}>
            <Caja role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
                <Titulo id="modal-titulo">{titulo}</Titulo>
                <Enunciado>{mensaje}</Enunciado>
                {error && <MensajeError>Error: {error}</MensajeError>}
                <Botones>
                    <BotonBlanco type="button" onClick={onCancelar} disabled={isLoading}>
                        {textoCancelar}
                    </BotonBlanco>
                    <BotonRojo type="button" onClick={onConfirmar} disabled={isLoading}>
                        {isLoading ? "Eliminando..." : textoConfirmar}
                    </BotonRojo>
                </Botones>
            </Caja>
        </Fondo>
    );
}

export default ModalConfirmacion;
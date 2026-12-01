import {useGet} from "../../hooks/useGet.ts";
import type {RespuestaJuegos} from "../../Typescript/Videojuego.ts";
import styled from "@emotion/styled";
import Cargando from "./Cargando.tsx";
import {Tarjeta} from "../ui/Tarjeta.tsx";
import {API_URL} from "../../utils/api.ts";

const TarjetaContador = styled(Tarjeta)`
    width: 300px;
    box-sizing: border-box;
`;

const Numero = styled.h1`
    color: ${({theme}) => theme.color.azul};
    margin: 0;
`;

const Texto = styled.p`
    font-size: 15px;
    color: ${({theme}) => theme.color.textoMuteado};
    margin: 0;
`;

function ContadorJuegos() {
    const {data, isLoading, error} =
        useGet<RespuestaJuegos>(API_URL + "/juegos/");

    if (isLoading) return <Cargando/>;
    if (error) return <p>Error: {error}</p>;

    const totalJuegos = data?.count ?? 0;

    return (
        <TarjetaContador>
            <Numero>{totalJuegos}</Numero>
            <Texto>Videojuegos</Texto>
        </TarjetaContador>
    );
}

export default ContadorJuegos;
import {useGet} from "../../hooks/useGet.ts";
import type {RespuestaUsuarios} from "../../Typescript/Usuario.ts";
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

function ContadorUsuarios() {
    const {data, isLoading, error} =
        useGet<RespuestaUsuarios>(API_URL + "/usuarios/");

    if (isLoading) return <Cargando/>;
    if (error) return <p>Error: {error}</p>;

    const totalUsuarios = data?.count ?? 0;

    return (
        <TarjetaContador>
            <Numero>{totalUsuarios}</Numero>
            <Texto>Usuarios</Texto>
        </TarjetaContador>
    );
}

export default ContadorUsuarios;
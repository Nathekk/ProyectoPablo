import {useGet} from "../hooks/useGet";
import {useParams, useNavigate} from "react-router";
import Cargando from "../components/layout/Cargando.tsx";
import {Enunciado, Titulo} from "../components/ui/Texto.tsx";
import {Centrado} from "../components/ui/Contenedor.tsx";
import {Tarjeta} from "../components/ui/Tarjeta.tsx";
import styled from "@emotion/styled";
import {Boton} from "../components/ui/Boton.tsx";
import {API_URL} from "../utils/api.ts";
import type {Usuario} from "../Typescript/Usuario.ts";

const InfoCaja = styled.div`
    background-color: ${({theme}) => theme.color.fondo};
    padding: ${({theme}) => theme.espaciado.lg};
    border-radius: ${({theme}) => theme.radius.md};
    display: flex;
    flex-direction: column;
    gap: ${({theme}) => theme.espaciado.sm};
`;

const Dato = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid ${({theme}) => theme.color.borderClaro};
    padding-bottom: ${({theme}) => theme.espaciado.xs};

`;
const Tipo = styled.span`
    color: ${({theme}) => theme.color.textoMuteado};
    font-weight: bold;
`;

function PerfilUsuario() {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();

    const {data: usuario, isLoading: loadingGet, error: errorGet} =
        useGet<Usuario>( API_URL +`/usuarios/${id}/`);


    if (loadingGet) return <Cargando />;
    if (errorGet) return <p>Error: {errorGet}</p>;
    if (!usuario) return null;

    return (
        <Centrado>
            <Tarjeta>
                <Titulo>{usuario.nombre}</Titulo>
                <InfoCaja>
                    <Dato>
                        <Tipo>Nombre</Tipo>
                        <Enunciado>{usuario.nombre}</Enunciado>
                    </Dato>

                    <Dato>
                        <Tipo>Email</Tipo>
                        <Enunciado>{usuario.email}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Edad</Tipo>
                        <Enunciado>{usuario.edad}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>País</Tipo>
                        <Enunciado>{usuario.pais}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Rol</Tipo>
                        <Enunciado>{usuario.rol}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Id</Tipo>
                        <Enunciado>{usuario.id}</Enunciado>
                    </Dato>
                </InfoCaja>
                <Boton onClick={() => navigate("/usuarios")}>Volver</Boton>
            </Tarjeta>
        </Centrado>
    );
}

export default PerfilUsuario;
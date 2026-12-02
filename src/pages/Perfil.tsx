import styled from "@emotion/styled";
import { useAuth } from "../context/AuthContext.tsx";
import { useGet } from "../hooks/useGet.ts";
import type { Usuario } from "../Typescript/Usuario.ts";
import { Centrado } from "../components/ui/Contenedor.tsx";
import { Tarjeta } from "../components/ui/Tarjeta.tsx";
import { Titulo, Enunciado, MensajeError } from "../components/ui/Texto.tsx";
import Cargando from "../components/layout/Cargando.tsx";
import {API_URL} from "../utils/api.ts";

const CabeceraPerfil = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const Avatar = styled.img`
    height: 100px;
    border-radius: 50%;
    border: 3px solid ${({ theme }) => theme.color.azul};
    margin-bottom: ${({ theme }) => theme.espaciado.sm};
`;

const InfoCaja = styled.div`
    background-color: ${({ theme }) => theme.color.fondo};
    padding: ${({ theme }) => theme.espaciado.lg};
    border-radius: ${({ theme }) => theme.radius.md};
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.espaciado.sm};
`;

const Dato = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid ${({ theme }) => theme.color.borderClaro};
    padding-bottom: ${({ theme }) => theme.espaciado.xs};

`;

const Tipo = styled.span`
    color: ${({ theme }) => theme.color.textoMuteado};
    font-weight: bold;
`;

const TituloPerfil = styled(Titulo)`
    color: ${({ theme }) => theme.color.azul};
    margin-bottom: ${({ theme }) => theme.espaciado.md};
`;

function Perfil() {
    const { usuario } = useAuth();

    const { data: infoExtra, isLoading, error } = useGet<Usuario>(
        usuario ? API_URL + `/usuarios/${usuario.id}/` : ""
    );

    if (!usuario) return null;

    const avatarUrl = `https://api.dicebear.com/11.x/pixelbot/svg?seed=${usuario.nombre}&backgroundColor=061626&glowColor=22d3ee`;

    return (
        <Centrado>
            <Tarjeta>
                <CabeceraPerfil>
                    <Avatar src={avatarUrl} alt={`Avatar de ${usuario.nombre}`} />
                    <TituloPerfil>Mi Perfil</TituloPerfil>
                </CabeceraPerfil>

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
                        <Tipo>Rol</Tipo>
                        <Enunciado>{usuario.rol}</Enunciado>
                    </Dato>

                    {error && (
                        <MensajeError>Error al cargar datos extra: {error}</MensajeError>
                    )}

                    {isLoading && (
                        <Dato style={{ justifyContent: "center" }}>
                            <Cargando />
                        </Dato>
                    )}

                    {infoExtra?.pais && (
                        <Dato>
                            <Tipo>País</Tipo>
                            <Enunciado>{infoExtra.pais}</Enunciado>
                        </Dato>
                    )}
                    {infoExtra?.edad && (
                        <Dato>
                            <Tipo>Edad</Tipo>
                            <Enunciado>{infoExtra.edad} años</Enunciado>
                        </Dato>
                    )}
                </InfoCaja>
            </Tarjeta>
        </Centrado>
    );
}

export default Perfil;
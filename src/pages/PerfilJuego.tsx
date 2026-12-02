import {useGet} from "../hooks/useGet";
import {useParams, useNavigate} from "react-router";
import Cargando from "../components/layout/Cargando.tsx";
import type {Videojuego} from "../Typescript/Videojuego.ts";
import {Enunciado, Titulo} from "../components/ui/Texto.tsx";
import {Centrado} from "../components/ui/Contenedor.tsx";
import {Tarjeta} from "../components/ui/Tarjeta.tsx";
import styled from "@emotion/styled";
import {Boton} from "../components/ui/Boton.tsx";
import {API_URL} from "../utils/api.ts";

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

function PerfilJuego() {
    //leer la id de la url
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();

    //cargar el juego get
    const {data: juego, isLoading: loadingGet, error: errorGet} =
        useGet<Videojuego>(API_URL + `/juegos/${id}/`);

    if (loadingGet) return <Cargando/>;
    if (errorGet) return <p>Error: {errorGet}</p>;
    if (!juego) return null;

    return (
        <Centrado>
            <Tarjeta>
                <Titulo>{juego.titulo}</Titulo>
                <InfoCaja>
                    <Dato>
                        <Tipo>Genero</Tipo>
                        <Enunciado>{juego.genero}</Enunciado>
                    </Dato>

                    <Dato>
                        <Tipo>Precio</Tipo>
                        <Enunciado>{juego.precio} €</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Puntuación</Tipo>
                        <Enunciado>{juego.puntuacion} / 10</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Stock</Tipo>
                        <Enunciado>{juego.stock}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Trailer</Tipo>
                        <Enunciado>{juego.trailer}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Plataformas</Tipo>
                        <Enunciado>{juego.plataformas.join(", ")}</Enunciado>
                    </Dato>
                    <Dato>
                        <Tipo>Descripción</Tipo>
                        <Enunciado>{juego.descripcion}</Enunciado>
                    </Dato>
                </InfoCaja>
                <Boton onClick={() => navigate("/juegos")}>Volver</Boton>
            </Tarjeta>
        </Centrado>
    );
}

export default PerfilJuego;
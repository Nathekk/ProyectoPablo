import styled from "@emotion/styled";
import {useNavigate} from 'react-router';
import type {RespuestaJuegos} from "../Typescript/Videojuego.ts";
import {useGet} from "../hooks/useGet.ts"
import {useState} from "react";
import Cargando from "./layout/Cargando.tsx";
import Paginacion from "./Paginacion.tsx";
import {Boton, BotonBlanco} from "./ui/Boton.tsx";
import {Campo} from "./ui/Campo.tsx";
import {Enunciado} from "./ui/Texto.tsx";
import {Centrado} from "./ui/Contenedor.tsx";
import {Tabla, FilaTabla, Acciones} from "./ui/Tabla.tsx";
import EliminarJuego from "./EliminarJuego.tsx";
import {useDebounce} from "../hooks/useDebounce.ts";
import {useAuth} from "../context/AuthContext.tsx";

const BotonAccion = styled(Boton)`
    width: 30%;
`;

const BotonAnadir = styled(Boton)`
    margin: ${({theme}) => theme.espaciado.xl};
    width: 200px;
    font-size: 16px;
`;

const Buscador = styled(Campo)`
    width: 600px;
    border-radius: ${({theme}) => theme.radius.lg};
    padding: ${({theme}) => theme.espaciado.sm};
    margin: ${({theme}) => theme.espaciado.xl};
    box-sizing: border-box;
`;

const Mostrando = styled(Enunciado)`
    text-align: center;
    margin: ${({theme}) => theme.espaciado.md};
`;

const URL_MONGO = "http://localhost:3000";

function ListaJuegos() {
    const navigate = useNavigate();
    const [busqueda, setBusqueda] = useState("");
    const busquedaDebounced = useDebounce(busqueda, 400);
    const [paginaUrl, setPaginaUrl] = useState<string | null>(null);
    const [pagina, setPagina] = useState(1);
    const [recarga, setRecarga] = useState(0);
    const {usuario} = useAuth();
    const esAdmin = usuario?.rol === "admin";
    const urlInicial = `${URL_MONGO}/juegos/?q=${encodeURIComponent(busquedaDebounced.trim())}&r=${recarga}`;
    const {data, isLoading, error} = useGet<RespuestaJuegos>(paginaUrl ?? urlInicial);


    const Pagina = (url: string, nuevaPagina: number) => {
        setPaginaUrl(new URL(url, URL_MONGO).toString());
        setPagina(nuevaPagina);
    };

    const alBuscar = (texto: string) => {
        setBusqueda(texto);
        setPaginaUrl(null);
        setPagina(1);
    };

    return (
        <>
            {esAdmin && (
                <BotonAnadir type="button" onClick={() => navigate("/juegos/addJuego")}>
                    Añadir Juego
                </BotonAnadir>
            )}
            <Buscador type="text" placeholder="Buscar por título" value={busqueda}
                      onChange={(e) => alBuscar(e.target.value)}/>
            {isLoading ? (
                <Cargando/>
            ) : error ? (
                <p>Error: {error}</p>
            ) : (
                <>
                    <Mostrando>
                        Mostrando {data?.results.length} de {data?.count} videojuegos
                    </Mostrando>
                    <Centrado>
                        {data?.results.length === 0 ? (
                            <p>
                                {busquedaDebounced.trim() !== ""
                                    ? "No se encontraron videojuegos con esa búsqueda."
                                    : "No hay videojuegos registrados."}
                            </p>
                        ) : (
                            <Tabla>
                                <thead>
                                <FilaTabla>
                                    <th>Título</th>
                                    <th>Género</th>
                                    <th>Plataformas</th>
                                    <th>Precio</th>
                                    <th>Puntuación</th>
                                    <th>Acciones</th>
                                </FilaTabla>
                                </thead>
                                <tbody>
                                {data?.results.map((juego) => (
                                    <FilaTabla key={juego.id}>
                                        <td>{juego.titulo}</td>
                                        <td>{juego.genero}</td>
                                        <td>{juego.plataformas.join(", ")}</td>
                                        <td>{juego.precio} €</td>
                                        <td>{juego.puntuacion}</td>
                                        <td>
                                            <Acciones>
                                                <BotonBlanco type="button"
                                                             onClick={() => navigate(`/juegos/detalle/${juego.id}`)}>
                                                    Ver
                                                </BotonBlanco>
                                                {esAdmin && (
                                                    <>
                                                        <BotonAccion type="button"
                                                                     onClick={() => navigate(`/juegos/editar/${juego.id}`)}>
                                                            Editar
                                                        </BotonAccion>
                                                        <EliminarJuego idJuego={juego.id} onEliminado={() => {
                                                            setPaginaUrl(null);
                                                            setPagina(1);
                                                            setRecarga(recarga + 1);
                                                        }}
                                                        />
                                                    </>
                                                )}

                                            </Acciones>
                                        </td>
                                    </FilaTabla>
                                ))}
                                </tbody>
                            </Tabla>
                        )}
                    </Centrado>

                    {data && data.results.length > 0 && (
                        <Paginacion pagina={pagina} anterior={data.previous} siguiente={data.next}
                                    onCambiar={Pagina}/>
                    )}
                </>
            )}
        </>
    );
}

export default ListaJuegos;
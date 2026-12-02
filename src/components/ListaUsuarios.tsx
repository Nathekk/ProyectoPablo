import styled from "@emotion/styled";
import {useNavigate} from 'react-router';
import type {RespuestaUsuarios} from "../Typescript/Usuario.ts";
import {useGet} from "../hooks/useGet.ts"
import {useState} from "react";
import Cargando from "./layout/Cargando.tsx";
import Paginacion from "./Paginacion.tsx";
import {Boton, BotonBlanco} from "./ui/Boton.tsx";
import {Campo} from "./ui/Campo.tsx";
import {Enunciado} from "./ui/Texto.tsx";
import {Centrado} from "./ui/Contenedor.tsx";
import {Tabla, FilaTabla, Acciones} from "./ui/Tabla.tsx";
import EliminarUsuario from "./EliminarUsuario.tsx";
import {useDebounce} from "../hooks/useDebounce.ts";
import {API_URL} from "../utils/api.ts";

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
    margin-bottom: ${({theme}) => theme.espaciado.sm};
    box-sizing: border-box;
    margin-top: ${({theme}) => theme.espaciado.xl};
    margin-left: 50px;
`;

const Mostrando = styled(Enunciado)`
    text-align: center;
    margin: ${({theme}) => theme.espaciado.md};
`

function ListaUsuarios() {
    const navigate = useNavigate();
    const [busqueda, setBusqueda] = useState("");
    const busquedaDebounced = useDebounce(busqueda, 400);

    const [paginaUrl, setPaginaUrl] = useState<string | null>(null);
    const [pagina, setPagina] = useState(1);

    const [recarga, setRecarga] = useState(0);
    const urlInicial = API_URL + `/usuarios/?q=${encodeURIComponent(busquedaDebounced.trim())}&r=${recarga}`;
    const {data, isLoading, error} = useGet<RespuestaUsuarios>(paginaUrl ?? urlInicial);

    const Pagina = (url: string, nuevaPagina: number) => {
        setPaginaUrl(new URL(url, API_URL).toString());
        setPagina(nuevaPagina);
    };

    const alBuscar = (texto: string) => {
        setBusqueda(texto);
        setPaginaUrl(null);
        setPagina(1);
    };

    return (
        <>
            <BotonAnadir type="button" onClick={() => navigate("/usuarios/addUsuario")}>
                Añadir Usuario
            </BotonAnadir>
            <Buscador type="text" placeholder="Buscar por nombre" value={busqueda}
                      onChange={(e) => alBuscar(e.target.value)}/>
            {isLoading ? (
                <Cargando/>
            ) : error ? (
                <p>Error: {error}</p>
            ) : (
                <>
                    <Mostrando>
                        Mostrando {data?.results.length} de {data?.count} usuarios
                    </Mostrando>
                    <Centrado>
                        {data?.results.length === 0 ? (
                            <p>
                                {busquedaDebounced.trim() !== ""
                                    ? "No se encontraron usuarios con esa búsqueda."
                                    : "No hay usuarios registrados."}
                            </p>
                        ) : (
                            <Tabla>
                                <thead>
                                <FilaTabla>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Edad</th>
                                    <th>País</th>
                                    <th>Rol</th>
                                    <th>Acciones</th>
                                </FilaTabla>
                                </thead>
                                <tbody>
                                {data?.results.map((usuario) => (
                                    <FilaTabla key={usuario.id}>
                                        <td>{usuario.nombre}</td>
                                        <td>{usuario.email}</td>
                                        <td>{usuario.edad}</td>
                                        <td>{usuario.pais}</td>
                                        <td>{usuario.rol}</td>
                                        <td>
                                            <Acciones>
                                                <BotonBlanco type="button"
                                                             onClick={() => navigate(`/usuarios/detalle/${usuario.id}`)}>
                                                    Ver
                                                </BotonBlanco>
                                                <BotonAccion type="button"
                                                             onClick={() => navigate(`/usuarios/editar/${usuario.id}`)}>
                                                    Editar
                                                </BotonAccion>
                                                <EliminarUsuario idUsuario={usuario.id} onEliminado={() => {
                                                    setPaginaUrl(null);
                                                    setPagina(1);
                                                    setRecarga(recarga + 1);
                                                }}
                                                />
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

export default ListaUsuarios;
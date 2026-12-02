import Navbar from "./components/layout/Navbar.tsx";
import {Routes, Route, Navigate} from 'react-router';
import ListaJuegos from "./components/ListaJuegos.tsx";
import Inicio from "./pages/Inicio.tsx";
import Login from "./pages/Login.tsx";
import Footer from "./components/layout/Footer.tsx";
import styled from "@emotion/styled";
import Registro from "./pages/Registro.tsx";
import ListaUsuarios from "./components/ListaUsuarios.tsx";
import NuevoJuego from "./pages/NuevoJuego.tsx";
import NotFound from "./pages/NotFound.tsx";
import EditarJuego from "./pages/EditarJuego.tsx";
import EditarUsuario from "./pages/EditarUsuario.tsx";
import RutaPrivada from "./components/RutaPrivada.tsx";
import Perfil from "./pages/Perfil.tsx";
import PerfilJuego from "./pages/PerfilJuego.tsx";
import NuevoUsuario from "./pages/NuevoUsuario.tsx";
import PerfilUsuario from "./pages/PerfilUsuario";

const Pagina = styled.div`
    background-color: ${({theme}) => theme.color.fondo};
    font-family: ${({theme}) => theme.fuentes.body};
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    margin: 0;
`;

const Contenido = styled.main`
    flex: 1;
`;

function App() {
    return (
        <Pagina>
            <Navbar/>
            <Contenido>
                <Routes>
                    {/*pulico*/}
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/registro" element={<Registro/>}/>
                    <Route path="/" element={<Navigate to="/inicio"/>}/>
                    <Route path="/juegos/detalle/:id" element={<RutaPrivada><PerfilJuego/></RutaPrivada>}/>

                    {/*privado*/}
                    <Route path="/inicio" element={<RutaPrivada><Inicio/></RutaPrivada>}/>
                    <Route path="/juegos" element={<RutaPrivada><ListaJuegos/></RutaPrivada>}/>
                    <Route path="/perfil" element={<RutaPrivada><Perfil/></RutaPrivada>}/>

                    {/*solo admin*/}
                    <Route path="/juegos/addJuego" element={<RutaPrivada soloAdmin><NuevoJuego/></RutaPrivada>}/>
                    <Route path="/juegos/editar/:id" element={<RutaPrivada soloAdmin><EditarJuego/></RutaPrivada>}/>
                    <Route path="/usuarios" element={<RutaPrivada soloAdmin><ListaUsuarios/></RutaPrivada>}/>
                    <Route path="/usuarios/editar/:id" element={<RutaPrivada soloAdmin><EditarUsuario/></RutaPrivada>}/>
                    <Route path="/usuarios/detalle/:id" element={<RutaPrivada soloAdmin><PerfilUsuario/></RutaPrivada>}/>
                    <Route path="/usuarios/addUsuario" element={<RutaPrivada soloAdmin><NuevoUsuario/></RutaPrivada>}/>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </Contenido>
            <Footer/>
        </Pagina>
    );
}

export default App
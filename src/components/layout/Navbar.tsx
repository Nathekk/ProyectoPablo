import styled from "@emotion/styled";
import logo from "../../assets/logo.png";
import {Link, useNavigate} from "react-router";
import {Boton, BotonRojo} from "../ui/Boton.tsx";
import {useAuth} from "../../context/AuthContext.tsx";

const ContenedorNav = styled.nav`
    display: flex;
    justify-content: space-between;
    padding: ${({theme}) => theme.espaciado.xl};
    align-items: center;
    background-color: ${({theme}) => theme.color.blanco};
    box-shadow: ${({theme}) => theme.sombras.nav};
`;

const ContenedorDerecha = styled.div`
    display: flex;
    align-items: center;
    gap: ${({theme}) => theme.espaciado.xl};
`;

const Links = styled.ul`
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
`;

const Enlace = styled(Link)`
    text-decoration: none;
    margin: 10px;
    color: ${({theme}) => theme.color.textoGris};

    &:hover {
        color: ${({theme}) => theme.color.azul};
    }
`;

const Logo = styled.img`
    width: 50px;
    height: auto;
    object-fit: contain;
`;

const BotonLogin = styled(Boton)`
    width: 100px;
    font-size: 16px;
`;

const BotonLogout = styled(BotonRojo)`
    width: 100px;
    font-size: 16px;
`;

const Marca = styled(Link)`
    display: flex;
    align-items: center;
    gap: ${({theme}) => theme.espaciado.md};
    text-decoration: none;
`;

const NombreMarca = styled.span`
    font-size: 22px;
    font-weight: bold;
    color: ${({theme}) => theme.color.azulSecundario};
`;

const Nombre = styled.span`
    font-size: 15px;
    font-weight: bold;
    color: ${({theme}) => theme.color.azul};
`;

const GrupoUsuario = styled.div`
    display: flex;
    align-items: center;
    gap: ${({theme}) => theme.espaciado.md};
`;

function Navbar() {
    const {isAuthenticated: esAutenticado, usuario, logout} = useAuth();
    const navigate = useNavigate();

    const esAdmin = esAutenticado && usuario?.rol === "admin";

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <ContenedorNav>
            <Marca to="/inicio">
                <Logo src={logo} alt="Logo de mi proyecto"/>
                <NombreMarca>GameAdmin</NombreMarca>
            </Marca>
            <ContenedorDerecha>
                {esAutenticado && (
                    <Links>
                        <li><Enlace to="/inicio">Inicio</Enlace></li>
                        <li><Enlace to="/juegos">Videojuegos</Enlace></li>
                        {esAdmin && <li><Enlace to="/usuarios">Usuarios</Enlace></li>}
                    </Links>
                )}

                {esAutenticado ? (
                    <>
                        <GrupoUsuario>
                            <Enlace to="/perfil">
                                <Nombre>{usuario?.nombre}</Nombre>
                            </Enlace>
                            <BotonLogout type="button" onClick={handleLogout}>Logout</BotonLogout>
                        </GrupoUsuario>
                    </>
                ) : (
                    <Enlace to="/login">
                        <BotonLogin>Login</BotonLogin>
                    </Enlace>
                )}
            </ContenedorDerecha>
        </ContenedorNav>
    );
}

export default Navbar;
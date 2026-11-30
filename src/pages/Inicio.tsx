import styled from "@emotion/styled";
import Header from "../components/layout/Header.tsx";
import ContadorJuegos from "../components/layout/ContadorJuegos.tsx";
import ContadorUsuarios from "../components/layout/ContadorUsuarios.tsx";
import {useAuth} from "../context/AuthContext.tsx";

const Contadores = styled.div`
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: ${({theme}) => theme.espaciado.xl};
    flex-wrap: wrap;
    margin: ${({theme}) => theme.espaciado.xl} 0;
`;

function Inicio() {
    const {usuario} = useAuth();
    const esAdmin = usuario?.rol === "admin";

    return (
        <>
            <Header/>
            <Contadores>
                <ContadorJuegos/>
                {esAdmin && <ContadorUsuarios/>}
            </Contadores>
        </>
    );
}

export default Inicio;
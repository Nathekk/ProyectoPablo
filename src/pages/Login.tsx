import styled from "@emotion/styled";
import {Link, useNavigate} from "react-router";
import {useState, type FormEvent} from "react";
import {Centrado} from "../components/ui/Contenedor.tsx";
import {TarjetaFormulario} from "../components/ui/Tarjeta.tsx";
import {Campo} from "../components/ui/Campo.tsx";
import {Boton} from "../components/ui/Boton.tsx";
import {Titulo, Enunciado, MensajeError} from "../components/ui/Texto.tsx";
import {usePost} from "../hooks/usePost.ts";
import {useAuth} from "../context/AuthContext.tsx";

const EnlaceRegistro = styled.p`
    text-align: center;
    font-size: 15px;
    color: ${({theme}) => theme.color.textoMuteado};

    a {
        color: ${({theme}) => theme.color.azul};
        margin-left: ${({theme}) => theme.espaciado.xs};
    }
`;

interface Credenciales {
    nombre: string;
    email: string;
    contra: string;
}

interface RespuestaLogin {
    msg: string;
    user: {
        _id: string;
        nombre: string;
        email: string;
        rol: string;
        activo: boolean;
    };
    token: string;
}

function Login() {
    const navigate = useNavigate();
    const {login} = useAuth();

    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [contra, setContra] = useState("");
    const [errorRol, setErrorRol] = useState<string | null>(null);

    const {isLoading, error, post} =
        usePost<RespuestaLogin, Credenciales>("http://localhost:3000/auth/login");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrorRol(null);

        const respuesta = await post({nombre, email, contra});
        if (!respuesta?.token) return;

        //Cambiar, quiero que los no admin al menos vean los videojuegos y su perfil
        if (respuesta.user.rol !== "admin") {
            setErrorRol("Acceso restringido: solo administradores pueden entrar.");
            return;
        }

        login(respuesta.token, {
            id: respuesta.user._id,
            nombre: respuesta.user.nombre,
            email: respuesta.user.email,
            rol: respuesta.user.rol,
        });
        navigate("/inicio");
    }

    return (
        <Centrado>
            <TarjetaFormulario onSubmit={handleSubmit}>
                <Titulo>Iniciar sesión</Titulo>

                <Enunciado>Nombre</Enunciado>
                <Campo type="text" required placeholder="Nombre de usuario"
                       value={nombre} onChange={(e) => setNombre(e.target.value)}/>

                <Enunciado>Correo electrónico</Enunciado>
                <Campo type="email" required placeholder="usuario@gmail.com"
                       value={email} onChange={(e) => setEmail(e.target.value)}/>

                <Enunciado>Contraseña</Enunciado>
                <Campo type="password" required placeholder="Contraseña"
                       value={contra} onChange={(e) => setContra(e.target.value)}/>

                {(errorRol || error) && (
                    <MensajeError>{errorRol ?? `Error: ${error}`}</MensajeError>
                )}

                <Boton type="submit" disabled={isLoading}>
                    {isLoading ? "Entrando..." : "Entrar"}
                </Boton>

                <EnlaceRegistro>
                    ¿No tienes cuenta?<Link to="/registro">Crea una cuenta</Link>
                </EnlaceRegistro>
            </TarjetaFormulario>
        </Centrado>
    );
}

export default Login;
import styled from "@emotion/styled";
import {Link, useNavigate} from "react-router";
import {useState, type FormEvent} from "react";
import {Centrado} from "../components/ui/Contenedor.tsx";
import {TarjetaFormulario} from "../components/ui/Tarjeta.tsx";
import {Campo} from "../components/ui/Campo.tsx";
import {Boton} from "../components/ui/Boton.tsx";
import {Titulo, Enunciado, MensajeError} from "../components/ui/Texto.tsx";
import {usePost} from "../hooks/usePost.ts";
import {API_URL} from "../utils/api.ts";
import type {DatosRegistro, RespuestaRegistro} from "../Typescript/Auth.ts";

const EnlaceLogin = styled.p`
    text-align: center;
    font-size: 15px;
    color: ${({theme}) => theme.color.textoMuteado};

    a {
        color: ${({theme}) => theme.color.azul};
        margin-left: ${({theme}) => theme.espaciado.xs};
    }
`;


function Registro() {
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [contra, setContra] = useState("");
    const [contra2, setContra2] = useState("");
    const [edad, setEdad] = useState("");
    const [pais, setPais] = useState("");
    const [errorLocal, setErrorLocal] = useState<string | null>(null);

    const {isLoading, error, post} = usePost<RespuestaRegistro, DatosRegistro>(
        API_URL + "/auth/registrar"
    );

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrorLocal(null);

        if (contra !== contra2) {
            setErrorLocal("Las contraseñas no coinciden");
            return;
        }

        const respuesta = await post({nombre, email, contra, edad: Number(edad), pais});
        if (respuesta) {
            navigate("/login");
        }
    }

    return (
        <Centrado>
            <TarjetaFormulario onSubmit={handleSubmit}>
                <Titulo>Registrarse</Titulo>

                <Enunciado>Nombre de usuario</Enunciado>
                <Campo type="text" required placeholder="Tu nombre"
                       value={nombre} onChange={(e) => setNombre(e.target.value)}/>

                <Enunciado>Correo electrónico</Enunciado>
                <Campo type="email" required placeholder="usuario@gmail.com"
                       value={email} onChange={(e) => setEmail(e.target.value)}/>

                <Enunciado>Edad</Enunciado>
                <Campo type="number" required min="13" max="120" placeholder="de 13 a 120 años"
                       value={edad} onChange={(e) => setEdad(e.target.value)}/>

                <Enunciado>Pais</Enunciado>
                <Campo type="text" required placeholder="ej: ES"
                       value={pais} onChange={(e) => setPais(e.target.value)}/>

                <Enunciado>Contraseña</Enunciado>
                <Campo type="password" required placeholder="Contraseña"
                       value={contra} onChange={(e) => setContra(e.target.value)}/>

                <Enunciado>Repetir contraseña</Enunciado>
                <Campo type="password" required placeholder="Repite la contraseña"
                       value={contra2} onChange={(e) => setContra2(e.target.value)}/>


                {(errorLocal || error) && (
                    <MensajeError>{errorLocal ?? `Error: ${error}`}</MensajeError>
                )}

                <Boton type="submit" disabled={isLoading}>
                    {isLoading ? "Creando cuenta..." : "Crear cuenta"}
                </Boton>

                <EnlaceLogin>
                    ¿Ya tienes cuenta?<Link to="/login">Inicia sesión</Link>
                </EnlaceLogin>
            </TarjetaFormulario>
        </Centrado>
    );
}

export default Registro;
import styled from "@emotion/styled";
import type {Usuario, CrearUsuario} from "../Typescript/Usuario.ts";
import {useNavigate} from "react-router";
import {type FormEvent, useState} from "react";
import {TarjetaFormulario} from "./ui/Tarjeta.tsx";
import {Boton, BotonBlanco} from "./ui/Boton.tsx";
import {Titulo, MensajeError} from "./ui/Texto.tsx";

const Contenedor = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: ${({theme}) => theme.espaciado.xxl} 0;
`;

const Formulario = styled(TarjetaFormulario)`
    label {
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: 15px;
        color: ${({theme}) => theme.color.texto};
        font-weight: bold;
    }

    input {
        width: 100%;
        box-sizing: border-box;
        padding: ${({theme}) => theme.espaciado.md};
        border: 1px solid ${({theme}) => theme.color.border};
        border-radius: ${({theme}) => theme.radius.md};
        background-color: ${({theme}) => theme.color.blanco};
        color: ${({theme}) => theme.color.texto};
        font-family: inherit;
        font-size: 15px;
    }
`;

const Fila = styled.div`
    display: grid;
    gap: ${({theme}) => theme.espaciado.lg};
`;

const BotonesFormulario = styled.div`
    display: flex;
    gap: ${({theme}) => theme.espaciado.sm};
    margin-top: ${({theme}) => theme.espaciado.xs};

    button {
        flex: 1;
    }
`;

interface Props {
    usuarioObtenido?: Usuario | null;
    onGuardar: (datos: CrearUsuario) => void;
    isLoading?: boolean;
    error?: string | null;
}

// FORMULARIO DE USUARIO
function FormularioUsuario({usuarioObtenido, onGuardar, isLoading = false, error = null}: Props) {
    const navigate = useNavigate();

    const [nombre, setNombre] = useState(usuarioObtenido?.nombre ?? "");
    const [email, setEmail] = useState(usuarioObtenido?.email ?? "");
    const [edad, setEdad] = useState(usuarioObtenido?.edad?.toString() ?? "");
    const [pais, setPais] = useState(usuarioObtenido?.pais ?? "");
    const [contra, setContra] = useState("");

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const base = {nombre, email, edad: Number(edad), pais};
        if (!usuarioObtenido) {
            onGuardar({...base, contra});
        } else {
            onGuardar(base as CrearUsuario);
        }
    }

    return (
        <Contenedor>
            <Formulario onSubmit={handleSubmit}>
                <Titulo>
                    {usuarioObtenido ? "Editar usuario" : "Añadir usuario"}
                </Titulo>

                <label>
                    Nombre
                    <input type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)}
                           placeholder="Introduce el nombre del usuario"/>
                </label>

                <label>
                    Email
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                           placeholder="usuario@email.com"/>
                </label>
                {!usuarioObtenido && (
                    <label>
                        Contraseña
                        <input type="password" required minLength={8} maxLength={72}
                               value={contra} onChange={(e) => setContra(e.target.value)}
                               placeholder="Entre 8 y 72 caracteres"/>
                    </label>
                )}
                <Fila>
                    <label>
                        Edad
                        <input type="number" required min="13" max="120" value={edad}
                               onChange={(e) => setEdad(e.target.value)}
                               placeholder="Entre 13 a 120 años"/>
                    </label>
                    <label>
                        País
                        <input type="text" required value={pais} onChange={(e) => setPais(e.target.value)}
                               placeholder="Ej: ES"/>
                    </label>
                </Fila>

                {error && <MensajeError>Error: {error}</MensajeError>}
                <BotonesFormulario>
                    <BotonBlanco onClick={() => navigate("/usuarios")}>Cancelar</BotonBlanco>                    <Boton type="submit" disabled={isLoading}>
                        {isLoading ? "Guardando.." : usuarioObtenido ? "Guardar cambios" : "Añadir usuario"}
                    </Boton>
                </BotonesFormulario>
            </Formulario>
        </Contenedor>
    );
}

export default FormularioUsuario;
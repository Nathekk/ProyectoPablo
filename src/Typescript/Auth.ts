export interface Credenciales {
    nombre: string;
    email: string;
    contra: string;
}

export interface UsuarioRespuesta {
    _id: string;
    nombre: string;
    email: string;
    rol: string;
    activo: boolean;
}

export interface RespuestaLogin {
    msg: string;
    user: UsuarioRespuesta;
    token: string;
}

export interface DatosRegistro {
    nombre: string;
    email: string;
    contra: string;
    edad: number;
    pais: string;
}

export interface RespuestaRegistro {
    msg: string;
    user: UsuarioRespuesta;
}
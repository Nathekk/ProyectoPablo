export interface Usuario {
    id: string;
    nombre: string;
    email: string;
    edad: number;
    pais: string;
    fechaNacimiento: string;
}

export type CrearUsuario = Omit<Usuario, "id">;

export interface RespuestaUsuarios {
    count: number;
    next: string | null;
    previous: string | null;
    results: Usuario[];
}
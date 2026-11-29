export interface Usuario {
    id: string;
    nombre: string;
    email: string;
    rol: string;
    activo: boolean;
    edad?: number;
    pais?: string;
}

export type CrearUsuario = {
    nombre: string;
    email: string;
    edad: number;
    pais: string;
};
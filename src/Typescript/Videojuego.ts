export interface Videojuego {
    id: string;
    titulo: string;
    trailer: string;
    descripcion: string;
    genero: string;
    plataformas: string[];
    precio: number;
    puntuacion: number;
    stock: number;
}

export interface RespuestaJuegos {
    count: number;
    next: string | null;
    previous: string | null;
    results: Videojuego[];
}

export type CrearJuego = Omit<Videojuego, "id" | "plataformas"> & {
    plataformas: string;
};

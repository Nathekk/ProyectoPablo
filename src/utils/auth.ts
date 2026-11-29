export function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
    //obtenemos el tocken por localstorage, si el usuario a iniciado sesion que lo tenga guardado
    const token = localStorage.getItem("token");
    //lo devuelvo con cabeceras que se envian
    return {
        ...extra, //incorpora otras cabeceras
        ...(token ? {Authorization: `Bearer ${token}`} : {}), //si existe un token lo añade
    };
}
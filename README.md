
Aplicación web desarrollada con React y TypeScript que permite gestionar videojuegos y usuarios mediante una API REST.

---

## Instrucciones de instalación y ejecución
Antes de iniciar el proyecto, es necesario tener instalados los siguientes componentes:

- **Node.js:** En mi caso, utilizo la versión `v26.10.0`.
- **npm:** Gestor de paquetes de Node.js.
- **Backend:** El servidor debe estar iniciado y funcionando. Por defecto, utiliza `http://localhost:3000`.

### Clonar el repositorio

```bash
git clone https://github.com/Nathekk/ProyectoPablo
```

Accedemos a la carpeta del proyecto:

```bash
cd proyecto-react
```

### Instalar dependencias

```bash
npm install
```

### Iniciar la aplicación

```bash
npm run dev
```

Una vez iniciado el servidor de desarrollo, abrimos en el navegador la URL que nos indique la terminal.

---

## Acceso a la aplicación y roles

### Usuario estándar (`usuario`)

Puedes registrarte creando un usuario nuevo y posteriormente iniciar sesión con sus credenciales.

Este rol permite visualizar la página de inicio, consultar los videojuegos, acceder a sus detalles y consultar el perfil personal.

No dispone de permisos para crear, editar ni eliminar videojuegos o usuarios.

### Administrador (`admin`)

Existe un usuario administrador creado previamente. Para consultar sus credenciales, dirígete al archivo del proyecto donde se encuentran especificadas.

Dispone de permisos para gestionar los videojuegos y los usuarios.

---

## Funcionalidades implementadas

- **Autenticación:** Inicio y cierre de sesión mediante JWT, gestión global con Context API y persistencia de sesión mediante localStorage.
- **Control de acceso:** Rutas protegidas y permisos diferenciados según el rol del usuario.
- **Gestión CRUD:** Operaciones de creación, consulta, edición y eliminación de videojuegos, así como consulta, creacion, edición y eliminación de usuarios.
- **Búsqueda y paginación:** Búsquedas automáticas con Debounce, cancelación de peticiones mediante AbortController y paginación de resultados.
- **Custom Hooks:** Encapsulación de las peticiones HTTP y de la lógica de autenticación para facilitar la reutilización del código.
- **Navegación:** Gestión de rutas mediante React Router, incluyendo rutas dinámicas y página de error 404.
- **Interfaz visual:** Diseño mediante Emotion, componentes reutilizables y tematización.
- **Formularios:** Formularios controlados, validaciones, gestión de errores y estados de carga.

---

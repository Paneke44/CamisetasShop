# CamisetasShop

Tienda online de camisetas hecha con Node.js, Express y EJS.

- Alumno: Angel Paneque Morales · 2º · DAW · 2026
- Web: https://camisetasshop.onrender.com/
- Vídeo: (pendiente)

## Cómo ejecutarlo

    npm install
    npm start

Se abre en http://localhost:3000

## Acceso de administrador

- Usuario: admin
- Contraseña: admin1234

## Tecnologías

Node.js, Express, EJS con partials, express-session, HTML5, CSS propio (flexbox, grid, responsive), JavaScript vanilla y jsonStoreSync.js para los datos.

## Estructura

- app.js: configuración, sesión y errores
- routes/: index.js (público), auth.js (login y logout), admin.js (borrar)
- middleware/auth.js: protege las rutas de administrador
- views/: páginas EJS y partials
- data/: jsonStoreSync.js y productos.json
- public/: CSS y JavaScript del cliente

## Decisiones técnicas

- Los colores de cada estilo se calculan con getByEstilo, porque getColores devuelve los de todo el catálogo.
- La descripción se pinta con <%- %> porque contiene HTML; el resto con <%= %>, que lo escapa.
- Borrar es una ruta POST protegida con el middleware Auth, así que solo un admin identificado puede eliminar, aunque conozca la URL.
- La sesión guarda req.session.logged y se expone a las vistas con res.locals.

## Notas

- En Render los borrados se pierden al reiniciar.
- Las imágenes vienen de Picsum, hace falta internet.

## Uso de IA

He usado el propio asistente de Cursor para realizar esta tarea.
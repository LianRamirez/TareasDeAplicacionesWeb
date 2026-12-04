# API REST - Inventario de Aventurero

API REST desarrollada con Node.js y Express para administrar el inventario de un aventurero.

## Instalación y ejecución

```bash
npm install
npm start
```

El servidor corre en `http://localhost:3000`.

## Endpoints

- `GET /api/inventario` - Devuelve todos los objetos disponibles (acepta `?tipo=ARMA|ARMADURA|CONSUMIBLE`).
- `GET /api/inventario/:id` - Busca un objeto por ID.
- `POST /api/inventario` - Agrega un objeto nuevo con ID automático.
- `PATCH /api/inventario/:id/usar` - Resta 1 unidad al objeto; si llega a 0, lo elimina del inventario.
- `PUT /api/inventario/:id` - Actualiza un objeto existente.
- `DELETE /api/inventario/:id` - Elimina un objeto por ID.

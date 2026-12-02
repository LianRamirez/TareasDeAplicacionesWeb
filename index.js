const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let tareas = [
  { id: 1, titulo: 'Configurar proyecto', completada: true },
  { id: 2, titulo: 'Crear rutas de tareas', completada: false }
];

let siguienteId = 3;

app.get('/tareas', (req, res) => {
  res.json(tareas);
});

app.get('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID debe ser un numero entero positivo' });
  }

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  res.json(tarea);
});

app.post('/tareas', (req, res) => {
  const { titulo } = req.body;

  if (typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ error: 'El titulo es obligatorio y debe ser texto valido' });
  }

  const nuevaTarea = {
    id: siguienteId++,
    titulo: titulo.trim(),
    completada: false
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.put('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID debe ser un numero entero positivo' });
  }

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  const { titulo, completada } = req.body;

  if (titulo === undefined && completada === undefined) {
    return res.status(400).json({ error: 'Debes enviar al menos titulo o completada para actualizar' });
  }

  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ error: 'El titulo debe ser texto valido' });
    }
    tarea.titulo = titulo.trim();
  }

  if (completada !== undefined) {
    if (typeof completada !== 'boolean') {
      return res.status(400).json({ error: 'El campo completada debe ser true o false' });
    }
    tarea.completada = completada;
  }

  res.json(tarea);
});

app.delete('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID debe ser un numero entero positivo' });
  }

  const indice = tareas.findIndex(t => t.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  const tareaEliminada = tareas.splice(indice, 1)[0];
  res.json({ mensaje: 'Tarea eliminada', tarea: tareaEliminada });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

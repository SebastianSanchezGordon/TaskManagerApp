const express = require('express');
const app = express();
const tasksRoutes = require('./routes/tasks');

app.use(express.json());
app.use('/tasks', tasksRoutes);

app.get('/status', (req, res) => {
  res.send('Servidor activo para gestionar tareas.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
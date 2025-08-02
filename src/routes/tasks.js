const express = require('express');
const router = express.Router();

let tasks = [];

router.post('/', (req, res) => {
  const { title, done } = req.body;
  const newTask = { id: Date.now(), title, done: done || false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

router.get('/', (req, res) => {
  res.json(tasks);
});

router.put('/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
  task.title = req.body.title ?? task.title;
  task.done = req.body.done ?? task.done;
  res.json(task);
});

router.delete('/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Tarea no encontrada' });
  tasks.splice(index, 1);
  res.json({ message: 'Tarea eliminada' });
});

module.exports = router;
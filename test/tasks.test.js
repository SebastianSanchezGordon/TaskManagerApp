const request = require('supertest');
const express = require('express');
const app = express();
const tasksRoutes = require('../src/routes/tasks');

app.use(express.json());
app.use('/tasks', tasksRoutes);

describe('CRUD tareas', () => {
  test('Crear nueva tarea', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Probar tarea' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Probar tarea');
  });
});
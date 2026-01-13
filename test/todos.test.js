import chai from 'chai';
import request from 'supertest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import app from '../src/app.js';

const { expect } = chai;

// Ensure a clean data file before each test run
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, '..', 'src', 'data', 'todos.json');

function resetData() {
  fs.writeFileSync(DATA_PATH, JSON.stringify([], null, 2), 'utf-8');
}

describe('To-Do API', () => {
  beforeEach(() => resetData());

  it('GET /api/todos should return empty array initially', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array').that.is.empty;
  });

  it('POST /api/todos should create a todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ title: 'Write tests', description: 'Mocha + Chai', completed: false });

    expect(res.status).to.equal(201);
    expect(res.body).to.include({ title: 'Write tests', description: 'Mocha + Chai', completed: false });
    expect(res.body).to.have.property('id');
  });

  it('POST /api/todos should validate title', async () => {
    const res = await request(app).post('/api/todos').send({ description: 'Missing title' });
    expect(res.status).to.equal(400);
    expect(res.body.errors).to.be.an('array');
  });

  it('GET /api/todos/:id should fetch a todo', async () => {
    const create = await request(app).post('/api/todos').send({ title: 'Fetch me' });
    const id = create.body.id;

    const res = await request(app).get(`/api/todos/${id}`);
    expect(res.status).to.equal(200);
    expect(res.body.id).to.equal(id);
  });

  it('PUT /api/todos/:id should update fields', async () => {
    const create = await request(app).post('/api/todos').send({ title: 'Update me', completed: false });
    const id = create.body.id;

    const res = await request(app).put(`/api/todos/${id}`).send({ completed: true, description: 'Updated' });
    expect(res.status).to.equal(200);
    expect(res.body.completed).to.equal(true);
    expect(res.body.description).to.equal('Updated');
  });

  it('DELETE /api/todos/:id should remove a todo', async () => {
    const create = await request(app).post('/api/todos').send({ title: 'Delete me' });
    const id = create.body.id;

    const del = await request(app).delete(`/api/todos/${id}`);
    expect(del.status).to.equal(204);

    const get = await request(app).get(`/api/todos/${id}`);
    expect(get.status).to.equal(404);
  });

  it('GET /api/todos/:id should validate UUID format', async () => {
    const res = await request(app).get('/api/todos/not-a-uuid');
    expect(res.status).to.equal(400);
    expect(res.body.errors).to.be.an('array');
  });
});